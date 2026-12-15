import React from 'react';
import { Bookmark, Share2 } from 'lucide-react';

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
    source,
  } = opportunity;

  return (
    <article className="listing">
      <span className="monogram">{logoText}</span>
      <button className="listing-name" onClick={() => onViewDetails(opportunity)}>
        <strong>{title}</strong>
        <small>{[organization, location, mode && !location?.includes(mode) && mode].filter(Boolean).join(' · ')}</small>
      </button>
      <div className="listing-pay">{stipend}<small>{deadlineLabel}</small></div>
      <button className="fit" onClick={() => onWhyMatch(opportunity)} title="Why this match?">
        {match != null ? match + '% fit' : 'Why this role?'}
      </button>
      <div className="listing-actions">
        <button onClick={() => onToggleSave(id)} aria-pressed={isSaved} title={isSaved ? 'Saved' : 'Save opportunity'}>
          <Bookmark size={18} fill={isSaved ? 'currentColor' : 'none'}/>
        </button>
        <button onClick={() => onShare(opportunity)} title="Share"><Share2 size={17}/></button>
        <button className="action" onClick={() => onApply(opportunity)}>Apply</button>
      </div>
      <details className="listing-info">
        <summary>Requirements</summary>
        <p>{[type, source].filter(Boolean).join(' · ')}</p>
        <p>{eligibility}</p>
        {Array.isArray(skills) && <p>{skills.join(', ')}</p>}
        <button className="text-link" onClick={() => onViewDetails(opportunity)}>View Details</button>
      </details>
    </article>
  );
}
