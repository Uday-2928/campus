import React, { useState } from 'react';
import { Search, X, Sparkles, ArrowRight, Briefcase, GraduationCap, Trophy, Calendar, MapPin, Building } from 'lucide-react';
import { opportunitiesData } from '../../data/mockData';

export function GlobalSearchModal({ isOpen, onClose, onSelectOpportunity, onNavigate, opportunities = opportunitiesData }) {
  const [query, setQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  if (!isOpen) return null;

  const quickSuggestions = [
    "ECE internships in Hyderabad",
    "AI hackathons closing this week",
    "Jobs requiring Python",
    "Workshops for VLSI & TinyML",
    "High stipend campus drives"
  ];

  const filteredOpportunities = (opportunities || []).filter(opp => {
    if (!opp) return false;
    const matchesFilter = selectedFilter === 'All' || opp.category === selectedFilter || opp.type === selectedFilter;
    if (!matchesFilter) return false;

    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      (opp.title || '').toLowerCase().includes(q) ||
      (opp.organization || '').toLowerCase().includes(q) ||
      (opp.location || '').toLowerCase().includes(q) ||
      (Array.isArray(opp.skills) && opp.skills.some(s => String(s).toLowerCase().includes(q))) ||
      (opp.description || '').toLowerCase().includes(q) ||
      (opp.category || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
      <div 
        className="w-full max-w-3xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Input Bar */}
        <div className="p-4 border-b border-slate-200 flex items-center gap-3 bg-slate-50/80">
          <div className="p-2 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div className="flex-1 relative">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask or search: 'ECE internships in Hyderabad', 'Python jobs'..."
              className="w-full bg-transparent text-slate-900 placeholder-slate-400 text-base md:text-lg focus:outline-none pr-8 font-medium"
              autoFocus
            />
          </div>
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-200"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          <button 
            onClick={onClose}
            className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-200 text-slate-700 hover:bg-slate-300"
          >
            ESC
          </button>
        </div>

        {/* Quick Suggestion Pills */}
        <div className="px-5 py-3 border-b border-slate-100 bg-white flex items-center gap-2 overflow-x-auto text-xs no-scrollbar">
          <span className="text-slate-500 font-bold whitespace-nowrap flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-blue-600" /> AI Suggestions:
          </span>
          {quickSuggestions.map((sug, idx) => (
            <button
              key={idx}
              onClick={() => setQuery(sug)}
              className="whitespace-nowrap px-2.5 py-1 rounded-full bg-slate-100 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300 text-slate-700 border border-slate-200 transition-all text-xs font-medium"
            >
              {sug}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div className="px-5 py-2.5 border-b border-slate-100 flex items-center gap-2 overflow-x-auto text-xs bg-slate-50/60">
          {['All', 'Internships', 'Campus Drives', 'Hackathons', 'Workshops', 'Jobs', 'Scholarships'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-3 py-1 rounded-lg font-bold transition-all ${
                selectedFilter === cat
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results list */}
        <div className="p-4 overflow-y-auto space-y-3 flex-1 bg-slate-50/40">
          {filteredOpportunities.length === 0 ? (
            <div className="text-center py-12 px-4">
              <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-3 text-slate-400">
                <Search className="w-6 h-6" />
              </div>
              <h4 className="text-slate-800 font-bold mb-1">No matching opportunities found</h4>
              <p className="text-slate-500 text-sm max-w-sm mx-auto">
                Try searching by skill (e.g. "Python"), company ("Google"), or type ("Hackathon").
              </p>
            </div>
          ) : (
            filteredOpportunities.map((opp) => (
              <div
                key={opp.id}
                onClick={() => {
                  onSelectOpportunity(opp);
                  onClose();
                }}
                className="p-3.5 rounded-2xl bg-white hover:bg-blue-50/40 border border-slate-200 hover:border-blue-400 cursor-pointer transition-all flex items-center justify-between group shadow-xs"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${opp.logoColor} flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm`}>
                    {opp.logoText}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-extrabold text-slate-900 text-sm group-hover:text-blue-600 transition-colors truncate">
                        {opp.title}
                      </h4>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                        {opp.type}
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                        {opp.match}% Match
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-slate-500 mt-1 flex-wrap">
                      <span className="flex items-center gap-1 font-bold text-slate-700">
                        <Building className="w-3.5 h-3.5 text-slate-400" /> {opp.organization}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" /> {opp.location}
                      </span>
                      <span className="text-blue-700 font-bold">
                        {opp.stipend}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pl-3 shrink-0">
                  <span className="text-xs text-rose-700 font-bold bg-rose-50 px-2.5 py-1 rounded-md border border-rose-200">
                    {opp.deadlineLabel}
                  </span>
                  <div className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-blue-600 group-hover:text-white flex items-center justify-center text-slate-500 transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer shortcuts */}
        <div className="p-3 border-t border-slate-200 bg-white text-xs text-slate-500 flex items-center justify-between px-5 font-medium">
          <div className="flex items-center gap-4">
            <span>Press <kbd className="px-1.5 py-0.5 bg-slate-100 rounded border border-slate-300 text-slate-800">↵</kbd> to open</span>
            <span><kbd className="px-1.5 py-0.5 bg-slate-100 rounded border border-slate-300 text-slate-800">ESC</kbd> to dismiss</span>
          </div>
          <span className="text-blue-700 font-bold flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> AI Engine Active
          </span>
        </div>
      </div>
    </div>
  );
}
