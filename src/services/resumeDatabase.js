// ==============================================================================
// SEPARATE RESUME DATABASE SYSTEM (Per-User Dedicated Resume Store)
// Dynamically creates an isolated database for each student when they enter/upload resumes
// ==============================================================================

const REGISTRY_KEY = 'campus_pilot_resumes_registry';

/**
 * Sanitize student identifier into safe database key
 */
export const sanitizeDbIdentifier = (identifier) => {
  if (!identifier) return 'anonymous_student';
  return identifier
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]/g, '_')
    .replace(/_+/g, '_');
};

/**
 * Get the isolated storage key for a student's personal resume database
 */
export const getStudentResumeDbKey = (studentEmailOrId) => {
  const sanitized = sanitizeDbIdentifier(studentEmailOrId);
  return `campus_pilot_resumes_db_${sanitized}`;
};

/**
 * Get or initialize master registry of all per-user resume databases
 */
export const getResumeDatabaseRegistry = () => {
  try {
    const raw = localStorage.getItem(REGISTRY_KEY);
    if (!raw) {
      const initial = {
        registryName: 'Campus Pilot Resume Databases Master Ledger',
        createdAt: new Date().toISOString(),
        databases: {}
      };
      localStorage.setItem(REGISTRY_KEY, JSON.stringify(initial));
      return initial.databases;
    }
    const parsed = JSON.parse(raw);
    return parsed.databases || {};
  } catch (err) {
    console.error('Error accessing resume database registry:', err);
    return {};
  }
};

/**
 * Update master registry with this student's dedicated database entry
 */
const updateRegistryForStudent = (studentEmail, dbKey, dbName, resumeCount) => {
  try {
    const raw = localStorage.getItem(REGISTRY_KEY);
    const registry = raw ? JSON.parse(raw) : { databases: {} };
    if (!registry.databases) registry.databases = {};

    const isNew = !registry.databases[studentEmail];

    registry.databases[studentEmail] = {
      studentEmail,
      databaseKey: dbKey,
      databaseName: dbName,
      resumeCount,
      createdAt: registry.databases[studentEmail]?.createdAt || new Date().toISOString(),
      lastUpdated: new Date().toISOString()
    };

    localStorage.setItem(REGISTRY_KEY, JSON.stringify(registry));
    return isNew;
  } catch (err) {
    console.error('Error updating resume database registry:', err);
    return false;
  }
};

/**
 * Initialize or retrieve a student's separate resume database
 */
export const initStudentResumeDatabase = (studentEmailOrId, seedData = null) => {
  const studentEmail = (studentEmailOrId || 'aarav.sharma@campus.edu').trim().toLowerCase();
  const dbKey = getStudentResumeDbKey(studentEmail);
  const dbName = `Resume_DB [${studentEmail}]`;

  try {
    const raw = localStorage.getItem(dbKey);
    if (!raw) {
      // Default sample resumes for initial seed if provided or for primary demo student
      let initialResumes = [];
      if (seedData && Array.isArray(seedData)) {
        initialResumes = seedData;
      } else if (studentEmail === 'aarav.sharma@campus.edu') {
        initialResumes = [
          {
            id: 'res_1',
            studentEmail,
            databaseKey: dbKey,
            title: 'Aarav_Sharma_ECE_AI_Resume_v1.pdf',
            fileName: 'Aarav_Sharma_ECE_AI_Resume_v1.pdf',
            isDefault: true,
            matchScore: 84,
            atsScore: 84,
            date: 'Oct 2026',
            uploadedAt: new Date().toISOString(),
            format: 'PDF',
            size: '1.4 MB',
            targetRole: 'AI/ML Engineer',
            detectedSkills: ['Python', 'Machine Learning', 'OpenCV', 'C++', 'TensorFlow'],
            resumeText: `Candidate: Aarav Sharma\nDegree: B.Tech in Electronics & Communication Engineering (ECE)\nCGPA: 8.84\nSkills: Python, Machine Learning, OpenCV, Embedded C, TensorFlow\nTarget: AI Systems Engineer`
          },
          {
            id: 'res_2',
            studentEmail,
            databaseKey: dbKey,
            title: 'Aarav_Sharma_Embedded_Firmware_Resume.pdf',
            fileName: 'Aarav_Sharma_Embedded_Firmware_Resume.pdf',
            isDefault: false,
            matchScore: 89,
            atsScore: 89,
            date: 'Sep 2026',
            uploadedAt: new Date(Date.now() - 86400000 * 14).toISOString(),
            format: 'PDF',
            size: '1.2 MB',
            targetRole: 'Embedded Systems Engineer',
            detectedSkills: ['C / Embedded C', 'ARM Cortex', 'RTOS', 'SPI', 'I2C'],
            resumeText: `Candidate: Aarav Sharma\nSpecialization: Embedded Systems & TinyML\nHardware: ARM Cortex-M, Jetson Nano, ESP32\nLanguages: Embedded C, C++, Python`
          }
        ];
      }

      const dbPayload = {
        databaseName: dbName,
        databaseKey: dbKey,
        owner: studentEmail,
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
        schemaVersion: '2.0',
        resumes: initialResumes
      };

      localStorage.setItem(dbKey, JSON.stringify(dbPayload));
      updateRegistryForStudent(studentEmail, dbKey, dbName, initialResumes.length);
      return { dbKey, dbName, isNewlyCreated: true, resumes: initialResumes };
    }

    const parsed = JSON.parse(raw);
    return { dbKey, dbName, isNewlyCreated: false, resumes: parsed.resumes || [] };
  } catch (err) {
    console.error(`Error initializing separate resume DB for ${studentEmail}:`, err);
    return { dbKey, dbName, isNewlyCreated: false, resumes: [] };
  }
};

/**
 * Save / Enter a resume file into this student's separate resume database
 * If the separate DB does not exist, it automatically creates it!
 */
export const saveResumeToStudentDatabase = (studentEmailOrId, resumePayload) => {
  const studentEmail = (studentEmailOrId || 'student@campus.edu').trim().toLowerCase();
  const dbKey = getStudentResumeDbKey(studentEmail);
  const dbName = `Resume_DB [${studentEmail}]`;

  try {
    // Ensure separate DB exists
    const { isNewlyCreated, resumes: existingResumes } = initStudentResumeDatabase(studentEmail);

    const raw = localStorage.getItem(dbKey);
    const db = raw ? JSON.parse(raw) : { resumes: [] };
    let resumes = db.resumes || existingResumes || [];

    const isDefault = resumePayload.isDefault !== undefined ? resumePayload.isDefault : true;
    if (isDefault) {
      // Mark all other resumes as non-default in this student's DB
      resumes = resumes.map(r => ({ ...r, isDefault: false }));
    }

    const fileName = resumePayload.fileName || resumePayload.title || resumePayload.name || 'Student_Resume.pdf';
    const cleanFormat = resumePayload.format ||
      (fileName.endsWith('.docx') ? 'DOCX' : fileName.endsWith('.doc') ? 'DOC' : fileName.endsWith('.txt') ? 'TXT' : 'PDF');

    const newResumeRecord = {
      id: resumePayload.id || `res_${Date.now()}`,
      studentEmail,
      databaseKey: dbKey,
      title: fileName,
      fileName,
      isDefault,
      matchScore: resumePayload.matchScore || resumePayload.atsScore || 85,
      atsScore: resumePayload.atsScore || resumePayload.matchScore || 85,
      date: resumePayload.date || 'Just now',
      uploadedAt: new Date().toISOString(),
      format: cleanFormat,
      size: resumePayload.size || '1.2 MB',
      targetRole: resumePayload.targetRole || 'AI/ML Engineer',
      detectedSkills: resumePayload.detectedSkills || resumePayload.skills || ['Python', 'Machine Learning', 'C++'],
      resumeText: resumePayload.resumeText || resumePayload.text || '',
      fileDataUrl: resumePayload.fileDataUrl || null,
      version: resumes.length + 1
    };

    // Prepend new resume as most recent
    resumes.unshift(newResumeRecord);

    db.resumes = resumes;
    db.lastUpdated = new Date().toISOString();
    db.owner = studentEmail;
    db.databaseName = dbName;
    db.databaseKey = dbKey;

    localStorage.setItem(dbKey, JSON.stringify(db));

    // Register / update master ledger
    updateRegistryForStudent(studentEmail, dbKey, dbName, resumes.length);

    return {
      success: true,
      isNewDatabaseCreated: isNewlyCreated,
      databaseKey: dbKey,
      databaseName: dbName,
      resume: newResumeRecord,
      totalResumesInDb: resumes.length,
      message: isNewlyCreated
        ? `Dedicated resume database "${dbName}" created! File "${fileName}" safely stored.`
        : `Resume "${fileName}" saved to your private database "${dbName}".`
    };
  } catch (err) {
    console.error('Error saving resume to dedicated DB:', err);
    return { success: false, error: 'Failed to write resume to personal database.' };
  }
};

/**
 * Retrieve all resumes from a student's separate resume database
 */
export const getResumesFromStudentDatabase = (studentEmailOrId) => {
  const studentEmail = (studentEmailOrId || 'aarav.sharma@campus.edu').trim().toLowerCase();
  const dbKey = getStudentResumeDbKey(studentEmail);

  try {
    const raw = localStorage.getItem(dbKey);
    if (!raw) {
      // Auto-initialize if not yet created
      const { resumes } = initStudentResumeDatabase(studentEmail);
      return resumes;
    }
    const parsed = JSON.parse(raw);
    return parsed.resumes || [];
  } catch (err) {
    console.error(`Error reading separate resume DB for ${studentEmail}:`, err);
    return [];
  }
};

/**
 * Delete a resume from student's separate resume database
 */
export const deleteResumeFromStudentDatabase = (studentEmailOrId, resumeId) => {
  const studentEmail = (studentEmailOrId || '').trim().toLowerCase();
  const dbKey = getStudentResumeDbKey(studentEmail);

  try {
    const raw = localStorage.getItem(dbKey);
    if (!raw) return false;
    const db = JSON.parse(raw);
    const filtered = (db.resumes || []).filter(r => r.id !== resumeId);

    // If we deleted the default resume, make the first remaining one default
    if (filtered.length > 0 && !filtered.some(r => r.isDefault)) {
      filtered[0].isDefault = true;
    }

    db.resumes = filtered;
    db.lastUpdated = new Date().toISOString();
    localStorage.setItem(dbKey, JSON.stringify(db));

    updateRegistryForStudent(studentEmail, dbKey, db.databaseName, filtered.length);
    return true;
  } catch (err) {
    console.error('Failed to delete resume from student DB:', err);
    return false;
  }
};

/**
 * Set active / default resume in student's separate resume database
 */
export const setActiveResumeInStudentDatabase = (studentEmailOrId, resumeId) => {
  const studentEmail = (studentEmailOrId || '').trim().toLowerCase();
  const dbKey = getStudentResumeDbKey(studentEmail);

  try {
    const raw = localStorage.getItem(dbKey);
    if (!raw) return null;
    const db = JSON.parse(raw);
    let activeResume = null;

    db.resumes = (db.resumes || []).map(r => {
      const isTarget = r.id === resumeId;
      if (isTarget) activeResume = r;
      return { ...r, isDefault: isTarget };
    });

    db.lastUpdated = new Date().toISOString();
    localStorage.setItem(dbKey, JSON.stringify(db));
    return activeResume;
  } catch (err) {
    console.error('Failed to set active resume in student DB:', err);
    return null;
  }
};

/**
 * Get metadata about a student's personal resume database
 */
export const getStudentResumeDatabaseInfo = (studentEmailOrId) => {
  const studentEmail = (studentEmailOrId || 'aarav.sharma@campus.edu').trim().toLowerCase();
  const dbKey = getStudentResumeDbKey(studentEmail);
  const dbName = `Resume_DB [${studentEmail}]`;

  initStudentResumeDatabase(studentEmail);
  const resumes = getResumesFromStudentDatabase(studentEmail);
  const raw = localStorage.getItem(dbKey);
  const sizeKb = raw ? (new Blob([raw]).size / 1024).toFixed(2) : '0';
  const activeResume = resumes.find(r => r.isDefault) || resumes[0] || null;

  return {
    databaseKey: dbKey,
    databaseName: dbName,
    owner: studentEmail,
    totalResumes: resumes.length,
    activeResumeName: activeResume?.fileName || activeResume?.title || 'None',
    activeResumeAtsScore: activeResume?.atsScore || activeResume?.matchScore || null,
    storageSizeKb: `${sizeKb} KB`,
    status: 'Isolated Dedicated Store',
    isolationMode: 'Per-User Storage Partition',
    lastUpdated: raw ? JSON.parse(raw).lastUpdated || new Date().toISOString() : new Date().toISOString()
  };
};

/**
 * Get all per-user resume databases registered across the platform
 */
export const getAllRegisteredResumeDatabases = () => {
  try {
    const registry = getResumeDatabaseRegistry();
    return Object.values(registry);
  } catch (err) {
    console.error('Error fetching registered resume databases:', err);
    return [];
  }
};
