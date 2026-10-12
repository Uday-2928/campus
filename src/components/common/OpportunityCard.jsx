import React from 'react';
import { ArrowRight, Bookmark, BriefcaseBusiness, Calendar, IndianRupee, MapPin, Share2, ExternalLink } from 'lucide-react';

export function OpportunityCard({
  opportunity,
  onViewDetails,
  onWhyMatch,
  onApply,
  isSaved,
  onToggleSave,
  onShare,
}) {
  const {
    id,
    title,
    organization,
    logoText,
    type,
    match,
    deadlineLabel,
    location,
    mode,
    stipend,
    eligibility,
    skills = [],
    applyLink,
    source,
  } = opportunity;

  // Determine badge styling based on real source
  const getSourceBadge = () => {
    if (!source) return null;
    const s = source.toLowerCase();
    if (s.includes('linkedin')) {
      return (
        <span className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
          LinkedIn
        </span>
      );
    }
    if (s.includes('naukri')) {
      return (
        <span className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
          Naukri
        </span>
      );
    }
    if (s.includes('unstop')) {
      return (
        <span className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold bg-purple-50 text-purple-700 border border-purple-200">
          Unstop
        </span>
      );
    }
    if (s.includes('google')) {
      return (
        <span className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
          Google Jobs
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold bg-slate-50 text-slate-700 border border-slate-200">
        {source}
      </span>
    );
  };

  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300">
      <div>
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700">
              {logoText}
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-medium uppercase tracking-[0.1em] text-slate-500">{organization}</p>
              <h3 className="mt-1 truncate text-base font-semibold tracking-tight text-slate-950">{title}</h3>
            </div>
          </div>
          <span className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600">
            {match}% fit
          </span>
        </div>

        {/* Source badge */}
        {source && (
          <div className="mb-3 flex items-center gap-1.5">
            {getSourceBadge()}
            <span className="text-[10px] text-slate-400">•</span>
            <span className="text-[10px] text-slate-400 font-medium">Real listing</span>
          </div>
        )}

        <div className="grid gap-2 border-y border-slate-100 py-3 text-xs text-slate-600 sm:grid-cols-2">
          <span className="flex min-w-0 items-center gap-1.5">
            <IndianRupee className="h-3.5 w-3.5 shrink-0 text-emerald-700" />
            <span className="truncate font-medium text-slate-800">{stipend}</span>
          </span>
          <span className="flex min-w-0 items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span className="truncate">{location} ({mode})</span>
          </span>
          <span className="flex min-w-0 items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span className="truncate">{deadlineLabel}</span>
          </span>
          <span className="flex min-w-0 items-center gap-1.5">
            <BriefcaseBusiness className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span className="truncate">{type}</span>
          </span>
        </div>

        <p className="mt-3 line-clamp-1 text-sm text-slate-600">
          <span className="font-medium text-slate-800">Eligibility:</span> {eligibility}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {(Array.isArray(skills) ? skills : []).slice(0, 5).map((skill) => (
            <span key={skill} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-600">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 space-y-3">
        <button
          onClick={() => onWhyMatch(opportunity)}
          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-white"
        >
          Why does AI recommend this to me?
        </button>

        <div className="flex items-center gap-2 border-t border-slate-100 pt-3">
          <button
            onClick={() => onToggleSave(id)}
            title={isSaved ? 'Saved' : 'Save opportunity'}
            className={`rounded-lg border p-2.5 transition-colors ${
              isSaved
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-900'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-emerald-700 text-emerald-700' : ''}`} />
          </button>

          <button
            onClick={() => onShare(opportunity)}
            title="Share"
            className="rounded-lg border border-slate-200 bg-white p-2.5 text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-900"
          >
            <Share2 className="h-4 w-4" />
          </button>

          <button
            onClick={() => onViewDetails(opportunity)}
            className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-center text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
          >
            View Details
          </button>

          <button
            onClick={() => onApply(opportunity)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-emerald-800 px-3 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-900"
          >
            Apply
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
