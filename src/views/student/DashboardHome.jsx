import React from 'react';
import {
  ArrowRight, BookOpen, ChevronDown,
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
  isLive, applicationCount,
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
    <div className="dash">
      <section className="section-head">
        <h1>Welcome, {displayName.split(' ')[0]}</h1>
        <button className="action" onClick={() => onNavigate('opportunities')}>Browse opportunities <ArrowRight size={17}/></button>
      </section>
      <p className="detail">{student.branch} · {student.targetRole || student.careerGoal}</p>
      <div className="stats">
        {[
          ['Profile complete', profileCompletion + '%', 'my_profile'],
          ['Applications', applicationCount, 'applications'],
          ['Saved roles', savedOpportunityIds.length, 'saved_opportunities']
        ].map(([name,value,screen]) => (
          <button key={screen} onClick={() => onNavigate(screen)}>
            <span>{name}</span><strong>{value}</strong><ArrowRight size={16}/>
          </button>
        ))}
      </div>

      <div className="tasks">
        <button onClick={() => onNavigate('resume_analyzer')}><FileText/>Review resume</button>
        <button onClick={() => onNavigate('training_hub')}><BookOpen/>Training & prep</button>
        <button onClick={() => onNavigate('mock_interview')}><ShieldCheck/>Mock interview</button>
        <details>
          <summary>All shortcuts <ChevronDown size={16}/></summary>
          <div className="all-tools">
            {quickActionGroups.map(group => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                {group.items.map(({action,label,icon: Icon}) => (
                  <button key={action} onClick={() => onNavigate(action)}><Icon/>{label}</button>
                ))}
              </div>
            ))}
          </div>
        </details>
      </div>
      <section>
        <div className="section-head">
          <h2>{isLive ? 'Recommended opportunities' : 'Sample opportunities'}</h2>
          <button className="text-link" onClick={() => onNavigate('opportunities')}>View all ({opportunities.length}) <ArrowRight size={16}/></button>
        </div>
        <div className="listings">
          {topMatches.map(opportunity => (
            <OpportunityCard key={opportunity.id} opportunity={opportunity}
              onViewDetails={onViewOpportunityDetails} onWhyMatch={onWhyMatch}
              onApply={onApply} isSaved={savedOpportunityIds.includes(opportunity.id)}
              onToggleSave={onToggleSave} onShare={onShare}/>
          ))}
          {!topMatches.length && <p className="detail">No recommendations yet. Browse opportunities to find a role.</p>}
        </div>
      </section>
    </div>
  );
}
