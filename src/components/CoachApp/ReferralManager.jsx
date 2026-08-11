import React from 'react';
import { useApp } from '../../context/AppContext';
import { Copy, Send, Gift } from 'lucide-react';

export const ReferralManager = () => {
  const {
    coach,
    referrals,
    adminConfig,
    displayMode,
    showToast
  } = useApp();

  const isMobile = displayMode === 'android';
  const referralUrl = `https://coachcm.cm/signup?ref=${coach.referralCode}`;

  const convertedCount = referrals.filter(r => r.status === 'converti').length;
  const totalEarnedDiscount = convertedCount * adminConfig.referralDiscountAmount;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralUrl);
    showToast('Lien de parrainage copié !', 'success');
  };

  const shareOnWhatsApp = () => {
    const text = `Salut confrère coach ! J'utilise CoachCM pour gérer mes séances et clients. Inscris-toi via mon lien : ${referralUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-950/60 via-slate-900 to-slate-900 border border-amber-500/50 rounded-2xl p-4">
        <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
          <Gift className="w-4 h-4" />
          <span>Programme de Parrainage</span>
        </div>
        <h1 className="text-xl font-extrabold text-white">
          Gagnez des réductions !
        </h1>
        <p className="text-xs text-slate-300 mt-1">
          Pour chaque filleul converti, recevez une réduction de <strong>{adminConfig.referralDiscountAmount.toLocaleString()} FCFA</strong> !
        </p>

        {/* Share box */}
        <div className="mt-4 bg-slate-950 p-3 rounded-xl border border-slate-800 flex flex-col gap-3">
          <div>
            <span className="text-[10px] text-slate-400 block mb-0.5">Votre code parrain :</span>
            <span className="text-lg font-black text-amber-400 tracking-wider">{coach.referralCode}</span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={copyToClipboard}
              className="flex-1 py-2 bg-slate-800 text-slate-200 rounded-xl text-xs font-bold flex items-center justify-center space-x-1"
            >
              <Copy className="w-3.5 h-3.5 text-emerald-400" />
              <span>Copier</span>
            </button>
            <button
              onClick={shareOnWhatsApp}
              className="flex-1 py-2 bg-emerald-600 text-white rounded-xl text-xs font-bold flex items-center justify-center space-x-1 shadow-md"
            >
              <Send className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className={isMobile ? "grid grid-cols-1 gap-2.5" : "grid grid-cols-1 sm:grid-cols-3 gap-4"}>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <span className="text-[11px] font-semibold text-slate-400 block mb-0.5">Filleuls Inscrits</span>
          <span className="text-2xl font-black text-white">{referrals.length}</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <span className="text-[11px] font-semibold text-slate-400 block mb-0.5">Filleuls Convertis</span>
          <span className="text-2xl font-black text-emerald-400">{convertedCount}</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
          <span className="text-[11px] font-semibold text-slate-400 block mb-0.5">Réductions Générées</span>
          <span className="text-2xl font-black text-amber-400">{totalEarnedDiscount.toLocaleString()} FCFA</span>
        </div>
      </div>

      {/* Referrals List */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
        <div className="p-3 border-b border-slate-800 font-bold text-white text-xs">
          Vos coachs parrainés
        </div>
        <div className="divide-y divide-slate-800 text-xs">
          {referrals.map(r => (
            <div key={r.id} className="p-3 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white text-xs">{r.referredCoachName}</h4>
                <p className="text-slate-400 text-[10px]">{r.dateJoined}</p>
              </div>

              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                r.status === 'converti'
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-800'
                  : 'bg-slate-950 text-slate-400 border-slate-800'
              }`}>
                {r.status === 'converti' ? `+${r.earnedDiscount} FCFA` : 'Inscrit'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
