import React from 'react';
import { MapPin, Calendar, ArrowRight, IndianRupee } from 'lucide-react';

export function Opportunity3DCard({ opportunity, onExploreDirectly }) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700">
              {opportunity.logoText}
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium uppercase tracking-[0.1em] text-slate-500">
                  {opportunity.organization}
                </span>
                {opportunity.source && (
                  <span className="rounded px-1.5 py-0.5 text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                    {opportunity.source}
                  </span>
                )}
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                  {opportunity.match}% fit
                </span>
              </div>
              <h3 className="mt-1 line-clamp-2 text-base font-semibold tracking-tight text-slate-950">
                {opportunity.title}
              </h3>
            </div>
          </div>

          <div className="shrink-0 text-right">
            <div className="flex items-center justify-end text-sm font-semibold text-emerald-800">
              <IndianRupee className="mr-0.5 h-3.5 w-3.5" />
              <span>{opportunity.stipend?.replace('₹', '') || 'Competitive'}</span>
            </div>
            <span className="text-[10px] font-medium text-slate-500">
              {opportunity.type}
            </span>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-slate-100 py-3 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-slate-400" />
            {opportunity.location} ({opportunity.mode})
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            {opportunity.deadlineLabel}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {opportunity.skills?.slice(0, 4).map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
        <span className="text-xs font-medium text-slate-500">Verified Campus Recruiter</span>
        <button
          onClick={onExploreDirectly}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 transition-colors hover:text-emerald-950"
        >
          <span>View in Workspace</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}
