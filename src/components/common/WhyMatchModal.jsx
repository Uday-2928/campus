import React from 'react';
import { X, Sparkles, CheckCircle2, AlertTriangle, ArrowRight, BrainCircuit, Target, BookOpen, Send } from 'lucide-react';

export function WhyMatchModal({ opportunity, isOpen, onClose, onApply, onNavigateToTraining }) {
  if (!isOpen || !opportunity) return null;

  const { title, organization, match, whyMatch } = opportunity;
  const matchDetails = whyMatch || {
    score: match,
    points: [
      { status: 'matched', text: 'Core technical skills align with role requirements' },
      { status: 'matched', text: 'Degree and academic branch satisfy minimum criteria' },
      { status: 'matched', text: 'Matches stated career preferences' },
      { status: 'warning', text: 'Review supplementary prerequisites in description' }
    ],
    aiSummary: `You have a very competitive ${match}% alignment for this opportunity based on your current resume and verified skills.`
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
      <div 
        className="w-full max-w-xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-xs">
              <Target className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-extrabold text-slate-900 text-base">Why Does AI Recommend This?</h3>
              <p className="text-xs text-slate-500 font-medium">Role Match Analysis • {title} • {organization}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto bg-white">
          {/* Match Score Banner */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-xl bg-emerald-800 text-white flex flex-col items-center justify-center shadow-xs">
                <span className="text-xl font-black">{matchDetails.score}%</span>
                <span className="text-[9px] font-bold tracking-wider uppercase">Match</span>
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">Intelligent Profile Fit</h4>
                <p className="text-xs text-slate-600">Based on your ECE background, Projects, and Resume</p>
              </div>
            </div>
            <div className="hidden sm:flex flex-col items-end text-xs text-emerald-800 font-semibold bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
              <span>High Shortlist Rate</span>
            </div>
          </div>

          {/* Key Factor Checklist */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <Target className="w-4 h-4 text-emerald-800" /> Alignment Breakdown
            </h4>
            <div className="space-y-2.5">
              {(matchDetails.points || []).map((pt, idx) => (
                <div
                  key={idx}
                  className={`p-3 rounded-xl border flex items-start gap-3 transition-colors ${
                    pt.status === 'matched'
                      ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950 font-medium'
                      : 'bg-amber-50/70 border-amber-200 text-amber-950 font-medium'
                  }`}
                >
                  {pt.status === 'matched' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  )}
                  <span className="text-xs leading-relaxed">{pt.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommendation Box */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-2 mb-2 text-emerald-800 text-xs font-bold">
              <BrainCircuit className="w-4 h-4" />
              <span>Career Agent Verdict & Strategy</span>
            </div>
            <p className="text-xs text-slate-700 leading-relaxed font-normal">
              "{matchDetails.aiSummary}"
            </p>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-4 border-t border-slate-200 bg-slate-50/80 flex items-center justify-between gap-3">
          <button
            onClick={() => {
              onClose();
              if (onNavigateToTraining) onNavigateToTraining();
            }}
            className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1.5 border border-slate-200 transition-colors shadow-xs"
          >
            <BookOpen className="w-3.5 h-3.5 text-slate-700" />
            <span>Practice Gaps</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
            >
              Close
            </button>
            <button
              onClick={() => {
                onClose();
                onApply(opportunity);
              }}
              className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <span>Proceed to Apply</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
