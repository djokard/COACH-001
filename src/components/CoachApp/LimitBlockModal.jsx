import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldAlert, Sparkles, ArrowRight, X, Users, Lock } from 'lucide-react';

export const LimitBlockModal = () => {
  const {
    isLimitModalOpen,
    setIsLimitModalOpen,
    currentTier,
    activeClientsCount,
    setIsUpgradeModalOpen,
    setCoachTab
  } = useApp();

  if (!isLimitModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-lg w-full p-6 shadow-2xl shadow-amber-950/50 relative overflow-hidden">
        {/* Background Decorative Accent */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Close Button */}
        <button
          onClick={() => setIsLimitModalOpen(false)}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Icon */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-3 bg-amber-950/80 border border-amber-500/50 text-amber-400 rounded-xl">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              Seuil de clients atteint ! <Lock className="w-4 h-4 text-amber-400" />
            </h3>
            <p className="text-xs text-amber-400 font-medium">Blocage strict du palier {currentTier.name}</p>
          </div>
        </div>

        {/* Message Content Body (§5 System Text) */}
        <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 mb-6 space-y-3">
          <p className="text-sm text-slate-300 leading-relaxed">
            Votre compte est actuellement au palier <strong className="text-emerald-400">{currentTier.name}</strong>, qui autorise un maximum de <strong className="text-amber-400">{currentTier.maxClients} clients actifs</strong>.
          </p>
          <div className="flex items-center justify-between text-xs bg-slate-900 p-2.5 rounded-lg border border-slate-800">
            <span className="text-slate-400 flex items-center gap-1.5">
              <Users className="w-4 h-4 text-slate-400" /> Compteur actuel :
            </span>
            <span className="font-bold text-amber-400 text-sm">
              {activeClientsCount} / {currentTier.maxClients} places occupées
            </span>
          </div>
          <p className="text-xs text-slate-400">
            💡 Pour ajouter un nouveau client, vous pouvez soit <strong>passer au palier supérieur</strong> (Starter/Medium/Full), soit passer un client existant en statut <em>"inactif"</em> dans votre liste de clients.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={() => {
              setIsLimitModalOpen(false);
              setIsUpgradeModalOpen(true);
            }}
            className="w-full py-3.5 px-4 bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-900/40 flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5"
          >
            <Sparkles className="w-5 h-5 text-amber-300" />
            <span>Passer au palier supérieur maintenant</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={() => {
              setIsLimitModalOpen(false);
              setCoachTab('clients');
            }}
            className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium text-sm rounded-xl transition-colors text-center"
          >
            Gérer mes clients existants (libérer une place)
          </button>
        </div>
      </div>
    </div>
  );
};
