import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Check, Zap } from 'lucide-react';

export const SubscriptionManager = () => {
  const {
    currentTier,
    tiers,
    displayMode,
    setIsUpgradeModalOpen
  } = useApp();

  const isMobile = displayMode === 'android';

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center space-x-1.5 text-emerald-400 text-[11px] font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Formules CoachCM</span>
          </div>
          <h1 className="text-xl font-extrabold text-white">Abonnement & Paliers</h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Actuel : <strong className="text-emerald-400">{currentTier.name}</strong> ({currentTier.price.toLocaleString()} FCFA/mois)
          </p>
        </div>

        <button
          onClick={() => setIsUpgradeModalOpen(true)}
          className="w-full sm:w-auto px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center space-x-1.5 shadow-lg"
        >
          <Zap className="w-4 h-4" />
          <span>Changer de formule</span>
        </button>
      </div>

      <div className={isMobile ? "grid grid-cols-1 gap-3" : "grid grid-cols-1 md:grid-cols-4 gap-4"}>
        {tiers.map(t => {
          const isCurrent = t.id === currentTier.id;
          return (
            <div
              key={t.id}
              className={`p-4 rounded-2xl border flex flex-col justify-between ${
                isCurrent
                  ? 'bg-slate-900 border-emerald-500 ring-1 ring-emerald-500/50 shadow-xl'
                  : 'bg-slate-950/60 border-slate-800'
              }`}
            >
              <div>
                <h3 className="text-base font-bold text-white">{t.name}</h3>
                <div className="my-1">
                  <span className="text-xl font-black text-emerald-400">
                    {t.price === 0 ? 'Gratuit' : `${t.price.toLocaleString()} FCFA`}
                  </span>
                  {t.price > 0 && <span className="text-[11px] text-slate-400"> /mois</span>}
                </div>

                <p className="text-[11px] font-semibold text-amber-300 mb-2 bg-slate-900 p-1.5 rounded-lg border border-slate-800">
                  {t.maxClients >= 9999 ? 'Clients Illimités' : `Jusqu'à ${t.maxClients} clients actifs`}
                </p>

                <ul className="space-y-1.5 text-xs text-slate-300 mb-3">
                  {t.features.map((f, idx) => (
                    <li key={idx} className="flex items-start space-x-1 text-[11px]">
                      <Check className="w-3 h-3 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {isCurrent ? (
                <span className="w-full py-1.5 bg-emerald-950 text-emerald-300 border border-emerald-800 rounded-xl text-center text-xs font-bold">
                  Formule Actuelle
                </span>
              ) : (
                <button
                  onClick={() => setIsUpgradeModalOpen(true)}
                  className="w-full py-1.5 bg-slate-800 text-slate-200 rounded-xl text-center text-xs font-bold"
                >
                  Basculer vers {t.name}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
