import React, { useState, useEffect } from 'react';
import { Shield, Lock, User, ArrowRight, ArrowLeft, Key, CheckCircle2, AlertCircle, Database } from 'lucide-react';
import { initAdminAuthDatabase, authenticateAdminInDb, getAdminDatabaseInfo } from '../../services/authDatabase';

export function AdminAuth({ onLoginSuccess, onSwitchToStudent, onBackToLanding }) {
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    initAdminAuthDatabase();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const result = authenticateAdminInDb(adminId, password);
    if (result.success) {
      onLoginSuccess(result.admin);
    } else {
      setError(result.error || 'Invalid official TPO Admin ID or security passkey');
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-slate-900 flex items-center justify-center p-6 relative font-sans">
      <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 p-8 shadow-sm relative z-10">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBackToLanding}
            className="text-xs text-slate-500 hover:text-slate-900 flex items-center gap-1.5 transition-colors font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to home</span>
          </button>

          <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-slate-100 text-slate-700 border border-slate-200 uppercase tracking-wider flex items-center gap-1">
            <Shield className="w-3 h-3 text-slate-600" /> Authorized Admin
          </span>
        </div>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center text-white mx-auto mb-4">
            <Key className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">Admin login</h2>
          <p className="text-xs text-slate-500 mt-1 font-medium">Training and placement office</p>
        </div>


        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Official TPO Admin Email</label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="text"
                value={adminId}
                onChange={(e) => setAdminId(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:bg-white focus:outline-none focus:border-emerald-700 font-medium"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-700">Security Passkey</label>
              <a href="#" className="text-xs text-emerald-800 hover:text-emerald-900 font-medium">Reset 2FA?</a>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:bg-white focus:outline-none focus:border-emerald-700 font-medium"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2"
          >
            <span>Sign in as admin</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <button
            onClick={onSwitchToStudent}
            className="text-xs text-slate-600 hover:text-emerald-800 font-semibold transition-colors"
          >
            Student login
          </button>
        </div>
      </div>
    </div>
  );
}
