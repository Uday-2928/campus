import React, { useState, useEffect } from 'react';
import {
  CheckCircle2, Clock, Calendar, Building, ArrowRight,
  Plus, MoreVertical, Edit3, Trash2, Sparkles, Filter,
  ExternalLink, ChevronRight, Briefcase, GraduationCap, Laptop, Trophy
} from 'lucide-react';
import { initialApplications } from '../../data/mockData';
import {
  fetchApplications,
  updateApplicationStage,
  deleteApplication,
  isSupabaseActive
} from '../../services/supabaseService';

export function ApplicationTrackerView({
  applications: parentApplications,
  onUpdateApplications,
  onAddNewApplication
}) {
  const [applications, setApplications] = useState(parentApplications || initialApplications);

  useEffect(() => {
    if (parentApplications) {
      setApplications(parentApplications);
    }
  }, [parentApplications]);

  useEffect(() => {
    if (isSupabaseActive() && !parentApplications) {
      fetchApplications().then(({ data }) => {
        if (data && data.length > 0) setApplications(data);
      });
    }
  }, [parentApplications]);

  const columns = [
    { id: "Saved", label: "Saved for Later", badgeColor: "bg-slate-100 text-slate-700" },
    { id: "Interested", label: "Interested", badgeColor: "bg-blue-50 text-blue-700 border-blue-200" },
    { id: "Applied", label: "Applied", badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200" },
    { id: "Assessment", label: "Online Assessment", badgeColor: "bg-amber-50 text-amber-800 border-amber-200" },
    { id: "Interview", label: "Interview Rounds", badgeColor: "bg-purple-50 text-purple-700 border-purple-200" },
    { id: "Selected", label: "Offer Received 🎉", badgeColor: "bg-emerald-100 text-emerald-900 border-emerald-300 font-bold" }
  ];

  const moveStage = (appId, nextStage) => {
    const updated = applications.map(app => {
      if (app.id === appId) {
        return { ...app, stage: nextStage };
      }
      return app;
    });
    setApplications(updated);
    if (onUpdateApplications) {
      onUpdateApplications(updated);
    }
    updateApplicationStage(appId, nextStage);
  };

  const handleDeleteApp = (appId) => {
    const updated = applications.filter(app => app.id !== appId);
    setApplications(updated);
    if (onUpdateApplications) {
      onUpdateApplications(updated);
    }
    deleteApplication(appId);
  };

  // Helper to determine platform badge
  const getSourceBadge = (company = '') => {
    const c = company.toLowerCase();
    if (c.includes('unstop')) return <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-violet-50 text-violet-700 border border-violet-200">Unstop</span>;
    if (c.includes('google')) return <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">Google Jobs</span>;
    if (c.includes('qualcomm') || c.includes('texas') || c.includes('intel')) return <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">LinkedIn</span>;
    if (c.includes('amazon') || c.includes('deloitte')) return <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">Naukri</span>;
    return <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">Campus TPO</span>;
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Header Banner */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-800 uppercase tracking-wider mb-1">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            <span>Placement Funnel Management</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">My Applications Tracker</h1>
          <p className="text-xs text-slate-600 mt-1">
            Real-time tracking of assessment rounds, technical interviews, and placement offers across campus drives and external portals.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-xs text-slate-700 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200 font-semibold flex items-center gap-2">
            <span>Total Tracked:</span>
            <strong className="text-emerald-800 font-bold text-sm">{(applications || []).length}</strong>
          </div>
          {onAddNewApplication && (
            <button
              onClick={onAddNewApplication}
              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-emerald-800 hover:bg-emerald-900 text-white px-3.5 py-2 rounded-xl transition-colors shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>Explore Opportunities</span>
            </button>
          )}
        </div>
      </div>

      {/* Kanban Board Container */}
      <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar items-start min-h-[580px]">
        {columns.map((col) => {
          const colApps = (applications || []).filter(a => a?.stage === col.id);
          return (
            <div
              key={col.id}
              className="w-80 shrink-0 rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 flex flex-col max-h-[720px] shadow-xs"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-xs text-slate-950">{col.label}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${col.badgeColor}`}>
                    {colApps.length}
                  </span>
                </div>
              </div>

              {/* Cards in Column */}
              <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                {colApps.length === 0 ? (
                  <div className="text-center py-10 text-slate-400 text-xs border border-dashed border-slate-200 rounded-xl bg-white/50 font-medium">
                    No active applications
                  </div>
                ) : (
                  colApps.map((app) => (
                    <article
                      key={app.id}
                      className="p-4 rounded-xl bg-white border border-slate-200 hover:border-slate-300 shadow-xs transition-all space-y-3"
                    >
                      {/* Top row */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap mb-1">
                            <span className="text-[10px] font-medium uppercase tracking-[0.1em] text-slate-500 truncate block">
                              {app.company}
                            </span>
                            {getSourceBadge(app.company)}
                          </div>
                          <h4 className="font-bold text-xs text-slate-950 leading-snug line-clamp-2">
                            {app.role}
                          </h4>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200 shrink-0 font-medium">
                          {app.type || 'Full-time'}
                        </span>
                      </div>

                      {/* Status badge */}
                      {app.statusBadge && (
                        <div className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                          {app.statusBadge}
                        </div>
                      )}

                      {/* Next action */}
                      {app.nextAction && (
                        <div className="text-[11px] text-slate-600 leading-relaxed font-medium bg-slate-50 p-2 rounded-lg border border-slate-100">
                          <strong className="text-slate-900 font-semibold">Next Step:</strong> {app.nextAction}
                        </div>
                      )}

                      {/* Notes if any */}
                      {app.notes && (
                        <p className="text-[10px] text-slate-500 italic line-clamp-2 font-medium">
                          "{app.notes}"
                        </p>
                      )}

                      {/* Footer actions */}
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                        <span className="font-medium text-[10px] text-slate-400">
                          Applied: {app.appliedDate || 'Recent'}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <select
                            value={app.stage}
                            onChange={(e) => moveStage(app.id, e.target.value)}
                            className="bg-slate-50 text-slate-700 font-semibold text-[10px] rounded-lg px-2 py-1 border border-slate-200 focus:outline-none focus:border-emerald-700 cursor-pointer"
                          >
                            {columns.map(c => (
                              <option key={c.id} value={c.id}>{c.label}</option>
                            ))}
                          </select>
                          <button
                            onClick={() => handleDeleteApp(app.id)}
                            title="Remove Application"
                            className="p-1 hover:text-rose-600 rounded-lg hover:bg-rose-50 text-slate-400 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
