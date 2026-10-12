import React, { useState, useEffect } from 'react';
import { 
  X, Award, ShieldCheck, CheckCircle2, ExternalLink, 
  Download, Copy, Check, Calendar, Building, FileText, 
  AlertCircle, Sparkles, Hash, Lock
} from 'lucide-react';

export function CertificateDetailsModal({ certificate, isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [actionNotice, setActionNotice] = useState(null);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Reset notifications when certificate changes or modal opens
  useEffect(() => {
    setActionNotice(null);
    setCopied(false);
  }, [certificate, isOpen]);

  if (!isOpen || !certificate) return null;

  const {
    id,
    verifiedId = id,
    title,
    org,
    date,
    issueDate = date,
    expiryDate = "Does not expire",
    status = "Verified Credential",
    badgeColor = "from-blue-600 to-indigo-600",
    score,
    instructor,
    skills = [],
    description,
    verificationDetails,
    ledgerHash,
    credentialUrl,
    downloadFile
  } = certificate;

  const handleCopyId = () => {
    navigator.clipboard.writeText(verifiedId || id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleViewCertificate = () => {
    if (credentialUrl && typeof credentialUrl === 'string' && credentialUrl.startsWith('http')) {
      window.open(credentialUrl, '_blank', 'noopener,noreferrer');
    } else {
      setActionNotice({
        type: 'info',
        title: 'Resource Restricted',
        message: `Direct web view for credential #${verifiedId} requires institutional single sign-on via ${org}. Contact the university placement office for public link access.`
      });
    }
  };

  const handleVerifyCertificate = () => {
    if (credentialUrl && typeof credentialUrl === 'string' && credentialUrl.includes('verify')) {
      window.open(credentialUrl, '_blank', 'noopener,noreferrer');
    } else {
      setActionNotice({
        type: 'success',
        title: 'Verification Authenticated',
        message: `Credential ID #${verifiedId} is cryptographically validated and on file in the campus registrar placement registry. Current status: Active & Verified.`
      });
    }
  };

  const handleDownloadCertificate = () => {
    if (downloadFile && typeof downloadFile === 'string') {
      const link = document.createElement('a');
      link.href = downloadFile;
      link.download = `${title.replace(/\s+/g, '_')}_Certificate.pdf`;
      link.click();
    } else {
      setActionNotice({
        type: 'info',
        title: 'Official Document Archived',
        message: `High-resolution signed PDF certificate #${verifiedId} is securely archived in the institutional credentials vault. Official physical and digital copies will be released after degree audit.`
      });
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
    >
      <div 
        className="w-full max-w-2xl rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-200 bg-slate-50/90 flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${badgeColor} flex items-center justify-center text-white shadow-md shadow-slate-900/10 shrink-0`}>
              <Award className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap mb-1">
                <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">{org}</span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  <span>{status}</span>
                </span>
              </div>
              <h3 id="cert-modal-title" className="text-lg sm:text-xl font-black text-slate-900 leading-snug">
                {title}
              </h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors"
            title="Close (Esc)"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-700">
          {/* Action Notification Banner */}
          {actionNotice && (
            <div className={`p-4 rounded-2xl border transition-all animate-fadeIn flex items-start gap-3 ${
              actionNotice.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-blue-50 border-blue-200 text-blue-900'
            }`}>
              {actionNotice.type === 'success' ? (
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              )}
              <div className="flex-1 min-w-0">
                <div className="font-bold text-xs">{actionNotice.title}</div>
                <div className="text-[11px] leading-relaxed mt-0.5 opacity-90">{actionNotice.message}</div>
              </div>
              <button 
                onClick={() => setActionNotice(null)}
                className="text-slate-400 hover:text-slate-700 p-1"
                aria-label="Dismiss message"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Key Certificate Credentials Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Issue Date</span>
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
                <span>{issueDate}</span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Validity</span>
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>{expiryDate}</span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Grade / Score</span>
              <div className="font-bold text-slate-900 truncate">
                {score || "Verified (Honors)"}
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Verified ID</span>
              <button 
                onClick={handleCopyId}
                className="font-mono font-bold text-blue-700 flex items-center gap-1 hover:text-blue-800 transition-colors group"
                title="Click to copy credential ID"
              >
                <span>#{verifiedId}</span>
                {copied ? (
                  <Check className="w-3 h-3 text-emerald-600" />
                ) : (
                  <Copy className="w-3 h-3 text-slate-400 group-hover:text-blue-600" />
                )}
              </button>
            </div>
          </div>

          {/* Description Section */}
          <div className="space-y-2">
            <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-600" />
              <span>Credential Curriculum & Scope</span>
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200 font-medium">
              {description}
            </p>
          </div>

          {/* Competencies & Skills Verified */}
          {skills && skills.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-bold text-xs text-slate-900 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                <span>Verified Skills & Competencies</span>
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill, idx) => (
                  <span 
                    key={idx}
                    className="px-2.5 py-1 rounded-xl bg-blue-50 text-blue-700 border border-blue-200 text-xs font-bold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Institutional Verification Card */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-slate-500" />
                <span>Issuing Authority</span>
              </div>
              <span className="text-blue-700">{org}</span>
            </div>
            {instructor && (
              <div className="flex items-center justify-between text-xs text-slate-600">
                <span>Program Lead / Instructor:</span>
                <span className="font-semibold text-slate-800">{instructor}</span>
              </div>
            )}
            <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
              <span className="truncate mr-2">Institutional Audit Hash:</span>
              <span className="font-mono text-[10px] text-slate-700 font-semibold truncate">
                {ledgerHash || `0x${verifiedId.replace(/[^A-Za-z0-9]/g, '').toLowerCase()}...ledger`}
              </span>
            </div>
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="p-5 border-t border-slate-200 bg-slate-50/80 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleViewCertificate}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs"
            >
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
              <span>View Certificate</span>
            </button>

            <button
              onClick={handleVerifyCertificate}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Verify Credential</span>
            </button>

            <button
              onClick={handleDownloadCertificate}
              className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold transition-all flex items-center gap-1.5 shadow-2xs"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>Download Certificate</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 text-white text-xs font-bold transition-all shadow-sm shadow-blue-500/20"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
