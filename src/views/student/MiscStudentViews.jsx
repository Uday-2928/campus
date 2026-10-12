import React, { useState } from 'react';
import { 
  Calendar, Clock, Bell, Settings, HelpCircle, 
  LineChart, Sparkles, CheckCircle2, AlertCircle, 
  Bot, Send, Mic, RefreshCw, Bookmark, ArrowRight, 
  ExternalLink, Check, Shield, Sun, Moon 
} from 'lucide-react';
import { notificationsData, opportunitiesData, studentProfile } from '../../data/mockData';

// DEADLINE CENTER
export function DeadlineCenterView({ onOpenOpportunity, opportunities = opportunitiesData }) {
  const urgentDeadlines = opportunities.slice(0, 2);
  const thisMonthDeadlines = opportunities.slice(2, 4);
  const upcomingDeadlines = opportunities.slice(4, 5);

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <h1 className="text-2xl font-bold tracking-tight text-slate-950">Campus Deadline Center</h1>
        <p className="text-xs text-slate-600 mt-1">
          Never miss an interview slot or application deadline with real-time countdown alerts from LinkedIn, Naukri, Google Jobs & Unstop.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-2xl bg-white border border-rose-200 p-5 space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-rose-800 uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-rose-700" /> Closing This Week
            </span>
            <span className="text-xs bg-rose-50 text-rose-800 px-2.5 py-0.5 rounded-full font-semibold border border-rose-200">{urgentDeadlines.length} Deadlines</span>
          </div>

          <div className="space-y-3">
            {urgentDeadlines.map((opp) => (
              <div
                key={opp.id}
                onClick={() => onOpenOpportunity && onOpenOpportunity(opp)}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 cursor-pointer hover:border-rose-300 hover:bg-rose-50/20 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-rose-700 font-semibold uppercase">{opp.deadlineLabel}</span>
                  {opp.source && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700">
                      {opp.source}
                    </span>
                  )}
                </div>
                <h4 className="font-semibold text-xs text-slate-950">{opp.title}</h4>
                <p className="text-[11px] text-slate-500">{opp.organization} • Deadline: {opp.deadline}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-emerald-700" /> This Month
            </span>
            <span className="text-xs bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-full font-semibold border border-emerald-200">{thisMonthDeadlines.length} Active</span>
          </div>

          <div className="space-y-3">
            {thisMonthDeadlines.map((opp) => (
              <div
                key={opp.id}
                onClick={() => onOpenOpportunity && onOpenOpportunity(opp)}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 cursor-pointer hover:border-emerald-300 hover:bg-emerald-50/20 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-emerald-800 font-semibold">{opp.deadlineLabel}</span>
                  {opp.source && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700">
                      {opp.source}
                    </span>
                  )}
                </div>
                <h4 className="font-semibold text-xs text-slate-950">{opp.title}</h4>
                <p className="text-[11px] text-slate-500">{opp.organization} • {opp.stipend}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-5 space-y-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Upcoming Opportunities</span>
            <span className="text-xs bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full font-semibold">Scheduled</span>
          </div>

          <div className="space-y-3">
            {upcomingDeadlines.map((opp) => (
              <div
                key={opp.id}
                onClick={() => onOpenOpportunity && onOpenOpportunity(opp)}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 cursor-pointer hover:border-slate-300 hover:bg-white transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-600 font-semibold">{opp.deadlineLabel}</span>
                  {opp.source && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-200 text-slate-700">
                      {opp.source}
                    </span>
                  )}
                </div>
                <h4 className="font-semibold text-xs text-slate-950">{opp.title}</h4>
                <p className="text-[11px] text-slate-500">{opp.organization} • {opp.stipend}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// NOTIFICATION CENTER
export function NotificationCenterView() {
  const [notifications, setNotifications] = useState(notificationsData);
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = notifications.filter(n => activeCategory === 'All' || n.category === activeCategory);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950">Notification & Alert Center</h1>
          <p className="text-xs text-slate-600 mt-1">High-priority opportunity alerts, drive deadlines, and training milestones.</p>
        </div>
        <button
          onClick={markAllRead}
          className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold border border-slate-200 transition-colors"
        >
          Mark All as Read
        </button>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto">
        {['All', 'Opportunities', 'Deadlines', 'Training', 'Applications', 'Important'].map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              activeCategory === cat ? 'bg-emerald-800 text-white shadow-xs' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map(notif => (
          <div
            key={notif.id}
            className={`p-4 rounded-2xl border transition-colors flex items-start justify-between gap-4 ${
              notif.unread
                ? 'bg-emerald-50/40 border-emerald-200 shadow-xs'
                : 'bg-white border-slate-200 text-slate-600'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-xl mt-0.5 ${notif.unread ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}`}>
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-semibold text-xs text-slate-950 mb-0.5">{notif.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed font-medium">{notif.message}</p>
                <span className="text-[10px] text-slate-400 mt-1 block">{notif.time}</span>
              </div>
            </div>

            <button className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold whitespace-nowrap shrink-0 border border-slate-200 shadow-xs transition-colors">
              {notif.action}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// CAREER ANALYTICS
export function CareerAnalyticsView() {
  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <h1 className="text-2xl font-bold tracking-tight text-slate-950">Career & Skill Analytics</h1>
        <p className="text-xs text-slate-600 mt-1">Growth curves, placement funnel velocity, and benchmark comparisons.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Opportunity Velocity</span>
          <div className="text-2xl font-bold text-emerald-800">18 Matches / Week</div>
          <p className="text-[11px] text-slate-500 font-medium">42% higher match rate than batch average</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Interview Conversion</span>
          <div className="text-2xl font-bold text-emerald-800">66.7% Shortlist Rate</div>
          <p className="text-[11px] text-slate-500 font-medium">Shortlisted for 4 out of 6 applied drives</p>
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-xs">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Skill Growth Index</span>
          <div className="text-2xl font-bold text-emerald-800">+18% This Month</div>
          <p className="text-[11px] text-slate-500 font-medium">TinyML & C optimization mastered</p>
        </div>
      </div>
    </div>
  );
}

// STUDENT SETTINGS
export function StudentSettingsView() {
  const [alerts, setAlerts] = useState({
    campusDrives: true,
    internships: true,
    hackathons: true,
    deadlines: true
  });

  return (
    <div className="space-y-6 animate-fadeIn pb-12 max-w-3xl">
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <h1 className="text-2xl font-bold tracking-tight text-slate-950">Student Account Settings</h1>
        <p className="text-xs text-slate-600 mt-1">Preferences, notifications, and portal display settings.</p>
      </div>

      <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-6 shadow-xs">
        <div>
          <h3 className="text-sm font-semibold text-slate-950 mb-3">Notification Preferences</h3>
          <div className="space-y-3 text-xs">
            {Object.keys(alerts).map(key => (
              <label key={key} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <span className="capitalize text-slate-800 font-semibold">{key.replace(/([A-Z])/g, ' $1')} Alerts</span>
                <input
                  type="checkbox"
                  checked={alerts[key]}
                  onChange={() => setAlerts({ ...alerts, [key]: !alerts[key] })}
                  className="rounded text-emerald-800 focus:ring-emerald-700"
                />
              </label>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <h3 className="text-sm font-semibold text-slate-950 mb-3">Theme & Appearance</h3>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs font-semibold text-slate-800">
            <span>White Background Mode</span>
            <span className="text-emerald-800 font-bold">Active</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// HELP & SUPPORT
export function HelpCenterView() {
  return (
    <div className="space-y-6 animate-fadeIn pb-12 max-w-3xl">
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs">
        <h1 className="text-2xl font-bold tracking-tight text-slate-950">Help & Placement Support</h1>
        <p className="text-xs text-slate-600 mt-1">Frequently asked questions and direct contact to campus placement officers.</p>
      </div>

      <div className="space-y-3 text-xs">
        {[
          { q: "How is my Career Readiness calculated?", a: "The AI aggregates your ATS resume score, verified branch skills, completed aptitude practice modules, and placement cutoff criteria." },
          { q: "Can I apply directly from the platform?", a: "Yes, verified campus drive links redirect directly to authorized campus portal and company career systems with your pre-formatted resume version." },
          { q: "What should I do if my CGPA or branch is updated?", a: "Visit My Profile and click 'Edit Profile'. Changes will immediately recalculate your drive eligibility across all listings." }
        ].map((faq, i) => (
          <div key={i} className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1.5 shadow-xs">
            <h4 className="font-semibold text-slate-950">{faq.q}</h4>
            <p className="text-slate-600 leading-relaxed font-medium">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
