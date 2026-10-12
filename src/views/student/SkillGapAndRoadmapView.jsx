import React, { useState, useEffect } from 'react';
import {
  BrainCircuit, CheckCircle2, AlertTriangle, ArrowRight,
  Sparkles, Target, Compass, BookOpen, Laptop, Trophy,
  Check, FileText, Briefcase, GitPullRequest, Cpu, Code2
} from 'lucide-react';
import { studentProfile } from '../../data/mockData';

export function SkillGapAndRoadmapView({ initialTab = 'all', onNavigateToTraining }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [targetRole, setTargetRole] = useState("AI Systems Engineer");

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  // Dynamic Skill Gaps based on selected target role
  const roleSkillProfiles = {
    "AI Systems Engineer": [
      { name: "Python Core & Advanced", status: "matched", required: "Advanced", current: "Advanced (3 yrs)", impact: "Matched", action: "Verified" },
      { name: "OpenCV Computer Vision", status: "matched", required: "Intermediate", current: "Intermediate (1.5 yrs)", impact: "Matched", action: "Verified" },
      { name: "C & Microcontrollers", status: "matched", required: "Advanced", current: "Advanced (2.5 yrs)", impact: "Matched", action: "Verified" },
      { name: "SQL & Relational Databases", status: "missing", required: "Intermediate", current: "Beginner (6 mos)", impact: "+9% Match Boost", action: "Practice SQL Modules" },
      { name: "PyTorch TensorRT Quantization", status: "missing", required: "Intermediate", current: "None", impact: "+8% Match Boost", action: "Complete Edge AI Prep" },
      { name: "Docker & Container Pipelines", status: "missing", required: "Basic", current: "None", impact: "+5% Match Boost", action: "Docker 101 Tutorial" },
    ],
    "Embedded Systems Architect": [
      { name: "C & Embedded C", status: "matched", required: "Advanced", current: "Advanced (2.5 yrs)", impact: "Matched", action: "Verified" },
      { name: "ARM Cortex & Microcontrollers", status: "matched", required: "Intermediate", current: "Intermediate (2 yrs)", impact: "Matched", action: "Verified" },
      { name: "Git & Linux Dev Tools", status: "matched", required: "Intermediate", current: "Intermediate (2 yrs)", impact: "Matched", action: "Verified" },
      { name: "FreeRTOS Task Synchronization", status: "missing", required: "Intermediate", current: "Beginner", impact: "+12% Match Boost", action: "Master RTOS Lab" },
      { name: "I2C, SPI & UART Protocol Analysis", status: "missing", required: "Intermediate", current: "Theoretical only", impact: "+9% Match Boost", action: "Protocol Practice" },
      { name: "Low-Power Firmware Optimization", status: "missing", required: "Basic", current: "None", impact: "+6% Match Boost", action: "Firmware Guide" },
    ],
    "Software Engineer": [
      { name: "Python Programming", status: "matched", required: "Advanced", current: "Advanced (3 yrs)", impact: "Matched", action: "Verified" },
      { name: "Git Version Control & Linux", status: "matched", required: "Intermediate", current: "Intermediate (2 yrs)", impact: "Matched", action: "Verified" },
      { name: "Algorithms & Problem Solving", status: "matched", required: "Intermediate", current: "Verified in practice", impact: "Matched", action: "Verified" },
      { name: "System Design & Scalability", status: "missing", required: "Intermediate", current: "None", impact: "+14% Match Boost", action: "System Design Prep" },
      { name: "PostgreSQL & Relational DBs", status: "missing", required: "Intermediate", current: "Beginner (6 mos)", impact: "+8% Match Boost", action: "Database Mastery" },
      { name: "Redis & Distributed Caching", status: "missing", required: "Basic", current: "None", impact: "+6% Match Boost", action: "Caching Modules" },
    ],
    "VLSI Design Specialist": [
      { name: "Digital Logic & Circuit Design", status: "matched", required: "Advanced", current: "Verified (8.84 CGPA)", impact: "Matched", action: "Verified" },
      { name: "C & Assembly Fundamentals", status: "matched", required: "Advanced", current: "Advanced (2.5 yrs)", impact: "Matched", action: "Verified" },
      { name: "Microprocessor Architecture", status: "matched", required: "Intermediate", current: "Coursework Verified", impact: "Matched", action: "Verified" },
      { name: "Verilog / SystemVerilog HDL", status: "missing", required: "Intermediate", current: "Beginner", impact: "+15% Match Boost", action: "Verilog Coding Lab" },
      { name: "Static Timing Analysis (STA)", status: "missing", required: "Basic", current: "Theoretical", impact: "+10% Match Boost", action: "STA Practice Prep" },
      { name: "Synopsys / Cadence EDA Flow", status: "missing", required: "Basic", current: "None", impact: "+7% Match Boost", action: "EDA Toolchain Hub" },
    ]
  };

  const skillGaps = roleSkillProfiles[targetRole] || roleSkillProfiles["AI Systems Engineer"];
  const matchedCount = skillGaps.filter(s => s.status === 'matched').length;
  const gapCount = skillGaps.filter(s => s.status === 'missing').length;

  const roadmapSteps = [
    { step: 1, title: "Verified Coursework", desc: "Python, C, OpenCV, Embedded Basics (Verified via transcripts)", status: "completed" },
    { step: 2, title: "Skill Gaps Identified", desc: "High-yield industry requirements mapped against live recruiters", status: "completed" },
    { step: 3, title: "Targeted Training & DSA", desc: "Aptitude Tests, Coding practice, Qualcomm Edge Masterclass", status: "active" },
    { step: 4, title: "Industry Projects Deployed", desc: "Autonomous Jetson Drone Vision & IoT ECG Telemetry", status: "completed" },
    { step: 5, title: "ATS Resume Tailoring", desc: "ATS 84% score with quantified achievements and keyword alignment", status: "active" },
    { step: 6, title: "Tier-1 Drive Applications", desc: "NVIDIA Labs, Qualcomm, Google DeepMind campus slots", status: "upcoming" },
    { step: 7, title: "AI Mock Interview Prep", desc: "Technical system design & spoken HR rubric rehearsal", status: "upcoming" },
    { step: 8, title: "Final Placement Offer", desc: "Target: ₹28-34 LPA Tier-1 Engineering Role", status: "upcoming" }
  ];

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 uppercase tracking-wider mb-1">
            <Compass className="w-4 h-4 text-emerald-700" />
            <span>AI Guided Trajectory & Benchmarking</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">Skill Gap Analysis & Career Roadmap</h1>
          <p className="text-xs text-slate-600 mt-1">
            Intelligently benchmark your branch coursework and projects against active recruiters from LinkedIn, Naukri, and Google Jobs.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex p-1 rounded-xl bg-slate-100 border border-slate-200">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                activeTab === 'all' ? 'bg-emerald-800 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Overview
            </button>
            <button
              onClick={() => setActiveTab('skill_gap')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                activeTab === 'skill_gap' ? 'bg-emerald-800 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BrainCircuit className="w-3.5 h-3.5" />
              <span>Skill Gaps</span>
            </button>
            <button
              onClick={() => setActiveTab('roadmap')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                activeTab === 'roadmap' ? 'bg-emerald-800 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GitPullRequest className="w-3.5 h-3.5" />
              <span>Roadmap</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-semibold whitespace-nowrap">Target Role:</span>
            <select
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 focus:bg-white font-semibold focus:outline-none focus:border-emerald-700 cursor-pointer"
            >
              <option value="AI Systems Engineer">AI Systems Engineer</option>
              <option value="Embedded Systems Architect">Embedded Systems Architect</option>
              <option value="Software Engineer">Software Engineer</option>
              <option value="VLSI Design Specialist">VLSI Design Specialist</option>
            </select>
          </div>
        </div>
      </div>

      {/* SKILL GAP SECTION */}
      {(activeTab === 'all' || activeTab === 'skill_gap') && (
        <section aria-labelledby="skill-gaps-heading" className="space-y-4">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h2 id="skill-gaps-heading" className="text-base font-bold text-slate-950 flex items-center gap-2">
                  <BrainCircuit className="w-4 h-4 text-emerald-800" />
                  <span>Role Requirements: {targetRole}</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Comparison based on {studentProfile.branch} ({studentProfile.cgpa} CGPA) profile and verified skills.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-emerald-800 font-semibold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  {matchedCount} Aligned
                </span>
                <span className="text-xs text-amber-800 font-semibold bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
                  {gapCount} Actionable Gaps
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-1">
              {skillGaps.map((skill, idx) => {
                const isMatched = skill.status === 'matched';
                return (
                  <article
                    key={idx}
                    className={`p-5 rounded-xl border transition-colors flex flex-col justify-between ${
                      isMatched
                        ? 'bg-emerald-50/40 border-emerald-200'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className="font-bold text-xs text-slate-950 leading-snug">{skill.name}</h4>
                        {isMatched ? (
                          <span className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-800">
                            <CheckCircle2 className="w-3 h-3 text-emerald-700" /> Verified
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-200">
                            {skill.impact}
                          </span>
                        )}
                      </div>

                      <div className="text-[11px] text-slate-600 space-y-1 mb-4 font-medium">
                        <div className="flex justify-between">
                          <span className="text-slate-500">Recruiter Requirement:</span>
                          <strong className="text-slate-900">{skill.required}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-500">Current Standing:</span>
                          <strong className="text-slate-900">{skill.current}</strong>
                        </div>
                      </div>
                    </div>

                    <div>
                      {!isMatched ? (
                        <button
                          onClick={onNavigateToTraining}
                          className="w-full py-2 px-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold shadow-xs transition-colors flex items-center justify-center gap-1.5"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>{skill.action}</span>
                          <ArrowRight className="w-3 h-3 ml-0.5" />
                        </button>
                      ) : (
                        <div className="text-[11px] text-emerald-800 font-semibold bg-emerald-100/60 border border-emerald-200/80 rounded-xl flex items-center justify-center py-2 gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-700" />
                          <span>Satisfied in Student Profile</span>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CAREER ROADMAP WINDOW */}
      {(activeTab === 'all' || activeTab === 'roadmap') && (
        <section aria-labelledby="roadmap-heading" className="space-y-4">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-6">
            <div className="pb-3 border-b border-slate-100">
              <h2 id="roadmap-heading" className="text-base font-bold text-slate-950 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-800" />
                <span>Interactive Placement Trajectory Roadmap</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Step-by-step career milestones from 3rd-year ECE coursework to high-package campus placement.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {roadmapSteps.map((step) => {
                const isCompleted = step.status === 'completed';
                const isActive = step.status === 'active';
                return (
                  <div
                    key={step.step}
                    className={`p-5 rounded-xl border transition-colors flex flex-col justify-between ${
                      isActive
                        ? 'bg-white border-2 border-emerald-700 shadow-xs'
                        : isCompleted
                        ? 'bg-emerald-50/40 border-emerald-200'
                        : 'bg-slate-50/60 border-slate-200'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                          isCompleted ? 'bg-emerald-800 text-white' :
                          isActive ? 'bg-emerald-800 text-white ring-4 ring-emerald-100' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {isCompleted ? "✓" : step.step}
                        </span>
                        <span className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                          isCompleted ? 'bg-emerald-100 text-emerald-800' :
                          isActive ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold' : 'bg-slate-200 text-slate-600'
                        }`}>
                          {step.status === 'completed' ? 'Done' : step.status === 'active' ? 'Active Focus' : 'Upcoming'}
                        </span>
                      </div>
                      <h4 className="font-bold text-xs text-slate-950 mb-1">{step.title}</h4>
                      <p className="text-[11px] text-slate-600 leading-relaxed font-medium">{step.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
