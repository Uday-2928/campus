import React, { useState } from 'react';
import { 
  Plus, Upload, Search, Briefcase, Award, CheckSquare, 
  X, Sparkles, BookOpen, FileText, CheckCircle, Target
} from 'lucide-react';

export function FloatingQuickAction({ onActionSelect }) {
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    { id: 'ats_analyzer', label: 'ATS Resume Analyzer', icon: CheckCircle, color: 'text-blue-600 bg-blue-50 border-blue-200' },
    { id: 'resume_job_match', label: 'Match Resume to JD', icon: Target, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
    { id: 'internships', label: 'Find Internships', icon: Search, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
    { id: 'jobs', label: 'Find Campus Jobs', icon: Briefcase, color: 'text-purple-600 bg-purple-50 border-purple-200' },
    { id: 'aptitude', label: 'Practice Aptitude Test', icon: BookOpen, color: 'text-amber-600 bg-amber-50 border-amber-200' },
    { id: 'applications', label: 'Track New Application', icon: CheckSquare, color: 'text-sky-600 bg-sky-50 border-sky-200' }
  ];

  return (
    <div className="fixed bottom-24 right-6 z-30">
      {isOpen && (
        <div className="mb-3 w-64 rounded-2xl bg-white/95 border border-slate-200 p-2 shadow-2xl shadow-slate-300/60 backdrop-blur-xl animate-scaleUp">
          <div className="px-3 py-2 border-b border-slate-100 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" /> Quick Actions
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="p-1 space-y-1">
            {actions.map((act) => {
              const Icon = act.icon;
              return (
                <button
                  key={act.id}
                  onClick={() => {
                    onActionSelect(act.id);
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 text-left transition-all group"
                >
                  <div className={`p-2 rounded-lg border ${act.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-slate-700 group-hover:text-blue-600 transition-colors">
                    {act.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-3 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-blue-600 hover:border-blue-300 hover:bg-slate-50 shadow-lg shadow-slate-200/80 transition-all flex items-center gap-2 group hover:scale-105 active:scale-95"
        title="Quick Actions Shortcut Menu"
      >
        <Plus className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-45 text-rose-500' : 'text-blue-600'}`} />
        <span className="text-xs font-bold hidden md:inline-block pr-1 text-slate-700 group-hover:text-blue-600">
          Quick Action
        </span>
      </button>
    </div>
  );
}
