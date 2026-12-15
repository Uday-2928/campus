import React, { useState, useRef, useEffect } from 'react';
import {
  Sparkles, Lock, Mail, Eye, EyeOff, User, Phone,
  GraduationCap, Building, Award, CheckCircle2, ArrowRight,
  ArrowLeft, Upload, Shield, Bot, Check, FileText, Trash2, Loader2,
  Database, HardDrive, AlertCircle, CheckCircle
} from 'lucide-react';
import { studentProfile } from '../../data/mockData';
import {
  signInStudent,
  signUpStudent,
  upsertStudentProfile,
  fetchStudentProfile,
  isSupabaseActive
} from '../../services/supabaseService';
import {
  initStudentAuthDatabase,
  authenticateStudentInDb,
  registerStudentInDb,
  saveResumeToStudentDatabase,
  getStudentResumeDbKey,
  getStudentResumeDatabaseInfo
} from '../../services/authDatabase';

export function StudentAuth({ onLoginSuccess, onSwitchToAdmin, onBackToLanding }) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState('');
  const [regError, setRegError] = useState('');
  const [resumeDbNotification, setResumeDbNotification] = useState(null);

  // Initialize Student Credentials Database on Mount
  useEffect(() => {
    initStudentAuthDatabase();
  }, []);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Multi-step Registration State
  const [regStep, setRegStep] = useState(1);
  const [regData, setRegData] = useState({
    fullName: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    college: "",
    university: "",
    degree: "B.Tech",
    branch: "Electronics & Communication Engineering (ECE)",
    specialization: "",
    currentYear: "3rd Year",
    semester: "6th Semester",
    gradYear: "2027",
    cgpa: "",
    skills: ["Python", "Machine Learning", "C++", "OpenCV"],
    interests: ["Generative AI", "Edge Computing", "Robotics"],
    domains: ["AI/ML", "Embedded Systems", "Cloud"],
    roles: ["AI Systems Engineer", "Machine Learning Engineer"],
    locations: ["Hyderabad", "Bengaluru", "Remote"],
    careerGoal: "",
    resumeUploaded: false,
    resumeName: "",
    preferences: [
      "Campus placements",
      "Internships",
      "Jobs",
      "Hackathons",
      "Workshops",
      "Competitions",
      "Scholarships",
      "Research"
    ]
  });

  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzingResume, setIsAnalyzingResume] = useState(false);
  const [newSkillInput, setNewSkillInput] = useState('');
  const [resumePasteMode, setResumePasteMode] = useState('upload');
  const [pastedResumeText, setPastedResumeText] = useState('');

  const handleResumeFile = (file) => {
    if (!file) return;
    setIsAnalyzingResume(true);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = typeof e.target?.result === 'string' ? e.target.result : '';
      const resumeContent = text || `Candidate: ${regData.fullName}\nDegree: ${regData.degree} ${regData.branch}\nSkills: ${regData.skills.join(', ')}`;

      setRegData(prev => ({
        ...prev,
        resumeUploaded: true,
        resumeName: file.name,
        resumeText: resumeContent
      }));

      // Automatically create the student's separate Resume Database and save the resume into it!
      const saveRes = saveResumeToStudentDatabase(regData.email, {
        fileName: file.name,
        format: file.name.endsWith('.docx') ? 'DOCX' : file.name.endsWith('.doc') ? 'DOC' : file.name.endsWith('.txt') ? 'TXT' : 'PDF',
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
        resumeText: resumeContent,
        detectedSkills: regData.skills,
        atsScore: 85
      });

      if (saveRes.success) {
        setResumeDbNotification({
          dbKey: saveRes.databaseKey,
          dbName: saveRes.databaseName,
          fileName: file.name,
          message: saveRes.message
        });
      }

      setIsAnalyzingResume(false);
    };
    reader.onerror = () => {
      setRegData(prev => ({
        ...prev,
        resumeUploaded: true,
        resumeName: file.name
      }));
      setIsAnalyzingResume(false);
    };
    reader.readAsText(file);
  };

  const handleAddSkill = () => {
    if (newSkillInput.trim() && !regData.skills.includes(newSkillInput.trim())) {
      setRegData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkillInput.trim()]
      }));
      setNewSkillInput('');
    }
  };

  const handleRemoveSkill = (skillToRemove) => {
    setRegData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skillToRemove)
    }));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleResumeFile(e.dataTransfer.files[0]);
    }
  };

  const handleRemoveResume = (e) => {
    e.stopPropagation();
    setRegData(prev => ({
      ...prev,
      resumeUploaded: false,
      resumeName: ''
    }));
    setResumeDbNotification(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');

    // 1. Authenticate against the dedicated Student Credentials Database
    const dbAuth = authenticateStudentInDb(loginEmail, loginPassword);
    if (dbAuth.success && dbAuth.student) {
      // Ensure student's separate resume DB exists
      saveResumeToStudentDatabase(dbAuth.student.email, {
        fileName: dbAuth.student.activeResumeName || 'Student_Active_Resume.pdf',
        resumeText: dbAuth.student.resumeText || '',
        isDefault: true
      });
      onLoginSuccess(dbAuth.student);
      return;
    }

    // 2. Check Supabase if active
    if (isSupabaseActive()) {
      const { data, error } = await signInStudent(loginEmail, loginPassword);
      if (!error && data?.user) {
        const { data: profile } = await fetchStudentProfile(loginEmail);
        onLoginSuccess(profile || regData);
        return;
      }
    }

    setLoginError(dbAuth.error || 'Invalid student campus email or password.');
  };

  const nextStep = async () => {
    setRegError('');
    if (regStep === 1) {
      if (!regData.fullName.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(regData.email.trim())) {
        setRegError('Enter your name and a valid college email.');
        return;
      }
      if (!regData.password.trim() || regData.password !== regData.confirmPassword) {
        setRegError('Enter a password and make sure both entries match.');
        return;
      }
    }
    if (regStep < 5) {
      // If user pasted text on step 4, save it to their dedicated resume DB!
      if (regStep === 4 && pastedResumeText.trim() && !regData.resumeUploaded) {
        const pasteFileName = `${(regData.fullName || 'Student').replace(/\s+/g, '_')}_Pasted_Resume.txt`;
        const saveRes = saveResumeToStudentDatabase(regData.email, {
          fileName: pasteFileName,
          format: 'TXT',
          size: `${(pastedResumeText.length / 1024).toFixed(1)} KB`,
          resumeText: pastedResumeText,
          detectedSkills: regData.skills,
          atsScore: 84
        });
        setRegData(prev => ({
          ...prev,
          resumeUploaded: true,
          resumeName: pasteFileName,
          resumeText: pastedResumeText
        }));
        if (saveRes.success) {
          setResumeDbNotification({
            dbKey: saveRes.databaseKey,
            dbName: saveRes.databaseName,
            fileName: pasteFileName,
            message: saveRes.message
          });
        }
      }
      setRegStep(regStep + 1);
    } else {
      // Final Step: Register user into Student Credentials Database!
      const regResult = registerStudentInDb(regData);
      if (!regResult.success) {
        setRegError(regResult.error);
        return;
      }

      // Ensure resume is saved into student's separate resume database
      if (regData.resumeUploaded) {
        saveResumeToStudentDatabase(regData.email, {
          fileName: regData.resumeName,
          resumeText: regData.resumeText,
          detectedSkills: regData.skills,
          atsScore: 85
        });
      }

      if (isSupabaseActive()) {
        await signUpStudent(regData.email, regData.password, { fullName: regData.fullName });
        await upsertStudentProfile(regData);
      }
      onLoginSuccess(regResult.student || regData);
    }
  };

  const prevStep = () => {
    if (regStep > 1) setRegStep(regStep - 1);
  };

  const togglePreference = (pref) => {
    if (regData.preferences.includes(pref)) {
      setRegData({
        ...regData,
        preferences: regData.preferences.filter(p => p !== pref)
      });
    } else {
      setRegData({
        ...regData,
        preferences: [...regData.preferences, pref]
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-900">
      <div className="signin">
        <div className="signin-head">
          <button onClick={onBackToLanding}><ArrowLeft size={17}/> Back to home</button>
          <button onClick={onSwitchToAdmin}>Admin login</button>
        </div>
        <div className="signin-body">
          <div className="signin-brand">
            <div className="wordmark"><img src="/favicon.svg" width="36" alt=""/>Campus Pilot</div>
            <img src="/campus.svg" width="500" alt=""/>
          </div>
          <div className="signin-form">
          {/* Top Toggle Switch */}
          <div className="flex p-1 rounded-xl bg-slate-100 border border-slate-200 mb-8">
            <button
              onClick={() => { setIsRegistering(false); }}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors ${
                !isRegistering
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Student Login
            </button>
            <button
              onClick={() => { setIsRegistering(true); setRegStep(1); }}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-colors ${
                isRegistering
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Create Account
            </button>
          </div>

          {!isRegistering ? (
            /* --- LOGIN FORM --- */
            <div>
              <div className="mb-6">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-xl font-bold tracking-tight text-slate-950">Welcome back</h3>
                </div>
                <p className="text-sm text-slate-600">Sign in to your student workspace.</p>
              </div>

              {loginError && (
                <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2 animate-shake">
                  <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                  <span>{loginError}</span>
                </div>
              )}


              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">Campus Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder="Your college email"
                      required
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:bg-white focus:border-emerald-700"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-slate-700">Password</label>
                    <a href="#" className="text-xs text-emerald-800 hover:text-emerald-900 font-medium">Forgot password?</a>
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      required
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:outline-none focus:bg-white focus:border-emerald-700"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-2.5 text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="rounded text-emerald-800 focus:ring-emerald-700"
                    />
                    <span>Remember me</span>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2"
                >
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-slate-100 text-center">
                <button
                  onClick={onLoginSuccess}
                  className="w-full py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-medium text-xs flex items-center justify-center gap-2 transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z" />
                    <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5.1 3.7-8.8z" />
                    <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3 0-.8.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9z" />
                    <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z" />
                  </svg>
                  <span>Continue with College Google Account</span>
                </button>
              </div>
            </div>
          ) : (
            /* --- MULTI-STEP REGISTRATION --- */
            <div>
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-2">
                  <span>Step {regStep} of 5</span>
                  <span className="text-emerald-800 font-bold">
                    Profile Completion: {regStep === 5 ? '100%' : `${regStep * 20}%`}
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full bg-emerald-800 transition-all duration-300"
                    style={{ width: `${(regStep / 5) * 100}%` }}
                  />
                </div>
              </div>

              {regStep === 1 && (
                <div className="space-y-3">
                  <h4 className="text-base font-bold text-slate-900">Step 1 — Basic Information</h4>
                  <div>
                    <label className="text-[11px] text-slate-600 font-bold block mb-1">Full Name</label>
                    <input type="text" value={regData.fullName} onChange={e => setRegData({...regData, fullName: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900" />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-600 font-bold block mb-1">College Email</label>
                    <input type="email" value={regData.email} onChange={e => setRegData({...regData, email: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900" />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-600 font-bold block mb-1">Mobile Number</label>
                    <input type="tel" value={regData.mobile} onChange={e => setRegData({...regData, mobile: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900" />
                  </div>
                  {['password', 'confirmPassword'].map(field => (
                    <label key={field} className="block text-sm font-medium">
                      {field === 'password' ? 'Password' : 'Confirm password'}
                      <input type="password" autoComplete="new-password" required
                        value={regData[field]} onChange={e => setRegData({...regData, [field]: e.target.value})}
                        className="mt-1 w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200" />
                    </label>
                  ))}
                  {regError && <p role="alert" className="text-sm text-rose-700">{regError}</p>}
                </div>
              )}

              {regStep === 2 && (
                <div className="space-y-3">
                  <h4 className="text-base font-bold text-slate-900">Step 2 — Academic Information</h4>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] text-slate-600 font-bold block mb-1">College</label>
                      <input type="text" value={regData.college} onChange={e => setRegData({...regData, college: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900" />
                    </div>
                    <div>
                      <label className="text-[11px] text-slate-600 font-bold block mb-1">Degree</label>
                      <input type="text" value={regData.degree} onChange={e => setRegData({...regData, degree: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] text-slate-600 font-bold block mb-1">Branch</label>
                      <input type="text" value={regData.branch} onChange={e => setRegData({...regData, branch: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900" />
                    </div>
                    <div>
                      <label className="text-[11px] text-slate-600 font-bold block mb-1">CGPA</label>
                      <input type="text" value={regData.cgpa} onChange={e => setRegData({...regData, cgpa: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 font-semibold" />
                    </div>
                  </div>
                </div>
              )}

              {regStep === 3 && (
                <div className="space-y-3">
                  <h4 className="text-base font-bold text-slate-900">Step 3 — Career Profile</h4>
                  <div>
                    <label className="text-[11px] text-slate-600 font-bold block mb-1">Target Role & Goal</label>
                    <input type="text" value={regData.careerGoal} onChange={e => setRegData({...regData, careerGoal: e.target.value})} className="w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900" />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-600 font-bold block mb-1">Add / Customize Skills</label>
                    <div className="flex gap-2 mb-2">
                      <input
                        type="text"
                        placeholder="e.g. React, Docker, Python..."
                        value={newSkillInput}
                        onChange={e => setNewSkillInput(e.target.value)}
                        onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); handleAddSkill(); }}}
                        className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-emerald-700"
                      />
                      <button
                        type="button"
                        onClick={handleAddSkill}
                        className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs shadow-xs transition-colors"
                      >
                        Add Skill
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5 p-2 rounded-xl bg-slate-50 border border-slate-200 min-h-[42px]">
                      {regData.skills.map((s, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 border border-slate-200 text-xs font-medium flex items-center gap-1.5">
                          <span>{s}</span>
                          <button type="button" onClick={() => handleRemoveSkill(s)} className="text-slate-400 hover:text-rose-600 font-bold ml-0.5" title="Remove skill">×</button>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {regStep === 4 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-base font-bold text-slate-900">Step 4 — Upload Resume</h4>
                    <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl text-[11px] font-semibold">
                      <button
                        type="button"
                        onClick={() => setResumePasteMode('upload')}
                        className={`px-2.5 py-1 rounded-lg transition-colors ${
                          resumePasteMode === 'upload' ? 'bg-white text-emerald-900 font-semibold shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        File Upload
                      </button>
                      <button
                        type="button"
                        onClick={() => setResumePasteMode('paste')}
                        className={`px-2.5 py-1 rounded-lg transition-colors ${
                          resumePasteMode === 'paste' ? 'bg-white text-emerald-900 font-semibold shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        Paste Text
                      </button>
                    </div>
                  </div>

                  {/* Hidden file input */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.doc,.docx,.txt"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        handleResumeFile(e.target.files[0]);
                      }
                    }}
                    className="hidden"
                  />

                  {resumePasteMode === 'paste' ? (
                    <div className="space-y-2">
                      <textarea
                        rows={7}
                        placeholder="Paste your resume text, candidate summary, projects, and work history here..."
                        value={pastedResumeText}
                        onChange={e => {
                          const val = e.target.value;
                          setPastedResumeText(val);
                          setRegData(prev => ({
                            ...prev,
                            resumeUploaded: val.trim().length > 0,
                            resumeName: `${prev.fullName ? prev.fullName.replace(/\s+/g, '_') : 'Candidate'}_Pasted_Resume.txt`,
                            resumeText: val
                          }));
                        }}
                        className="w-full p-3 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 font-mono focus:outline-none focus:border-emerald-700"
                      />
                      <div className="flex items-center justify-between text-[11px] text-slate-500">
                        <span>{pastedResumeText.trim().length > 0 ? `✓ ${pastedResumeText.trim().length} characters recorded` : 'Paste your resume content above'}</span>
                        <span className="font-semibold text-emerald-800">AI ATS ready</span>
                      </div>
                    </div>
                  ) : (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={handleDrop}
                      className={`p-8 border-2 border-dashed rounded-2xl text-center cursor-pointer transition-colors ${
                        isDragging
                          ? 'border-emerald-600 bg-emerald-50'
                          : 'border-slate-300 bg-slate-50/70 hover:bg-slate-100 hover:border-slate-400'
                      }`}
                    >
                      {isAnalyzingResume ? (
                        <div className="py-2 space-y-2">
                          <Loader2 className="w-8 h-8 text-emerald-800 animate-spin mx-auto" />
                          <div className="font-semibold text-slate-900 text-xs">Analyzing Resume with AI Engine...</div>
                          <div className="text-[11px] text-emerald-800">Extracting skills, CGPA & ATS readiness</div>
                        </div>
                      ) : (
                        <>
                          <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                          <div className="font-semibold text-slate-800 text-xs mb-1">
                            Drag & Drop Resume (PDF, DOC, DOCX, TXT)
                          </div>
                          <div className="text-[11px] text-slate-500 mb-2">Max 5MB file size</div>

                          {regData.resumeUploaded ? (
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-emerald-300 rounded-xl text-emerald-800 text-xs font-semibold shadow-xs">
                              <FileText className="w-3.5 h-3.5 text-emerald-800" />
                              <span>{regData.resumeName} (Analyzed)</span>
                              <button
                                type="button"
                                onClick={handleRemoveResume}
                                className="p-1 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition-colors ml-1"
                                title="Remove file"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                              className="mt-1 px-3.5 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs transition-colors shadow-xs"
                            >
                              Browse Computer
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  )}

                  {regData.resumeUploaded && (
                    <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs space-y-1.5 animate-fadeIn">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-emerald-900 flex items-center gap-1.5">
                          <HardDrive className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Dedicated Student Resume DB Initialized</span>
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                          Isolated Partition
                        </span>
                      </div>
                      <div className="text-[11px] text-emerald-800">
                        Database Key: <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-emerald-200">{getStudentResumeDbKey(regData.email)}</code>
                      </div>
                      <div className="text-[10px] text-emerald-700 flex items-center gap-1">
                        <CheckCircle className="w-3 h-3 text-emerald-600" />
                        <span>Resume "{regData.resumeName}" stored in dedicated database for {regData.fullName || 'student'}.</span>
                      </div>
                    </div>
                  )}

                  {regData.resumeUploaded && resumePasteMode === 'upload' && (
                    <div className="text-center">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="text-[11px] font-semibold text-emerald-800 hover:text-emerald-950 hover:underline"
                      >
                        Upload a different resume file
                      </button>
                    </div>
                  )}
                </div>
              )}

              {regStep === 5 && (
                <div className="space-y-3">
                  <h4 className="text-base font-bold text-slate-900">Step 5 — Opportunity Preferences</h4>

                  {regError && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                      <span>{regError}</span>
                    </div>
                  )}
                  <div className="grid grid-cols-2 gap-2">
                    {["Campus placements", "Internships", "Jobs", "Hackathons", "Workshops", "Competitions", "Scholarships", "Research"].map((pref) => (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => togglePreference(pref)}
                        className={`p-2 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition-colors ${
                          regData.preferences.includes(pref) ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span>{pref}</span>
                        {regData.preferences.includes(pref) && <Check className="w-3.5 h-3.5 text-emerald-800" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
                {regStep > 1 ? (
                  <button onClick={prevStep} className="px-4 py-2 rounded-xl bg-white text-slate-700 text-xs font-semibold border border-slate-200 hover:bg-slate-50 transition-colors">
                    Previous
                  </button>
                ) : <div />}

                <button onClick={nextStep} className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs transition-colors shadow-xs">
                  <span>{regStep === 5 ? "Enter My Career Dashboard" : "Continue"}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
    </div>
  );
}
