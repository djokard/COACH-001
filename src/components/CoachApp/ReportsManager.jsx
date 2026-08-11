import React from 'react';
import { useApp } from '../../context/AppContext';
import { BarChart3, PieChart as PieIcon, Download, TrendingUp, Lock } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';

export const ReportsManager = () => {
  const {
    payments,
    sessions,
    currentTier,
    displayMode,
    showToast
  } = useApp();

  const isMobile = displayMode === 'android';
  const isMediumPlus = currentTier.id === 'medium' || currentTier.id === 'full';
  const isFull = currentTier.id === 'full';

  const totalEncaisse = payments.filter(p => p.status === 'paye').reduce((s, p) => s + p.amount, 0);
  const totalEnAttente = payments.filter(p => p.status === 'en_attente' || p.status === 'en_retard').reduce((s, p) => s + p.amount, 0);

  const totalSessions = sessions.length;
  const completedSessions = sessions.filter(s => s.status === 'effectuee').length;
  const absentSessions = sessions.filter(s => s.status === 'absence_client').length;
  const absenceRate = totalSessions > 0 ? Math.round((absentSessions / totalSessions) * 100) : 0;

  const revenueChartData = [
    { name: 'Juin', encaisse: 75000, attente: 10000 },
    { name: 'Juil', encaisse: 95000, attente: 15000 },
    { name: 'Août', encaisse: totalEncaisse, attente: totalEnAttente }
  ];

  const sessionStatusData = [
    { name: 'Effectuées', value: completedSessions || 1, color: '#10b981' },
    { name: 'Planifiées', value: sessions.filter(s => s.status === 'planifiee').length || 1, color: '#3b82f6' },
    { name: 'Absences', value: absentSessions || 0, color: '#f43f5e' }
  ];

  const handleExportCSV = () => {
    if (!isFull) {
      showToast('L\'exportation CSV / Excel est réservée aux abonnés du palier Full !', 'warning');
      return;
    }

    let csvContent = "data:text/csv;charset=utf-8,Nom Client,Telephone,Montant,Statut\n";
    payments.forEach(p => {
      csvContent += `${p.clientName},${p.amount},${p.status}\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Export_CoachCM_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast('Export CSV généré avec succès !', 'success');
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-emerald-400" />
            <h1 className="text-xl font-extrabold text-white">Rapports & Stats (Medium+)</h1>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Bilan financier mensuel et export CSV (Full)
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className={`w-full sm:w-auto px-3.5 py-2 rounded-xl font-bold text-xs flex items-center justify-center space-x-2 border transition-all ${
            isFull
              ? 'bg-emerald-500 text-slate-950 border-emerald-400'
              : 'bg-slate-800 text-slate-400 border-slate-700'
          }`}
        >
          <Download className="w-4 h-4" />
          <span>Export CSV {!isFull && '(Full)'}</span>
        </button>
      </div>

      {!isMediumPlus ? (
        <div className="bg-slate-900 border border-amber-500/40 rounded-2xl p-6 text-center">
          <div className="p-3 bg-amber-950/80 text-amber-400 border border-amber-500/50 rounded-2xl w-12 h-12 mx-auto flex items-center justify-center mb-3">
            <Lock className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-white mb-1">
            Module de Rapports réservé au Palier Medium
          </h3>
          <p className="text-xs text-slate-400">
            Passez au palier Medium pour débloquer le bilan financier et les courbes d'activité !
          </p>
        </div>
      ) : (
        <>
          <div className={isMobile ? "grid grid-cols-1 gap-3" : "grid grid-cols-1 sm:grid-cols-3 gap-4"}>
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
              <span className="text-[11px] font-semibold text-slate-400 block mb-0.5">Total Encaissé</span>
              <span className="text-xl font-black text-emerald-400">{totalEncaisse.toLocaleString()} FCFA</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
              <span className="text-[11px] font-semibold text-slate-400 block mb-0.5">En attente</span>
              <span className="text-xl font-black text-rose-400">{totalEnAttente.toLocaleString()} FCFA</span>
            </div>
            <div className="bg-slate-900 border border-slate-800 p-4 rounded-2xl">
              <span className="text-[11px] font-semibold text-slate-400 block mb-0.5">Taux d'absence</span>
              <span className="text-xl font-black text-amber-400">{absenceRate} %</span>
            </div>
          </div>

          <div className={isMobile ? "grid grid-cols-1 gap-4" : "grid grid-cols-1 lg:grid-cols-2 gap-6"}>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <h3 className="text-xs font-bold text-white mb-3 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                Évolution des Revenus (FCFA)
              </h3>
              <div className="h-48 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={revenueChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="name" stroke="#64748b" fontSize={10} />
                    <YAxis stroke="#64748b" fontSize={10} />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                    <Bar dataKey="encaisse" fill="#10b981" radius={[4, 4, 0, 0]} name="Encaissé" />
                    <Bar dataKey="attente" fill="#f43f5e" radius={[4, 4, 0, 0]} name="En attente" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <h3 className="text-xs font-bold text-white mb-3 flex items-center gap-1.5">
                <PieIcon className="w-4 h-4 text-emerald-400" />
                Répartition des Séances
              </h3>
              <div className="h-48 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={sessionStatusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={65}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {sessionStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
