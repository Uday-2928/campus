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
  const initials = (student?.name || 'Aarav Sharma')
    .split(' ')
    .filter(Boolean)
    .map((word) => word[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const navSections = [
    {
      title: 'Workspace',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'my_profile', label: 'My Profile', icon: User },
        { id: 'resume_analyzer', label: 'Resume Analyzer', icon: FileText },
        { id: 'ats_analyzer', label: 'ATS Analyzer', icon: CheckCircle },
        { id: 'resume_job_match', label: 'Match My Resume', icon: Target },
        { id: 'gamification', label: 'Streak & Rewards', icon: Flame },
      ],
    },
    {
      title: 'Find opportunities',
      items: [
        { id: 'opportunities', label: 'All Opportunities', icon: Briefcase },
        { id: 'campus_drives', label: 'Campus Drives', icon: GraduationCap },
        { id: 'jobs', label: 'Jobs For You', icon: Briefcase },
        { id: 'internships', label: 'Internships', icon: Laptop },
        { id: 'govt_jobs', label: 'Government Jobs', icon: Landmark },
        { id: 'hackathons', label: 'Hackathons', icon: Trophy },
        { id: 'workshops', label: 'Workshops & Events', icon: Calendar },
        { id: 'saved_opportunities', label: 'Saved Opportunities', icon: Bookmark },
      ],
    },
    {
      title: 'Prepare & track',
      items: [
        { id: 'applications', label: 'My Applications', icon: CheckCircle },
        { id: 'deadlines', label: 'Deadline Center', icon: Calendar },
        { id: 'training_hub', label: 'Training & Prep', icon: BookOpen },
        { id: 'aptitude', label: 'Aptitude Training', icon: Calculator },
        { id: 'coding', label: 'Coding Practice', icon: Code2 },
        { id: 'mock_interview', label: 'AI Mock Interview', icon: Users },
        { id: 'skill_gap', label: 'Skill Gap Analysis', icon: Target },
        { id: 'career_roadmap', label: 'Career Roadmap', icon: GitPullRequest },
      ],
    },
    {
      title: 'Your portfolio',
      items: [
        { id: 'my_resumes', label: 'My Resumes', icon: FileText },
        { id: 'my_projects', label: 'My Projects', icon: FolderGit2 },
        { id: 'my_certificates', label: 'Certificates', icon: Award },
        { id: 'achievements', label: 'Achievements', icon: Trophy },
        { id: 'portfolio', label: 'Career Portfolio', icon: Globe },
      ],
    },
    {
      title: 'More',
      items: [
        { id: 'ai_assistant', label: 'AI Career Assistant', icon: Bot },
        { id: 'voice_assistant', label: 'Voice Assistant', icon: Mic },
        { id: 'analytics', label: 'Career Analytics', icon: LineChart },
        { id: 'notifications', label: 'Notification Center', icon: Bell, badge: unreadCount || null },
        { id: 'settings', label: 'Settings', icon: Settings },
        { id: 'help_center', label: 'Help & Support', icon: HelpCircle },
      ],
    },
  ];

  return (
    <>
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-950/35 lg:hidden"
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="Student navigation"
        className={`fixed bottom-0 left-0 top-0 z-40 flex w-[260px] flex-col border-r border-slate-200 bg-[#faf9f6] transition-transform duration-200 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white">
              <GraduationCap className="h-[18px] w-[18px]" strokeWidth={1.8} />
            </span>
            <div>
              <span className="block text-sm font-semibold tracking-tight text-slate-950">Campus Pilot</span>
              <span className="mt-0.5 block text-[11px] text-slate-500">Career OS</span>
            </div>
          </div>
          <button
            onClick={onCloseMobile}
            aria-label="Close navigation"
            className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900 lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <button
          onClick={() => onSelectScreen('my_profile')}
          className="mx-3 mt-4 flex items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-slate-100"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-semibold text-emerald-900">
            {initials}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-xs font-semibold text-slate-900">{student?.name || studentProfile.name}</span>
            <span className="mt-0.5 block truncate text-[11px] text-slate-500">{student?.branch || studentProfile.branch}</span>
          </span>
          <span className="shrink-0 text-[11px] tabular-nums text-slate-500">
            {student?.careerReadiness || studentProfile.careerReadiness}/100
          </span>
        </button>

        <nav className="mt-3 flex-1 space-y-5 overflow-y-auto px-3 pb-4 pt-2 text-[13px]" aria-label="Main">
          {navSections.map((section) => (
            <div key={section.title}>
              <h2 className="mb-1.5 px-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400">
                {section.title}
              </h2>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = currentScreen === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onSelectScreen(item.id);
                        onCloseMobile?.();
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex w-full items-center justify-between gap-2 rounded-md border-l-2 px-2.5 py-[7px] text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-700 ${
                        isActive
                          ? 'border-emerald-800 bg-emerald-50 text-emerald-950'
                          : 'border-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2.5">
                        <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-emerald-800' : 'text-slate-400'}`} strokeWidth={1.8} />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.badge && (
                        <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-100 px-1 text-[10px] font-semibold tabular-nums text-emerald-900">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="border-t border-slate-200 p-3">
          <button
            onClick={onOpenCompare}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50"
          >
            <Scale className="h-3.5 w-3.5 text-slate-500" />
            <span>Compare Opportunities</span>
          </button>
        </div>
      </aside>
    </>
  );
}
