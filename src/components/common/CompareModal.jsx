import React, { useState } from 'react';
import { ArrowRight, Building, Calendar, Check, DollarSign, MapPin, X } from 'lucide-react';
import { opportunitiesData } from '../../data/mockData';

export function CompareModal({ isOpen, onClose, onApplyOpportunity, opportunities = opportunitiesData }) {
  const [selectedIds, setSelectedIds] = useState(
    opportunities.slice(0, 2).map(o => o.id)
  );

  if (!isOpen) return null;

  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      if (selectedIds.length > 2) {
        setSelectedIds(selectedIds.filter((selectedId) => selectedId !== id));
      }
    } else if (selectedIds.length < 3) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const selectedOpps = opportunities.filter((opportunity) => selectedIds.includes(opportunity.id));
  const recommendedOpportunity = selectedOpps[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 p-4 backdrop-blur-sm">
      <div
        className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 bg-[#faf9f6] p-5">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.12em] text-emerald-800">Compare</p>
            <h3 className="mt-1 text-xl font-semibold tracking-tight text-slate-950">Opportunity Comparison</h3>
            <p className="mt-1 text-sm text-slate-500">Select two or three listings and compare the practical details side by side.</p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-200 hover:text-slate-900"
            aria-label="Close comparison"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-slate-200 bg-white px-5 py-3">
          <div className="flex items-center gap-2 overflow-x-auto text-xs">
            <span className="shrink-0 font-medium text-slate-500">Select to compare:</span>
            {(opportunities || []).slice(0, 5).map((opportunity) => {
              const isSelected = selectedIds.includes(opportunity.id);
              return (
                <button
                  key={opportunity.id}
                  onClick={() => toggleSelect(opportunity.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 font-medium transition-colors ${
                    isSelected
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {isSelected && <Check className="h-3 w-3" />}
                  {opportunity.organization} ({opportunity.type})
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-5 overflow-y-auto p-5">
          {recommendedOpportunity && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-emerald-800">Best first review</p>
              <h4 className="mt-1 text-base font-semibold text-slate-950">Start with {recommendedOpportunity.organization}</h4>
              <p className="mt-1 text-sm leading-6 text-slate-600">
                It has the strongest current fit score in this comparison. Use the details below to weigh deadline, location, and required skills before applying.
              </p>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {selectedOpps.map((opportunity) => (
              <article key={opportunity.id} className="flex flex-col rounded-xl border border-slate-200 bg-white p-5">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                    {opportunity.logoText}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium uppercase tracking-[0.1em] text-slate-500">{opportunity.organization}</p>
                    <h4 className="mt-1 line-clamp-2 text-base font-semibold text-slate-950">{opportunity.title}</h4>
                  </div>
                </div>

                <div className="mt-4 space-y-3 border-y border-slate-100 py-4 text-sm">
                  <div className="flex items-start gap-2 text-slate-600">
                    <Building className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <span>{opportunity.type}</span>
                  </div>
                  <div className="flex items-start gap-2 text-slate-600">
                    <DollarSign className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                    <span className="font-medium text-slate-800">{opportunity.stipend}</span>
                  </div>
                  <div className="flex items-start gap-2 text-slate-600">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <span>{opportunity.location} ({opportunity.mode})</span>
                  </div>
                  <div className="flex items-start gap-2 text-slate-600">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    <span>{opportunity.deadlineLabel} ({opportunity.deadline})</span>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-medium uppercase tracking-[0.1em] text-slate-500">Skills</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {(opportunity.skills || []).slice(0, 6).map((skill) => (
                      <span key={skill} className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-600">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    onApplyOpportunity(opportunity);
                  }}
                  className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-900"
                >
                  Apply
                  <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            ))}
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-200 bg-[#faf9f6] p-4">
          <button onClick={onClose} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400">
            Close Comparator
          </button>
        </div>
      </div>
    </div>
  );
}
