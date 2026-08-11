import React from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Zap, AlertTriangle, ChevronRight, Smartphone, Monitor, Sparkles } from 'lucide-react';

export const Header = () => {
  const {
    displayMode,
    setDisplayMode,
    currentTier,
    activeClientsCount,
    isThresholdReached,
    setIsUpgradeModalOpen,
    toastMessage
  } = useApp();

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className={`px-4 py-1.5 text-xs text-center font-medium transition-all ${
          toastMessage.type === 'success' ? 'bg-emerald-600 text-white' :
          toastMessage.type === 'warning' ? 'bg-amber-600 text-white' :
          toastMessage.type === 'error' ? 'bg-rose-600 text-white' :
          'bg-indigo-600 text-white'
        }`}>
          {toastMessage.text}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Logo & Tagline */}
          <div className="flex items-center space-x-2.5">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-900/40">
              <Zap className="h-5 w-5 text-slate-950 font-bold" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                  Coach<span className="text-emerald-400">CM</span>
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-800/50">
                  🇨🇲 Cameroun
                </span>
              </div>
            </div>
          </div>

          {/* Mode Switcher Toggle: Android vs Desktop vs Admin */}
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 space-x-1">
            <button
              onClick={() => setDisplayMode('android')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                displayMode === 'android'
                  ? 'bg-emerald-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>📱 Mobile Android</span>
            </button>

            <button
              onClick={() => setDisplayMode('desktop')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                displayMode === 'desktop'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>💻 Web Ordinateur</span>
            </button>

            <button
              onClick={() => setDisplayMode('admin')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                displayMode === 'admin'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>🛡️ Back-Office Admin</span>
            </button>
          </div>

          {/* Right Header Status / Upgrade */}
          {displayMode !== 'admin' && (
            <div className="flex items-center space-x-2">
              {/* Active Clients Badge */}
              <div className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-full border text-xs font-semibold ${
                isThresholdReached
                  ? 'bg-amber-950/80 border-amber-500/50 text-amber-300 animate-pulse'
                  : 'bg-slate-800/80 border-slate-700 text-slate-300'
              }`}>
                {isThresholdReached && <AlertTriangle className="w-3 h-3 text-amber-400" />}
                <span>
                  Clients : <strong className={isThresholdReached ? 'text-amber-400 font-bold' : 'text-emerald-400'}>{activeClientsCount}</strong> / {currentTier.maxClients >= 9999 ? '∞' : currentTier.maxClients}
                </span>
              </div>

              {/* Current Tier Badge */}
              <button
                onClick={() => setIsUpgradeModalOpen(true)}
                className="group flex items-center space-x-1.5 bg-gradient-to-r from-emerald-900/60 to-slate-800 border border-emerald-700/50 hover:border-emerald-500 text-emerald-200 px-2.5 py-1 rounded-lg text-xs font-medium transition-all"
              >
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>Palier : <strong>{currentTier.name}</strong></span>
                <ChevronRight className="w-3 h-3 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
