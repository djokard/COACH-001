import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  Calendar,
  DollarSign,
  AlertCircle,
  Plus,
  Send,
  Sparkles,
  TrendingUp,
  Clock,
  MapPin,
  CheckCircle2,
  Share2
} from 'lucide-react';

export const Dashboard = () => {
  const {
    coach,
    currentTier,
    activeClientsCount,
    isThresholdReached,
    setIsLimitModalOpen,
    displayMode,
    sessions,
    payments,
    setCoachTab,
    triggerWhatsApp,
    clients
  } = useApp();

  const isMobile = displayMode === 'android';

  const today = new Date().toISOString().split('T')[0];
  const todaySessions = sessions.filter(s => s.date === today);
  const overduePayments = payments.filter(p => p.status === 'en_retard');

  const totalEncaisse = payments
    .filter(p => p.status === 'paye')
    .reduce((sum, p) => sum + p.amount, 0);

  const totalEnAttente = payments
    .filter(p => p.status === 'en_attente' || p.status === 'en_retard')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Welcome Banner */}
      <div className={`bg-gradient-to-r from-slate-900 via-slate-900 to-emerald-950/60 rounded-2xl border border-slate-800 relative overflow-hidden ${
        isMobile ? 'p-4' : 'p-6 sm:p-8'
      }`}>
        <div className="relative z-10 flex flex-col gap-3">
          <div>
            <div className="flex items-center space-x-1.5 text-emerald-400 text-[11px] font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Tableau de bord CoachCM</span>
            </div>
            <h1 className={`${isMobile ? 'text-xl' : 'text-2xl sm:text-3xl'} font-extrabold text-white`}>
              Bonjour, {coach.name} 👋
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              {coach.specialties} • {coach.city}, Cameroun
            </p>
          </div>

          {/* Quick Actions Bar - Stacked cleanly on mobile */}
          <div className={isMobile ? "flex flex-col space-y-2 pt-2 border-t border-slate-800/80" : "flex flex-wrap items-center gap-2"}>
            <button
              onClick={() => setCoachTab('clients')}
              className="w-full sm:w-auto px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center space-x-1.5 transition-all shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>+ Nouveau Client</span>
            </button>
            <button
              onClick={() => setCoachTab('planning')}
              className="w-full sm:w-auto px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl text-xs flex items-center justify-center space-x-1.5 transition-all"
            >
              <Calendar className="w-4 h-4 text-emerald-400" />
              <span>Planifier Séance</span>
            </button>
            <button
              onClick={() => setCoachTab('referrals')}
              className="w-full sm:w-auto px-4 py-2.5 bg-amber-500/20 border border-amber-500/50 hover:bg-amber-500/30 text-amber-300 font-semibold rounded-xl text-xs flex items-center justify-center space-x-1.5 transition-all"
            >
              <Share2 className="w-4 h-4 text-amber-400" />
              <span>Parrainer (-2 500 FCFA)</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid - Strictly Single Column on Mobile */}
      <div className={isMobile ? "grid grid-cols-1 gap-3" : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"}>
        {/* Active Clients Threshold Card */}
        <div className={`p-4 rounded-2xl border transition-all ${
          isThresholdReached
            ? 'bg-slate-900 border-amber-500/50 shadow-lg shadow-amber-950/30'
            : 'bg-slate-900/80 border-slate-800'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">Clients Actifs (Seuil)</span>
            <div className={`p-2 rounded-xl ${isThresholdReached ? 'bg-amber-500/20 text-amber-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
              <Users className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-white">{activeClientsCount}</span>
            <span className="text-xs font-bold text-slate-400">/ {currentTier.maxClients >= 9999 ? '∞' : currentTier.maxClients}</span>
          </div>

          {/* Progress Bar */}
          <div className="mt-2">
            <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
              <div
                className={`h-2 rounded-full transition-all ${
                  isThresholdReached ? 'bg-amber-400' : 'bg-emerald-400'
                }`}
                style={{
                  width: `${Math.min(100, (activeClientsCount / (currentTier.maxClients >= 9999 ? 100 : currentTier.maxClients)) * 100)}%`
                }}
              />
            </div>
            <div className="flex justify-between items-center mt-1.5 text-[11px]">
              <span className="text-slate-400">Palier : {currentTier.name}</span>
              {isThresholdReached ? (
                <button
                  onClick={() => setIsLimitModalOpen(true)}
                  className="text-amber-400 font-bold hover:underline"
                >
                  Seuil atteint ! Upgrader
                </button>
              ) : (
                <span className="text-emerald-400 font-medium">
                  {(currentTier.maxClients >= 9999 ? 9999 : currentTier.maxClients) - activeClientsCount} place(s) libre(s)
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Today's Sessions Card */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">Séances du jour</span>
            <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-black text-white">{todaySessions.length}</span>
            <span className="text-xs text-slate-400">aujourd'hui</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            {todaySessions.length > 0 ? `${todaySessions.length} séance(s) programmée(s)` : 'Aucune séance programmée ce jour'}
          </p>
        </div>

        {/* Collected Revenue Card */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">Revenus Encaissés</span>
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-emerald-400">
            {totalEncaisse.toLocaleString()} FCFA
          </div>
          <p className="text-[11px] text-slate-400 mt-2">Règlements perçus ce mois-ci</p>
        </div>

        {/* Overdue Payments Card */}
        <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">Paiements en retard</span>
            <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400">
              <AlertCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-xl font-black text-rose-400">
            {totalEnAttente.toLocaleString()} FCFA
          </div>
          <p className="text-[11px] text-rose-400 font-medium mt-2">
            {overduePayments.length} relance(s) en attente
          </p>
        </div>
      </div>

      {/* Main Grid: Today Sessions & Overdue Payments List */}
      <div className={isMobile ? "grid grid-cols-1 gap-4" : "grid grid-cols-1 lg:grid-cols-2 gap-6"}>
        {/* Today's Sessions List */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-400" />
              Séances d'aujourd'hui
            </h3>
            <button
              onClick={() => setCoachTab('planning')}
              className="text-xs text-emerald-400 font-semibold hover:underline"
            >
              Voir planning
            </button>
          </div>

          {todaySessions.length === 0 ? (
            <div className="text-center py-6 bg-slate-950/50 rounded-xl border border-slate-800">
              <Calendar className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-xs text-slate-400">Aucune séance prévue aujourd'hui.</p>
              <button
                onClick={() => setCoachTab('planning')}
                className="mt-2 text-xs text-emerald-400 font-bold hover:underline"
              >
                + Ajouter une séance
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {todaySessions.map(s => (
                <div
                  key={s.id}
                  className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center justify-between hover:border-slate-700 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="px-2.5 py-1.5 bg-emerald-950 border border-emerald-800 rounded-lg text-center">
                      <span className="text-xs font-extrabold text-emerald-400">{s.time}</span>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">{s.clientName}</h4>
                      <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-slate-500" />
                        {s.location}
                      </p>
                    </div>
                  </div>

                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-950 text-blue-300 border border-blue-800">
                    {s.duration} min
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Overdue Payments & WhatsApp Relance List */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400" />
              Relances impayées WhatsApp
            </h3>
            <button
              onClick={() => setCoachTab('payments')}
              className="text-xs text-emerald-400 font-semibold hover:underline"
            >
              Tous les paiements
            </button>
          </div>

          {overduePayments.length === 0 ? (
            <div className="text-center py-6 bg-slate-950/50 rounded-xl border border-slate-800">
              <CheckCircle2 className="w-8 h-8 text-emerald-500 mx-auto mb-2" />
              <p className="text-xs text-slate-400">Tous vos clients sont à jour de règlement !</p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {overduePayments.map(p => {
                const clientObj = clients.find(c => c.id === p.clientId) || { phone: '+237699000000' };
                return (
                  <div
                    key={p.id}
                    className="bg-slate-950 p-3 rounded-xl border border-rose-950 flex items-center justify-between"
                  >
                    <div>
                      <h4 className="text-xs font-bold text-white">{p.clientName}</h4>
                      <p className="text-[11px] text-rose-400 font-semibold mt-0.5">
                        {p.amount.toLocaleString()} FCFA • Échéance : {p.dueDate}
                      </p>
                    </div>

                    <button
                      onClick={() => triggerWhatsApp('j1', clientObj.phone, p.clientName, { amount: p.amount })}
                      className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold flex items-center space-x-1 transition-colors shadow-md"
                    >
                      <Send className="w-3 h-3" />
                      <span>Relancer WA</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
