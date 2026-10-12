// ==============================================================================
// STUDENT CREDENTIALS DATABASE (Dedicated Isolated Store)
// Key: 'campus_pilot_student_credentials_db'
// ==============================================================================

const STUDENT_DB_KEY = 'campus_pilot_student_credentials_db';

const defaultStudents = [
  {
    id: 'student_1',
    email: 'aarav.sharma@campus.edu',
    username: 'aarav',
    password: 'password123',
    fullName: 'Aarav Sharma',
    mobile: '+91 98765 43210',
    college: 'National Institute of Technology',
    university: 'NIT Autonomous System',
    degree: 'B.Tech',
    branch: 'Electronics & Communication Engineering (ECE)',
    specialization: 'AI & Embedded Systems',
    currentYear: '3rd Year',
    semester: '6th Semester',
    gradYear: '2027',
    cgpa: '8.84',
    careerGoal: 'AI Systems Engineer / Machine Learning Specialist',
    targetRole: 'AI/ML Engineer',
    skills: [
      { name: 'Python', level: 'Advanced', exp: '3 Years', verified: true },
      { name: 'Machine Learning', level: 'Intermediate', exp: '2 Years', verified: true },
      { name: 'OpenCV', level: 'Intermediate', exp: '1.5 Years', verified: true },
      { name: 'C / Embedded C', level: 'Advanced', exp: '2.5 Years', verified: true },
      { name: 'TensorFlow & PyTorch', level: 'Intermediate', exp: '1.5 Years', verified: false },
      { name: 'Git & Linux', level: 'Intermediate', exp: '2 Years', verified: true }
    ],
    role: 'student',
    activeResumeName: 'Aarav_Sharma_ECE_AI_Resume_v1.pdf',
    createdAt: '2026-08-15T09:00:00.000Z',
    lastLogin: '2026-10-12T08:30:00.000Z'
  },
  {
    id: 'student_2',
    email: 'student@campus.edu',
    username: 'student',
    password: 'password123',
    fullName: 'Campus Student',
    mobile: '+91 98111 22334',
    college: 'National Institute of Technology',
    university: 'NIT Autonomous System',
    degree: 'B.Tech',
    branch: 'Computer Science & Engineering (CSE)',
    specialization: 'Full Stack & Cloud',
    currentYear: '3rd Year',
    semester: '6th Semester',
    gradYear: '2027',
    cgpa: '8.90',
    careerGoal: 'Full-Stack Software Engineer',
    targetRole: 'SDE-1',
    skills: [
      { name: 'Python', level: 'Advanced', exp: '3 Years', verified: true },
      { name: 'React', level: 'Advanced', exp: '2 Years', verified: true },
      { name: 'Node.js', level: 'Intermediate', exp: '1.5 Years', verified: true }
    ],
    role: 'student',
    activeResumeName: 'Campus_Student_Resume.pdf',
    createdAt: '2026-09-01T10:00:00.000Z',
    lastLogin: '2026-10-11T14:20:00.000Z'
  },
  {
    id: 'student_3',
    email: 'sneha.reddy@campus.edu',
    username: 'sneha',
    password: 'password123',
    fullName: 'Sneha Reddy',
    mobile: '+91 98444 55667',
    college: 'National Institute of Technology',
    university: 'NIT Autonomous System',
    degree: 'B.Tech',
    branch: 'Computer Science & Engineering (CSE)',
    specialization: 'Distributed Systems & Cloud',
    currentYear: '3rd Year',
    semester: '6th Semester',
    gradYear: '2027',
    cgpa: '9.42',
    careerGoal: 'Distributed Systems & Cloud Infrastructure Architect',
    targetRole: 'Cloud Systems Engineer',
    skills: [
      { name: 'Go', level: 'Advanced', exp: '2 Years', verified: true },
      { name: 'Kubernetes', level: 'Intermediate', exp: '1.5 Years', verified: true },
      { name: 'Python', level: 'Advanced', exp: '3 Years', verified: true }
    ],
    role: 'student',
    activeResumeName: 'Sneha_Reddy_Cloud_Resume.pdf',
    createdAt: '2026-07-20T11:00:00.000Z',
    lastLogin: '2026-10-10T09:15:00.000Z'
  }
];

/**
 * Initialize Student Credentials Database
 */
export const initStudentAuthDatabase = () => {
  try {
    const raw = localStorage.getItem(STUDENT_DB_KEY);
    if (!raw) {
      const initial = {
        databaseName: 'Student Credentials Database',
        dbVersion: '1.0',
        table: 'student_credentials',
        createdAt: new Date().toISOString(),
        students: defaultStudents
      };
      localStorage.setItem(STUDENT_DB_KEY, JSON.stringify(initial));
    }
  } catch (err) {
    console.error('Failed to initialize Student Credentials Database:', err);
  }
};

/**
 * Get all students from the Student Credentials Database
 */
export const getAllStudentsFromDb = () => {
  try {
    initStudentAuthDatabase();
    const raw = localStorage.getItem(STUDENT_DB_KEY);
    if (!raw) return defaultStudents;
    const parsed = JSON.parse(raw);
    return parsed.students || [];
  } catch (err) {
    console.error('Error reading Student Credentials DB:', err);
    return defaultStudents;
  }
};

/**
 * Register a new student into the Student Credentials Database
 */
export const registerStudentInDb = (studentData) => {
  try {
    initStudentAuthDatabase();
    const raw = localStorage.getItem(STUDENT_DB_KEY);
    const db = raw ? JSON.parse(raw) : { students: [] };
    const students = db.students || [];

    const email = (studentData.email || '').trim().toLowerCase();
    const username = (studentData.username || email.split('@')[0] || '').trim().toLowerCase();

    // Check if student already exists
    const existing = students.find(
      s => s.email.toLowerCase() === email || (s.username && s.username.toLowerCase() === username)
    );

    if (existing) {
      return {
        success: false,
        error: `A student account with email "${email}" or username "${username}" is already registered.`
      };
    }

    const newStudent = {
      id: `student_${Date.now()}`,
      email: email,
      username: username,
      password: studentData.password || 'password123',
      fullName: studentData.fullName || studentData.name || 'Campus Student',
      mobile: studentData.mobile || '',
      college: studentData.college || 'National Institute of Technology',
      university: studentData.university || 'NIT Autonomous System',
      degree: studentData.degree || 'B.Tech',
      branch: studentData.branch || 'Engineering',
      specialization: studentData.specialization || '',
      currentYear: studentData.currentYear || '3rd Year',
      semester: studentData.semester || '6th Semester',
      gradYear: studentData.gradYear || '2027',
      cgpa: studentData.cgpa ? String(studentData.cgpa) : '8.50',
      careerGoal: studentData.careerGoal || 'Software Engineer',
      targetRole: studentData.targetRole || studentData.careerGoal || 'Software Engineer',
      skills: Array.isArray(studentData.skills) ? studentData.skills : [],
      interests: Array.isArray(studentData.interests) ? studentData.interests : [],
      role: 'student',
      activeResumeName: studentData.resumeName || studentData.activeResumeName || `${(studentData.fullName || 'Student').replace(/\s+/g, '_')}_Resume.pdf`,
      resumeText: studentData.resumeText || '',
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    };

    students.push(newStudent);
    db.students = students;
    db.lastUpdated = new Date().toISOString();
    localStorage.setItem(STUDENT_DB_KEY, JSON.stringify(db));

    return {
      success: true,
      student: newStudent,
      message: 'Student account successfully registered in Student Credentials Database.'
    };
  } catch (err) {
    console.error('Error writing to Student Credentials DB:', err);
    return { success: false, error: 'Database storage error during registration.' };
  }
};

/**
 * Authenticate student credentials
 */
export const authenticateStudentInDb = (identifier, password) => {
  try {
    initStudentAuthDatabase();
    const students = getAllStudentsFromDb();
    const cleanId = (identifier || '').trim().toLowerCase();
    const cleanPass = (password || '').trim();

    const student = students.find(s =>
      (s.email.toLowerCase() === cleanId || (s.username && s.username.toLowerCase() === cleanId)) &&
      s.password === cleanPass
    );

    if (student) {
      // Update last login
      student.lastLogin = new Date().toISOString();
      updateStudentProfileInDb(student.email, { lastLogin: student.lastLogin });

      return {
        success: true,
        student,
        database: STUDENT_DB_KEY
      };
    }

    return {
      success: false,
      error: 'Invalid student campus email or password. Please verify your credentials or create a new account.'
    };
  } catch (err) {
    console.error('Error during student authentication:', err);
    return { success: false, error: 'Authentication database error.' };
  }
};

/**
 * Find student by email
 */
export const getStudentByEmailFromDb = (email) => {
  if (!email) return null;
  const students = getAllStudentsFromDb();
  return students.find(s => s.email.toLowerCase() === email.trim().toLowerCase()) || null;
};

/**
 * Update student profile in Student Credentials Database
 */
export const updateStudentProfileInDb = (email, updates) => {
  try {
    const raw = localStorage.getItem(STUDENT_DB_KEY);
    if (!raw) return false;
    const db = JSON.parse(raw);
    const students = db.students || [];

    const index = students.findIndex(s => s.email.toLowerCase() === email.trim().toLowerCase());
    if (index === -1) return false;

    students[index] = {
      ...students[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    db.students = students;
    db.lastUpdated = new Date().toISOString();
    localStorage.setItem(STUDENT_DB_KEY, JSON.stringify(db));
    return true;
  } catch (err) {
    console.error('Failed to update student profile in DB:', err);
    return false;
  }
};

/**
 * Get Student Credentials Database Metadata
 */
export const getStudentDatabaseInfo = () => {
  initStudentAuthDatabase();
  const students = getAllStudentsFromDb();
  const raw = localStorage.getItem(STUDENT_DB_KEY);
  const sizeKb = raw ? (new Blob([raw]).size / 1024).toFixed(2) : '0';

  return {
    databaseKey: STUDENT_DB_KEY,
    databaseName: 'Student Credentials Database',
    collection: 'student_credentials',
    totalStudents: students.length,
    storageSizeKb: `${sizeKb} KB`,
    status: 'Active (Isolated)',
    isolationLevel: 'Dedicated Table / Key',
    studentEmails: students.map(s => s.email)
  };
};
