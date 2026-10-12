// ==============================================================================
// CAMPUS PILOT AUTH & MULTI-DATABASE SERVICE
// Integrates:
// 1. Dedicated Student Credentials Database ('campus_pilot_student_credentials_db')
// 2. Dedicated Admin Credentials Database ('campus_pilot_admin_credentials_db')
// 3. Dedicated Per-Student Resume Databases ('campus_pilot_resumes_db_<student>')
// ==============================================================================

import {
  initStudentAuthDatabase,
  getAllStudentsFromDb,
  registerStudentInDb,
  authenticateStudentInDb,
  getStudentByEmailFromDb,
  updateStudentProfileInDb,
  getStudentDatabaseInfo
} from './studentAuthDatabase';

import {
  initAdminAuthDatabase,
  getAllAdminsFromDb,
  authenticateAdminInDb,
  registerAdminInDb,
  getAdminDatabaseInfo
} from './adminAuthDatabase';

import {
  initStudentResumeDatabase,
  saveResumeToStudentDatabase,
  getResumesFromStudentDatabase,
  deleteResumeFromStudentDatabase,
  setActiveResumeInStudentDatabase,
  getStudentResumeDatabaseInfo,
  getAllRegisteredResumeDatabases,
  getStudentResumeDbKey
} from './resumeDatabase';

// Re-export specific database modules
export {
  // Student DB
  initStudentAuthDatabase,
  getAllStudentsFromDb,
  registerStudentInDb,
  authenticateStudentInDb,
  getStudentByEmailFromDb,
  updateStudentProfileInDb,
  getStudentDatabaseInfo,

  // Admin DB
  initAdminAuthDatabase,
  getAllAdminsFromDb,
  authenticateAdminInDb,
  registerAdminInDb,
  getAdminDatabaseInfo,

  // Resume DB
  initStudentResumeDatabase,
  saveResumeToStudentDatabase,
  getResumesFromStudentDatabase,
  deleteResumeFromStudentDatabase,
  setActiveResumeInStudentDatabase,
  getStudentResumeDatabaseInfo,
  getAllRegisteredResumeDatabases,
  getStudentResumeDbKey
};

/**
 * Initialize all core databases
 */
export const initAuthDatabase = () => {
  initStudentAuthDatabase();
  initAdminAuthDatabase();
};

/**
 * Backward-compatible authenticateUser
 */
export const authenticateUser = (identifier, password, expectedRole = 'student') => {
  if (expectedRole === 'admin') {
    const res = authenticateAdminInDb(identifier, password);
    if (res.success) {
      return { success: true, user: res.admin, role: 'admin', database: res.database };
    }
    return { success: false, error: res.error };
  } else {
    const res = authenticateStudentInDb(identifier, password);
    if (res.success) {
      return { success: true, user: res.student, role: 'student', database: res.database };
    }
    return { success: false, error: res.error };
  }
};

/**
 * Backward-compatible registerUser
 */
export const registerUser = (username, password, role = 'student') => {
  if (role === 'admin') {
    return registerAdminInDb({ username, password });
  } else {
    return registerStudentInDb({
      email: username.includes('@') ? username : `${username}@campus.edu`,
      username,
      password
    });
  }
};

/**
 * System Overview of All Active Databases
 */
export const getSystemDatabasesOverview = (currentStudentEmail = 'aarav.sharma@campus.edu') => {
  const studentDb = getStudentDatabaseInfo();
  const adminDb = getAdminDatabaseInfo();
  const personalResumeDb = getStudentResumeDatabaseInfo(currentStudentEmail);
  const allResumeDbs = getAllRegisteredResumeDatabases();

  return {
    studentCredentialsDb: studentDb,
    adminCredentialsDb: adminDb,
    currentStudentResumeDb: personalResumeDb,
    totalRegisteredResumeDatabases: allResumeDbs.length,
    allResumeDatabases: allResumeDbs,
    isolationGuaranteed: true,
    storageArchitecture: 'Isolated Local-First + Supabase Schema Ready'
  };
};
