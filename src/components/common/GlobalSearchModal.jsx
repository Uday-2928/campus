import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { opportunitiesData } from '../../data/mockData';

export function GlobalSearchModal({ isOpen, onClose, onSelectOpportunity, opportunities = opportunitiesData }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('');
  const dialog = useRef(null);
  useEffect(() => {
    const node = dialog.current;
    if (!isOpen) return;
    node.showModal();
    node.querySelector('input').focus();
    return () => node.close();
  }, [isOpen]);

  if (!isOpen) return null;
  const categories = [...new Set(opportunities.map(opp => opp.category || opp.type).filter(Boolean))];
  const results = opportunities.filter(opp => {
    if (filter && filter !== opp.category && filter !== opp.type) return false;
    return [opp.title,opp.organization,opp.location,opp.description,opp.type,opp.category,opp.skills]
      .join(' ').toLowerCase().includes(query.toLowerCase().trim());
  });
  function choose(opp) {
    onClose();
    onSelectOpportunity(opp);
  }

  return (
    <dialog className="finder" ref={dialog} aria-label="Search opportunities" onCancel={onClose}>
      <div>
        <Search size={18}/>
        <input aria-label="Search by keyword" type="search" placeholder="Role, company, skill or city"
          value={query} onChange={event => setQuery(event.target.value)}
          onKeyDown={event => {
            if (event.key === 'Enter' && !event.nativeEvent.isComposing && results.length) choose(results[0]);
          }}/>
        <button aria-label="Close search" onClick={onClose}><X size={18}/></button>
      </div>
      <div>
        <select aria-label="Filter results" value={filter} onChange={event => setFilter(event.target.value)}>
          <option value="">All categories</option>
          {categories.map(cat => <option key={cat}>{cat}</option>)}
        </select>
        <small role="status">{results.length} results</small>
      </div>
      <section>
        {!results.length && <p>Try another keyword or choose all categories.</p>}
        {results.map(opp => (
          <button key={opp.id} onClick={() => choose(opp)}>
            <strong>{opp.title}</strong>
            <span>{[opp.organization,opp.type,opp.location].filter(Boolean).join(' · ')}</span>
            <span>{[opp.stipend,opp.deadlineLabel,opp.match != null && opp.match + '% fit'].filter(Boolean).join(' · ')}</span>
          </button>
        ))}
      </section>
    </dialog>
  );
}
