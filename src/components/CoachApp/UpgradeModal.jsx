import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, Check, X, CreditCard, PhoneCall, ShieldCheck, Zap } from 'lucide-react';

export const UpgradeModal = () => {
  const {
    isUpgradeModalOpen,
    setIsUpgradeModalOpen,
    tiers,
    currentTier,
    upgradeTier,
    referrals,
    showToast
  } = useApp();

  const [selectedTierId, setSelectedTierId] = useState(currentTier.id);
  const [paymentMethod, setPaymentMethod] = useState('momo'); // momo | om
  const [momoPhone, setMomoPhone] = useState('+237 6 99 12 34 56');
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isUpgradeModalOpen) return null;

  // Calculate referral discounts available
  const availableDiscounts = referrals
    .filter(r => r.status === 'converti' && !r.applied)
    .reduce((sum, r) => sum + (r.earnedDiscount || 2500), 0);

  const selectedTier = tiers.find(t => t.id === selectedTierId) || currentTier;
  const basePrice = selectedTier.price;
  const finalPrice = Math.max(0, basePrice - availableDiscounts);

  const handleConfirmUpgrade = () => {
    setIsProcessing(true);
    setTimeout(() => {
      upgradeTier(selectedTierId);
      setIsProcessing(false);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl relative my-8">
        {/* Close button */}
        <button
          onClick={() => setIsUpgradeModalOpen(false)}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-950/80 border border-emerald-500/50 rounded-full text-emerald-400 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Paliers & Abonnements CoachCM</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Développez votre portefeuille de sportifs
          </h2>
          <p className="text-sm text-slate-400 mt-1 max-w-xl mx-auto">
            Changez de palier à tout moment pour débloquer plus de clients, les relances automatiques et les bilans PDF.
          </p>
        </div>

        {/* Available Discount Banner */}
        {availableDiscounts > 0 && (
          <div className="mb-6 bg-gradient-to-r from-amber-950/60 to-slate-900 border border-amber-500/50 rounded-xl p-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Zap className="w-6 h-6 text-amber-400 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-amber-300">Réduction de parrainage disponible !</h4>
                <p className="text-xs text-slate-300">
                  Vous avez <strong>{availableDiscounts.toLocaleString()} FCFA</strong> de réduction grâce à vos filleuls convertis.
                </p>
              </div>
            </div>
            <span className="text-xs font-bold bg-amber-500 text-slate-950 px-2.5 py-1 rounded-full">
              Déduite au checkout
            </span>
          </div>
        )}

        {/* Grid of Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {tiers.map(t => {
            const isCurrent = t.id === currentTier.id;
            const isSelected = t.id === selectedTierId;

            return (
              <div
                key={t.id}
                onClick={() => setSelectedTierId(t.id)}
                className={`cursor-pointer rounded-2xl p-5 border transition-all relative flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-800/90 border-emerald-500 ring-2 ring-emerald-500/40 shadow-xl'
                    : isCurrent
                    ? 'bg-slate-900/90 border-amber-500/50'
                    : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                {t.recommended && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-slate-950 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    Populaire
                  </span>
                )}

                {isCurrent && (
                  <span className="absolute -top-3 right-3 bg-amber-500 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                    Palier Actuel
                  </span>
                )}

                <div>
                  <h3 className="text-lg font-bold text-white mb-1">{t.name}</h3>
                  <div className="mb-4">
                    <span className="text-2xl font-black text-emerald-400">
                      {t.price === 0 ? 'Gratuit' : `${t.price.toLocaleString()} FCFA`}
                    </span>
                    {t.price > 0 && <span className="text-xs text-slate-400"> /mois</span>}
                  </div>

                  <div className="text-xs font-semibold text-amber-300 mb-3 bg-slate-900/80 p-2 rounded-lg border border-slate-800">
                    Seuil : {t.maxClients >= 9999 ? 'Clients Illimités' : `Jusqu'à ${t.maxClients} clients`}
                  </div>

                  <ul className="space-y-2 text-xs text-slate-300 mb-4">
                    {t.features.map((f, idx) => (
                      <li key={idx} className="flex items-start space-x-1.5">
                        <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <div className={`w-full py-2 rounded-xl text-xs font-bold text-center transition-all ${
                    isSelected
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300'
                  }`}>
                    {isSelected ? 'Sélectionné' : 'Choisir ce palier'}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Payment Summary & Mobile Money Simulator (if not free) */}
        {selectedTier.price > 0 && (
          <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800 mb-6">
            <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-emerald-400" />
              Paiement via Flutterwave (Mobile Money Cameroun)
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Payment Mode Selector */}
              <div className="space-y-3">
                <label className="text-xs font-medium text-slate-400">Opérateur Mobile Money :</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('momo')}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                      paymentMethod === 'momo'
                        ? 'bg-yellow-500/20 border-yellow-500 text-yellow-400'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    <span>MTN Mobile Money</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('om')}
                    className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
                      paymentMethod === 'om'
                        ? 'bg-orange-500/20 border-orange-500 text-orange-400'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    <span>Orange Money</span>
                  </button>
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-400 mb-1 block">Numéro pour le débit SMS/OTP :</label>
                  <input
                    type="text"
                    value={momoPhone}
                    onChange={(e) => setMomoPhone(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-500"
                    placeholder="+237 6XX XX XX XX"
                  />
                </div>
              </div>

              {/* Price Calculation Box */}
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 flex flex-col justify-between">
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Abonnement {selectedTier.name} :</span>
                    <span className="font-semibold text-slate-200">{basePrice.toLocaleString()} FCFA</span>
                  </div>
                  {availableDiscounts > 0 && (
                    <div className="flex justify-between text-amber-400">
                      <span>Réduction Parrainage :</span>
                      <span className="font-semibold">- {availableDiscounts.toLocaleString()} FCFA</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-slate-800 flex justify-between text-sm font-bold">
                    <span className="text-white">Total à payer :</span>
                    <span className="text-emerald-400 text-base">{finalPrice.toLocaleString()} FCFA</span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 mt-2">
                  🔒 Transaction sécurisée par Flutterwave Cameroun. Effet immédiat sur votre compte.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="flex justify-end space-x-3">
          <button
            onClick={() => setIsUpgradeModalOpen(false)}
            className="px-5 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 transition-colors"
          >
            Annuler
          </button>
          <button
            onClick={handleConfirmUpgrade}
            disabled={isProcessing}
            className="px-6 py-2.5 rounded-xl text-sm font-bold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all flex items-center space-x-2 shadow-lg shadow-emerald-950/50 disabled:opacity-50"
          >
            {isProcessing ? (
              <span>Paiement en cours...</span>
            ) : (
              <>
                <ShieldCheck className="w-4 h-4" />
                <span>Valider et appliquer le palier {selectedTier.name}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
