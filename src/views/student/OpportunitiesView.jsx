import React, { useState, useEffect } from 'react';
import { Search, RefreshCw } from 'lucide-react';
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
    { id: 'All', label: 'All Opportunities' },
    { id: 'Campus Drives', label: 'Campus Drives' },
    { id: 'Jobs', label: 'Jobs For You' },
    { id: 'Internships', label: 'Internships' },
    { id: 'Hackathons', label: 'Hackathons' },
    { id: 'Workshops', label: 'Workshops & Events' },
    { id: 'Scholarships', label: 'Scholarships' },
    { id: 'Research', label: 'Research Fellowships' },
    { id: 'Govt. Jobs', label: 'Govt. & Public Sector' },
    { id: 'Saved', label: 'Saved Opportunities' }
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
      const q = searchQuery.trim().toLowerCase();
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
      <div className="section-head">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Opportunities</h1>
          <p role="status" className="mt-2 text-sm text-slate-600">
            {isLoading ? 'Checking for listings…' : (isLive ? 'Live listings' : 'Sample listings') + ' · ' + filteredOpportunities.length + ' results'}
          </p>
        </div>
        {onRefresh && <button className="text-link" onClick={onRefresh} disabled={isLoading}>
          <RefreshCw size={15}/>Refresh
        </button>}
      </div>
      <div className="filters">
        <label><Search size={18}/>
          <input type="search" aria-label="Search opportunities" placeholder="Role, company, skill or city"
            value={searchQuery} onChange={e => setSearchQuery(e.target.value)}/>
        </label>
        <select aria-label="Category" value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>
              {cat.label} ({cat.id === 'All' ? opportunitiesData.length : cat.id === 'Saved'
                ? savedOpportunityIds.length
                : opportunitiesData.filter(o => o.category === cat.id || o.type === cat.id).length})
            </option>
          ))}
        </select>
        <select aria-label="Work mode" value={selectedWorkMode} onChange={e => setSelectedWorkMode(e.target.value)}>
          <option value="All">All modes</option>
          {[...new Set(['Hybrid','On-site','Online', ...opportunitiesData.map(o => o.mode).filter(Boolean)])].map(mode =>
            <option key={mode}>{mode}</option>
          )}
        </select>
        <select aria-label="Minimum match" value={minMatchScore} onChange={e => setMinMatchScore(Number(e.target.value))}>
          <option value={0}>Any match</option>
          <option value={80}>80% or more</option>
          <option value={90}>90% or more</option>
        </select>
      </div>
      <div className="source-settings">
        <details>
          <summary>Listing sources & settings</summary>
          <p>LinkedIn, Naukri, Google Jobs and Unstop</p>
          {apiStatus?.keyMasked && <p>API key · {apiStatus.keyMasked}</p>}
          <div className="flex flex-wrap gap-5">
            {onTestApi && <button className="text-link" onClick={onTestApi}>Check API</button>}
            <button className="text-link" onClick={() => setIsApiKeyModalOpen(true)}>Configure key</button>
          </div>
          {apiStatus?.tested && <p role="status">{apiStatus.message} {apiStatus.latency > 0 && apiStatus.latency + 'ms'}</p>}
        </details>
        {(searchQuery || selectedWorkMode !== 'All' || minMatchScore || selectedCategory !== 'All') ?
          <button className="text-link" onClick={() => {
            setSearchQuery('');
            setMinMatchScore(0);
            setSelectedWorkMode('All');
            setSelectedCategory('All');
          }}>Reset filters</button> : null}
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
              : "No opportunities match these filters."}
          </h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
            {selectedCategory === 'Saved'
              ? "Save opportunities you want to revisit, apply to, or track later."
              : "Try clearing filters or search by broader keywords like 'Python', 'ECE', or 'AI'."}
          </p>
        </div>
      ) : (
        <div className="listings">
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
