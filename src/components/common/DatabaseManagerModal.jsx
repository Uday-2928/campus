import React, { useState, useEffect } from 'react';
import {
  Database, HardDrive, Shield, Users, FileText, CheckCircle2,
  X, RefreshCw, Key, ChevronRight, Lock, Check, Sparkles, AlertCircle
} from 'lucide-react';
import {
  getStudentDatabaseInfo,
  getAllStudentsFromDb,
  getAdminDatabaseInfo,
  getAllAdminsFromDb,
  getStudentResumeDatabaseInfo,
  getResumesFromStudentDatabase,
  getAllRegisteredResumeDatabases,
  getSystemDatabasesOverview
} from '../../services/authDatabase';

export function DatabaseManagerModal({ isOpen, onClose, currentStudentEmail = 'aarav.sharma@campus.edu' }) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'student_db' | 'admin_db' | 'resumes_db'
  const [overview, setOverview] = useState(null);
  const [students, setStudents] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [resumes, setResumes] = useState([]);
  const [allResumeDbs, setAllResumeDbs] = useState([]);
  const [selectedStudentEmail, setSelectedStudentEmail] = useState(currentStudentEmail);

  const refreshData = () => {
    const ov = getSystemDatabasesOverview(selectedStudentEmail);
    setOverview(ov);
    setStudents(getAllStudentsFromDb());
    setAdmins(getAllAdminsFromDb());
    setResumes(getResumesFromStudentDatabase(selectedStudentEmail));
    setAllResumeDbs(getAllRegisteredResumeDatabases());
  };

  useEffect(() => {
    if (isOpen) {
      setSelectedStudentEmail(currentStudentEmail);
      refreshData();
    }
  }, [isOpen, currentStudentEmail]);

  useEffect(() => {
    if (isOpen) {
      setResumes(getResumesFromStudentDatabase(selectedStudentEmail));
      setOverview(getSystemDatabasesOverview(selectedStudentEmail));
    }
  }, [selectedStudentEmail]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn font-sans">
      <div className="w-full max-w-4xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">

        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-800 text-white flex items-center justify-center shadow-xs">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base text-slate-950">Campus Pilot Database Engine</h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold border border-emerald-200">
                  3 Isolated Databases Active
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Independent stores for Student Credentials, Admin Credentials & Per-User Resumes
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={refreshData}
              className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
              title="Refresh Data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-rose-600 transition-colors"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 pt-3 border-b border-slate-200 bg-white flex gap-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'overview', label: 'Architecture Overview', icon: Database },
            { id: 'student_db', label: `Student Credentials DB (${students.length})`, icon: Users },
            { id: 'admin_db', label: `Admin Credentials DB (${admins.length})`, icon: Shield },
            { id: 'resumes_db', label: `Dedicated Resume DBs (${allResumeDbs.length || 1})`, icon: HardDrive },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3 px-3 text-xs font-bold border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
                  isActive
                    ? 'border-emerald-700 text-emerald-800'
                    : 'border-transparent text-slate-500 hover:text-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-[#faf9f6]">

          {/* TAB 1: ARCHITECTURE OVERVIEW */}
          {activeTab === 'overview' && overview && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* DB 1: Student Credentials */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                      Store 1
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-blue-600" />
                      <span>Student Credentials DB</span>
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">Dedicated auth store for student logins and profiles.</p>
                  </div>
                  <div className="pt-2 border-t border-slate-100 text-xs space-y-1">
                    <div className="flex justify-between text-slate-600">
                      <span>Store Key:</span>
                      <code className="font-mono text-[11px] text-slate-800">{overview.studentCredentialsDb?.databaseKey}</code>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Total Students:</span>
                      <span className="font-bold text-slate-900">{overview.studentCredentialsDb?.totalStudents}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Isolation:</span>
                      <span className="font-semibold text-emerald-600">Dedicated Table</span>
                    </div>
                  </div>
                </div>

                {/* DB 2: Admin Credentials */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">
                      Store 2
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                      <Shield className="w-4 h-4 text-purple-600" />
                      <span>Admin Credentials DB</span>
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">Dedicated store for TPO placement officers & command access.</p>
                  </div>
                  <div className="pt-2 border-t border-slate-100 text-xs space-y-1">
                    <div className="flex justify-between text-slate-600">
                      <span>Store Key:</span>
                      <code className="font-mono text-[11px] text-slate-800">{overview.adminCredentialsDb?.databaseKey}</code>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Total Admins:</span>
                      <span className="font-bold text-slate-900">{overview.adminCredentialsDb?.totalAdmins}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Isolation:</span>
                      <span className="font-semibold text-emerald-600">Zero Cross-Access</span>
                    </div>
                  </div>
                </div>

                {/* DB 3: Dedicated Resumes DB */}
                <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      Store 3 (Per-User)
                    </span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                      <HardDrive className="w-4 h-4 text-emerald-700" />
                      <span>Separate Resume DBs</span>
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">A private database created dynamically for each student's resumes.</p>
                  </div>
                  <div className="pt-2 border-t border-slate-100 text-xs space-y-1">
                    <div className="flex justify-between text-slate-600">
                      <span>Active User DB:</span>
                      <code className="font-mono text-[10px] text-slate-800 truncate max-w-[140px]">{overview.currentStudentResumeDb?.databaseKey}</code>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Files Stored:</span>
                      <span className="font-bold text-slate-900">{overview.currentStudentResumeDb?.totalResumes}</span>
                    </div>
                    <div className="flex justify-between text-slate-600">
                      <span>Partition:</span>
                      <span className="font-semibold text-emerald-600">Per-Student Vault</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Data Flow Diagram Card */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3 text-xs">
                <h4 className="font-bold text-slate-900 text-sm">System Separation & Persistence Guarantees</h4>
                <div className="space-y-2 text-slate-600 leading-relaxed">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Student Credentials Isolation:</strong> Students authenticate strictly against <code className="font-mono text-slate-900">campus_pilot_student_credentials_db</code>. No admin records exist in this table.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Admin Credentials Isolation:</strong> TPO officers authenticate strictly against <code className="font-mono text-slate-900">campus_pilot_admin_credentials_db</code>. Student logins are denied on admin routes.</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Per-User Resume Database Creation:</strong> When a student enters or uploads a resume, a dedicated database partition <code className="font-mono text-slate-900">campus_pilot_resumes_db_[user]</code> is instantiated specifically for their documents.</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: STUDENT CREDENTIALS DB */}
          {activeTab === 'student_db' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 text-xs flex items-center justify-between">
                <div>
                  <div className="font-bold text-blue-950">Database: <code className="font-mono">campus_pilot_student_credentials_db</code></div>
                  <div className="text-blue-800 text-[11px]">Stores verified student accounts, academic records, and career goals.</div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-blue-200/80 text-blue-900 font-bold text-[10px]">
                  {students.length} Accounts Registered
                </span>
              </div>

              <div className="space-y-3">
                {students.map(s => (
                  <div key={s.id || s.email} className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{s.fullName}</span>
                        <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-mono text-[10px]">{s.email}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                        {s.role || 'student'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-slate-600 text-[11px]">
                      <div>Branch: <strong className="text-slate-800">{s.branch}</strong></div>
                      <div>CGPA: <strong className="text-slate-800">{s.cgpa}</strong></div>
                      <div>Target: <strong className="text-slate-800">{s.targetRole || s.careerGoal}</strong></div>
                      <div>Active Resume: <strong className="text-slate-800">{s.activeResumeName || 'Default.pdf'}</strong></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: ADMIN CREDENTIALS DB */}
          {activeTab === 'admin_db' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 text-xs flex items-center justify-between">
                <div>
                  <div className="font-bold text-purple-950">Database: <code className="font-mono">campus_pilot_admin_credentials_db</code></div>
                  <div className="text-purple-800 text-[11px]">Authorized TPO coordinators with corporate drive publishing permissions.</div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-purple-200/80 text-purple-900 font-bold text-[10px]">
                  {admins.length} Admins Registered
                </span>
              </div>

              <div className="space-y-3">
                {admins.map(a => (
                  <div key={a.id || a.username} className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2 text-xs">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{a.fullName}</span>
                        <span className="px-2 py-0.5 rounded-md bg-purple-100 text-purple-800 font-mono text-[10px]">@{a.username}</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 text-[10px] font-bold">
                        Role: {a.role}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-slate-600 text-[11px]">
                      <div>Designation: <strong className="text-slate-800">{a.designation}</strong></div>
                      <div>Department: <strong className="text-slate-800">{a.department}</strong></div>
                      <div>MFA Active: <strong className="text-emerald-700">{a.mfaEnabled ? 'Enabled' : 'Optional'}</strong></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PER-USER RESUMES DB */}
          {activeTab === 'resumes_db' && (
            <div className="space-y-4">
              {/* Student Selector to Inspect different resume DBs */}
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="font-bold text-emerald-950 flex items-center gap-1.5">
                    <HardDrive className="w-4 h-4 text-emerald-700" />
                    <span>Select Student Resume Database Partition:</span>
                  </div>
                  <div className="text-emerald-800 text-[11px] mt-0.5">
                    Viewing isolated resume database for <code className="font-mono bg-white px-1.5 py-0.5 rounded text-emerald-950 font-semibold">{selectedStudentEmail}</code>
                  </div>
                </div>

                <select
                  value={selectedStudentEmail}
                  onChange={(e) => setSelectedStudentEmail(e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-white border border-emerald-300 text-xs font-semibold text-slate-900 focus:outline-none"
                >
                  {students.map(s => (
                    <option key={s.email} value={s.email}>
                      {s.fullName} ({s.email})
                    </option>
                  ))}
                </select>
              </div>

              {/* Resumes in this selected student's dedicated database */}
              <div className="space-y-3">
                {resumes.length === 0 ? (
                  <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 text-xs">
                    No resume files uploaded yet in this student's separate database.
                  </div>
                ) : (
                  resumes.map(r => (
                    <div key={r.id} className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-2 text-xs">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-emerald-700" />
                          <span className="font-bold text-slate-900 text-sm">{r.fileName || r.title}</span>
                          {r.isDefault && (
                            <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold">
                              Default Resume
                            </span>
                          )}
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs">
                          ATS: {r.atsScore || r.matchScore}%
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-slate-600 text-[11px]">
                        <div>Format: <strong className="text-slate-800">{r.format}</strong></div>
                        <div>Size: <strong className="text-slate-800">{r.size}</strong></div>
                        <div>Role Target: <strong className="text-slate-800">{r.targetRole || 'AI/ML'}</strong></div>
                        <div>Version: <strong className="text-slate-800">v{r.version || 1}</strong></div>
                      </div>

                      {r.resumeText && (
                        <div className="mt-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-[11px] font-mono text-slate-700 line-clamp-2">
                          {r.resumeText.slice(0, 160)}...
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-slate-200 bg-white flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Dedicated Databases Schema v2.4 Active</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold transition-colors"
          >
            Close Explorer
          </button>
        </div>

      </div>
    </div>
  );
}
