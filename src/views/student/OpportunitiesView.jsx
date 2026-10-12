import React, { useState, useEffect } from 'react';
import {
  Search, Filter, Sparkles, Briefcase, GraduationCap,
  Laptop, Trophy, Calendar, Award, BookOpen, Bookmark,
  ArrowUpDown, SlidersHorizontal, Check, RefreshCw,
  Landmark, Loader2, Wifi, WifiOff, ExternalLink, Key
} from 'lucide-react';
import { OpportunityCard } from '../../components/common/OpportunityCard';
import { RapidApiKeyModal } from '../../components/common/RapidApiKeyModal';

export function OpportunitiesView({
  currentSubCategory = 'All',
  onViewDetails,
  onWhyMatch,
  onApply,
  savedOpportunityIds = [],
  onToggleSave,
  onShare,
  opportunities = [],
  isLoading = false,
  isLive = false,
  onRefresh,
  apiStatus,
  onTestApi,
  onUpdateApiKey,
  onResetApiKey,
}) {
  const [selectedCategory, setSelectedCategory] = useState(currentSubCategory);
  const [isApiKeyModalOpen, setIsApiKeyModalOpen] = useState(false);

  useEffect(() => {
    if (currentSubCategory) {
      setSelectedCategory(currentSubCategory);
    }
  }, [currentSubCategory]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWorkMode, setSelectedWorkMode] = useState('All');
  const [minMatchScore, setMinMatchScore] = useState(0);

  // Use the opportunities passed via prop
  const opportunitiesData = opportunities;

  const categories = [
    { id: 'All', label: 'All Opportunities', icon: Sparkles },
    { id: 'Campus Drives', label: 'Campus Drives', icon: GraduationCap },
    { id: 'Jobs', label: 'Jobs For You', icon: Briefcase },
    { id: 'Internships', label: 'Internships', icon: Laptop },
    { id: 'Hackathons', label: 'Hackathons', icon: Trophy },
    { id: 'Workshops', label: 'Workshops & Events', icon: Calendar },
    { id: 'Scholarships', label: 'Scholarships', icon: Award },
    { id: 'Research', label: 'Research Fellowships', icon: BookOpen },
    { id: 'Govt. Jobs', label: 'Govt. & Public Sector', icon: Landmark },
    { id: 'Saved', label: 'Saved Opportunities', icon: Bookmark }
  ];

  const filteredOpportunities = (opportunitiesData || []).filter(opp => {
    if (!opp) return false;
    if (selectedCategory === 'Saved') {
      if (!savedOpportunityIds || !savedOpportunityIds.includes(opp.id)) return false;
    } else if (selectedCategory !== 'All') {
      if (opp.category !== selectedCategory && opp.type !== selectedCategory) return false;
    }

    if (selectedWorkMode !== 'All' && opp.mode !== selectedWorkMode) return false;
    if ((opp.match || 0) < minMatchScore) return false;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchesTitle = (opp.title || '').toLowerCase().includes(q);
      const matchesOrg = (opp.organization || '').toLowerCase().includes(q);
      const matchesSkills = Array.isArray(opp.skills) && opp.skills.some(s => String(s).toLowerCase().includes(q));
      const matchesLocation = (opp.location || '').toLowerCase().includes(q);
      if (!matchesTitle && !matchesOrg && !matchesSkills && !matchesLocation) return false;
    }

    return true;
  });

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 uppercase tracking-wider mb-1">
            <Sparkles className="w-4 h-4 text-emerald-700" />
            <span>Campus Opportunity Discovery</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">Find Your Next Opportunity</h1>
          <p className="text-xs text-slate-600 mt-1">
            {isLive
              ? 'Live listings from LinkedIn, Naukri, Google Jobs & Unstop — updated jobs with real deadlines.'
              : 'Personalized campus drives, internships, and hackathons tailored to your coursework and skill profile.'}
          </p>
          {/* Live data indicator & API Status */}
          <div className="flex flex-wrap items-center gap-2 mt-2">
            {isLoading ? (
              <span className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-600" />
                Querying live listings from LinkedIn, Naukri, Google Jobs & Unstop…
              </span>
            ) : isLive ? (
              <span className="flex items-center gap-1.5 text-[11px] bg-emerald-50 text-emerald-800 border border-emerald-300 px-2.5 py-0.5 rounded-full font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                Live API Active — LinkedIn · Naukri · Google Jobs · Unstop ({opportunitiesData.length} Real Listings)
              </span>
            ) : (
              <span className="flex items-center gap-1.5 text-[11px] bg-amber-50 text-amber-800 border border-amber-300 px-2.5 py-0.5 rounded-full font-semibold">
                <WifiOff className="w-3 h-3" />
                Verified Baseline Mode ({opportunitiesData.length} Opportunities with dynamic deadlines)
              </span>
            )}

            {apiStatus?.keyMasked && apiStatus.keyMasked !== 'None' && (
              <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200 font-mono">
                Key: {apiStatus.keyMasked}
              </span>
            )}

            {onTestApi && (
              <button
                onClick={onTestApi}
                className="text-[10px] font-bold text-emerald-800 hover:text-emerald-950 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 rounded-md transition-colors flex items-center gap-1"
                title="Verify RapidAPI key connection live"
              >
                <span>Check API</span>
              </button>
            )}

            <button
              onClick={() => setIsApiKeyModalOpen(true)}
              className="text-[10px] font-bold text-slate-700 hover:text-emerald-900 bg-white hover:bg-slate-50 border border-slate-300 px-2.5 py-0.5 rounded-md transition-colors flex items-center gap-1 shadow-2xs"
              title="Open RapidAPI / JSearch Key Settings & Subscription Guide"
            >
              <Key className="w-3 h-3 text-slate-500" />
              <span>Configure Key</span>
            </button>
          </div>

          {apiStatus?.tested && (
            <div
              onClick={() => !apiStatus.isWorking && setIsApiKeyModalOpen(true)}
              className={`mt-2 text-[11px] px-3 py-1.5 rounded-xl border flex items-center justify-between gap-2 max-w-xl transition-all ${
                apiStatus.isWorking
                  ? 'bg-emerald-50/80 border-emerald-300 text-emerald-900 font-medium'
                  : 'bg-rose-50/80 border-rose-300 text-rose-900 font-medium cursor-pointer hover:bg-rose-100/80 hover:border-rose-400'
              }`}
              title={!apiStatus.isWorking ? 'Click to view diagnosis and fix RapidAPI key' : ''}
            >
              <div className="flex items-center gap-2">
                <span>{apiStatus.message}</span>
                {!apiStatus.isWorking && (
                  <span className="text-[10px] font-bold underline text-rose-800 shrink-0">
                    Fix / Configure →
                  </span>
                )}
              </div>
              {apiStatus.latency > 0 && <span className="font-mono text-[10px] text-slate-500 shrink-0">{apiStatus.latency}ms</span>}
            </div>
          )}
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">
            <span className="font-bold text-emerald-800">{isLoading ? '…' : filteredOpportunities.length}</span>
            <span>Matching Opportunities Available</span>
          </div>
          {onRefresh && (
            <button
              onClick={onRefresh}
              disabled={isLoading}
              className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 hover:text-emerald-700 border border-slate-200 bg-white hover:bg-emerald-50 hover:border-emerald-300 px-3 py-1.5 rounded-lg transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh Jobs
            </button>
          )}
        </div>
      </div>

      {/* Category Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap flex items-center gap-2 transition-colors shrink-0 ${
                isSelected
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
              <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-semibold ${
                isSelected
                  ? 'bg-emerald-950/40 text-emerald-50'
                  : 'bg-slate-100 text-slate-600'
              }`}>
                {cat.id === 'All'
                  ? (opportunitiesData || []).length
                  : cat.id === 'Saved'
                  ? (savedOpportunityIds || []).length
                  : (opportunitiesData || []).filter(o => o.category === cat.id || o.type === cat.id).length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search & Filter Controls */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search internships, jobs, hackathons by title, company, or skills..."
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <select
            value={selectedWorkMode}
            onChange={(e) => setSelectedWorkMode(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-semibold focus:outline-none focus:border-blue-500 flex-1 md:flex-initial"
          >
            <option value="All">All Modes</option>
            <option value="Hybrid">Hybrid</option>
            <option value="On-site">On-site</option>
            <option value="Online">Online / Virtual</option>
          </select>

          <select
            value={minMatchScore}
            onChange={(e) => setMinMatchScore(Number(e.target.value))}
            className="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-semibold focus:outline-none focus:border-blue-500 flex-1 md:flex-initial"
          >
            <option value={0}>Any Match %</option>
            <option value={80}>≥ 80% Match</option>
            <option value={90}>≥ 90% Match Only</option>
          </select>
        </div>
      </div>

      {/* Grid of Opportunity Cards */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 animate-pulse">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-lg bg-slate-100 shrink-0" />
                <div className="space-y-2 flex-1">
                  <div className="h-3 bg-slate-100 rounded-full w-3/4" />
                  <div className="h-4 bg-slate-100 rounded-full w-full" />
                </div>
              </div>
              <div className="h-px bg-slate-100" />
              <div className="grid grid-cols-2 gap-2">
                {Array.from({ length: 4 }).map((_, j) => (
                  <div key={j} className="h-3 bg-slate-100 rounded-full" />
                ))}
              </div>
              <div className="flex gap-2 flex-wrap">
                {Array.from({ length: 4 }).map((_, j) => (
                  <div key={j} className="h-6 w-16 bg-slate-100 rounded-full" />
                ))}
              </div>
              <div className="flex gap-2 pt-2">
                <div className="h-9 flex-1 bg-slate-100 rounded-lg" />
                <div className="h-9 flex-1 bg-emerald-100 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredOpportunities.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-3xl bg-white border border-slate-200 shadow-xs">
          <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto mb-3 text-slate-400">
            <Search className="w-6 h-6" />
          </div>
          <h3 className="font-bold text-slate-800 text-base mb-1">
            {selectedCategory === 'Saved' 
              ? "No saved opportunities yet" 
              : "We're still looking. Complete your profile to improve recommendations."}
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
            {selectedCategory === 'Saved'
              ? "Save opportunities you want to revisit, apply to, or track later."
              : "Try clearing filters or search by broader keywords like 'Python', 'ECE', or 'AI'."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredOpportunities.map((opp) => (
            <OpportunityCard
              key={opp.id}
              opportunity={opp}
              onViewDetails={onViewDetails}
              onWhyMatch={onWhyMatch}
              onApply={onApply}
              isSaved={Array.isArray(savedOpportunityIds) && savedOpportunityIds.includes(opp.id)}
              onToggleSave={onToggleSave}
              onShare={onShare}
            />
          ))}
        </div>
      )}

      {/* RapidAPI & JSearch Integration Diagnostics Modal */}
      <RapidApiKeyModal
        isOpen={isApiKeyModalOpen}
        onClose={() => setIsApiKeyModalOpen(false)}
        apiStatus={apiStatus}
        onTestApi={onTestApi}
        onUpdateApiKey={onUpdateApiKey}
        onResetApiKey={onResetApiKey}
      />
    </div>
  );
}
