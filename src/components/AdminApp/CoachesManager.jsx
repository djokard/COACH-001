import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Users, Search, ShieldAlert, CheckCircle, XCircle } from 'lucide-react';

export const CoachesManager = () => {
  const {
    allCoaches,
    tiers,
    toggleCoachStatus
  } = useApp();

  const [search, setSearch] = useState('');

  const filteredCoaches = allCoaches.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.city.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Users className="w-6 h-6 text-amber-400" />
            <h1 className="text-2xl font-extrabold text-white">Écran A4 — Supervision des Coachs</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Liste de l'ensemble des coachs inscrits sur la plateforme au Cameroun
          </p>
        </div>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher par nom ou ville..."
          className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-amber-500 w-full md:w-64"
        />
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950 text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-800">
                <th className="p-4">Coach</th>
                <th className="p-4">Ville</th>
                <th className="p-4">Palier Actuel</th>
                <th className="p-4">Clients Actifs</th>
                <th className="p-4">Contribution MRR</th>
                <th className="p-4">Filleuls</th>
                <th className="p-4 text-right">Actions Admin</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-xs">
              {filteredCoaches.map(c => {
                const tierObj = tiers.find(t => t.id === c.tierId) || { name: c.tierId, price: 0 };
                const isActive = c.status === 'actif';

                return (
                  <tr key={c.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-4 font-bold text-white">
                      <div>{c.name}</div>
                      <span className="text-[10px] text-slate-400 font-normal">{c.phone}</span>
                    </td>
                    <td className="p-4 text-slate-300">{c.city}</td>
                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">
                        {tierObj.name}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-white">{c.activeClientsCount} clients</td>
                    <td className="p-4 font-black text-amber-400">{tierObj.price.toLocaleString()} FCFA</td>
                    <td className="p-4 text-slate-300">{c.referralCount} filleul(s)</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => toggleCoachStatus(c.id)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                          isActive
                            ? 'bg-rose-950 text-rose-300 border border-rose-800 hover:bg-rose-900'
                            : 'bg-emerald-950 text-emerald-300 border border-emerald-800 hover:bg-emerald-900'
                        }`}
                      >
                        {isActive ? 'Suspendre' : 'Réactiver'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
