import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { 
  studentProfile, 
  opportunitiesData, 
  initialApplications, 
  certificatesData 
} from '../data/mockData';

/**
 * Campus Pilot — Supabase Data & Authentication Service
 * 
 * Provides unified CRUD operations across students, opportunities, applications,
 * saved bookmarks, resumes, and certificates.
 * 
 * Includes automatic graceful fallback to local memory/mock data when Supabase
 * credentials are in placeholder mode or when operating in offline/demo environments.
 */

// ==============================================================================
// 1. CONFIGURATION & STATUS CHECK
// ==============================================================================

export const isSupabaseActive = () => {
  return isSupabaseConfigured();
};

export const getSupabaseStatus = () => {
  return {
    isConfigured: isSupabaseConfigured(),
    url: import.meta.env.VITE_SUPABASE_URL || 'Not configured',
    hasKey: Boolean(import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY)
  };
};

// ==============================================================================
// 2. AUTHENTICATION & SESSION MANAGEMENT
// ==============================================================================

export const signUpStudent = async (email, password, metadata = {}) => {
  if (!isSupabaseConfigured()) {
    return { data: { user: { id: `mock_${Date.now()}`, email, user_metadata: metadata } }, error: null };
  }

  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: metadata
      }
    });
    return { data, error };
  } catch (err) {
    console.error('Supabase signUp error:', err);
    return { data: null, error: err };
  }
};

export const signInStudent = async (email, password) => {
  if (!isSupabaseConfigured()) {
    return { data: { user: { id: 'mock_student_1', email } }, error: null };
  }

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });
    return { data, error };
  } catch (err) {
    console.error('Supabase signIn error:', err);
    return { data: null, error: err };
  }
};

export const signOutStudent = async () => {
  if (!isSupabaseConfigured()) {
    return { error: null };
  }

  try {
    const { error } = await supabase.auth.signOut();
    return { error };
  } catch (err) {
    console.error('Supabase signOut error:', err);
    return { error: err };
  }
};

export const getCurrentSession = async () => {
  if (!isSupabaseConfigured()) {
    return { session: null, error: null };
  }

  try {
    const { data: { session }, error } = await supabase.auth.getSession();
    return { session, error };
  } catch (err) {
    return { session: null, error: err };
  }
};

export const onAuthStateChange = (callback) => {
  if (!isSupabaseConfigured()) {
    return { data: { subscription: { unsubscribe: () => {} } } };
  }
  return supabase.auth.onAuthStateChange(callback);
};

// ==============================================================================
// 3. STUDENT PROFILE CRUD
// ==============================================================================

export const fetchStudentProfile = async (email) => {
  if (!isSupabaseConfigured() || !email) {
    return { data: studentProfile, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .eq('email', email)
      .maybeSingle();

    if (error || !data) {
      return { data: studentProfile, error };
    }

    // Map database snake_case columns to camelCase profile model
    return {
      data: {
        name: data.full_name || studentProfile.name,
        email: data.email,
        mobile: data.mobile || studentProfile.mobile,
        college: data.college || studentProfile.college,
        branch: data.branch || studentProfile.branch,
        degree: data.degree || studentProfile.degree,
        cgpa: data.cgpa ? String(data.cgpa) : studentProfile.cgpa,
        careerGoal: data.career_goal || studentProfile.careerGoal,
        targetRole: data.target_role || studentProfile.targetRole,
        skills: data.skills || studentProfile.skills,
        activeResumeName: data.active_resume_name || studentProfile.activeResumeName,
        resumeText: data.resume_text || studentProfile.resumeText,
        careerReadiness: data.career_readiness || studentProfile.careerReadiness
      },
      error: null
    };
  } catch (err) {
    return { data: studentProfile, error: err };
  }
};

export const upsertStudentProfile = async (profileData) => {
  if (!isSupabaseConfigured()) {
    return { data: profileData, error: null };
  }

  try {
    const payload = {
      email: profileData.email,
      full_name: profileData.name || profileData.fullName,
      mobile: profileData.mobile,
      college: profileData.college,
      branch: profileData.branch,
      degree: profileData.degree,
      cgpa: profileData.cgpa ? parseFloat(profileData.cgpa) : 8.84,
      career_goal: profileData.careerGoal,
      target_role: profileData.targetRole || profileData.careerGoal,
      skills: profileData.skills || [],
      active_resume_name: profileData.activeResumeName || profileData.resumeName,
      resume_text: profileData.resumeText,
      updated_at: new Date().toISOString()
    };

    const { data, error } = await supabase
      .from('students')
      .upsert(payload, { onConflict: 'email' })
      .select()
      .maybeSingle();

    return { data, error };
  } catch (err) {
    console.error('upsertStudentProfile error:', err);
    return { data: null, error: err };
  }
};

// ==============================================================================
// 4. OPPORTUNITIES CRUD
// ==============================================================================

export const fetchOpportunities = async () => {
  if (!isSupabaseConfigured()) {
    return { data: opportunitiesData, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('opportunities')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return { data: opportunitiesData, error };
    }

    return { data, error: null };
  } catch (err) {
    return { data: opportunitiesData, error: err };
  }
};

export const createOpportunity = async (opportunity) => {
  if (!isSupabaseConfigured()) {
    return { data: opportunity, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('opportunities')
      .insert([opportunity])
      .select()
      .maybeSingle();

    return { data, error };
  } catch (err) {
    return { data: null, error: err };
  }
};

export const updateOpportunity = async (id, updates) => {
  if (!isSupabaseConfigured()) {
    return { data: { id, ...updates }, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('opportunities')
      .update(updates)
      .eq('id', id)
      .select()
      .maybeSingle();

    return { data, error };
  } catch (err) {
    return { data: null, error: err };
  }
};

export const deleteOpportunity = async (id) => {
  if (!isSupabaseConfigured()) {
    return { success: true, error: null };
  }

  try {
    const { error } = await supabase
      .from('opportunities')
      .delete()
      .eq('id', id);

    return { success: !error, error };
  } catch (err) {
    return { success: false, error: err };
  }
};

// ==============================================================================
// 5. APPLICATIONS TRACKER CRUD
// ==============================================================================

export const fetchApplications = async (studentId = 'aarav.sharma@campus.edu') => {
  if (!isSupabaseConfigured()) {
    return { data: initialApplications, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .eq('student_id', studentId)
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return { data: initialApplications, error };
    }

    return { data, error: null };
  } catch (err) {
    return { data: initialApplications, error: err };
  }
};

export const createApplication = async (application) => {
  if (!isSupabaseConfigured()) {
    return { data: application, error: null };
  }

  try {
    const payload = {
      id: application.id || `app_${Date.now()}`,
      student_id: application.studentId || 'aarav.sharma@campus.edu',
      opportunity_id: application.opportunityId || null,
      company: application.company,
      role: application.role || application.title,
      type: application.type || 'Full-time',
      stage: application.stage || 'Applied',
      status_badge: application.statusBadge || 'Submitted',
      next_action: application.nextAction || 'Awaiting recruiter review',
      applied_date: application.appliedDate || 'Just now',
      notes: application.notes || ''
    };

    const { data, error } = await supabase
      .from('applications')
      .insert([payload])
      .select()
      .maybeSingle();

    return { data, error };
  } catch (err) {
    return { data: null, error: err };
  }
};

export const updateApplicationStage = async (id, stage) => {
  if (!isSupabaseConfigured()) {
    return { success: true, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('applications')
      .update({ stage, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .maybeSingle();

    return { data, error };
  } catch (err) {
    return { data: null, error: err };
  }
};

export const deleteApplication = async (id) => {
  if (!isSupabaseConfigured()) {
    return { success: true, error: null };
  }

  try {
    const { error } = await supabase
      .from('applications')
      .delete()
      .eq('id', id);

    return { success: !error, error };
  } catch (err) {
    return { success: false, error: err };
  }
};

// ==============================================================================
// 6. SAVED OPPORTUNITIES (BOOKMARKS) CRUD
// ==============================================================================

export const fetchSavedOpportunityIds = async (studentId = 'aarav.sharma@campus.edu') => {
  if (!isSupabaseConfigured()) {
    return { data: ['opp_1', 'opp_3'], error: null };
  }

  try {
    const { data, error } = await supabase
      .from('saved_opportunities')
      .select('opportunity_id')
      .eq('student_id', studentId);

    if (error || !data) {
      return { data: ['opp_1', 'opp_3'], error };
    }

    return { data: data.map(item => item.opportunity_id), error: null };
  } catch (err) {
    return { data: ['opp_1', 'opp_3'], error: err };
  }
};

export const addSavedOpportunity = async (studentId, opportunityId) => {
  if (!isSupabaseConfigured()) {
    return { success: true, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('saved_opportunities')
      .insert([{ student_id: studentId, opportunity_id: opportunityId }])
      .select()
      .maybeSingle();

    return { data, error };
  } catch (err) {
    return { data: null, error: err };
  }
};

export const removeSavedOpportunity = async (studentId, opportunityId) => {
  if (!isSupabaseConfigured()) {
    return { success: true, error: null };
  }

  try {
    const { error } = await supabase
      .from('saved_opportunities')
      .delete()
      .eq('student_id', studentId)
      .eq('opportunity_id', opportunityId);

    return { success: !error, error };
  } catch (err) {
    return { success: false, error: err };
  }
};

// ==============================================================================
// 7. CERTIFICATES CRUD
// ==============================================================================

export const fetchCertificates = async () => {
  if (!isSupabaseConfigured()) {
    return { data: certificatesData, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('certificates')
      .select('*')
      .order('issue_date', { ascending: false });

    if (error || !data || data.length === 0) {
      return { data: certificatesData, error };
    }

    return { data, error: null };
  } catch (err) {
    return { data: certificatesData, error: err };
  }
};

export const fetchCertificateById = async (verifiedId) => {
  if (!isSupabaseConfigured()) {
    const found = certificatesData.find(c => c.verifiedId === verifiedId || c.id === verifiedId);
    return { data: found || null, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('certificates')
      .select('*')
      .eq('verified_id', verifiedId)
      .maybeSingle();

    return { data, error };
  } catch (err) {
    return { data: null, error: err };
  }
};

// ==============================================================================
// 8. RESUMES CRUD
// ==============================================================================

export const fetchResumes = async (studentId = 'aarav.sharma@campus.edu') => {
  if (!isSupabaseConfigured()) {
    return { data: studentProfile.resumes, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('resumes')
      .select('*')
      .eq('student_id', studentId)
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return { data: studentProfile.resumes, error };
    }

    return { data, error: null };
  } catch (err) {
    return { data: studentProfile.resumes, error: err };
  }
};

export const insertResume = async (resume) => {
  if (!isSupabaseConfigured()) {
    return { data: resume, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('resumes')
      .insert([resume])
      .select()
      .maybeSingle();

    return { data, error };
  } catch (err) {
    return { data: null, error: err };
  }
};

export const deleteResume = async (id) => {
  if (!isSupabaseConfigured()) {
    return { success: true, error: null };
  }

  try {
    const { error } = await supabase
      .from('resumes')
      .delete()
      .eq('id', id);

    return { success: !error, error };
  } catch (err) {
    return { success: false, error: err };
  }
};
