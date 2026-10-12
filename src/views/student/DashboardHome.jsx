import React from 'react';
import {
  ArrowRight,
  Bot,
  Briefcase,
  Calculator,
  CheckCircle,
  CheckSquare,
  Compass,
  Cpu,
  FileText,
  Search,
  ShieldCheck,
  Target,
  Trophy,
} from 'lucide-react';
import { studentProfile, opportunitiesData } from '../../data/mockData';
import { OpportunityCard } from '../../components/common/OpportunityCard';

export function DashboardHome({
  onNavigate,
  onViewOpportunityDetails,
  onWhyMatch,
  onApply,
  savedOpportunityIds,
  onToggleSave,
  onShare,
  student = studentProfile,
  opportunities = opportunitiesData,
}) {
  const topMatches = opportunities.slice(0, 4);
  const quickActionGroups = [
    {
      title: 'Your profile',
      items: [
        { label: 'Analyze Resume', action: 'resume_analyzer', icon: FileText },
        { label: 'ATS Analyzer', action: 'ats_analyzer', icon: CheckCircle },
        { label: 'Match My Resume', action: 'resume_job_match', icon: Target },
      ],
    },
    {
      title: 'Find opportunities',
      items: [
        { label: 'Find Internships', action: 'internships', icon: Search },
        { label: 'Find Hackathons', action: 'hackathons', icon: Trophy },
        { label: 'Find Jobs', action: 'jobs', icon: Briefcase },
      ],
    },
    {
      title: 'Build your skills',
      items: [
        { label: 'Practice Aptitude', action: 'aptitude', icon: Calculator },
        { label: 'Practice Technical', action: 'coding', icon: Cpu },
        { label: 'Check Skill Gap', action: 'skill_gap', icon: Compass },
        { label: 'Mock Interview', action: 'mock_interview', icon: ShieldCheck },
      ],
    },
    {
      title: 'Keep track',
      items: [
        { label: 'Track Applications', action: 'applications', icon: CheckSquare },
        { label: 'Ask AI', action: 'ai_assistant', icon: Bot }
      ],
    },
  ];

  const displayName = student?.name || studentProfile.name;
  const profileCompletion = Number(student?.profileCompletion ?? studentProfile.profileCompletion);

  return (
    <div className="space-y-10 pb-12">
      <section className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-7 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-800">Student workspace</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl">
            Good morning, {displayName}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Pick up where you left off with your profile, opportunities, and preparation.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onNavigate('resume_analyzer')}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            <FileText className="h-4 w-4" />
            Update resume
          </button>
          <button
            onClick={() => onNavigate('opportunities')}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            Browse opportunities
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      <section aria-labelledby="profile-snapshot-heading" className="grid gap-4 md:grid-cols-[1fr_1.15fr]">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate-500">Your profile</p>
              <h2 id="profile-snapshot-heading" className="mt-2 text-lg font-semibold tracking-tight text-slate-950">A quick snapshot</h2>
            </div>
            <button
              onClick={() => onNavigate('my_profile')}
              className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
              aria-label="View your profile"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-4 text-sm font-medium text-slate-800">{student?.branch || studentProfile.branch}</p>
          <p className="mt-1 text-sm text-slate-500">Looking toward {student?.targetRole || student?.careerGoal || studentProfile.targetRole}</p>
          <div className="mt-5 border-t border-slate-100 pt-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-600">Profile completeness</span>
              <span className="font-semibold text-slate-800">{profileCompletion}%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-label="Profile completeness" aria-valuemin="0" aria-valuemax="100" aria-valuenow={profileCompletion}>
              <div className="h-full rounded-full bg-emerald-700" style={{ width: `${profileCompletion}%` }} />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#f2f1ec] p-5 sm:p-6">
          <div className="flex h-full flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate-500">A useful next step</p>
              <h2 className="mt-2 text-lg font-semibold tracking-tight text-slate-950">Give your resume a quick review</h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-slate-600">Check how your experience reads, then come back to the roles you want to pursue.</p>
            </div>
            <button
              onClick={() => onNavigate('resume_analyzer')}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 sm:self-auto"
            >
              Review resume
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <section aria-labelledby="shortcuts-heading">
        <div className="mb-5">
          <h2 id="shortcuts-heading" className="text-xl font-semibold tracking-tight text-slate-950">Shortcuts</h2>
          <p className="mt-1 text-sm text-slate-500">Jump straight to a task.</p>
        </div>
        <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 xl:grid-cols-4">
          {quickActionGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-2 border-b border-slate-200 pb-2 text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">{group.title}</h3>
              <div className="divide-y divide-slate-100">
                {group.items.map(({ label, action, icon: Icon }) => (
                  <button
                    key={action}
                    onClick={() => onNavigate(action)}
                    className="group flex w-full items-center gap-3 py-2.5 text-left text-sm text-slate-700 transition-colors hover:text-emerald-900 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-emerald-700"
                  >
                    <Icon className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-emerald-800" strokeWidth={1.8} />
                    <span className="flex-1">{label}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-300 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:text-emerald-800 group-hover:opacity-100" />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="recommended-heading">
        <div className="mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-800">For your next search</p>
            <h2 id="recommended-heading" className="mt-1.5 text-xl font-semibold tracking-tight text-slate-950">Recommended opportunities</h2>
            <p className="mt-1 text-sm text-slate-500">A few roles to explore. Check each listing for the latest details.</p>
          </div>
          <button
            onClick={() => onNavigate('opportunities')}
            className="inline-flex items-center gap-1.5 self-start text-sm font-semibold text-emerald-800 transition-colors hover:text-emerald-950 sm:self-auto"
          >
            View all opportunities ({opportunities.length})
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {topMatches.map((opportunity) => (
            <OpportunityCard
              key={opportunity.id}
              opportunity={opportunity}
              onViewDetails={onViewOpportunityDetails}
              onWhyMatch={onWhyMatch}
              onApply={onApply}
              isSaved={savedOpportunityIds.includes(opportunity.id)}
              onToggleSave={onToggleSave}
              onShare={onShare}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
