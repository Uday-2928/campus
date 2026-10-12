import React from 'react';
import {
  Target,
  Mic,
  FileCheck,
  ArrowRight
} from 'lucide-react';

function BentoCard({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group h-full rounded-xl border border-slate-200 bg-white p-6 text-left transition-colors hover:border-slate-300 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 sm:p-7"
    >
      {children}
      {onClick && (
        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-slate-500 transition-colors group-hover:text-emerald-900">
          <span>Explore Module</span>
          <ArrowRight className="h-4 w-4" />
        </div>
      )}
    </button>
  );
}

export function Bento3DGrid({ onExploreDirectly }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <BentoCard onClick={onExploreDirectly}>
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800">
          <Target className="h-6 w-6" />
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-emerald-800">Precision Matching</span>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">Real-time placement radar</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Filter campus drives, off-campus hiring, and research internships mapped to your branch cutoffs and CGPA criteria.
        </p>

        <div className="mt-6 space-y-2.5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <span className="h-2 w-2 rounded-full bg-emerald-700" /> ECE Batch 2026
            </span>
            <span className="font-semibold text-emerald-800">100% Eligible</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full w-[96%] rounded-full bg-emerald-800" />
          </div>
          <div className="flex items-center justify-between pt-1 text-[11px] text-slate-500">
            <span>240+ Campus Drives</span>
            <span className="text-slate-700">Min CGPA: 7.50</span>
          </div>
        </div>
      </BentoCard>

      <BentoCard onClick={onExploreDirectly}>
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
          <FileCheck className="h-6 w-6" />
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">ATS Optimization</span>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">Semantic resume audit</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Compare your resume keywords against company job descriptions with STAR-format feedback and score lifting.
        </p>

        <div className="mt-6 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-medium text-slate-700">ATS match readiness</span>
            <span className="font-semibold text-emerald-800">94 / 100</span>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {['PyTorch INT8', 'TensorRT', 'OpenCV C++', 'Quantization'].map((skill) => (
              <span key={skill} className="rounded-full border border-slate-200 bg-white px-2 py-0.5 text-[10px] font-medium text-slate-600">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </BentoCard>

      <BentoCard onClick={onExploreDirectly}>
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
          <Mic className="h-6 w-6" />
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500">Interview Prep</span>
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-slate-950">AI mock simulator</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Practice technical and HR interview rounds with rubric scoring designed for campus students.
        </p>

        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="font-medium text-slate-700">Rubric readiness</span>
            <span className="font-semibold text-emerald-800">88% Confidence</span>
          </div>
          <div className="space-y-2 border-t border-slate-200 pt-3 text-[10px] text-slate-500">
            <div className="flex items-center justify-between">
              <span>STAR Rubric</span>
              <span className="font-semibold text-slate-700">86%</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Technical Depth</span>
              <span className="font-semibold text-slate-700">92%</span>
            </div>
          </div>
        </div>
      </BentoCard>
    </div>
  );
}
