import React, { useState, useRef } from 'react';
import { Sparkles, Bot, ArrowRight, ShieldCheck, CheckCircle2, Clock, MapPin, DollarSign } from 'lucide-react';
import { opportunitiesData } from '../../data/mockData';

export function Levitating3DStage({ onSelectOpportunity }) {
  const containerRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 6, y: -4 });
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    // Smooth tilt angles
    const rotX = -(y / (rect.height / 2)) * 10 + 4;
    const rotY = (x / (rect.width / 2)) * 14;
    setRotate({ x: rotX, y: rotY });
  };

  const handleMouseLeave = () => {
    // Reset to gentle resting 3D angle
    setRotate({ x: 6, y: -4 });
    setHoveredIdx(null);
  };

  const cards = [
    {
      opp: opportunitiesData[1], // Google DeepMind
      title: "Google DeepMind",
      role: "Associate Graduate Engineer",
      package: "₹28.5 - 34 LPA",
      badge: "Campus Placement",
      match: 94,
      animClass: "animate-levitate-1",
      delay: "0s"
    },
    {
      opp: opportunitiesData[0], // NVIDIA Labs
      title: "NVIDIA Labs",
      role: "AI Systems Research Intern",
      package: "₹85,000 / month",
      badge: "⭐ #1 Top Match",
      match: 96,
      animClass: "animate-levitate-2",
      delay: "0.4s",
      isFeatured: true
    },
    {
      opp: opportunitiesData[2], // Microsoft
      title: "Microsoft & OpenAI",
      role: "GenAI Global Hackathon",
      package: "₹15,00,000 Prize",
      badge: "🔥 Closing in 3d",
      match: 91,
      animClass: "animate-levitate-3",
      delay: "0.8s"
    }
  ];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full max-w-5xl py-8 cursor-pointer select-none relative"
    >
      {/* 3D Stage Container */}
      <div
        className="relative w-full flex flex-col items-center"
      >
        {/* Floating Holographic Satellite Badges in 3D Space */}
        <div
          style={{ transform: 'translateZ(70px) translateX(-180px) translateY(-30px)' }}
          className="absolute hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
          <span>Verified: 8.84 CGPA Eligible</span>
        </div>

        <div
          style={{ transform: 'translateZ(85px) translateX(190px) translateY(-25px)' }}
          className="absolute hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700"
        >
          <Sparkles className="w-4 h-4 text-purple-600 animate-pulse" />
          <span>ATS Score: 84% Ready</span>
        </div>

        {/* 3 Levitating Cards Stage */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full preserve-3d">
          {cards.map((item, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => onSelectOpportunity && onSelectOpportunity(item.opp)}
                className="relative flex flex-col items-center group preserve-3d"
              >
                {/* Physical Levitating Card */}
                <div
                  style={{
                    transform: isHovered
                      ? 'translateZ(85px) translateY(-32px) scale(1.04)'
                      : undefined
                  }}
                  className={`w-full rounded-2xl bg-white border p-6 transition-all duration-300
                    ${item.isFeatured ? 'border-emerald-300 ring-2 ring-emerald-200/20' : 'border-slate-200'}
                    ${!isHovered ? item.animClass : ''}
                    hover:border-emerald-400 hover:shadow-xs`}
                >
                  {/* Subtle 3D Depth Glare */}
                  <div className="absolute inset-0 rounded-3xl bg-slate-50 pointer-events-none" />

                  {/* Card Content with 3D Z-depth Pop */}
                  <div className="relative z-10 space-y-3">
                    {/* Top Row */}
                    <div className="flex items-center justify-between">
                      <div className={`w-11 h-11 rounded-2xl bg-slate-900 flex items-center justify-center text-white font-black text-sm`}>
                        {item.opp.logoText}
                      </div>

                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 shadow-xs">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{item.match}% Fit</span>
                      </div>
                    </div>

                    {/* Badge */}
                    <div className="text-[11px] font-extrabold text-blue-700 uppercase tracking-wider">
                      {item.badge}
                    </div>

                    {/* Titles */}
                    <div>
                      <h4 className="text-base font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-slate-500 font-semibold truncate mt-0.5">
                        {item.role}
                      </p>
                    </div>

                    {/* Package */}
                    <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                      <span className="text-slate-500 font-medium">Stipend / CTC</span>
                      <span className="font-extrabold text-emerald-700">{item.package}</span>
                    </div>

                    {/* Skills pills */}
                    <div className="flex flex-wrap gap-1 pt-1">
                      {item.opp.skills.slice(0, 3).map((sk, sIdx) => (
                        <span
                          key={sIdx}
                          className="text-[10px] px-2 py-0.5 rounded-lg bg-slate-100 text-slate-700 font-semibold border border-slate-200"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>

                    {/* Hover CTA */}
                    <div className="pt-2 flex items-center justify-between text-xs font-bold text-blue-600 group-hover:text-blue-700">
                      <span>View 3D Match Breakdown</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>

                {/* Ground Levitating Shadow (Pulses with height) */}
                <div
                  className={`
                    w-4/5 h-4 mt-3 rounded-full bg-slate-800/15 animate-shadow-pulse pointer-events-none transition-all duration-300
                    ${isHovered ? 'scale-75 opacity-15 filter blur-xl' : ''}
                  `}
                />
              </div>
            );
          })}
        </div>

        {/* 3D Stage Platform Floor Glow */}
        <div className="w-full h-8 mt-2 rounded-full bg-gradient-to-r from-transparent via-blue-500/10 to-transparent blur-xl pointer-events-none" />
      </div>
    </div>
  );
}
