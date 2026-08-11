import React from 'react';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, TrendingUp, Users, DollarSign, Share2, Activity, Award } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';

export const AdminDashboard = () => {
  const {
    allCoaches,
    tiers,
    referrals,
    adminConfig
  } = useApp();

  // MRR Calculation
  const totalMRR = allCoaches
    .filter(c => c.status === 'actif')
    .reduce((sum, c) => {
      const tierObj = tiers.find(t => t.id === c.tierId);
      return sum + (tierObj ? tierObj.price : 0);
    }, 0);

  const activeCoachesCount = allCoaches.filter(c => c.status === 'actif').length;
  const paidCoachesCount = allCoaches.filter(c => c.tierId !== 'freemium' && c.status === 'actif').length;

  const conversionRate = activeCoachesCount > 0 ? Math.round((paidCoachesCount / activeCoachesCount) * 100) : 0;

  // Tier distribution data for charts
  const tierDistributionData = tiers.map(t => {
    const count = allCoaches.filter(c => c.tierId === t.id).length;
    return { name: t.name, count, price: t.price };
  });

  const COLORS = ['#94a3b8', '#3b82f6', '#10b981', '#f59e0b'];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-950/80 via-slate-900 to-slate-900 border border-amber-500/50 rounded-3xl p-6 sm:p-8">
        <div className="flex items-center space-x-2 text-amber-400 text-xs font-extrabold uppercase tracking-wider mb-2">
          <ShieldCheck className="w-5 h-5" />
          <span>Back-Office Administration — Djokard</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
          Tableau de bord Administrateur CoachCM
        </h1>
        <p className="text-xs text-slate-300 mt-1">
          Supervision des abonnements, revenus récurrents (MRR), paliers et taux de parrainage
        </p>
      </div>

      {/* KPI Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total MRR */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">MRR Total (Revenu Mensuel)</span>
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-amber-400">
            {totalMRR.toLocaleString()} FCFA
          </div>
          <p className="text-[11px] text-slate-400 mt-2">Revenu récurrent des forfaits coachs</p>
        </div>

        {/* Total Coaches */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">Coachs Inscrits</span>
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-white">
            {activeCoachesCount}
          </div>
          <p className="text-[11px] text-emerald-400 font-medium mt-2">
            {paidCoachesCount} sur forfaits payants ({conversionRate}% conversion)
          </p>
        </div>

        {/* Freemium to Paid Conversion */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">Taux de Conversion Payant</span>
            <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-blue-400">
            {conversionRate} %
          </div>
          <p className="text-[11px] text-slate-400 mt-2">Passage Freemium ➔ Starter/Medium/Full</p>
        </div>

        {/* Parrainages de coachs */}
        <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-slate-400">Parrainages Actifs</span>
            <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400">
              <Share2 className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-black text-purple-400">
            {referrals.length}
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Réduction fixée à {adminConfig.referralDiscountAmount.toLocaleString()} FCFA
          </p>
        </div>
      </div>

      {/* Admin Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tier Distribution Bar Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-400" />
            Répartition des Coachs par Palier
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={tierDistributionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} allowDecimals={false} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                <Bar dataKey="count" fill="#f59e0b" radius={[6, 6, 0, 0]} name="Nombre de coachs" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* MRR Share Pie Chart */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-400" />
            Part des Paliers dans le MRR
          </h3>
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={tierDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {tierDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
