import React from 'react';
import { useApp } from '../../context/AppContext';
import { CreditCard, CheckCircle2 } from 'lucide-react';

export const AdminBilling = () => {
  const { allCoaches, tiers } = useApp();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
        <div className="flex items-center space-x-2">
          <CreditCard className="w-6 h-6 text-amber-400" />
          <h1 className="text-2xl font-extrabold text-white">Écran A6 — Facturation & Abonnements SaaS</h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Suivi des souscriptions coachs et encaissements Flutterwave Mobile Money (MTN / Orange)
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950 text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-800">
                <th className="p-4">Coach</th>
                <th className="p-4">Palier Souscrit</th>
                <th className="p-4">Montant Débité</th>
                <th className="p-4">Prochain Renouvellement</th>
                <th className="p-4">Statut Flutterwave</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-xs">
              {allCoaches.map(c => {
                const tierObj = tiers.find(t => t.id === c.tierId) || { name: c.tierId, price: 0 };
                return (
                  <tr key={c.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-4 font-bold text-white">{c.name}</td>
                    <td className="p-4 font-semibold text-emerald-400">{tierObj.name}</td>
                    <td className="p-4 font-black text-white">{tierObj.price.toLocaleString()} FCFA</td>
                    <td className="p-4 text-slate-400">15 Septembre 2026</td>
                    <td className="p-4">
                      <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-950 text-emerald-300 border border-emerald-800">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        <span>Réussi (MoMo)</span>
                      </span>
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
