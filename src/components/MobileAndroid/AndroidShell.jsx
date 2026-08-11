import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Wifi, Signal, Battery, Smartphone, Maximize2, Minimize2 } from 'lucide-react';
import { AndroidBottomNav } from './AndroidBottomNav';
import { AndroidOnboarding } from './AndroidOnboarding';

export const AndroidShell = ({ children }) => {
  const { isMobileOnboardingDone } = useApp();
  const [currentTime, setCurrentTime] = useState('');
  const [isFullScreenPhone, setIsFullScreenPhone] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      setCurrentTime(`${hours}:${mins}`);
    };
    updateClock();
    const interval = setInterval(updateClock, 30000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-2 sm:py-6">
      {/* Device Mode Controls */}
      <div className="mb-4 flex items-center justify-between w-full max-w-[390px] bg-slate-900 px-4 py-2 rounded-xl border border-slate-800 text-xs text-slate-300">
        <div className="flex items-center space-x-2">
          <Smartphone className="w-4 h-4 text-emerald-400" />
          <span className="font-semibold text-[11px]">Smartphone Android (Flutter)</span>
        </div>
        <button
          onClick={() => setIsFullScreenPhone(!isFullScreenPhone)}
          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-emerald-400 rounded-lg font-bold flex items-center space-x-1 text-[11px]"
        >
          {isFullScreenPhone ? (
            <>
              <Minimize2 className="w-3 h-3" />
              <span>Cadre Phone</span>
            </>
          ) : (
            <>
              <Maximize2 className="w-3 h-3" />
              <span>Plein Écran</span>
            </>
          )}
        </button>
      </div>

      {/* Smartphone Frame Container */}
      <div className={`transition-all duration-300 relative bg-slate-950 shadow-2xl shadow-emerald-950/40 overflow-hidden flex flex-col ${
        isFullScreenPhone
          ? 'w-full max-w-md h-[840px] rounded-3xl border-4 border-slate-800'
          : 'w-[390px] h-[780px] rounded-[44px] border-[10px] border-slate-800'
      }`}>
        
        {/* 1. Android Top System Status Bar (Fixed at top) */}
        <div className="flex-none bg-slate-950 pt-2.5 px-5 pb-2 border-b border-slate-900 flex items-center justify-between text-xs text-slate-400 select-none z-30">
          <span className="font-bold text-slate-200 text-[11px]">{currentTime || '17:40'}</span>

          {/* Camera Notch Punch Hole */}
          <div className="w-3.5 h-3.5 rounded-full bg-slate-900 border border-slate-800 shadow-inner" />

          {/* System Indicators */}
          <div className="flex items-center space-x-1.5 text-[10px]">
            <span className="font-extrabold text-[9px] text-emerald-400">5G</span>
            <Signal className="w-3 h-3 text-slate-300" />
            <Wifi className="w-3 h-3 text-slate-300" />
            <Battery className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />
          </div>
        </div>

        {/* 2. Scrollable Body Content (Défilement fluide vers le bas - Forced 1 Column) */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden bg-slate-950 text-slate-100 scrollbar-thin scrollbar-thumb-slate-800 relative p-3 android-shell-content">
          {!isMobileOnboardingDone ? (
            <AndroidOnboarding />
          ) : (
            <div className="pb-4 space-y-4 animate-fade-in">
              {children}
            </div>
          )}
        </div>

        {/* 3. Android Bottom Navigation Bar */}
        {isMobileOnboardingDone && <AndroidBottomNav />}

        {/* 4. Android Home Gesture Bar */}
        <div className="flex-none bg-slate-950 pb-1.5 pt-1 flex justify-center z-30">
          <div className="w-28 h-1 bg-slate-700 rounded-full" />
        </div>
      </div>
    </div>
  );
};
