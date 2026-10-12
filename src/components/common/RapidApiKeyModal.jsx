import React, { useState, useEffect } from 'react';
import {
  Key, Shield, AlertTriangle, CheckCircle2, RefreshCw,
  ExternalLink, Eye, EyeOff, X, Sparkles, HelpCircle,
  Wifi, WifiOff, Globe, Server
} from 'lucide-react';
import { getRapidApiKey } from '../../services/jobsApiService';

export function RapidApiKeyModal({
  isOpen,
  onClose,
  apiStatus,
  onTestApi,
  onUpdateApiKey,
  onResetApiKey,
}) {
  const [keyInput, setKeyInput] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);

  useEffect(() => {
    if (isOpen) {
      setKeyInput(getRapidApiKey() || '');
      setTestResult(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleTest = async () => {
    setIsTesting(true);
    try {
      const res = await onTestApi(keyInput.trim());
      setTestResult(res);
    } catch (err) {
      setTestResult({
        success: false,
        status: 'ERROR',
        message: err.message || 'Test failed',
      });
    } finally {
      setIsTesting(false);
    }
  };

  const handleSave = async () => {
    setIsTesting(true);
    try {
      await onUpdateApiKey(keyInput.trim());
      onClose();
    } finally {
      setIsTesting(false);
    }
  };

  const handleReset = async () => {
    setIsTesting(true);
    try {
      await onResetApiKey();
      setKeyInput(getRapidApiKey() || '');
      setTestResult(null);
    } finally {
      setIsTesting(false);
    }
  };

  const currentStatus = testResult || apiStatus;
  const diag = currentStatus?.diagnostic;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-fadeIn font-sans">
      <div className="w-full max-w-xl bg-white rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">

        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-800 text-white flex items-center justify-center shadow-xs">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-base text-slate-950">RapidAPI & JSearch Engine</h3>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                  currentStatus?.isWorking
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                    : 'bg-amber-100 text-amber-800 border-amber-200'
                }`}>
                  {currentStatus?.isWorking ? 'Active & Verified' : 'Configuration Required'}
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Live aggregator for LinkedIn, Naukri & Google for Jobs
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-slate-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 bg-[#faf9f6]">

          {/* Diagnostic Status Box */}
          <div className={`p-4 rounded-2xl border text-xs space-y-2.5 ${
            currentStatus?.isWorking
              ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
              : currentStatus?.status === 403
              ? 'bg-amber-50 border-amber-300 text-amber-950'
              : currentStatus?.status === 429
              ? 'bg-orange-50 border-orange-300 text-orange-950'
              : 'bg-rose-50 border-rose-300 text-rose-950'
          }`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm">
                {currentStatus?.isWorking ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>JSearch Connection Verified</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="w-4 h-4 text-amber-600" />
                    <span>{diag?.title || 'API Key Error Detected'}</span>
                  </>
                )}
              </div>
              {currentStatus?.latency > 0 && (
                <span className="font-mono text-[10px] bg-white px-2 py-0.5 rounded-md border border-slate-200 text-slate-700">
                  {currentStatus.latency}ms
                </span>
              )}
            </div>

            <p className="leading-relaxed">
              {diag?.description || currentStatus?.message || 'Check your RapidAPI key connection below.'}
            </p>

            {/* Actionable instructions if 403 or 429 */}
            {diag?.action && (
              <div className="pt-2 border-t border-slate-200/60 font-medium">
                <strong>Recommended Action:</strong> {diag.action}
              </div>
            )}

            {/* Direct Link button if subscription needed */}
            {diag?.url && (
              <div className="pt-1">
                <a
                  href={diag.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs shadow-xs transition-colors"
                >
                  <span>Open RapidAPI JSearch Subscription Page</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>

          {/* Key Input Section */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Key className="w-3.5 h-3.5 text-slate-500" />
                <span>RapidAPI Key (X-RapidAPI-Key)</span>
              </label>
              <span className="text-[11px] text-slate-500 font-mono">
                Saved in browser localStorage
              </span>
            </div>

            <div className="relative">
              <input
                type={showKey ? 'text' : 'password'}
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="Enter RapidAPI Key (e.g. 96ea509f9fmsh...)"
                className="w-full px-4 py-2.5 pr-20 text-xs font-mono rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent text-slate-900"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                className="absolute right-2 top-1/2 -translate-y-1/2 px-2 py-1 text-slate-400 hover:text-slate-600 text-xs"
              >
                {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Test & Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              onClick={handleTest}
              disabled={isTesting || !keyInput.trim()}
              className="px-4 py-2 rounded-xl bg-white border border-slate-300 hover:border-emerald-600 hover:text-emerald-900 text-slate-700 text-xs font-bold transition-colors flex items-center gap-1.5 disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isTesting ? 'animate-spin' : ''}`} />
              <span>Test Connection</span>
            </button>

            <button
              onClick={handleSave}
              disabled={isTesting}
              className="px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold shadow-xs transition-colors flex items-center gap-1.5 disabled:opacity-50"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Save & Apply Key</span>
            </button>

            <button
              onClick={handleReset}
              disabled={isTesting}
              className="px-3 py-2 rounded-xl text-slate-500 hover:text-slate-800 text-xs font-medium transition-colors ml-auto"
              title="Reset key to default in .env file"
            >
              Reset to .env Default
            </button>
          </div>

          {/* Step-by-Step Setup Guide */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200 text-xs space-y-3">
            <div className="flex items-center gap-1.5 font-bold text-slate-900">
              <Sparkles className="w-4 h-4 text-emerald-700" />
              <span>How to Get a Working Free JSearch Key in 2 Minutes</span>
            </div>

            <ol className="space-y-2 text-slate-600 list-decimal list-inside leading-relaxed">
              <li>
                Visit{' '}
                <a
                  href="https://rapidapi.com/letscrape-6bRBa3QguO5/api/jsearch/pricing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-800 font-bold underline inline-flex items-center gap-0.5"
                >
                  RapidAPI JSearch Pricing <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                Click <strong className="text-slate-900">"Subscribe"</strong> under the <strong className="text-emerald-800">Basic (Free - $0.00)</strong> plan (includes 200 free requests per month).
                <span className="block text-[11px] text-amber-700 font-semibold mt-0.5 ml-4">
                  ⚠️ Note: RapidAPI keys will return HTTP 403 until you click Subscribe to this specific API!
                </span>
              </li>
              <li>
                Go to the <strong className="text-slate-900">Endpoints</strong> tab and copy your <code className="bg-slate-100 px-1 py-0.5 rounded font-mono text-[11px] text-slate-800 font-bold">X-RapidAPI-Key</code>.
              </li>
              <li>
                Paste it into the input above and click <strong className="text-slate-900">"Save & Apply Key"</strong>.
              </li>
            </ol>
          </div>

          {/* Zero Downtime Guarantee Note */}
          <div className="p-3.5 rounded-xl bg-slate-100 text-slate-600 text-[11px] flex items-start gap-2">
            <Globe className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
            <span>
              <strong>Zero-Downtime Architecture:</strong> If your RapidAPI quota is reached, Campus Pilot automatically serves verified live campus drives and Unstop hackathons/competitions so discovery never breaks.
            </span>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-200 bg-white flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Server className="w-3.5 h-3.5 text-slate-400" />
            <span>Proxy: /api/jsearch & Direct Fallback Active</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold transition-colors"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
}
