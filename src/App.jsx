import React, { useState, useEffect } from 'react';
import { Shield } from 'lucide-react';
import { studentProfile, opportunitiesData, notificationsData, initialApplications } from './data/mockData';
import {
  isSupabaseActive,
  fetchOpportunities,
  fetchSavedOpportunityIds,
  addSavedOpportunity,
  removeSavedOpportunity,
  createApplication,
  upsertStudentProfile,
  signOutStudent,
    getCurrentSession,
    onAuthStateChange,
    fetchStudentProfile
} from './services/supabaseService';
import { useOpportunities } from './hooks/useOpportunities';

// Common Components
import { GlobalSearchModal } from './components/common/GlobalSearchModal';
import { OpportunityDetailsModal } from './components/common/OpportunityDetailsModal';
import { WhyMatchModal } from './components/common/WhyMatchModal';
import { ApplyModal } from './components/common/ApplyModal';
import { CompareModal } from './components/common/CompareModal';
import { FloatingAIAssistant } from './components/common/FloatingAIAssistant';
import { StreakModal } from './components/common/StreakModal';
import { VoiceAssistantModal } from './components/common/VoiceAssistantModal';
import { ToastContainer } from './components/common/ToastContainer';
import { DatabaseManagerModal } from './components/common/DatabaseManagerModal';
import { initAuthDatabase } from './services/authDatabase';

// Student Layout Components
import { StudentSidebar } from './components/student/StudentSidebar';
import { StudentTopBar } from './components/student/StudentTopBar';

// Views
import { LandingPage } from './views/landing/LandingPage';
import { StudentAuth } from './views/auth/StudentAuth';
import { AdminAuth } from './views/auth/AdminAuth';

// Student Views
import { DashboardHome } from './views/student/DashboardHome';
import { ResumeAnalyzerView } from './views/student/ResumeAnalyzerView';
import { OpportunitiesView } from './views/student/OpportunitiesView';
import { ApplicationTrackerView } from './views/student/ApplicationTrackerView';
import { TrainingHubView } from './views/student/TrainingHubView';
import { MockInterviewView } from './views/student/MockInterviewView';
import { SkillGapAndRoadmapView } from './views/student/SkillGapAndRoadmapView';
import { ProfileAndPortfolioView } from './views/student/ProfileAndPortfolioView';
import { GamificationHubView } from './views/student/GamificationHubView';
import { AICareerAssistantView } from './views/student/AICareerAssistantView';
import { 
  DeadlineCenterView, 
  NotificationCenterView, 
  CareerAnalyticsView, 
  StudentSettingsView, 
  HelpCenterView 
} from './views/student/MiscStudentViews';

// Admin View
import { AdminViews } from './views/admin/AdminViews';

export default function App() {
  // Global Portal Mode: 'landing' | 'auth_student' | 'auth_admin' | 'portal_student' | 'portal_admin'
  const [portalMode, setPortalMode] = useState('landing');

  // Authenticated Role: null | 'student' | 'admin'
  const [userRole, setUserRole] = useState(null);

  // Check for existing session on startup & initialize separate auth databases
  useEffect(() => {
    initAuthDatabase();

    if (isSupabaseActive()) {
      getCurrentSession().then(async ({ session, error }) => {
        if (session && session.user) {
          setUserRole('student');
          setPortalMode('portal_student');
          // Fetch real profile from DB
          const { data: profile } = await fetchStudentProfile(session.user.email);
          if (profile) {
            setCurrentStudent(profile);
          } else {
            setCurrentStudent(prev => ({
              ...prev,
              email: session.user.email,
              name: session.user.user_metadata?.fullName || session.user.email.split('@')[0]
            }));
          }
        }
      });
      
      // Also listen for login/logout events across tabs
      const { data: authListener } = onAuthStateChange((event, session) => {
        if (event === 'SIGNED_IN' && session) {
          setUserRole('student');
          setPortalMode('portal_student');
        } else if (event === 'SIGNED_OUT') {
          setUserRole(null);
          setPortalMode('landing');
        }
      });
      return () => {
        if (authListener?.subscription) authListener.subscription.unsubscribe();
      };
    }
  }, []);

  // Theme: 'light' (white background default) or 'dark'
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Student active screen
  const [currentStudentScreen, setCurrentStudentScreen] = useState('dashboard');
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [portalMode, currentStudentScreen]);

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Active student state
  const [currentStudent, setCurrentStudent] = useState({
    ...studentProfile,
    activeResumeName: 'Resume.pdf'
  });

  const handleStudentAuthSuccess = (registeredData) => {
    if (registeredData) {
      setCurrentStudent(prev => ({
        ...prev,
        name: registeredData.fullName || prev.name,
        email: registeredData.email || prev.email,
        mobile: registeredData.mobile || prev.mobile,
        college: registeredData.college || prev.college,
        branch: registeredData.branch || prev.branch,
        degree: registeredData.degree || prev.degree,
        cgpa: registeredData.cgpa || prev.cgpa,
        careerGoal: registeredData.careerGoal || prev.careerGoal,
        targetRole: registeredData.careerGoal || prev.targetRole,
        skills: registeredData.skills && registeredData.skills.length > 0
          ? registeredData.skills.map(s => typeof s === 'string' ? { name: s, level: 'Intermediate', exp: '1+ yrs', verified: true } : s)
          : prev.skills,
        activeResumeName: registeredData.resumeName || prev.activeResumeName || `${registeredData.fullName ? registeredData.fullName.replace(/\s+/g, '_') : 'Student'}_Resume.pdf`,
        resumeText: registeredData.resumeText || prev.resumeText
      }));

      // Persist profile to Supabase
      upsertStudentProfile(registeredData);
    }
    setUserRole('student');
    setPortalMode('portal_student');
    addToast('success', 'Profile Activated', `Welcome, ${registeredData?.fullName || currentStudent.name}! Your career profile is live.`);
  };

  // Opportunities State (Live from LinkedIn, Naukri, Google, Unstop + Supabase + Fallback)
  const {
    opportunities,
    setOpportunities,
    isLoading: isLoadingOpportunities,
    isLive: isLiveOpportunities,
    apiStatus,
    testApi: testOpportunitiesApi,
    refresh: refreshOpportunities,
    updateApiKey: updateOpportunitiesApiKey,
    resetApiKey: resetOpportunitiesApiKey,
  } = useOpportunities();

  // Applications state (synced across tracking & ApplyModal)
  const [applications, setApplications] = useState(initialApplications);

  // Saved opportunities
  const [savedOpportunityIds, setSavedOpportunityIds] = useState(['opp_1', 'opp_3']);

  // Initial Sync with Supabase on Mount for saved bookmarks
  useEffect(() => {
    if (isSupabaseActive() && currentStudent?.email) {
      fetchSavedOpportunityIds(currentStudent.email).then(({ data }) => {
        if (data && data.length > 0) setSavedOpportunityIds(data);
      });
    }
  }, [currentStudent?.email]);

  // Modals state
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [isAiFloatingOpen, setIsAiFloatingOpen] = useState(false);
  const [isStreakModalOpen, setIsStreakModalOpen] = useState(false);
  const [isVoiceAssistantOpen, setIsVoiceAssistantOpen] = useState(false);
  const [isDatabaseManagerOpen, setIsDatabaseManagerOpen] = useState(false);
  const [aiAssistantInitialQuery, setAiAssistantInitialQuery] = useState('');
  
  const [selectedDetailsOpp, setSelectedDetailsOpp] = useState(null);
  const [selectedWhyMatchOpp, setSelectedWhyMatchOpp] = useState(null);
  const [selectedApplyOpp, setSelectedApplyOpp] = useState(null);

  // Toasts
  const [toasts, setToasts] = useState([]);

  const addToast = (type, title, message) => {
    const id = `t_${Date.now()}`;
    setToasts(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const toggleSaveOpportunity = (oppId) => {
    if (savedOpportunityIds.includes(oppId)) {
      setSavedOpportunityIds(prev => prev.filter(id => id !== oppId));
      removeSavedOpportunity(currentStudent.email, oppId);
      addToast('info', 'Opportunity Removed', 'Removed from saved opportunities.');
    } else {
      setSavedOpportunityIds(prev => [...prev, oppId]);
      addSavedOpportunity(currentStudent.email, oppId);
      addToast('success', 'Opportunity Saved', 'Added to your saved list for later application.');
    }
  };

  const handleShareOpportunity = async (opp) => {
    const link = opp.applyLink;
    if (!link || !navigator.clipboard) {
      addToast('info', 'Sharing unavailable', 'Open the listing to check the source.');
      return;
    }
    try {
      await navigator.clipboard.writeText(link);
      addToast('success', 'Link copied', 'The listing source is on your clipboard.');
    } catch {
      addToast('error', 'Copy failed', 'Check your browser clipboard permissions.');
    }
  };

  useEffect(() => {
    if (portalMode !== 'portal_student') return;
    const shortcut = event => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setMobileSidebarOpen(false);
        setIsSearchOpen(true);
      }
      if (event.key === 'Escape') setIsSearchOpen(false);
    };
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, [portalMode]);

  const handleAskAIAboutOpp = (prompt) => {
    setAiAssistantInitialQuery(prompt);
    setIsAiFloatingOpen(true);
  };

  const handleConfirmApplied = (appData) => {
    const newApp = {
      id: appData.applicationId || `app_${Date.now()}`,
      company: appData.company,
      role: appData.title,
      type: appData.type || 'Full-time',
      stage: 'Applied',
      statusBadge: 'Application Submitted',
      appliedDate: appData.appliedDate || 'Today',
      nextAction: 'Awaiting recruiter review',
      notes: appData.notes || '',
      resumeUsed: appData.resumeUsed || 'Default Resume'
    };
    setApplications(prev => [newApp, ...prev]);
    createApplication({
      company: newApp.company,
      role: newApp.role,
      type: newApp.type,
      opportunityId: appData.opportunityId || appData.id,
      studentId: currentStudent.email,
      stage: 'Applied',
      statusBadge: 'Application Submitted',
      appliedDate: newApp.appliedDate
    });
    addToast('success', 'Application Tracked! 🎉', `Added ${newApp.company} (${newApp.role}) to your Applications board.`);
  };

  // RENDER BASED ON PORTAL MODE
  if (portalMode === 'landing') {
    return (
      <div className={theme === 'dark' ? 'dark' : ''} data-theme={theme}>
        <LandingPage
          onEnterStudentAuth={() => setPortalMode('auth_student')}
          onEnterAdminAuth={() => {
            if (userRole === 'student') {
              addToast('error', 'Student Session Active', 'Please log out of your student account before accessing Admin authentication.');
              return;
            }
            setPortalMode('auth_admin');
          }}
          onExploreDirectly={(screen = 'dashboard', role = null) => {
            setCurrentStudentScreen(screen);
            setSelectedDetailsOpp(role);
            setUserRole('student');
            setPortalMode('portal_student');
          }}
        />
        <ToastContainer toasts={toasts} onDismiss={removeToast} />
      </div>
    );
  }

  if (portalMode === 'auth_student') {
    return (
      <div className={theme === 'dark' ? 'dark' : ''} data-theme={theme}>
        <StudentAuth
          onLoginSuccess={handleStudentAuthSuccess}
          onSwitchToAdmin={() => {
            setUserRole(null);
            setPortalMode('auth_admin');
          }}
          onBackToLanding={() => {
            setUserRole(null);
            setPortalMode('landing');
          }}
        />
        <ToastContainer toasts={toasts} onDismiss={removeToast} />
      </div>
    );
  }

  if (portalMode === 'auth_admin') {
    if (userRole === 'student') {
      return (
        <div className={`min-h-screen bg-slate-50 flex items-center justify-center p-6 ${theme === 'dark' ? 'dark' : ''}`} data-theme={theme}>
          <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-rose-200 shadow-xl text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto">
              <Shield className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">Student Session Active</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              You are currently logged in with a Student account. To access the TPO Admin portal, please log out of your student session first.
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => setPortalMode('portal_student')}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all"
              >
                Return to Student Dashboard
              </button>
              <button
                onClick={() => {
                  setUserRole(null);
                  setPortalMode('auth_admin');
                }}
                className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-sm transition-all"
              >
                Log Out & Go to Admin Login
              </button>
            </div>
          </div>
          <ToastContainer toasts={toasts} onDismiss={removeToast} />
        </div>
      );
    }

    return (
      <div className={theme === 'dark' ? 'dark' : ''} data-theme={theme}>
        <AdminAuth
          onLoginSuccess={() => {
            setUserRole('admin');
            setPortalMode('portal_admin');
          }}
          onSwitchToStudent={() => {
            setUserRole('student');
            setPortalMode('auth_student');
          }}
          onBackToLanding={() => {
            setUserRole(null);
            setPortalMode('landing');
          }}
        />
        <ToastContainer toasts={toasts} onDismiss={removeToast} />
      </div>
    );
  }

  if (portalMode === 'portal_admin') {
    // SECURITY GUARD: Student accounts strictly blocked from accessing Admin Portal
    if (userRole === 'student') {
      return (
        <div className={`min-h-screen bg-slate-50 flex items-center justify-center p-6 ${theme === 'dark' ? 'dark' : ''}`} data-theme={theme}>
          <div className="max-w-md w-full bg-white p-8 rounded-3xl border border-rose-200 shadow-xl text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto">
              <Shield className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">Access Denied</h2>
            <p className="text-xs text-slate-600 leading-relaxed">
              You are logged in as a <strong>Student ({currentStudent.name})</strong>. Student accounts do not have permission to access the TPO Admin Command Center.
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <button
                onClick={() => setPortalMode('portal_student')}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-sm transition-all"
              >
                Return to Student Dashboard
              </button>
              <button
                onClick={() => {
                  setUserRole(null);
                  setPortalMode('landing');
                }}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-all"
              >
                Log Out
              </button>
            </div>
          </div>
          <ToastContainer toasts={toasts} onDismiss={removeToast} />
        </div>
      );
    }

    return (
      <div className={theme === 'dark' ? 'dark' : ''} data-theme={theme}>
        <AdminViews 
          onSwitchToStudentPortal={() => setPortalMode('portal_student')}
          onLogout={() => {
            setUserRole(null);
            setPortalMode('landing');
          }}
        />
        <ToastContainer toasts={toasts} onDismiss={removeToast} />
      </div>
    );
  }

  // --- MAIN STUDENT PORTAL ---
  return (
    <div className={`min-h-screen bg-slate-50 text-slate-900 flex flex-col ${theme === 'dark' ? 'dark' : ''}`} data-theme={theme}>
      {/* Sidebar (Desktop fixed & Mobile drawer) */}
      <StudentSidebar
        currentScreen={currentStudentScreen}
        student={currentStudent}
        onSelectScreen={(screenId) => {
          if (screenId === 'voice_assistant') {
            setIsVoiceAssistantOpen(true);
          } else {
            setCurrentStudentScreen(screenId);
          }
        }}
        isOpenMobile={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onOpenCompare={() => setIsCompareOpen(true)}
        unreadCount={notificationsData.filter(n => n.unread).length}
      />

      {/* Main Content Area */}
      <div className="lg:pl-64 flex-1 flex flex-col min-w-0 bg-slate-50">
        {/* Top Header */}
        <StudentTopBar
          student={currentStudent}
          userRole={userRole}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
          onOpenChat={() => setIsAiFloatingOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenNotifications={() => setCurrentStudentScreen('notifications')}
          unreadNotificationsCount={notificationsData.filter(n => n.unread).length}
          onSwitchToAdmin={userRole === 'admin' ? () => setPortalMode('portal_admin') : undefined}
          onLogout={() => {
            signOutStudent();
            setUserRole(null);
            setCurrentStudentScreen('dashboard');
            setIsAiFloatingOpen(false);
            setPortalMode('landing');
          }}
          onNavigateToProfile={() => setCurrentStudentScreen('my_profile')}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenStreakModal={() => setIsStreakModalOpen(true)}
          onOpenVoiceAssistant={() => setIsVoiceAssistantOpen(true)}
          onOpenDatabaseManager={() => setIsDatabaseManagerOpen(true)}
        />

        {/* Dynamic Screen View */}
        <main className="p-4 sm:p-6 lg:p-8 flex-1 max-w-7xl mx-auto w-full">
          {currentStudentScreen === 'dashboard' && (
            <DashboardHome
              isLive={isLiveOpportunities} applicationCount={applications.length}
              student={currentStudent}
              opportunities={opportunities}
              onNavigate={(screen) => setCurrentStudentScreen(screen)}
              onViewOpportunityDetails={(opp) => setSelectedDetailsOpp(opp)}
              onWhyMatch={(opp) => setSelectedWhyMatchOpp(opp)}
              onApply={(opp) => setSelectedApplyOpp(opp)}
              savedOpportunityIds={savedOpportunityIds}
              onToggleSave={toggleSaveOpportunity}
              onShare={handleShareOpportunity}
              onTriggerQuickAction={(screen) => setCurrentStudentScreen(screen)}
              onOpenStreakModal={() => setIsStreakModalOpen(true)}
            />
          )}

          {currentStudentScreen === 'resume_analyzer' && (
            <ResumeAnalyzerView
              key="screen_resume_analyzer"
              initialTab="overview"
              currentStudent={currentStudent}
              onUpdateStudent={setCurrentStudent}
              onNavigateToJobMatch={() => setCurrentStudentScreen('resume_job_match')}
              onNavigateToTraining={() => setCurrentStudentScreen('training_hub')}
              onNavigateToOpportunities={() => setCurrentStudentScreen('opportunities')}
            />
          )}

          {currentStudentScreen === 'ats_analyzer' && (
            <ResumeAnalyzerView
              key="screen_ats_analyzer"
              initialTab="ats"
              currentStudent={currentStudent}
              onUpdateStudent={setCurrentStudent}
              onNavigateToJobMatch={() => setCurrentStudentScreen('resume_job_match')}
              onNavigateToTraining={() => setCurrentStudentScreen('training_hub')}
              onNavigateToOpportunities={() => setCurrentStudentScreen('opportunities')}
            />
          )}

          {currentStudentScreen === 'resume_job_match' && (
            <ResumeAnalyzerView
              key="screen_resume_job_match"
              initialTab="match_job"
              currentStudent={currentStudent}
              onUpdateStudent={setCurrentStudent}
              onNavigateToJobMatch={() => setCurrentStudentScreen('resume_job_match')}
              onNavigateToTraining={() => setCurrentStudentScreen('training_hub')}
              onNavigateToOpportunities={() => setCurrentStudentScreen('opportunities')}
            />
          )}

          {['opportunities', 'campus_drives', 'jobs', 'internships', 'hackathons', 'workshops', 'saved_opportunities', 'govt_jobs'].includes(currentStudentScreen) && (
            <OpportunitiesView
              key={`screen_${currentStudentScreen}`}
              opportunities={opportunities}
              isLoading={isLoadingOpportunities}
              isLive={isLiveOpportunities}
              apiStatus={apiStatus}
              onTestApi={testOpportunitiesApi}
              onRefresh={refreshOpportunities}
              onUpdateApiKey={updateOpportunitiesApiKey}
              onResetApiKey={resetOpportunitiesApiKey}
              currentSubCategory={
                currentStudentScreen === 'campus_drives' ? 'Campus Drives' :
                currentStudentScreen === 'jobs' ? 'Jobs' :
                currentStudentScreen === 'internships' ? 'Internships' :
                currentStudentScreen === 'hackathons' ? 'Hackathons' :
                currentStudentScreen === 'workshops' ? 'Workshops' :
                currentStudentScreen === 'govt_jobs' ? 'Govt. Jobs' :
                currentStudentScreen === 'saved_opportunities' ? 'Saved' : 'All'
              }
              onViewDetails={(opp) => setSelectedDetailsOpp(opp)}
              onWhyMatch={(opp) => setSelectedWhyMatchOpp(opp)}
              onApply={(opp) => setSelectedApplyOpp(opp)}
              savedOpportunityIds={savedOpportunityIds}
              onToggleSave={toggleSaveOpportunity}
              onShare={handleShareOpportunity}
            />
          )}

          {currentStudentScreen === 'applications' && (
            <ApplicationTrackerView
              key="screen_applications"
              applications={applications}
              onUpdateApplications={setApplications}
              onAddNewApplication={() => setCurrentStudentScreen('opportunities')}
            />
          )}

          {['training_hub', 'aptitude', 'coding'].includes(currentStudentScreen) && (
            <TrainingHubView
              key={`screen_${currentStudentScreen}`}
              initialTab={
                currentStudentScreen === 'aptitude' ? 'aptitude' :
                currentStudentScreen === 'coding' ? 'coding' : 'dashboard'
              }
              onStartMockInterview={() => setCurrentStudentScreen('mock_interview')}
            />
          )}

          {currentStudentScreen === 'mock_interview' && (
            <MockInterviewView key="screen_mock_interview" />
          )}

          {['skill_gap', 'career_roadmap'].includes(currentStudentScreen) && (
            <SkillGapAndRoadmapView
              key={`screen_${currentStudentScreen}`}
              initialTab={currentStudentScreen === 'career_roadmap' ? 'roadmap' : 'skill_gap'}
              onNavigateToTraining={() => setCurrentStudentScreen('training_hub')}
            />
          )}

          {['my_profile', 'my_resumes', 'my_projects', 'my_certificates', 'achievements', 'portfolio'].includes(currentStudentScreen) && (
            <ProfileAndPortfolioView
              key={`screen_${currentStudentScreen}`}
              currentStudent={currentStudent}
              onUpdateStudent={setCurrentStudent}
              onNavigateToGamification={() => setCurrentStudentScreen('gamification')}
              defaultTab={
                currentStudentScreen === 'my_resumes' ? 'resumes' :
                currentStudentScreen === 'my_projects' ? 'projects' :
                currentStudentScreen === 'my_certificates' ? 'certificates' :
                currentStudentScreen === 'achievements' ? 'achievements' :
                currentStudentScreen === 'portfolio' ? 'portfolio' : 'profile'
              }
            />
          )}

          {currentStudentScreen === 'deadlines' && (
            <DeadlineCenterView
              key="screen_deadlines"
              opportunities={opportunities}
              onOpenOpportunity={(opp) => setSelectedDetailsOpp(opp)}
            />
          )}

          {currentStudentScreen === 'notifications' && (
            <NotificationCenterView key="screen_notifications" />
          )}

          {currentStudentScreen === 'analytics' && (
            <CareerAnalyticsView key="screen_analytics" />
          )}

          {currentStudentScreen === 'settings' && (
            <StudentSettingsView key="screen_settings" />
          )}

          {currentStudentScreen === 'help_center' && (
            <HelpCenterView key="screen_help_center" />
          )}

          {currentStudentScreen === 'gamification' && (
            <GamificationHubView
              key="screen_gamification"
              onNavigateToTraining={() => setCurrentStudentScreen('training_hub')}
              onNavigateToInterview={() => setCurrentStudentScreen('mock_interview')}
            />
          )}

          {currentStudentScreen === 'ai_assistant' && (
            <AICareerAssistantView
              key="screen_ai_assistant"
              onNavigate={(screen) => setCurrentStudentScreen(screen)}
            />
          )}
        </main>
      </div>

      {/* Floating Buttons */}
      <FloatingAIAssistant
        isOpen={isAiFloatingOpen}
        onToggle={() => setIsAiFloatingOpen(!isAiFloatingOpen)}
        initialQuery={aiAssistantInitialQuery}
      />

      {/* Interactive Global Modals */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        opportunities={opportunities}
        onSelectOpportunity={(opp) => setSelectedDetailsOpp(opp)}
        onNavigate={(screen) => setCurrentStudentScreen(screen)}
      />

      <OpportunityDetailsModal
        opportunity={selectedDetailsOpp}
        isOpen={!!selectedDetailsOpp}
        onClose={() => setSelectedDetailsOpp(null)}
        onApply={(opp) => setSelectedApplyOpp(opp)}
        isSaved={selectedDetailsOpp ? savedOpportunityIds.includes(selectedDetailsOpp.id) : false}
        onToggleSave={toggleSaveOpportunity}
        onShare={handleShareOpportunity}
        onAskAI={handleAskAIAboutOpp}
        onTrackApp={(opp) => setSelectedApplyOpp(opp)}
      />

      <WhyMatchModal
        opportunity={selectedWhyMatchOpp}
        isOpen={!!selectedWhyMatchOpp}
        onClose={() => setSelectedWhyMatchOpp(null)}
        onApply={(opp) => setSelectedApplyOpp(opp)}
        onNavigateToTraining={() => setCurrentStudentScreen('training_hub')}
      />

      <ApplyModal
        opportunity={selectedApplyOpp}
        isOpen={!!selectedApplyOpp}
        onClose={() => setSelectedApplyOpp(null)}
        onConfirmApplied={handleConfirmApplied}
      />

      <CompareModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        opportunities={opportunities}
        onApplyOpportunity={(opp) => setSelectedApplyOpp(opp)}
      />

      <StreakModal
        isOpen={isStreakModalOpen}
        onClose={() => setIsStreakModalOpen(false)}
        onNavigateToGamification={() => {
          setIsStreakModalOpen(false);
          setCurrentStudentScreen('gamification');
        }}
      />

      <VoiceAssistantModal
        isOpen={isVoiceAssistantOpen}
        onClose={() => setIsVoiceAssistantOpen(false)}
        onNavigate={(screen) => {
          setIsVoiceAssistantOpen(false);
          setCurrentStudentScreen(screen);
        }}
      />

      {/* Database Management & Multi-Store Inspector Modal */}
      <DatabaseManagerModal
        isOpen={isDatabaseManagerOpen}
        onClose={() => setIsDatabaseManagerOpen(false)}
        currentStudentEmail={currentStudent?.email}
      />

      {/* Toast notifications */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}
