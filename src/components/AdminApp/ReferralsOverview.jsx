import React from 'react';
import { useApp } from '../../context/AppContext';
import { Share2, Gift } from 'lucide-react';

export const ReferralsOverview = () => {
  const { referrals, adminConfig } = useApp();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
        <div className="flex items-center space-x-2">
          <Gift className="w-6 h-6 text-amber-400" />
          <h1 className="text-2xl font-extrabold text-white">Écran A5 — Gestion Globale des Parrainages</h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Vue d'ensemble des parrainages enregistrés et des réductions imputées
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-800 font-bold text-white text-sm">
          Historique des Parrainages
        </div>
        <div className="divide-y divide-slate-800 text-xs">
          {referrals.map(r => (
            <div key={r.id} className="p-4 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white text-sm">{r.referredCoachName}</h4>
                <p className="text-slate-400 text-[11px]">{r.phone} • Date d'inscription : {r.dateJoined}</p>
              </div>

              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                  r.status === 'converti'
                    ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                    : 'bg-slate-950 text-slate-400 border-slate-800'
                }`}>
                  {r.status === 'converti' ? 'Converti (Payant)' : 'Inscrit (Freemium)'}
                </span>

                <span className="font-black text-amber-400 text-sm">
                  {r.earnedDiscount ? `${r.earnedDiscount.toLocaleString()} FCFA` : '0 FCFA'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
