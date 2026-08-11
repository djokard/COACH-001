import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Share2, Save, Zap } from 'lucide-react';

export const ReferralConfig = () => {
  const {
    adminConfig,
    updateAdminCommissionConfig,
    showToast
  } = useApp();

  const [discountAmount, setDiscountAmount] = useState(adminConfig.referralDiscountAmount);

  const handleSave = (e) => {
    e.preventDefault();
    updateAdminCommissionConfig({ referralDiscountAmount: Number(discountAmount) });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
        <div className="flex items-center space-x-2">
          <Share2 className="w-6 h-6 text-amber-400" />
          <h1 className="text-2xl font-extrabold text-white">Écran A3 — Configuration de l'Affiliation</h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Définissez la valeur des réductions accordées au parrain lors de la souscription d'un filleul
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-xl">
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-300 mb-1 block">
              Montant de réduction par filleul converti (FCFA)
            </label>
            <input
              type="number"
              step="500"
              value={discountAmount}
              onChange={(e) => setDiscountAmount(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-base text-amber-400 font-extrabold focus:outline-none focus:border-amber-500"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              Cette réduction sera automatiquement déduite de la facture mensuelle du coach parrain.
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center space-x-2 shadow-lg shadow-amber-950/40"
          >
            <Save className="w-4 h-4" />
            <span>Enregistrer les paramètres d'affiliation</span>
          </button>
        </form>
      </div>
    </div>
  );
};
