import React from 'react';
import { CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

export function ToastContainer({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed top-20 right-6 z-40 flex flex-col gap-2.5 max-w-sm pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto p-3.5 rounded-2xl border shadow-xl flex items-start gap-3 backdrop-blur-xl animate-slideLeft transition-all ${
            t.type === 'success'
              ? 'bg-[#0a1b24]/90 border-emerald-500/40 text-slate-100 shadow-emerald-950/40'
              : t.type === 'warning'
              ? 'bg-[#221808]/90 border-amber-500/40 text-slate-100 shadow-amber-950/40'
              : 'bg-[#0f172a]/90 border-cyan-500/40 text-slate-100 shadow-cyan-950/40'
          }`}
        >
          {t.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />}
          {t.type === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />}
          {t.type === 'info' && <Info className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />}

          <div className="flex-1 min-w-0 text-xs">
            {t.title && <h5 className="font-bold text-slate-100 mb-0.5">{t.title}</h5>}
            <p className="text-slate-300 leading-relaxed">{t.message}</p>
          </div>

          <button
            onClick={() => onDismiss(t.id)}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
