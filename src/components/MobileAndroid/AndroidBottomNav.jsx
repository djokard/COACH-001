import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Users,
  Calendar,
  DollarSign,
  Plus,
  MoreHorizontal,
  FileText,
  Share2,
  Sparkles,
  Settings,
  X
} from 'lucide-react';

export const AndroidBottomNav = () => {
  const {
    coachTab,
    setCoachTab,
    isThresholdReached,
    setIsLimitModalOpen
  } = useApp();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="relative flex-none z-30">
      {/* Floating Action Button (FAB +) - Positioned relative to phone container */}
      <button
        onClick={() => {
          if (isThresholdReached) {
            setIsLimitModalOpen(true);
          } else {
            setCoachTab('clients');
          }
        }}
        className="absolute -top-14 right-4 z-40 w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-xl flex items-center justify-center font-bold transition-all transform active:scale-95 border-2 border-slate-950"
        title="Nouveau Client"
      >
        <Plus className="w-6 h-6 stroke-[3]" />
      </button>

      {/* Android Bottom Navigation Bar */}
      <div className="bg-slate-900/95 backdrop-blur-md border-t border-slate-800 px-2 py-1.5 flex items-center justify-around text-[10px]">
        {/* Accueil */}
        <button
          onClick={() => {
            setCoachTab('dashboard');
            setIsMenuOpen(false);
          }}
          className={`flex flex-col items-center py-1 px-2.5 rounded-xl transition-all ${
            coachTab === 'dashboard' ? 'text-emerald-400 font-bold' : 'text-slate-400'
          }`}
        >
          <LayoutDashboard className="w-5 h-5 mb-0.5" />
          <span>Accueil</span>
        </button>

        {/* Clients */}
        <button
          onClick={() => {
            setCoachTab('clients');
            setIsMenuOpen(false);
          }}
          className={`flex flex-col items-center py-1 px-2.5 rounded-xl transition-all relative ${
            coachTab === 'clients' ? 'text-emerald-400 font-bold' : 'text-slate-400'
          }`}
        >
          <Users className="w-5 h-5 mb-0.5" />
          <span>Clients</span>
          {isThresholdReached && (
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping absolute top-0 right-2" />
          )}
        </button>

        {/* Planning */}
        <button
          onClick={() => {
            setCoachTab('planning');
            setIsMenuOpen(false);
          }}
          className={`flex flex-col items-center py-1 px-2.5 rounded-xl transition-all ${
            coachTab === 'planning' ? 'text-emerald-400 font-bold' : 'text-slate-400'
          }`}
        >
          <Calendar className="w-5 h-5 mb-0.5" />
          <span>Planning</span>
        </button>

        {/* Paiements */}
        <button
          onClick={() => {
            setCoachTab('payments');
            setIsMenuOpen(false);
          }}
          className={`flex flex-col items-center py-1 px-2.5 rounded-xl transition-all ${
            coachTab === 'payments' ? 'text-emerald-400 font-bold' : 'text-slate-400'
          }`}
        >
          <DollarSign className="w-5 h-5 mb-0.5" />
          <span>Paiements</span>
        </button>

        {/* More Menu Toggle */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`flex flex-col items-center py-1 px-2.5 rounded-xl transition-all ${
            isMenuOpen ? 'text-emerald-400 font-bold' : 'text-slate-400'
          }`}
        >
          <MoreHorizontal className="w-5 h-5 mb-0.5" />
          <span>Plus</span>
        </button>
      </div>

      {/* Android Bottom Sheet Menu */}
      {isMenuOpen && (
        <div className="absolute bottom-12 left-0 right-0 z-50 bg-slate-900/98 border-t border-slate-800 rounded-t-3xl p-4 space-y-3 shadow-2xl animate-fade-in">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="font-bold text-white text-xs">Menu d'actions CoachCM</span>
            <button onClick={() => setIsMenuOpen(false)} className="text-slate-400">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => { setCoachTab('invoicing'); setIsMenuOpen(false); }}
              className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center space-x-2 text-slate-200"
            >
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>Factures PDF</span>
            </button>
            <button
              onClick={() => { setCoachTab('referrals'); setIsMenuOpen(false); }}
              className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center space-x-2 text-amber-300"
            >
              <Share2 className="w-4 h-4 text-amber-400" />
              <span>Parrainage</span>
            </button>
            <button
              onClick={() => { setCoachTab('subscription'); setIsMenuOpen(false); }}
              className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center space-x-2 text-slate-200"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Formules</span>
            </button>
            <button
              onClick={() => { setCoachTab('settings'); setIsMenuOpen(false); }}
              className="p-2.5 bg-slate-950 border border-slate-800 rounded-xl flex items-center space-x-2 text-slate-200"
            >
              <Settings className="w-4 h-4 text-emerald-400" />
              <span>Paramètres</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
