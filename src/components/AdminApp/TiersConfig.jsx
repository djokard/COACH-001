import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings, Save, AlertCircle, Sparkles } from 'lucide-react';

export const TiersConfig = () => {
  const {
    tiers,
    updateAdminTiersConfig,
    showToast
  } = useApp();

  const [localTiers, setLocalTiers] = useState([...tiers]);

  const handlePriceChange = (id, newPrice) => {
    setLocalTiers(prev => prev.map(t => t.id === id ? { ...t, price: Number(newPrice) } : t));
  };

  const handleLimitChange = (id, newLimit) => {
    setLocalTiers(prev => prev.map(t => t.id === id ? { ...t, maxClients: Number(newLimit) } : t));
  };

  const handleSaveAll = () => {
    updateAdminTiersConfig(localTiers);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Settings className="w-6 h-6 text-amber-400" />
            <h1 className="text-2xl font-extrabold text-white">Écran A2 — Configuration des Paliers & Tarifs</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Modifiez ici les prix en FCFA et les seuils de clients actifs. Les changements s'appliquent immédiatement à l'application sans redéploiement !
          </p>
        </div>

        <button
          onClick={handleSaveAll}
          className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs flex items-center space-x-2 shadow-lg shadow-amber-950/40"
        >
          <Save className="w-4 h-4" />
          <span>Enregistrer la nouvelle grille tarifaire</span>
        </button>
      </div>

      {/* Tiers Editor Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {localTiers.map(t => (
          <div key={t.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white">{t.name}</h3>
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-amber-400 border border-slate-700">
                ID: {t.id}
              </span>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 mb-1 block">Prix Mensuel (FCFA)</label>
              <input
                type="number"
                step="500"
                value={t.price}
                onChange={(e) => handlePriceChange(t.id, e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-emerald-400 font-bold focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300 mb-1 block">Seuil Clients Actifs Maximum</label>
              <input
                type="number"
                value={t.maxClients}
                onChange={(e) => handleLimitChange(t.id, e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-amber-400 font-bold focus:outline-none focus:border-amber-500"
              />
              <p className="text-[10px] text-slate-500 mt-1">Saisir 9999 pour illimité</p>
            </div>

            <div className="pt-2 border-t border-slate-800">
              <span className="text-[11px] text-slate-400 block mb-2 font-medium">Fonctionnalités incluses :</span>
              <ul className="space-y-1 text-xs text-slate-300">
                {t.features.map((f, idx) => (
                  <li key={idx} className="flex items-center space-x-1.5 text-[11px]">
                    <span className="text-emerald-400">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
