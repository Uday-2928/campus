import React from 'react';
import { 
  X, Sparkles, Building, MapPin, DollarSign, Calendar, Clock, 
  ShieldCheck, CheckCircle2, Bookmark, Share2, ExternalLink, 
  Bot, ArrowRight, Award, FileText, Compass, BookOpen
} from 'lucide-react';

export function OpportunityDetailsModal({ 
  opportunity, 
  isOpen, 
  onClose, 
  onApply, 
  isSaved, 
  onToggleSave,
  onShare,
  onAskAI,
  onTrackApp
}) {
  if (!isOpen || !opportunity) return null;

  const {
    id,
    title,
    organization,
    logoText,
    logoColor,
    type,
    match,
    deadline,
    deadlineLabel,
    location,
    mode,
    stipend,
    eligibility,
    skills = [],
    description,
    responsibilities,
    benefits,
    whyMatch,
    resources
  } = opportunity;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
      <div 
        className="w-full max-w-3xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-200 bg-slate-50/80 flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className={`w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-white font-black text-lg shadow-sm shrink-0`}>
              {logoText}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">{organization}</span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-200 text-slate-700">
                  {type}
                </span>
                {opportunity.source && (
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {opportunity.source}
                  </span>
                )}
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-emerald-600" /> {match}% Match
                </span>
              </div>
              <h2 className="text-xl font-black text-slate-900">{title}</h2>
              <div className="flex items-center gap-4 text-xs text-slate-500 mt-2 flex-wrap font-medium">
                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {location} ({mode})</span>
                <span className="flex items-center gap-1 text-emerald-700 font-bold"><DollarSign className="w-3.5 h-3.5 text-emerald-600" /> {stipend}</span>
                <span className="flex items-center gap-1 text-rose-700 font-bold"><Clock className="w-3.5 h-3.5 text-rose-600" /> {deadlineLabel} (Until {deadline})</span>
              </div>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm bg-white">
          {whyMatch && (
            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-blue-900 text-xs mb-1">AI Match Recommendation</h4>
                <p className="text-xs text-slate-700 leading-relaxed font-medium">{whyMatch.aiSummary}</p>
              </div>
            </div>
          )}

          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600" /> Overview & Context
            </h3>
            <p className="text-slate-700 leading-relaxed text-sm bg-slate-50 p-4 rounded-2xl border border-slate-200 font-medium">
              {description}
            </p>
          </div>

          {responsibilities && responsibilities.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Compass className="w-4 h-4 text-indigo-600" /> Key Responsibilities
              </h3>
              <ul className="space-y-2">
                {responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-slate-700 text-xs font-medium">
                    <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> Eligibility & Academic Requirements
            </h3>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-2">
              <div><strong className="text-slate-900 font-bold">Criterion:</strong> {eligibility}</div>
              <div><strong className="text-slate-900 font-bold">Required Skills:</strong></div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {(Array.isArray(skills) ? skills : []).map((skill, index) => (
                  <span
                    key={index}
                    className="text-xs px-2.5 py-1 rounded-lg bg-blue-100 text-blue-800 border border-blue-200 font-bold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {benefits && benefits.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-600" /> Benefits & Growth
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {benefits.map((benefit, i) => (
                  <div key={i} className="p-3 rounded-2xl bg-slate-50 border border-slate-200 flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                    <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        
          {resources && resources.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-purple-600" /> Recommended Study Resources
              </h3>
              <div className="grid grid-cols-1 gap-2.5">
                {resources.map((res, i) => (
                  <a
                    key={i}
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 transition-colors flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center shrink-0">
                        <FileText className="w-4 h-4 text-purple-700" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900 group-hover:text-purple-900">{res.title}</div>
                        <div className="text-xs font-medium text-slate-500">{res.type}</div>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-purple-600 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-slate-200 bg-slate-50/80 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleSave(id)}
              className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition-all ${
                isSaved 
                  ? 'bg-amber-100 text-amber-800 border-amber-300' 
                  : 'bg-white text-slate-700 hover:bg-slate-100 border-slate-200'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-600 text-amber-600' : ''}`} />
              <span>{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              onClick={() => onShare(opportunity)}
              className="px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1.5 border border-slate-200 transition-colors"
            >
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>

            <button
              onClick={() => {
                onClose();
                if (onAskAI) onAskAI(`Tell me how I can best prepare my application and interview for ${title} at ${organization}.`);
              }}
              className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 border border-slate-200 transition-colors"
            >
              <Bot className="w-4 h-4 text-purple-600" />
              <span>Ask AI About This</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                if (onTrackApp) onTrackApp(opportunity);
              }}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 transition-colors"
            >
              Track Application
            </button>

            {opportunity.applyLink && (
              <a
                href={opportunity.applyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <span>Open on {opportunity.source || 'Portal'}</span>
                <ExternalLink className="w-3.5 h-3.5 text-blue-600" />
              </a>
            )}

            <button
              onClick={() => {
                onClose();
                onApply(opportunity);
              }}
              className="px-5 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors"
            >
              <span>Apply Now</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
