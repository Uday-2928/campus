import React, { useState, useEffect } from 'react';
import {
  Shield, Users, Briefcase, FileText, Sparkles, Plus,
  Search, Upload, ArrowRight, Eye, Edit3, Trash2,
  CheckCircle2, AlertTriangle, Send, Bell, Settings,
  LineChart, BookOpen, Layers, BarChart3, Filter, LogOut,
  Database, HardDrive, Key, Check
} from 'lucide-react';
import { adminStats, initialAdminOpportunities, mockStudentsList } from '../../data/mockData';
import {
  createOpportunity,
  deleteOpportunity,
  fetchOpportunities,
  isSupabaseActive
} from '../../services/supabaseService';
import {
  getAllStudentsFromDb,
  getAllAdminsFromDb,
  getAllRegisteredResumeDatabases,
  getResumesFromStudentDatabase,
  getSystemDatabasesOverview,
  getStudentResumeDbKey
} from '../../services/authDatabase';

export function AdminViews({ onSwitchToStudentPortal, onLogout }) {
  const [activeAdminTab, setActiveAdminTab] = useState('dashboard');
  const [hasLiveData, setHasLiveData] = useState(false);
  const [opportunities, setOpportunities] = useState(initialAdminOpportunities);
  const [dbInspectorEmail, setDbInspectorEmail] = useState('');
  const [dbOverview, setDbOverview] = useState(null);
  const [dbStudents, setDbStudents] = useState([]);
  const [dbAdmins, setDbAdmins] = useState([]);
  const [dbResumes, setDbResumes] = useState([]);

  useEffect(() => {
    setDbOverview(getSystemDatabasesOverview(dbInspectorEmail));
    setDbStudents(getAllStudentsFromDb());
    setDbAdmins(getAllAdminsFromDb());
    setDbResumes(getResumesFromStudentDatabase(dbInspectorEmail));
  }, [dbInspectorEmail]);

  useEffect(() => {
    if (isSupabaseActive()) {
      fetchOpportunities().then(({ data }) => {
        if (data && data.length > 0) {
          setOpportunities(data);
          setHasLiveData(true);
        }
      });
    }
  }, []);
  
  const [aiExtractStatus, setAiExtractStatus] = useState('idle');
  const [manualOpp, setManualOpp] = useState({
    title: '',
    organization: '',
    branches: 'ECE, CSE, IT, EEE',
    compensation: ''
  });
  const [extractedData, setExtractedData] = useState({
    title: "AI Inference & Hardware Acceleration Intern",
    organization: "Qualcomm Wireless Labs",
    type: "Internship",
    eligibility: "B.Tech ECE / CSE with CGPA >= 8.0",
    skills: "C++, Python, DSP, TinyML, ARM",
    deadline: "2026-11-15",
    location: "Hyderabad",
    stipend: "₹75,000 / month",
    applicationUrl: "https://qualcomm.wd5.myworkdayjobs.com/drive-hyderabad"
  });

  const handleManualPublish = () => {
    if (!manualOpp.title.trim()) return;
    const newOpp = {
      id: `adm_${Date.now()}`,
      title: manualOpp.title.trim(),
      organization: manualOpp.organization.trim() || 'Partner Enterprise',
      type: 'Campus Drive',
      deadline: '2026-12-15',
      status: 'Published',
      views: 0,
      saves: 0,
      applications: 0,
      branchFilter: manualOpp.branches || 'All Branches',
      cgpaCutoff: 7.5
    };
    setOpportunities(prev => [newOpp, ...prev]);
    createOpportunity(newOpp);
    setManualOpp({
      title: '',
      organization: '',
      branches: 'ECE, CSE, IT, EEE',
      compensation: ''
    });
    setActiveAdminTab('opportunities');
  };

  const handleSimulateAiExtract = () => {
    setAiExtractStatus('extracting');
    setTimeout(() => {
      setAiExtractStatus('done');
    }, 1200);
  };

  const handlePublishExtracted = () => {
    const newOpp = {
      id: `adm_${Date.now()}`,
      title: extractedData.title,
      organization: extractedData.organization,
      type: extractedData.type,
      deadline: extractedData.deadline,
      status: "Published",
      views: 1,
      saves: 0,
      applications: 0,
      branchFilter: "ECE, CSE",
      cgpaCutoff: 8.0
    };
    setOpportunities([newOpp, ...opportunities]);
    createOpportunity(newOpp);
    setActiveAdminTab('opportunities');
    setAiExtractStatus('idle');
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-900 flex flex-col pb-12 font-sans">
      {/* Admin Top Navbar */}
      <header className="admin-nav">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-slate-900 flex items-center justify-center text-white shadow-xs">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-sm text-slate-950 leading-tight">Campus Pilot</h1>
            <p className="text-[10px] text-emerald-800 font-bold uppercase tracking-wider">Placement office</p>
          </div>
        </div>

        <div className="admin-links">
          {[
            { id: 'dashboard', label: 'Dashboard' },
            { id: 'opportunities', label: 'Opportunities' },
            { id: 'create_opp', label: 'Create Opportunity' },
            { id: 'ai_extract', label: 'AI Document Extractor' },
            { id: 'students', label: 'Student Directory' },
            { id: 'databases', label: 'Database Engine' },
            { id: 'analytics', label: 'Placement Analytics' }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setActiveAdminTab(t.id)}
              aria-current={activeAdminTab === t.id ? 'page' : undefined}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                activeAdminTab === t.id
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onSwitchToStudentPortal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors border border-slate-200"
          >
            <Users className="w-3.5 h-3.5 text-slate-500" />
            <span>Student portal</span>
          </button>
          <button
            onClick={onLogout}
            title="Log out as Admin"
            className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="p-4 md:p-8 max-w-7xl mx-auto w-full">
        {activeAdminTab === 'dashboard' && (
          <section className="dash">
            <h1>Placement dashboard</h1>
            <p className="detail">{hasLiveData ? 'Activity across your workspace.' : 'Sample workspace · Campus opportunities and applications'}</p>
            <div className="stats">
              {[
                ['Opportunities', opportunities.length],
                ['Published', opportunities.filter(o => o.status === 'Published').length],
                ['Applications', opportunities.reduce((count, o) => count + (Number(o.applications) || 0), 0)]
              ].map(([label,total]) => (
                <button key={label} onClick={() => setActiveAdminTab('opportunities')}>
                  <span>{label}</span><strong>{total}</strong><ArrowRight size={16}/>
                </button>
              ))}
            </div>
            <div className="section-head mt-8">
              <h2>Campus opportunities</h2>
              <button className="action" onClick={() => setActiveAdminTab('create_opp')}>New opportunity <Plus size={16}/></button>
            </div>
            {opportunities.slice(0,5).map(o => (
              <div key={o.id} className="admin-line">
                <div><strong>{o.title}</strong><p>{o.organization}</p></div>
                <span>{o.type}</span><span>{o.status}</span><span>{o.deadline}</span>
              </div>
            ))}
            <button className="text-link" onClick={() => setActiveAdminTab('opportunities')}>Manage opportunities <ArrowRight size={16}/></button>
          </section>
        )}
        {activeAdminTab === 'students' && (
          <section className="dash">
            <h1>Student directory</h1>
            <p className="detail">Sample student records</p>
            {mockStudentsList.map(student => (
              <div key={student.id} className="admin-line">
                <div><strong>{student.name}</strong><p>{student.rollNo}</p></div>
                <span>{student.branch} · {student.year}</span>
                <span>{student.cgpa} CGPA</span><span>{student.status}</span>
              </div>
            ))}
          </section>
        )}
        {activeAdminTab === 'analytics' && (
          <section className="dash">
            <h1>Placement analytics</h1>
            <p className="detail">Sample campus data</p>
            <dl>
              {[
                ['Students', adminStats.totalStudents],
                ['Active students', adminStats.activeStudents],
                ['Published drives', adminStats.publishedDrives],
                ['Active applications', adminStats.activeApplications],
                ['Students placed', adminStats.placedPercentage + '%'],
                ['Average package', adminStats.averagePackage],
                ['Highest package', adminStats.highestPackage],
              ].map(([label,value]) => (
                <div className="admin-line" key={label}><dt>{label}</dt><dd><strong>{value}</strong></dd></div>
              ))}
            </dl>
          </section>
        )}

        {/* VIEW 1: OPPORTUNITIES MANAGER */}
        {activeAdminTab === 'opportunities' && (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-4 items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-950">Active Campus Opportunities</h3>
                <p className="text-xs text-slate-500 mt-1">Manage drives, internships, and tests.</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveAdminTab('ai_extract')}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs flex items-center gap-1.5 transition-colors border border-slate-200"
                >
                  <Sparkles className="w-3.5 h-3.5 text-slate-500" />
                  <span>AI Extract from JD</span>
                </button>
                <button
                  onClick={() => setActiveAdminTab('create_opp')}
                  className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New Opportunity</span>
                </button>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-4 shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="text-slate-500 border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-3 font-semibold">Title & Org</th>
                      <th className="py-3 px-3 font-semibold">Type</th>
                      <th className="py-3 px-3 font-semibold">Deadline</th>
                      <th className="py-3 px-3 font-semibold">Apps</th>
                      <th className="py-3 px-3 font-semibold">Status</th>
                      <th className="py-3 px-3 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700 font-medium">
                    {opportunities.map(o => (
                      <tr key={o.id} className="hover:bg-slate-50">
                        <td className="py-3 px-3">
                          <div className="font-semibold text-slate-950">{o.title}</div>
                          <div className="text-[11px] text-slate-500">{o.organization}</div>
                        </td>
                        <td className="py-3 px-3">{o.type}</td>
                        <td className="py-3 px-3 text-rose-700 font-semibold">{o.deadline}</td>
                        <td className="py-3 px-3 font-semibold text-slate-900">{o.applications}</td>
                        <td className="py-3 px-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                            o.status === 'Published' ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {o.status}
                          </span>
                        </td>
                        <td className="py-3 px-3">
                          <div className="flex items-center gap-2">
                            <button className="p-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors" title="View Opportunity"><Eye className="w-3.5 h-3.5" /></button>
                            <button className="p-1.5 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors" title="Edit Opportunity"><Edit3 className="w-3.5 h-3.5" /></button>
                            <button
                              onClick={() => {
                                setOpportunities(prev => prev.filter(item => item.id !== o.id));
                                deleteOpportunity(o.id);
                              }}
                              title="Delete Opportunity"
                              className="p-1.5 rounded bg-slate-100 hover:bg-rose-50 text-slate-400 hover:text-rose-600 transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: CREATE OPP */}
        {activeAdminTab === 'create_opp' && (
          <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-6 max-w-4xl mx-auto shadow-xs">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-slate-950">Create New Campus Drive or Opportunity</h2>
              <p className="text-xs text-slate-500 mt-1">Configure criteria, eligible engineering departments, package, and application links.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-semibold">
              <div>
                <label className="text-slate-700 block mb-1">Opportunity Title</label>
                <input
                  type="text"
                  value={manualOpp.title}
                  onChange={e => setManualOpp(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g. Associate Software Engineer"
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-700"
                />
              </div>
              <div>
                <label className="text-slate-700 block mb-1">Company / Organization</label>
                <input
                  type="text"
                  value={manualOpp.organization}
                  onChange={e => setManualOpp(prev => ({ ...prev, organization: e.target.value }))}
                  placeholder="e.g. Cisco Systems"
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-700"
                />
              </div>
              <div>
                <label className="text-slate-700 block mb-1">Eligible Branches</label>
                <input
                  type="text"
                  value={manualOpp.branches}
                  onChange={e => setManualOpp(prev => ({ ...prev, branches: e.target.value }))}
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-700"
                />
              </div>
              <div>
                <label className="text-slate-700 block mb-1">Compensation / Package</label>
                <input
                  type="text"
                  value={manualOpp.compensation}
                  onChange={e => setManualOpp(prev => ({ ...prev, compensation: e.target.value }))}
                  placeholder="e.g. ₹18.0 - 22.5 LPA"
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-700"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button onClick={() => setActiveAdminTab('opportunities')} className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors">Cancel</button>
              <button onClick={handleManualPublish} className="px-6 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs shadow-xs transition-colors">Publish Drive</button>
            </div>
          </div>
        )}

        {/* VIEW 4: AI EXTRACT */}
        {activeAdminTab === 'ai_extract' && (
          <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 space-y-6 max-w-4xl mx-auto shadow-xs">
            <div className="text-center max-w-lg mx-auto">
              <Sparkles className="w-8 h-8 text-emerald-800 mx-auto mb-2" />
              <h2 className="text-xl font-bold tracking-tight text-slate-950">AI Campus Document Extractor</h2>
              <p className="text-xs text-slate-500 mt-1">Upload raw placement circulars or employer PDFs to extract details in seconds.</p>
            </div>

            {aiExtractStatus === 'idle' && (
              <div
                onClick={handleSimulateAiExtract}
                className="p-10 border-2 border-dashed border-slate-300 rounded-2xl bg-slate-50/70 text-center hover:bg-slate-100 hover:border-slate-400 cursor-pointer transition-colors space-y-3"
              >
                <Upload className="w-10 h-10 text-slate-400 mx-auto" />
                <div className="font-semibold text-sm text-slate-900">Click or Drop PDF Notice Here</div>
                <div className="text-xs text-slate-500">Supported: PDF, JPG, PNG, DOCX Notice Circulars</div>
              </div>
            )}

            {aiExtractStatus === 'extracting' && (
              <div className="p-12 text-center space-y-3 animate-pulse">
                <Sparkles className="w-10 h-10 text-emerald-800 mx-auto animate-spin" />
                <div className="font-semibold text-slate-900 text-sm">AI is parsing document text & structure...</div>
                <div className="text-xs text-slate-500">Extracting cutoff CGPA, allowed engineering streams, and compensation...</div>
              </div>
            )}

            {aiExtractStatus === 'done' && (
              <div className="space-y-4">
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-xs font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>Document parsed successfully! Review extracted parameters below:</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold">
                  <div>
                    <label className="text-slate-500 block mb-1">Opportunity Title</label>
                    <input type="text" value={extractedData.title} onChange={e => setExtractedData({...extractedData, title: e.target.value})} className="w-full p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-700" />
                  </div>
                  <div>
                    <label className="text-slate-500 block mb-1">Organization</label>
                    <input type="text" value={extractedData.organization} onChange={e => setExtractedData({...extractedData, organization: e.target.value})} className="w-full p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-700" />
                  </div>
                  <div>
                    <label className="text-slate-500 block mb-1">Extracted Eligibility</label>
                    <input type="text" value={extractedData.eligibility} onChange={e => setExtractedData({...extractedData, eligibility: e.target.value})} className="w-full p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-700" />
                  </div>
                  <div>
                    <label className="text-slate-500 block mb-1">Extracted Compensation</label>
                    <input type="text" value={extractedData.stipend} onChange={e => setExtractedData({...extractedData, stipend: e.target.value})} className="w-full p-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 focus:bg-white focus:outline-none focus:border-emerald-700" />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-3">
                  <button onClick={() => setAiExtractStatus('idle')} className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-50 transition-colors">Re-upload</button>
                  <button onClick={handlePublishExtracted} className="px-6 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs shadow-xs transition-colors">Review & Publish</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* VIEW 5: STUDENTS */}
        {activeAdminTab === 'databases' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold tracking-tight text-slate-950">Campus Database & Vault Engine</h2>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold border border-emerald-200">
                    3 Isolated Stores Active
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Inspect student credentials, official admin keys, and per-user separated resume databases.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-600">Inspect Student Resume DB:</span>
                <select
                  value={dbInspectorEmail}
                  onChange={(e) => setDbInspectorEmail(e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-900 focus:outline-none"
                >
                  {dbStudents.map(s => (
                    <option key={s.email} value={s.email}>
                      {s.fullName} ({s.email})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 3 Database Stores Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Store 1 */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                    Store 1: Student DB
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span>Student Credentials Database</span>
                </h3>
                <div className="text-xs text-slate-500">
                  Key: <code className="font-mono text-slate-800 text-[11px] font-semibold">{dbOverview?.studentCredentialsDb?.databaseKey}</code>
                </div>
                <div className="text-xs text-slate-600 pt-2 border-t border-slate-100 flex justify-between">
                  <span>Registered Students:</span>
                  <span className="font-bold text-slate-900">{dbStudents.length}</span>
                </div>
              </div>

              {/* Store 2 */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-700">
                    Store 2: Admin DB
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-purple-600" />
                  <span>Admin Credentials Database</span>
                </h3>
                <div className="text-xs text-slate-500">
                  Key: <code className="font-mono text-slate-800 text-[11px] font-semibold">{dbOverview?.adminCredentialsDb?.databaseKey}</code>
                </div>
                <div className="text-xs text-slate-600 pt-2 border-t border-slate-100 flex justify-between">
                  <span>Authorized Officers:</span>
                  <span className="font-bold text-slate-900">{dbAdmins.length}</span>
                </div>
              </div>

              {/* Store 3 */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    Store 3: Dedicated Resume DB
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>
                <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                  <HardDrive className="w-4 h-4 text-emerald-700" />
                  <span>Per-User Resume Partition</span>
                </h3>
                <div className="text-xs text-slate-500 truncate">
                  Key: <code className="font-mono text-slate-800 text-[10px] font-semibold">{getStudentResumeDbKey(dbInspectorEmail)}</code>
                </div>
                <div className="text-xs text-slate-600 pt-2 border-t border-slate-100 flex justify-between">
                  <span>Files in this DB:</span>
                  <span className="font-bold text-slate-900">{dbResumes.length} files</span>
                </div>
              </div>
            </div>

            {/* Selected Student's Resumes in their Dedicated Resume DB */}
            <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-bold text-base text-slate-900">
                    Files inside Dedicated Resume Database for: <span className="text-emerald-800 font-extrabold">{dbInspectorEmail}</span>
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Storage Partition Key: <code className="font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-800 font-bold">{getStudentResumeDbKey(dbInspectorEmail)}</code>
                  </p>
                </div>
                <span className="px-3 py-1 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
                  {dbResumes.length} Files in Vault
                </span>
              </div>

              {dbResumes.length === 0 ? (
                <div className="p-8 text-center bg-slate-50 rounded-2xl border border-dashed border-slate-300 text-slate-500 text-xs">
                  No resume files stored yet for {dbInspectorEmail}.
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {dbResumes.map(r => (
                    <div key={r.id} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-emerald-700" />
                          <span className="font-bold text-slate-900">{r.fileName || r.title}</span>
                          {r.isDefault && (
                            <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold">
                              Active
                            </span>
                          )}
                        </div>
                        <span className="font-black text-emerald-700 text-xs">
                          {r.atsScore || r.matchScore}% ATS
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-500 flex justify-between">
                        <span>Format: {r.format} • {r.size}</span>
                        <span>Version: v{r.version || 1}</span>
                      </div>
                      {r.resumeText && (
                        <div className="p-2 rounded bg-white border border-slate-200 text-[10px] font-mono text-slate-600 line-clamp-2">
                          {r.resumeText.slice(0, 140)}...
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
