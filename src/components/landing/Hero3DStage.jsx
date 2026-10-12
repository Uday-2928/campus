import React from 'react';
import {
  ArrowUpRight,
  Cpu,
  IndianRupee,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

export function Hero3DStage({ onExploreDirectly }) {
  return (
    <div className="mx-auto w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-800 ring-1 ring-emerald-100">
            <Cpu className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-800">Placement radar</span>
              <span className="h-2 w-2 rounded-full bg-emerald-700" />
            </div>
            <h2 className="text-base font-semibold tracking-tight text-slate-950">Active campus matches</h2>
          </div>
        </div>
        <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[11px] font-medium text-slate-600">
          Season 2026
        </span>
      </div>

      <div className="mt-5 space-y-4">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-700">
                GD
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-semibold text-slate-950">Google DeepMind</h3>
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                    Tier 1 Drive
                  </span>
                </div>
                <p className="text-xs text-slate-500">Associate Graduate Systems Engineer</p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end text-sm font-semibold text-emerald-800">
                <IndianRupee className="mr-0.5 h-3.5 w-3.5" />
                <span>28 - 34 LPA</span>
              </div>
              <span className="text-[10px] font-medium text-slate-500">Campus Drive: Oct 18</span>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-slate-200 pt-3 text-center">
            <div className="rounded-lg border border-slate-200 bg-white p-2">
              <span className="block text-[10px] font-medium text-slate-500">Match Fit</span>
              <span className="block text-xs font-semibold text-emerald-800">96% High</span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2">
              <span className="block text-[10px] font-medium text-slate-500">Cutoff CGPA</span>
              <span className="block text-xs font-semibold text-slate-800">8.20 / 10</span>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-2">
              <span className="block text-[10px] font-medium text-slate-500">Eligible Batch</span>
              <span className="block text-xs font-semibold text-slate-800">ECE / CSE / IT</span>
            </div>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="mb-1.5 flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-50 text-emerald-800">
                <Sparkles className="h-3.5 w-3.5" />
              </div>
              <span className="text-[11px] font-semibold text-slate-800">ATS keyword fit</span>
            </div>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-semibold text-emerald-800">94<span className="text-xs font-normal text-slate-500">/100</span></span>
              <span className="rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-800">Top 3%</span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <div className="mb-1 flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-md bg-amber-50 text-amber-700">
                <ShieldCheck className="h-3.5 w-3.5" />
              </div>
              <div>
                <span className="block text-[11px] font-semibold text-slate-800">7-day streak</span>
                <span className="block text-[9px] font-medium text-slate-500">Placement Prodigy • Lvl 6</span>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-1.5 text-[10px] text-slate-600">
              <span>+3,450 XP Earned</span>
              <span className="font-semibold text-amber-700">Top 5%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <ShieldCheck className="h-4 w-4 text-emerald-800" />
          <span>Verified campus opportunities</span>
        </div>
        <button
          onClick={onExploreDirectly}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 transition-colors hover:text-emerald-950"
        >
          <span>Launch Workspace</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
