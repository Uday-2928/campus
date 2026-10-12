import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, AlertCircle, ExternalLink, FileText, Calendar, Hash, BookmarkCheck } from 'lucide-react';
import { studentProfile } from '../../data/mockData';

export function ApplyModal({ opportunity, isOpen, onClose, onConfirmApplied }) {
  const [selectedResume, setSelectedResume] = useState(studentProfile.resumes[0].id);
  const [applicationId, setApplicationId] = useState(`APP-${Math.floor(100000 + Math.random() * 900000)}`);
  const [appliedDate, setAppliedDate] = useState(new Date().toISOString().split('T')[0]);
  const [interviewDate, setInterviewDate] = useState('');
  const [notes, setNotes] = useState(`Targeting ${opportunity?.title || 'this opportunity'}. Highlighted relevant projects.`);
  const [checklist, setChecklist] = useState({
    resumeReady: true,
    eligibilityConfirmed: true,
    transcriptUploaded: true,
    coverLetterDrafted: false
  });

  if (!isOpen || !opportunity) return null;

  const handleMarkAsApplied = () => {
    onConfirmApplied({
      opportunityId: opportunity.id,
      title: opportunity.title,
      company: opportunity.organization,
      type: opportunity.type,
      applicationId,
      appliedDate,
      interviewDate,
      notes,
      resumeUsed: studentProfile.resumes.find(r => r.id === selectedResume)?.title || "Default Resume"
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
      <div 
        className="w-full max-w-xl rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-700 border border-blue-200 uppercase tracking-wider">
                Application Preparation
              </span>
              <span className="text-xs font-bold text-emerald-700">
                {opportunity.match}% Match
              </span>
            </div>
            <h3 className="font-black text-slate-900 text-base mt-1">
              {opportunity.title}
            </h3>
            <p className="text-xs text-slate-500 font-medium">{opportunity.organization} • {opportunity.stipend}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 overflow-y-auto max-h-[70vh] bg-white">
          {/* Resume Version Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-blue-600" /> Choose Tailored Resume Version
            </label>
            <div className="space-y-2">
              {studentProfile.resumes.map((res) => (
                <label 
                  key={res.id} 
                  className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                    selectedResume === res.id 
                      ? 'bg-blue-50/70 border-blue-400 text-blue-900' 
                      : 'bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input 
                      type="radio" 
                      name="resume" 
                      checked={selectedResume === res.id} 
                      onChange={() => setSelectedResume(res.id)} 
                      className="text-blue-600 focus:ring-blue-500"
                    />
                    <div>
                      <div className="text-xs font-bold text-slate-900">{res.title}</div>
                      <div className="text-[11px] text-slate-500">{res.format} • {res.size} • Updated {res.date}</div>
                    </div>
                  </div>
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-white text-emerald-700 border border-emerald-300 shadow-xs">
                    {res.matchScore}% Score
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Application Checklist */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> AI Application Checklist
            </label>
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
              <label className="flex items-center gap-2 text-slate-700 font-medium cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={checklist.resumeReady} 
                  onChange={(e) => setChecklist({ ...checklist, resumeReady: e.target.checked })} 
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                <span>✓ Resume version formatted for ATS & role keywords</span>
              </label>
              <label className="flex items-center gap-2 text-slate-700 font-medium cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={checklist.eligibilityConfirmed} 
                  onChange={(e) => setChecklist({ ...checklist, eligibilityConfirmed: e.target.checked })} 
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                <span>✓ Academic criteria verified ({studentProfile.cgpa} CGPA, {studentProfile.branch})</span>
              </label>
              <label className="flex items-center gap-2 text-slate-700 font-medium cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={checklist.transcriptUploaded} 
                  onChange={(e) => setChecklist({ ...checklist, transcriptUploaded: e.target.checked })} 
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                <span>✓ Verified academic certificates attached</span>
              </label>
            </div>
          </div>

          {/* Tracking Details */}
          <div>
            <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <BookmarkCheck className="w-4 h-4 text-blue-600" /> Track In My Applications Kanban
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-[11px] text-slate-500 font-semibold block mb-1">Application ID / Reference</span>
                <div className="relative">
                  <Hash className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={applicationId}
                    onChange={(e) => setApplicationId(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:bg-white focus:outline-none focus:border-blue-500 font-medium"
                  />
                </div>
              </div>
              <div>
                <span className="text-[11px] text-slate-500 font-semibold block mb-1">Date Applied</span>
                <div className="relative">
                  <Calendar className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="date"
                    value={appliedDate}
                    onChange={(e) => setAppliedDate(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:bg-white focus:outline-none focus:border-blue-500 font-medium"
                  />
                </div>
              </div>
              <div className="sm:col-span-2">
                <span className="text-[11px] text-slate-500 font-semibold block mb-1">Personal Notes / Follow-up</span>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Notes regarding test rounds, referral contacts, or dates..."
                  className="w-full p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:bg-white focus:outline-none focus:border-blue-500 resize-none font-medium"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 bg-slate-50/80 flex flex-wrap items-center justify-between gap-3">
          <a
            href={
              opportunity.applyLink ||
              (opportunity.source?.toLowerCase().includes('unstop')
                ? 'https://unstop.com'
                : opportunity.source?.toLowerCase().includes('linkedin')
                ? `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(opportunity.title + ' ' + opportunity.organization)}`
                : opportunity.source?.toLowerCase().includes('naukri')
                ? `https://www.naukri.com/${encodeURIComponent(opportunity.title.toLowerCase().replace(/\s+/g, '-'))}-jobs`
                : `https://www.google.com/search?ibp=htl;jobs&q=${encodeURIComponent(opportunity.title + ' ' + opportunity.organization)}`)
            }
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold flex items-center gap-1.5 border border-slate-200 shadow-xs transition-colors"
          >
            <span>Apply on {opportunity.source || 'Official Portal'}</span>
            <ExternalLink className="w-3.5 h-3.5 text-blue-600" />
          </a>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
            >
              Cancel
            </button>
            <button
              onClick={handleMarkAsApplied}
              className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-emerald-600/20 transition-all"
            >
              <BookmarkCheck className="w-4 h-4" />
              <span>Mark as Applied & Track</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
