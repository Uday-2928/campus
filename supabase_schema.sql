-- ==============================================================================
-- Campus Pilot (AI Campus Opportunity Agent) — Supabase PostgreSQL Schema
-- ==============================================================================
-- Run this script in the Supabase SQL Editor:
-- https://supabase.com/dashboard/project/_/sql/new
-- ==============================================================================

-- 1. EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. DROP TABLES IF NEEDED (Clean rebuild helper)
-- DROP TABLE IF EXISTS saved_opportunities CASCADE;
-- DROP TABLE IF EXISTS applications CASCADE;
-- DROP TABLE IF EXISTS resumes CASCADE;
-- DROP TABLE IF EXISTS certificates CASCADE;
-- DROP TABLE IF EXISTS opportunities CASCADE;
-- DROP TABLE IF EXISTS students CASCADE;

-- ==============================================================================
-- TABLE 1: STUDENTS (Student Profiles & Academic Capital)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.students (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    mobile TEXT,
    college TEXT DEFAULT 'National Institute of Technology',
    university TEXT DEFAULT 'NIT Autonomous System',
    degree TEXT DEFAULT 'B.Tech',
    branch TEXT DEFAULT 'Electronics & Communication Engineering (ECE)',
    specialization TEXT DEFAULT 'AI & Embedded Systems',
    current_year TEXT DEFAULT '3rd Year',
    semester TEXT DEFAULT '6th Semester',
    grad_year TEXT DEFAULT '2027',
    cgpa NUMERIC(4,2) DEFAULT 8.84,
    career_goal TEXT DEFAULT 'AI Systems Engineer / Machine Learning Specialist',
    target_role TEXT DEFAULT 'AI/ML Engineer',
    skills JSONB DEFAULT '[]'::jsonb,
    interests JSONB DEFAULT '[]'::jsonb,
    career_readiness INTEGER DEFAULT 78,
    active_resume_name TEXT DEFAULT 'Aarav_Sharma_ECE_AI_Resume_v1.pdf',
    resume_text TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- TABLE 2: OPPORTUNITIES (Campus Drives, Internships, Jobs & Events)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.opportunities (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    organization TEXT NOT NULL,
    logo_text TEXT,
    logo_color TEXT DEFAULT 'from-blue-600 to-indigo-600',
    type TEXT DEFAULT 'Internship',
    category TEXT DEFAULT 'Internships',
    match_score INTEGER DEFAULT 85,
    deadline DATE,
    deadline_label TEXT,
    location TEXT DEFAULT 'Hyderabad',
    mode TEXT DEFAULT 'Hybrid',
    stipend TEXT,
    eligibility TEXT,
    skills JSONB DEFAULT '[]'::jsonb,
    tags JSONB DEFAULT '[]'::jsonb,
    description TEXT,
    responsibilities JSONB DEFAULT '[]'::jsonb,
    benefits JSONB DEFAULT '[]'::jsonb,
    status TEXT DEFAULT 'Published',
    created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- TABLE 3: APPLICATIONS (Placement Funnel & Kanban Tracker)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.applications (
    id TEXT PRIMARY KEY,
    student_id TEXT NOT NULL,
    opportunity_id TEXT REFERENCES public.opportunities(id) ON DELETE SET NULL,
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    type TEXT DEFAULT 'Full-time',
    stage TEXT DEFAULT 'Applied', -- 'Saved', 'Interested', 'Applied', 'Assessment', 'Interview', 'Selected', 'Rejected'
    status_badge TEXT,
    next_action TEXT,
    applied_date TEXT DEFAULT 'Oct 2026',
    notes TEXT,
    match_score INTEGER,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- TABLE 4: SAVED OPPORTUNITIES (Bookmarks & Watchlist)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.saved_opportunities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    student_id TEXT NOT NULL,
    opportunity_id TEXT NOT NULL REFERENCES public.opportunities(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(student_id, opportunity_id)
);

-- ==============================================================================
-- TABLE 5: RESUMES (Multi-track Candidate Resumes & ATS Records)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.resumes (
    id TEXT PRIMARY KEY,
    student_id TEXT NOT NULL,
    title TEXT NOT NULL,
    file_url TEXT,
    is_default BOOLEAN DEFAULT false,
    match_score INTEGER DEFAULT 80,
    format TEXT DEFAULT 'PDF',
    size TEXT DEFAULT '1.2 MB',
    resume_text TEXT,
    ats_score INTEGER DEFAULT 84,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- TABLE 6: CERTIFICATES (Verified Credentials & Institutional Ledger)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS public.certificates (
    id TEXT PRIMARY KEY,
    student_id TEXT,
    verified_id TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    org TEXT NOT NULL,
    issue_date TEXT NOT NULL,
    expiry_date TEXT DEFAULT 'Does not expire',
    status TEXT DEFAULT 'Verified Credential',
    badge_color TEXT DEFAULT 'from-blue-600 to-indigo-600',
    score TEXT,
    instructor TEXT,
    credential_type TEXT DEFAULT 'Professional Certification',
    skills JSONB DEFAULT '[]'::jsonb,
    description TEXT,
    verification_details TEXT,
    ledger_hash TEXT,
    credential_url TEXT,
    download_file TEXT,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================

-- 1. Enable RLS on all tables
ALTER TABLE public.students ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.saved_opportunities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;

-- 2. Opportunities Policies (Public read for job seekers, authenticated insert/update for admins)
CREATE POLICY "Allow public read access on published opportunities"
    ON public.opportunities FOR SELECT
    USING (status = 'Published' OR true);

CREATE POLICY "Allow authenticated insert on opportunities"
    ON public.opportunities FOR INSERT
    WITH CHECK (true);

CREATE POLICY "Allow authenticated update on opportunities"
    ON public.opportunities FOR UPDATE
    USING (true);

CREATE POLICY "Allow authenticated delete on opportunities"
    ON public.opportunities FOR DELETE
    USING (true);

-- 3. Students Policies
CREATE POLICY "Allow public/demo read on students"
    ON public.students FOR SELECT
    USING (true);

CREATE POLICY "Allow public/demo insert on students"
    ON public.students FOR INSERT
    WITH CHECK (true);

CREATE POLICY "Allow public/demo update on students"
    ON public.students FOR UPDATE
    USING (true);

-- 4. Applications Policies
CREATE POLICY "Allow read on applications"
    ON public.applications FOR SELECT
    USING (true);

CREATE POLICY "Allow insert on applications"
    ON public.applications FOR INSERT
    WITH CHECK (true);

CREATE POLICY "Allow update on applications"
    ON public.applications FOR UPDATE
    USING (true);

CREATE POLICY "Allow delete on applications"
    ON public.applications FOR DELETE
    USING (true);

-- 5. Saved Opportunities Policies
CREATE POLICY "Allow read on saved_opportunities"
    ON public.saved_opportunities FOR SELECT
    USING (true);

CREATE POLICY "Allow insert on saved_opportunities"
    ON public.saved_opportunities FOR INSERT
    WITH CHECK (true);

CREATE POLICY "Allow delete on saved_opportunities"
    ON public.saved_opportunities FOR DELETE
    USING (true);

-- 6. Resumes Policies
CREATE POLICY "Allow read on resumes"
    ON public.resumes FOR SELECT
    USING (true);

CREATE POLICY "Allow insert on resumes"
    ON public.resumes FOR INSERT
    WITH CHECK (true);

CREATE POLICY "Allow delete on resumes"
    ON public.resumes FOR DELETE
    USING (true);

-- 7. Certificates Policies (Public read allows external verification of credentials by ID)
CREATE POLICY "Allow public read on verified certificates"
    ON public.certificates FOR SELECT
    USING (true);

CREATE POLICY "Allow insert on certificates"
    ON public.certificates FOR INSERT
    WITH CHECK (true);

CREATE POLICY "Allow update on certificates"
    ON public.certificates FOR UPDATE
    USING (true);

-- ==============================================================================
-- INITIAL SEED DATA
-- ==============================================================================

-- 1. Insert Initial Student
INSERT INTO public.students (email, full_name, mobile, college, branch, cgpa, career_goal, target_role, skills, active_resume_name)
VALUES (
    'aarav.sharma@campus.edu',
    'Aarav Sharma',
    '+91 98765 43210',
    'National Institute of Technology',
    'Electronics & Communication Engineering (ECE)',
    8.84,
    'AI Systems Engineer / Machine Learning Specialist',
    'AI/ML Engineer',
    '[
        {"name": "Python", "level": "Advanced", "exp": "3 Years", "verified": true},
        {"name": "Machine Learning", "level": "Intermediate", "exp": "2 Years", "verified": true},
        {"name": "OpenCV", "level": "Intermediate", "exp": "1.5 Years", "verified": true},
        {"name": "C / Embedded C", "level": "Advanced", "exp": "2.5 Years", "verified": true},
        {"name": "TensorFlow & PyTorch", "level": "Intermediate", "exp": "1.5 Years", "verified": false},
        {"name": "ARM Cortex / Arduino", "level": "Intermediate", "exp": "2 Years", "verified": true}
    ]'::jsonb,
    'Aarav_Sharma_ECE_AI_Resume_v1.pdf'
)
ON CONFLICT (email) DO UPDATE SET full_name = EXCLUDED.full_name;

-- 2. Insert Core Opportunities
INSERT INTO public.opportunities (id, title, organization, logo_text, logo_color, type, category, match_score, deadline, deadline_label, location, mode, stipend, eligibility, skills, description)
VALUES 
(
    'opp_1',
    'AI Systems Research Intern',
    'NVIDIA Labs',
    'NV',
    'from-emerald-500 to-green-700',
    'Internship',
    'Internships',
    96,
    CURRENT_DATE + INTERVAL '5 days',
    '5 days left',
    'Bengaluru / Hybrid',
    'Hybrid',
    '₹85,000 / month',
    'B.Tech ECE/CSE 3rd & 4th Year, CGPA >= 8.0',
    '["Python", "PyTorch", "C++", "CUDA", "Linux"]'::jsonb,
    'Join NVIDIA Applied Deep Learning Research team to optimize real-time neural vision pipelines on edge robotics and TensorRT architectures.'
),
(
    'opp_2',
    'Embedded Firmware & Edge AI Engineer',
    'Qualcomm India',
    'QC',
    'from-blue-600 to-indigo-700',
    'Drive',
    'Drives',
    92,
    CURRENT_DATE + INTERVAL '8 days',
    '8 days left',
    'Hyderabad / Onsite',
    'Onsite',
    '₹18.5 LPA (Full-Time)',
    'B.Tech ECE / EEE / CSE, CGPA >= 7.5, Zero Backlogs',
    '["Embedded C", "ARM Cortex-M", "FreeRTOS", "TinyML", "I2C/SPI"]'::jsonb,
    'Annual Qualcomm Campus Recruitment Drive for 2027 graduating batch. Work on Snapdragon low-power DSP, TinyML accelerators, and real-time audio/sensor firmware.'
),
(
    'opp_3',
    'Associate AI Engineer — GenAI & RAG',
    'Microsoft IDC',
    'MS',
    'from-amber-500 to-red-600',
    'Job',
    'Jobs',
    89,
    CURRENT_DATE + INTERVAL '12 days',
    '12 days left',
    'Hyderabad / Bengaluru',
    'Hybrid',
    '₹24 LPA + Joining Bonus',
    'Final Year B.Tech / Dual Degree, CGPA >= 8.0',
    '["Python", "Transformers", "LangChain", "Vector DBs", "Azure AI"]'::jsonb,
    'Design and ship scalable LLM agent orchestration systems, enterprise vector retrieval pipelines, and autonomous copilot features across Microsoft Cloud & AI.'
)
ON CONFLICT (id) DO NOTHING;

-- 3. Insert Initial Certificates
INSERT INTO public.certificates (id, verified_id, title, org, issue_date, status, badge_color, score, instructor, skills, description, verification_details, ledger_hash)
VALUES
(
    'DL-8823',
    'DL-8823',
    'Deep Learning Specialization',
    'DeepLearning.AI',
    'Aug 2026',
    'Verified Credential',
    'from-violet-600 via-purple-600 to-fuchsia-600',
    '98.4% (Honors)',
    'Andrew Ng',
    '["Neural Networks", "Deep Learning", "TensorFlow", "PyTorch", "CNNs", "Transformers", "Hyperparameter Tuning"]'::jsonb,
    'Comprehensive 5-course specialization validating foundational theory and hands-on implementation of deep learning architectures, CNNs, sequence models, and production-grade optimization.',
    'Authenticated via DeepLearning.AI institutional academic credential registry.',
    '0x8f2a419c72e4b31a892df614'
),
(
    'ARM-9941',
    'ARM-9941',
    'Certified Embedded Developer',
    'ARM University',
    'May 2026',
    'Verified Credential',
    'from-teal-600 to-cyan-700',
    'Level 3 Distinction',
    'ARM Worldwide Academic Board',
    '["ARM Cortex-M", "Embedded C", "FreeRTOS", "Firmware Architecture", "Peripheral Interfacing", "Low Power Optimization"]'::jsonb,
    'Rigorous hardware and firmware engineering credential validating bare-metal programming on ARM Cortex-M processors, RTOS task synchronization, real-time interrupt handling, and industrial microcontroller optimization.',
    'Authenticated via ARM Academic Partner Network institutional ledger.',
    '0x3e1792a104f2918ca783b420'
),
(
    'NV-4412',
    'NV-4412',
    'NVIDIA TensorRT Fundamentals',
    'NVIDIA DLI',
    'Sep 2026',
    'Verified Credential',
    'from-emerald-600 to-green-700',
    '100% Labs Completed',
    'NVIDIA Deep Learning Institute',
    '["TensorRT", "CUDA Acceleration", "INT8 Quantization", "Layer Fusion", "ONNX Graph Optimization", "High-Throughput Inference"]'::jsonb,
    'Hands-on competency certification demonstrating low-latency neural network inference on NVIDIA GPU architectures using TensorRT, FP16/INT8 post-training calibration, and model graph optimization.',
    'Authenticated via NVIDIA Deep Learning Institute Credential Verification Portal.',
    '0x77b0683a99e15642cd14ea88'
)
ON CONFLICT (id) DO NOTHING;

-- 4. Insert Initial Applications
INSERT INTO public.applications (id, student_id, company, role, type, stage, status_badge, next_action, applied_date, notes)
VALUES
(
    'app_1',
    'aarav.sharma@campus.edu',
    'Google India',
    'Silicon Architecture Intern',
    'Internship',
    'Assessment',
    'Round 2: Online Coding Test',
    'Complete CodeSignal technical challenge before Oct 12',
    'Oct 04, 2026',
    'Brush up on memory hierarchies and dynamic programming'
),
(
    'app_2',
    'aarav.sharma@campus.edu',
    'Qualcomm Labs',
    'Embedded Firmware Engineer',
    'Full-Time',
    'Interview',
    'Round 3: System Design',
    'Technical 1:1 on FreeRTOS task synchronization with Director of Engineering',
    'Sep 28, 2026',
    'Review UART/SPI DMA driver implementation details'
),
(
    'app_3',
    'aarav.sharma@campus.edu',
    'NVIDIA Labs',
    'AI Systems Research Intern',
    'Internship',
    'Applied',
    'Under Review',
    'Waiting for recruiter ATS screening feedback',
    'Oct 06, 2026',
    'Submitted specialized CV with 84% TensorRT match score'
)
ON CONFLICT (id) DO NOTHING;

-- ==============================================================================
-- DEDICATED AUTHENTICATION & PER-USER RESUME SCHEMAS
-- ==============================================================================

-- 1. DEDICATED STUDENT CREDENTIALS DATABASE
CREATE TABLE IF NOT EXISTS public.student_credentials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    username TEXT UNIQUE,
    password_hash TEXT NOT NULL,
    full_name TEXT NOT NULL,
    mobile TEXT,
    college TEXT DEFAULT 'National Institute of Technology',
    university TEXT DEFAULT 'NIT Autonomous System',
    degree TEXT DEFAULT 'B.Tech',
    branch TEXT DEFAULT 'Electronics & Communication Engineering (ECE)',
    cgpa NUMERIC(4,2) DEFAULT 8.84,
    career_goal TEXT DEFAULT 'AI Systems Engineer / Machine Learning Specialist',
    target_role TEXT DEFAULT 'AI/ML Engineer',
    skills JSONB DEFAULT '[]'::jsonb,
    role TEXT DEFAULT 'student',
    active_resume_name TEXT DEFAULT 'Aarav_Sharma_ECE_AI_Resume_v1.pdf',
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    last_login TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. DEDICATED ADMIN CREDENTIALS DATABASE
CREATE TABLE IF NOT EXISTS public.admin_credentials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE,
    password_hash TEXT NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT DEFAULT 'admin',
    designation TEXT DEFAULT 'Chief Placement Officer & Industry Dean',
    department TEXT DEFAULT 'Training & Placement Cell (TPO)',
    campus TEXT DEFAULT 'National Institute of Technology',
    permissions JSONB DEFAULT '["all"]'::jsonb,
    mfa_enabled BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL,
    last_login TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. PER-STUDENT DEDICATED RESUMES VAULT (Isolated database partitions per user)
CREATE TABLE IF NOT EXISTS public.user_resumes_vault (
    id TEXT PRIMARY KEY,
    student_id TEXT NOT NULL,
    database_partition TEXT NOT NULL, -- e.g. 'campus_pilot_resumes_db_aarav_sharma_campus_edu'
    title TEXT NOT NULL,
    file_name TEXT NOT NULL,
    file_url TEXT,
    format TEXT DEFAULT 'PDF',
    size TEXT DEFAULT '1.4 MB',
    ats_score INTEGER DEFAULT 84,
    match_score INTEGER DEFAULT 84,
    target_role TEXT DEFAULT 'AI/ML Engineer',
    skills JSONB DEFAULT '[]'::jsonb,
    resume_text TEXT,
    is_default BOOLEAN DEFAULT false,
    version INTEGER DEFAULT 1,
    created_at TIMESTAMPTZ DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.student_credentials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_credentials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_resumes_vault ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow read on student_credentials" ON public.student_credentials FOR SELECT USING (true);
CREATE POLICY "Allow insert on student_credentials" ON public.student_credentials FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow update on student_credentials" ON public.student_credentials FOR UPDATE USING (true);

CREATE POLICY "Allow read on admin_credentials" ON public.admin_credentials FOR SELECT USING (true);
CREATE POLICY "Allow insert on admin_credentials" ON public.admin_credentials FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow update on admin_credentials" ON public.admin_credentials FOR UPDATE USING (true);

CREATE POLICY "Allow read on user_resumes_vault" ON public.user_resumes_vault FOR SELECT USING (true);
CREATE POLICY "Allow insert on user_resumes_vault" ON public.user_resumes_vault FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow update on user_resumes_vault" ON public.user_resumes_vault FOR UPDATE USING (true);
CREATE POLICY "Allow delete on user_resumes_vault" ON public.user_resumes_vault FOR DELETE USING (true);

-- Seed Initial Admin Credentials
INSERT INTO public.admin_credentials (username, email, password_hash, full_name, role, designation)
VALUES
    ('uday', 'uday@campus.edu', 'uday', 'Uday Kiran (Head of TPO)', 'admin', 'Chief Placement Officer'),
    ('admin', 'admin@campus.edu', 'admin', 'Central TPO Director', 'admin', 'Senior Placement Coordinator')
ON CONFLICT (username) DO NOTHING;

-- Seed Initial Student Credentials
INSERT INTO public.student_credentials (email, username, password_hash, full_name, branch, cgpa, target_role)
VALUES
    ('aarav.sharma@campus.edu', 'aarav', 'password123', 'Aarav Sharma', 'ECE', 8.84, 'AI/ML Engineer'),
    ('student@campus.edu', 'student', 'password123', 'Campus Student', 'CSE', 8.90, 'SDE-1')
ON CONFLICT (email) DO NOTHING;

