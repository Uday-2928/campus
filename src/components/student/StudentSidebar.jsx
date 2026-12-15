import React from 'react';
import {
  Award,
  Bell,
  BookOpen,
  Bookmark,
  Bot,
  Briefcase,
  Calculator,
  Calendar,
  CheckCircle,
  Code2,
  FileText,
  Flame,
  FolderGit2,
  Globe,
  GraduationCap,
  GitPullRequest,
  HelpCircle,
  Landmark,
  Laptop,
  LayoutDashboard,
  LineChart,
  Mic,
  Scale,
  Settings,
  Target,
  Trophy,
  User,
  Users,
  ChevronDown,
  X,
} from 'lucide-react';
import { studentProfile } from '../../data/mockData';

export function StudentSidebar({
  currentScreen,
  onSelectScreen,
  isOpenMobile,
  onCloseMobile,
  onOpenCompare,
  unreadCount,
  student = studentProfile,
}) {
  const primary = [
      { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { id: 'opportunities', label: 'All Opportunities', icon: Briefcase },
      { id: 'saved_opportunities', label: 'Saved Opportunities', icon: Bookmark },
      { id: 'applications', label: 'My Applications', icon: CheckCircle },
      { id: 'deadlines', label: 'Deadline Center', icon: Calendar }
    ];
  const groups = [
    { title: 'Resume tools', icon: FileText, items: [
      { id: 'resume_analyzer', label: 'Resume Analyzer', icon: FileText },
      { id: 'ats_analyzer', label: 'ATS Analyzer', icon: CheckCircle },
      { id: 'resume_job_match', label: 'Match My Resume', icon: Target },
      { id: 'my_resumes', label: 'My Resumes', icon: FileText }
    ] },
    { title: 'Opportunity types', icon: Briefcase, items: [
      { id: 'campus_drives', label: 'Campus Drives', icon: GraduationCap },
      { id: 'jobs', label: 'Jobs For You', icon: Briefcase },
      { id: 'internships', label: 'Internships', icon: Laptop },
      { id: 'govt_jobs', label: 'Government Jobs', icon: Landmark },
      { id: 'hackathons', label: 'Hackathons', icon: Trophy },
      { id: 'workshops', label: 'Workshops & Events', icon: Calendar }
    ] },
    { title: 'Preparation', icon: BookOpen, items: [
      { id: 'training_hub', label: 'Training & Prep', icon: BookOpen },
      { id: 'aptitude', label: 'Aptitude Training', icon: Calculator },
      { id: 'coding', label: 'Coding Practice', icon: Code2 },
      { id: 'mock_interview', label: 'AI Mock Interview', icon: Users },
      { id: 'skill_gap', label: 'Skill Gap Analysis', icon: Target },
      { id: 'career_roadmap', label: 'Career Roadmap', icon: GitPullRequest }
    ] },
    { title: 'Profile & portfolio', icon: User, items: [
      { id: 'my_profile', label: 'My Profile', icon: User },
      { id: 'my_projects', label: 'My Projects', icon: FolderGit2 },
      { id: 'my_certificates', label: 'Certificates', icon: Award },
      { id: 'achievements', label: 'Achievements', icon: Trophy },
      { id: 'portfolio', label: 'Career Portfolio', icon: Globe }
    ] },
    { title: 'More tools', icon: Settings, items: [
      { id: 'gamification', label: 'Streak & Rewards', icon: Flame },
      { id: 'ai_assistant', label: 'AI Career Assistant', icon: Bot },
      { id: 'voice_assistant', label: 'Voice Assistant', icon: Mic },
      { id: 'analytics', label: 'Career Analytics', icon: LineChart },
      { id: 'notifications', label: 'Notification Center', icon: Bell, badge: unreadCount || null },
      { id: 'settings', label: 'Settings', icon: Settings },
      { id: 'help_center', label: 'Help & Support', icon: HelpCircle }
    ] },
  ];

  const drawer = React.useRef(null);
  React.useEffect(() => {
    const dialog = drawer.current;
    if (!isOpenMobile) return;
    dialog.showModal();
    const before = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = before;
    };
  }, [isOpenMobile]);

  function go(id) {
    onCloseMobile();
    onSelectScreen(id);
  }

  function link({ id, label, icon: Icon, badge }) {
    return (
      <button key={id} onClick={() => go(id)} aria-current={id === currentScreen ? 'page' : undefined}>
        <Icon size={18}/>{label}{badge && <small>{badge}</small>}
      </button>
    );
  }

  const navigation = (
    <div className="rail">
      <div className="rail-head">
        <button className="wordmark" onClick={() => go('dashboard')}>
          <img src="/favicon.svg" alt="" width="32" height="32"/>Campus Pilot
        </button>
        <button className="lg:hidden" onClick={onCloseMobile} aria-label="Close navigation"><X size={19}/></button>
      </div>
      <nav aria-label="Student navigation">
        {primary.map(link)}
        <hr/>
        {groups.map(({title, items, icon: Icon}) => (
          <details key={title} open={items.some(i => i.id === currentScreen)}>
            <summary><Icon size={18}/>{title}<ChevronDown size={16}/></summary>
            {items.map(link)}
          </details>
        ))}
        <button onClick={() => {onCloseMobile(); onOpenCompare();}}><Scale size={18}/>Compare opportunities</button>
      </nav>
      <button className="rail-foot" onClick={() => go('analytics')}>
        <span>Career readiness</span><strong>{student?.careerReadiness ?? studentProfile.careerReadiness}/100</strong>
      </button>
    </div>
  );
  return (
    <>
      <aside className="desktop-rail">{navigation}</aside>
      <dialog aria-label="Student menu" className="mobile-rail" ref={drawer} onCancel={onCloseMobile}
        onClick={e => { if (e.target === drawer.current) onCloseMobile(); }}>
        {isOpenMobile && navigation}
      </dialog>
    </>
  );
}
