import React, { useState } from 'react';
import { AlertOctagon, ShieldAlert, KeyRound, Unlock, RefreshCw, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { verifyUserInDatabase } from '../lib/supabaseClient';
import { getWebsiteLockdown, setWebsiteLockdown, formatDateTime, WebsiteLockdownState } from '../utils/sessionManager';

interface EmergencyLockdownViewProps {
  onRestored: () => void;
}

export const EmergencyLockdownView: React.FC<EmergencyLockdownViewProps> = ({ onRestored }) => {
  const [lockdownState, setLockdownState] = useState<WebsiteLockdownState>(getWebsiteLockdown());
  const [showOverrideModal, setShowOverrideModal] = useState(false);
  const [overridePassword, setOverridePassword] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [overrideError, setOverrideError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setOverrideError('');

    const result = await verifyUserInDatabase(adminEmail, overridePassword, 'Admin');
    if (result.success) {
      setWebsiteLockdown(false);
      setSuccessMsg('Central lockdown lifted. Restoring normal portal operations...');
      setTimeout(() => {
        onRestored();
      }, 1000);
    } else {
      setOverrideError('Invalid administrator credentials. Access denied.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden font-sans select-none">
      {/* Background glowing alert grid effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/40 via-[#0F172A] to-[#020617] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none"></div>

      {/* Top flashing emergency banner */}
      <div className="w-full max-w-3xl bg-red-500/10 border border-red-500/30 rounded-2xl p-4 mb-6 text-center backdrop-blur-md relative z-10 flex items-center justify-center gap-3">
        <span className="flex h-3 w-3 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
        </span>
        <span className="text-red-400 font-mono font-bold tracking-widest text-xs uppercase">
          MoSJE Central Command • Security Protocol 99-TERMINATE Active
        </span>
      </div>

      {/* Main Lockdown Center Box */}
      <div className="w-full max-w-2xl bg-slate-900/90 border border-red-900/50 rounded-3xl p-8 sm:p-12 shadow-2xl backdrop-blur-xl relative z-10 text-center">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-red-500/10 border border-red-500/30 flex items-center justify-center mb-6 shadow-inner animate-pulse">
          <AlertOctagon className="w-10 h-10 text-red-500" />
        </div>

        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight mb-3">
          Portal Emergency Shutdown
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-lg mx-auto leading-relaxed mb-8">
          The entire <strong className="text-slate-200">ArthSetu Financial OS</strong> and all public services, onboarding forms, and scheme matching endpoints have been terminated by Administrative Command.
        </p>

        {/* Status details card */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-5 mb-8 text-left grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
          <div>
            <div className="text-slate-500 uppercase">Lockdown Initiated</div>
            <div className="text-slate-200 font-bold mt-1">
              {formatDateTime(lockdownState.lockedAt || Date.now())}
            </div>
          </div>
          <div>
            <div className="text-slate-500 uppercase">Authorized Authority</div>
            <div className="text-slate-200 font-bold mt-1">
              {lockdownState.lockedBy || 'Master Administrator'}
            </div>
          </div>
          <div className="sm:col-span-2 border-t border-slate-800/80 pt-3">
            <div className="text-slate-500 uppercase">Directive / Reason</div>
            <div className="text-red-400 font-semibold mt-1">
              {lockdownState.reason || 'Central administrative kill switch engaged.'}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => window.location.reload()}
            className="w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-700 bg-slate-800/50 hover:bg-slate-800 text-slate-300 hover:text-white text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" /> Check System Status
          </button>
          <button
            onClick={() => setShowOverrideModal(true)}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold tracking-wide transition-all flex items-center justify-center gap-2 shadow-lg shadow-red-950/50 hover:scale-105 cursor-pointer"
          >
            <Unlock className="w-4 h-4" /> Admin Emergency Override
          </button>
        </div>
      </div>

      {/* Admin Unlock Modal */}
      {showOverrideModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
          <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-6 sm:p-8 shadow-2xl relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Central Security Override</h3>
                <p className="text-xs text-slate-400">Authenticate to restore full portal operations</p>
              </div>
            </div>

            {overrideError && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-xl text-xs mb-4 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{overrideError}</span>
              </div>
            )}

            {successMsg && (
              <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-3 rounded-xl text-xs mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleUnlock} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-400 mb-1.5">
                  Master Administrator Key
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input type="email" required value={adminEmail} onChange={(e) => setAdminEmail(e.target.value)} placeholder="Administrator email" className="w-full p-3 text-black" />
                  <input
                    type="password"
                    required
                    autoFocus
                    value={overridePassword}
                    onChange={(e) => setOverridePassword(e.target.value)}
                    placeholder="Administrator password"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setShowOverrideModal(false);
                    setOverrideError('');
                  }}
                  className="px-4 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white hover:bg-slate-800 text-xs font-bold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all hover:scale-105 cursor-pointer shadow-md shadow-emerald-950 flex items-center gap-2"
                >
                  <Unlock className="w-3.5 h-3.5" /> Restore Website
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer watermark */}
      <div className="mt-8 text-center text-xs text-slate-600 font-mono z-10">
        MoSJE Autonomous Security Daemon • SIH26092 Central Node
      </div>
    </div>
  );
};
