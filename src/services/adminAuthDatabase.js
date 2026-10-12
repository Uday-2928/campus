// ==============================================================================
// ADMIN CREDENTIALS DATABASE (Dedicated Isolated Store)
// Key: 'campus_pilot_admin_credentials_db'
// ==============================================================================

const ADMIN_DB_KEY = 'campus_pilot_admin_credentials_db';

const defaultAdmins = [
  {
    id: 'admin_1',
    username: 'uday',
    email: 'uday@campus.edu',
    password: 'uday', // In production, this would be salted & hashed
    fullName: 'Uday Kiran (Head of TPO)',
    role: 'admin',
    designation: 'Chief Placement Officer & Industry Dean',
    department: 'Training & Placement Cell (TPO)',
    campus: 'National Institute of Technology',
    permissions: ['all', 'manage_drives', 'publish_opportunities', 'view_all_students', 'audit_logs'],
    mfaEnabled: true,
    createdAt: '2026-01-10T08:00:00.000Z',
    lastLogin: '2026-10-12T09:45:00.000Z'
  },
  {
    id: 'admin_2',
    username: 'admin',
    email: 'admin@campus.edu',
    password: 'admin',
    fullName: 'Central TPO Placement Director',
    role: 'admin',
    designation: 'Senior Placement Coordinator',
    department: 'Career & Placement Governance',
    campus: 'National Institute of Technology',
    permissions: ['manage_drives', 'publish_opportunities', 'view_all_students'],
    mfaEnabled: true,
    createdAt: '2026-02-01T08:00:00.000Z',
    lastLogin: '2026-10-11T16:30:00.000Z'
  },
  {
    id: 'admin_3',
    username: 'tpo_officer',
    email: 'tpo@campus.edu',
    password: 'tpo2026',
    fullName: 'Placement Verification Officer',
    role: 'admin',
    designation: 'Corporate Relations Officer',
    department: 'Corporate Outreach & Drives',
    campus: 'National Institute of Technology',
    permissions: ['publish_opportunities', 'view_all_students'],
    mfaEnabled: false,
    createdAt: '2026-03-15T08:00:00.000Z',
    lastLogin: '2026-10-09T11:20:00.000Z'
  }
];

/**
 * Initialize Admin Credentials Database
 */
export const initAdminAuthDatabase = () => {
  try {
    const raw = localStorage.getItem(ADMIN_DB_KEY);
    if (!raw) {
      const initial = {
        databaseName: 'Admin Credentials Database',
        dbVersion: '1.0',
        table: 'admin_credentials',
        createdAt: new Date().toISOString(),
        admins: defaultAdmins
      };
      localStorage.setItem(ADMIN_DB_KEY, JSON.stringify(initial));
    }
  } catch (err) {
    console.error('Failed to initialize Admin Credentials Database:', err);
  }
};

/**
 * Retrieve all registered admins from Admin Credentials DB
 */
export const getAllAdminsFromDb = () => {
  try {
    initAdminAuthDatabase();
    const raw = localStorage.getItem(ADMIN_DB_KEY);
    if (!raw) return defaultAdmins;
    const parsed = JSON.parse(raw);
    return parsed.admins || [];
  } catch (err) {
    console.error('Error reading Admin Credentials DB:', err);
    return defaultAdmins;
  }
};

/**
 * Authenticate Admin against Admin Credentials Database
 */
export const authenticateAdminInDb = (usernameOrEmail, password) => {
  try {
    initAdminAuthDatabase();
    const admins = getAllAdminsFromDb();
    const cleanId = (usernameOrEmail || '').trim().toLowerCase();
    const cleanPass = (password || '').trim();

    const admin = admins.find(a =>
      (a.username.toLowerCase() === cleanId || (a.email && a.email.toLowerCase() === cleanId)) &&
      a.password === cleanPass
    );

    if (admin) {
      // Update last login timestamp
      admin.lastLogin = new Date().toISOString();
      updateAdminLastLogin(admin.id, admin.lastLogin);

      return {
        success: true,
        admin,
        database: ADMIN_DB_KEY
      };
    }

    return {
      success: false,
      error: 'Invalid Official TPO Admin ID / Email or Security Passkey.'
    };
  } catch (err) {
    console.error('Admin authentication error:', err);
    return { success: false, error: 'Admin database authentication failed.' };
  }
};

/**
 * Register a new Admin in Admin Credentials Database
 */
export const registerAdminInDb = (adminData) => {
  try {
    initAdminAuthDatabase();
    const raw = localStorage.getItem(ADMIN_DB_KEY);
    const db = raw ? JSON.parse(raw) : { admins: [] };
    const admins = db.admins || [];

    const username = (adminData.username || '').trim().toLowerCase();
    const email = (adminData.email || '').trim().toLowerCase();

    const existing = admins.find(
      a => a.username.toLowerCase() === username || (email && a.email && a.email.toLowerCase() === email)
    );

    if (existing) {
      return {
        success: false,
        error: `Admin with username "${username}" or email "${email}" already exists.`
      };
    }

    const newAdmin = {
      id: `admin_${Date.now()}`,
      username: username,
      email: email || `${username}@campus.edu`,
      password: adminData.password || 'admin123',
      fullName: adminData.fullName || 'TPO Placement Officer',
      role: 'admin',
      designation: adminData.designation || 'Placement Officer',
      department: adminData.department || 'Training & Placement Cell (TPO)',
      campus: adminData.campus || 'National Institute of Technology',
      permissions: adminData.permissions || ['publish_opportunities', 'view_all_students'],
      mfaEnabled: Boolean(adminData.mfaEnabled),
      createdAt: new Date().toISOString(),
      lastLogin: new Date().toISOString()
    };

    admins.push(newAdmin);
    db.admins = admins;
    db.lastUpdated = new Date().toISOString();
    localStorage.setItem(ADMIN_DB_KEY, JSON.stringify(db));

    return {
      success: true,
      admin: newAdmin,
      message: 'Admin account registered successfully in Admin Credentials Database.'
    };
  } catch (err) {
    console.error('Error registering admin in DB:', err);
    return { success: false, error: 'Database error registering admin.' };
  }
};

/**
 * Update Admin last login
 */
const updateAdminLastLogin = (adminId, lastLogin) => {
  try {
    const raw = localStorage.getItem(ADMIN_DB_KEY);
    if (!raw) return;
    const db = JSON.parse(raw);
    const admins = db.admins || [];
    const target = admins.find(a => a.id === adminId);
    if (target) {
      target.lastLogin = lastLogin;
      localStorage.setItem(ADMIN_DB_KEY, JSON.stringify(db));
    }
  } catch (err) {
    console.error('Failed to update admin last login:', err);
  }
};

/**
 * Get Admin Credentials Database Metadata
 */
export const getAdminDatabaseInfo = () => {
  initAdminAuthDatabase();
  const admins = getAllAdminsFromDb();
  const raw = localStorage.getItem(ADMIN_DB_KEY);
  const sizeKb = raw ? (new Blob([raw]).size / 1024).toFixed(2) : '0';

  return {
    databaseKey: ADMIN_DB_KEY,
    databaseName: 'Admin Credentials Database',
    collection: 'admin_credentials',
    totalAdmins: admins.length,
    storageSizeKb: `${sizeKb} KB`,
    status: 'Active (Isolated)',
    isolationLevel: 'Dedicated Table / Key',
    adminUsernames: admins.map(a => a.username)
  };
};
