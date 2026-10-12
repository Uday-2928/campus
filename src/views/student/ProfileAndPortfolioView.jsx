import React, { useState, useEffect } from 'react';
import {
  User, GraduationCap, Cpu, Heart, Target, FileText,
  Globe, Award, Trophy, FolderGit2, Plus, Edit3,
  ExternalLink, CheckCircle2, Sparkles, Check, Share2, Upload, Trash2, ArrowRight,
  Flame, Lock, Star, Code2, Bot, FileCheck, Database, HardDrive, ShieldCheck
} from 'lucide-react';
import { studentProfile, certificatesData, gamificationData } from '../../data/mockData';
import { CertificateDetailsModal } from '../../components/common/CertificateDetailsModal';
import {
  upsertStudentProfile,
  insertResume,
  deleteResume
} from '../../services/supabaseService';
import {
  initStudentResumeDatabase,
  saveResumeToStudentDatabase,
  getResumesFromStudentDatabase,
  deleteResumeFromStudentDatabase,
  setActiveResumeInStudentDatabase,
  getStudentResumeDatabaseInfo,
  getStudentResumeDbKey
} from '../../services/authDatabase';

export function ProfileAndPortfolioView({ 
  defaultTab = 'profile',
  currentStudent = studentProfile,
  onUpdateStudent,
  onNavigateToGamification
}) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(currentStudent);
  const [achievementFilter, setAchievementFilter] = useState('all');
  const [copiedAchievement, setCopiedAchievement] = useState(null);

  // Certificate Modal State
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);

  const handleOpenCertificate = (cert) => {
    setSelectedCertificate(cert);
    setIsCertModalOpen(true);
  };

  useEffect(() => {
    if (defaultTab) {
      setActiveTab(defaultTab);
    }
  }, [defaultTab]);

  useEffect(() => {
    if (currentStudent) {
      setProfile(currentStudent);
    }
  }, [currentStudent]);

  // Sync and load from user's isolated Personal Resume Database
  useEffect(() => {
    if (profile?.email) {
      initStudentResumeDatabase(profile.email, profile.resumes);
      const dbResumes = getResumesFromStudentDatabase(profile.email);
      if (dbResumes && dbResumes.length > 0) {
        setProfile(prev => ({
          ...prev,
          resumes: dbResumes
        }));
      }
    }
  }, [profile?.email]);

  const initials = (profile?.name || 'Aarav Sharma')
    .split(' ')
    .filter(Boolean)
    .map(w => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const handleSaveProfile = () => {
    setIsEditing(false);
    if (onUpdateStudent) {
      onUpdateStudent(profile);
    }
    upsertStudentProfile(profile);
  };

  const handleResumeUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const sizeStr = `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
    const formatStr = file.name.endsWith('.docx') ? 'DOCX' : file.name.endsWith('.doc') ? 'DOC' : file.name.endsWith('.txt') ? 'TXT' : 'PDF';

    const reader = new FileReader();
    reader.onload = (event) => {
      const text = typeof event.target?.result === 'string' ? event.target.result : '';

      // Save into this student's separate resume database!
      const saveRes = saveResumeToStudentDatabase(profile.email, {
        fileName: file.name,
        format: formatStr,
        size: sizeStr,
        resumeText: text,
        atsScore: 88,
        matchScore: 88,
        isDefault: true
      });

      const updatedResumes = getResumesFromStudentDatabase(profile.email);
      const updatedProfile = {
        ...profile,
        resumes: updatedResumes,
        activeResumeName: file.name
      };

      setProfile(updatedProfile);
      if (onUpdateStudent) {
        onUpdateStudent(updatedProfile);
      }

      insertResume({
        id: saveRes.resume?.id || `res_${Date.now()}`,
        student_id: profile.email,
        title: file.name,
        is_default: true,
        match_score: 88,
        format: formatStr,
        size: sizeStr
      });
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header & Tabs */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 uppercase tracking-wider mb-1">
            <User className="w-4 h-4 text-emerald-700" />
            <span>Student Career Capital</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">Profile, Assets & Portfolio</h1>
          <p className="text-xs text-slate-600 mt-1">
            Manage your verified academic records, multi-track resumes, project repositories, and credentials.
          </p>
        </div>

        <div className="flex p-1 rounded-xl bg-slate-100 border border-slate-200 overflow-x-auto no-scrollbar">
          {[
            { id: 'profile', label: 'My Profile' },
            { id: 'resumes', label: 'My Resumes' },
            { id: 'projects', label: 'Projects' },
            { id: 'certificates', label: 'Certificates' },
            { id: 'achievements', label: 'Achievements' },
            { id: 'portfolio', label: 'Generate Portfolio' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                activeTab === t.id
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: MY PROFILE */}
      {activeTab === 'profile' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center text-white font-bold text-xl shadow-xs">
                  {initials}
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-950">{profile.name}</h2>
                  <p className="text-xs text-slate-500">{profile.email} • {profile.mobile}</p>
                  <p className="text-xs text-emerald-800 font-semibold mt-0.5">{profile.college} ({profile.branch})</p>
                </div>
              </div>
              <button
                onClick={isEditing ? handleSaveProfile : () => setIsEditing(true)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all flex items-center gap-1.5 ${
                  isEditing 
                    ? 'bg-blue-600 text-white border-blue-700 shadow-sm'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800 border-slate-200'
                }`}
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>{isEditing ? "Save Changes" : "Edit Profile"}</span>
              </button>
            </div>

            {isEditing ? (
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 animate-fadeIn">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Edit Candidate Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="font-bold text-slate-600 block mb-1">Full Name</label>
                    <input 
                      type="text" 
                      value={profile.name} 
                      onChange={e => setProfile({ ...profile, name: e.target.value })} 
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 font-semibold"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-600 block mb-1">Campus Email</label>
                    <input 
                      type="email" 
                      value={profile.email} 
                      onChange={e => setProfile({ ...profile, email: e.target.value })} 
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-600 block mb-1">College / University</label>
                    <input 
                      type="text" 
                      value={profile.college} 
                      onChange={e => setProfile({ ...profile, college: e.target.value })} 
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-600 block mb-1">Degree & Branch</label>
                    <input 
                      type="text" 
                      value={profile.branch} 
                      onChange={e => setProfile({ ...profile, branch: e.target.value })} 
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-600 block mb-1">Cumulative CGPA</label>
                    <input 
                      type="text" 
                      value={profile.cgpa} 
                      onChange={e => setProfile({ ...profile, cgpa: e.target.value })} 
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-blue-600 font-bold"
                    />
                  </div>
                  <div>
                    <label className="font-bold text-slate-600 block mb-1">Target Career Role</label>
                    <input 
                      type="text" 
                      value={profile.targetRole || profile.careerGoal} 
                      onChange={e => setProfile({ ...profile, targetRole: e.target.value, careerGoal: e.target.value })} 
                      className="w-full px-3 py-2 rounded-xl bg-white border border-slate-300 text-slate-900 font-semibold"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-[11px] text-slate-500 font-semibold block mb-1">Degree & Branch</span>
                  <div className="text-xs font-bold text-slate-900">{profile.degree} - {profile.branch}</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-[11px] text-slate-500 font-semibold block mb-1">Cumulative CGPA</span>
                  <div className="text-sm font-black text-blue-700">{profile.cgpa} / 10.0 (First Class Honors)</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <span className="text-[11px] text-slate-500 font-semibold block mb-1">Batch & Year</span>
                  <div className="text-xs font-bold text-slate-900">{profile.currentYear} (Passing {profile.gradYear})</div>
                </div>
              </div>
            )}

            <div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">
                Skills & Proficiency Matrix
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                {profile.skills?.map((s, idx) => {
                  const skillName = typeof s === 'string' ? s : s.name;
                  const skillLevel = typeof s === 'string' ? 'Proficient' : s.level || 'Intermediate';
                  const skillExp = typeof s === 'string' ? '1+ yrs' : s.exp || '1 Year';
                  return (
                    <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-bold text-xs text-slate-900">{skillName}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-blue-100 text-blue-700 font-bold">{skillLevel}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 font-medium">Experience: {skillExp}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MY RESUMES */}
      {activeTab === 'resumes' && (
        <div className="space-y-4">
          {/* Isolated Student Resume Database Status Banner */}
          <div className="p-4 rounded-2xl bg-emerald-50/80 border border-emerald-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-800 text-white flex items-center justify-center shrink-0">
                <HardDrive className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-emerald-950 text-sm">Personal Resume Database</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-200/80 text-emerald-900 text-[10px] font-bold">
                    Dedicated Store
                  </span>
                </div>
                <div className="text-slate-600 text-[11px] mt-0.5">
                  Database: <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-emerald-300 text-emerald-900 font-semibold">{getStudentResumeDbKey(profile.email)}</code>
                  <span className="ml-2 font-medium">({profile.resumes?.length || 0} resume files stored)</span>
                </div>
              </div>
            </div>

            <div className="text-[11px] text-emerald-800 font-medium bg-white/80 px-3 py-1.5 rounded-xl border border-emerald-200 flex items-center gap-1.5 self-start sm:self-auto">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Isolated Per-User Data Partition</span>
            </div>
          </div>

          {/* Prominent Upload Resume Card */}
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-950">Upload Your Resume (PDF, DOCX)</h4>
                <p className="text-xs text-slate-600">Select any resume file to store in your private resume database and analyze ATS readiness.</p>
              </div>
            </div>

            <label className="cursor-pointer px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold shadow-xs transition-colors flex items-center gap-2">
              <Upload className="w-4 h-4" />
              <span>Choose Resume File</span>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={handleResumeUpload}
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {profile.resumes?.map((res) => (
              <div key={res.id} className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-900">{res.title}</h4>
                    <span className="text-xs text-slate-500">{res.format} • {res.size} • {res.date}</span>
                  </div>
                  {res.isDefault && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-700 border border-blue-200">
                      Active
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-xs py-2 border-y border-slate-100">
                  <span className="text-slate-500 font-medium">ATS Match Score</span>
                  <span className="font-black text-emerald-600">{res.matchScore}%</span>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => {
                      setActiveResumeInStudentDatabase(profile.email, res.id);
                      const updated = (profile.resumes || []).map(r => ({ ...r, isDefault: r.id === res.id }));
                      const newP = { ...profile, resumes: updated, activeResumeName: res.title };
                      setProfile(newP);
                      if (onUpdateStudent) onUpdateStudent(newP);
                    }}
                    className="flex-1 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                  >
                    Set Active
                  </button>
                  <button className="flex-1 py-1.5 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold">
                    Analyzed
                  </button>
                  <button
                    onClick={() => {
                      deleteResumeFromStudentDatabase(profile.email, res.id);
                      const updated = (profile.resumes || []).filter(r => r.id !== res.id);
                      const newP = { ...profile, resumes: updated };
                      setProfile(newP);
                      if (onUpdateStudent) onUpdateStudent(newP);
                      deleteResume(res.id);
                    }}
                    title="Delete Resume from Personal Database"
                    className="p-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-400 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: PROJECTS */}
      {activeTab === 'projects' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
            <h4 className="font-extrabold text-sm text-slate-900">Autonomous Edge Drone Vision Pipeline</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              YOLOv8 & TensorRT quantization deployment on NVIDIA Jetson Nano for autonomous flight path obstacle avoidance at 42 FPS.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["Python", "OpenCV", "TensorRT", "Jetson", "C++"].map((t, i) => (
                <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 font-semibold">{t}</span>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2">
            <h4 className="font-extrabold text-sm text-slate-900">Embedded IoT ECG Telemetry System</h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              Ultra low-power biosignal capture system on ARM Cortex-M4 with Bluetooth Low Energy streaming to web dashboard.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["Embedded C", "FreeRTOS", "BLE", "KiCad", "ARM"].map((t, i) => (
                <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 font-semibold">{t}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: CERTIFICATES */}
      {activeTab === 'certificates' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-1">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Verified Professional Credentials</h3>
              <p className="text-xs text-slate-500">Click any certificate card below to view detailed curriculum, competencies, and official verification.</p>
            </div>
            <span className="text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-xl">
              {(profile.certificates || certificatesData).length} Verified Credentials
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(profile.certificates || certificatesData).map((cert, idx) => (
              <div 
                key={cert.id || idx}
                role="button"
                tabIndex={0}
                aria-label={`View certificate details for ${cert.title}`}
                onClick={() => handleOpenCertificate(cert)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenCertificate(cert);
                  }
                }}
                className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-400 hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer space-y-3 group text-left focus:outline-none focus:ring-2 focus:ring-blue-500/40 relative overflow-hidden"
              >
                {/* Subtle top indicator bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${cert.badgeColor || 'from-blue-600 to-indigo-600'} opacity-80 group-hover:opacity-100 transition-opacity`} />
                
                <div className="flex items-start justify-between">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${cert.badgeColor || 'from-blue-600 to-indigo-600'} flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform`}>
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-slate-400 group-hover:text-blue-600 flex items-center gap-1 transition-colors">
                    <span>View Details</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>

                <div>
                  <h4 className="font-bold text-xs text-slate-900 group-hover:text-blue-600 transition-colors leading-snug">
                    {cert.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">{cert.org} • Issued {cert.date}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px]">
                  <span className="text-emerald-600 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>Verified ID: #{cert.verifiedId || cert.id}</span>
                  </span>
                  <span className="text-slate-400 font-medium">Click to open</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: ACHIEVEMENTS & MILESTONES */}
      {activeTab === 'achievements' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Header & Badges Summary */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 uppercase tracking-wider mb-1">
                <Trophy className="w-4 h-4 text-emerald-700" />
                <span>Verified Career Milestones & Badges</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">Student Achievements & Honors</h2>
              <p className="text-xs text-slate-600 mt-1">
                Milestones unlocked during campus drives, coding challenges, resume analyses, and mock interviews.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>5 of 7 Unlocked (71%)</span>
              </span>
              {onNavigateToGamification && (
                <button
                  onClick={onNavigateToGamification}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs shadow-xs flex items-center gap-1.5 transition-colors"
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>Streak Hub</span>
                </button>
              )}
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center justify-center shrink-0">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold block">Total Career XP</span>
                <span className="text-xl font-bold text-slate-950">{gamificationData.totalXp} XP</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-700 border border-slate-200 flex items-center justify-center shrink-0">
                <Star className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold block">Current Standing</span>
                <span className="text-xl font-bold text-slate-950">Level {gamificationData.level} • {gamificationData.levelTitle}</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center shrink-0">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold block">Prep Streak</span>
                <span className="text-xl font-bold text-slate-950">{gamificationData.streakDays} Days Consecutive 🔥</span>
              </div>
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200">
              {[
                { id: 'all', label: 'All Achievements' },
                { id: 'unlocked', label: 'Unlocked' },
                { id: 'locked', label: 'In Progress' }
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setAchievementFilter(f.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    achievementFilter === f.id
                      ? 'bg-emerald-800 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {copiedAchievement && (
              <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-xl animate-fadeIn">
                Achievement credential copied to clipboard!
              </span>
            )}
          </div>

          {/* Achievements Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {gamificationData.achievements
              .filter(ach => {
                if (achievementFilter === 'unlocked') return ach.unlocked;
                if (achievementFilter === 'locked') return !ach.unlocked;
                return true;
              })
              .map(ach => {
                const isUnlocked = ach.unlocked;
                const renderIcon = () => {
                  if (!isUnlocked) return <Lock className="w-5 h-5 text-slate-400" />;
                  switch (ach.icon) {
                    case 'Flame': return <Flame className="w-5 h-5 text-amber-600" />;
                    case 'FileCheck': return <FileCheck className="w-5 h-5 text-emerald-700" />;
                    case 'Code2': return <Code2 className="w-5 h-5 text-indigo-700" />;
                    case 'GraduationCap': return <GraduationCap className="w-5 h-5 text-blue-700" />;
                    case 'Bot': return <Bot className="w-5 h-5 text-purple-700" />;
                    case 'Trophy': return <Trophy className="w-5 h-5 text-amber-600" />;
                    case 'Award': return <Award className="w-5 h-5 text-emerald-700" />;
                    default: return <Sparkles className="w-5 h-5 text-emerald-700" />;
                  }
                };

                const getRarityBadge = () => {
                  switch (ach.rarity) {
                    case 'Legendary': return 'bg-amber-50 text-amber-800 border-amber-200';
                    case 'Mythic': return 'bg-rose-50 text-rose-800 border-rose-200';
                    case 'Epic': return 'bg-purple-50 text-purple-800 border-purple-200';
                    case 'Rare': return 'bg-emerald-50 text-emerald-800 border-emerald-200';
                    default: return 'bg-slate-100 text-slate-700 border-slate-200';
                  }
                };

                return (
                  <article
                    key={ach.id}
                    className={`p-5 rounded-2xl border transition-colors flex flex-col justify-between ${
                      isUnlocked
                        ? 'bg-white border-slate-200 shadow-xs hover:border-slate-300'
                        : 'bg-slate-50/70 border-slate-200 opacity-60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold border ${
                          isUnlocked
                            ? 'bg-slate-50 border-slate-200 text-slate-900 shadow-xs'
                            : 'bg-slate-100 border-slate-200 text-slate-400'
                        }`}>
                          {renderIcon()}
                        </div>

                        <div className="flex items-center gap-1.5">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border ${getRarityBadge()}`}>
                            {ach.rarity}
                          </span>
                          <span className="font-bold text-slate-700 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-200 text-xs">
                            +{ach.xp} XP
                          </span>
                        </div>
                      </div>

                      <h4 className="font-bold text-xs text-slate-950 mb-1 leading-snug">{ach.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed font-medium mb-3">{ach.desc}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                      {isUnlocked ? (
                        <>
                          <span className="text-[11px] font-bold text-emerald-800 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                            <span>Unlocked {ach.date}</span>
                          </span>
                          <button
                            onClick={() => {
                              try {
                                if (navigator?.clipboard?.writeText) {
                                  navigator.clipboard.writeText(`🏆 ${ach.title} — ${ach.desc} (+${ach.xp} XP)`).catch(() => {});
                                }
                              } catch (e) {}
                              setCopiedAchievement(ach.id);
                              setTimeout(() => setCopiedAchievement(null), 2500);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-semibold text-[11px] flex items-center gap-1 transition-colors"
                            title="Share Achievement"
                          >
                            <Share2 className="w-3 h-3 text-emerald-700" />
                            <span>{copiedAchievement === ach.id ? 'Copied' : 'Share'}</span>
                          </button>
                        </>
                      ) : (
                        <div className="w-full flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                          <span>Progress: {ach.progress || "Locked"}</span>
                          <span className="flex items-center gap-1 text-slate-400">
                            <Lock className="w-3 h-3" />
                            <span>Locked</span>
                          </span>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
          </div>
        </div>
      )}

      {/* TAB 6: PORTFOLIO */}
      {activeTab === 'portfolio' && (
        <div className="p-8 rounded-2xl bg-white border border-slate-200 text-center space-y-4 shadow-xs">
          <Sparkles className="w-8 h-8 text-emerald-800 mx-auto" />
          <h2 className="text-xl font-bold tracking-tight text-slate-950">AI Instant Portfolio Generator</h2>
          <p className="text-xs text-slate-600 max-w-lg mx-auto leading-relaxed">
            Generate an executive-ready, public-facing portfolio website compiling your verified CGPA, code repositories, ATS resume, and project demos.
          </p>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 inline-block text-xs font-mono text-emerald-800 shadow-xs">
            https://campus-agent.ai/portfolio/{profile.name ? profile.name.toLowerCase().replace(/\s+/g, '-') : 'candidate'}-{profile.branch ? profile.branch.toLowerCase().replace(/[^a-z0-9]/g, '') : 'eng'}
          </div>
          <div className="pt-2">
            <button className="px-6 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs shadow-xs transition-colors">
              Publish & Share Portfolio
            </button>
          </div>
        </div>
      )}

      {/* Certificate Details Modal Popup */}
      <CertificateDetailsModal
        certificate={selectedCertificate}
        isOpen={isCertModalOpen}
        onClose={() => setIsCertModalOpen(false)}
      />
    </div>
  );
}
