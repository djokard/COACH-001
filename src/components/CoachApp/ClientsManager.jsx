import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  UserPlus,
  Search,
  CheckCircle,
  XCircle,
  Phone,
  Lock,
  ArrowRight,
  Activity
} from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

export const ClientsManager = () => {
  const {
    clients,
    currentTier,
    activeClientsCount,
    isThresholdReached,
    displayMode,
    addClient,
    updateClientStatus,
    updateClientProgress,
    setIsLimitModalOpen,
    sessions
  } = useApp();

  const isMobile = displayMode === 'android';

  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedClient, setSelectedClient] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [newClient, setNewClient] = useState({
    name: '',
    phone: '+237 6 ',
    objective: 'Prise de masse',
    initialWeight: 75,
    targetWeight: 70,
    notes: '',
    status: 'actif'
  });

  const [newWeight, setNewWeight] = useState('');
  const [newPerfScore, setNewPerfScore] = useState(75);

  const filteredClients = clients.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.phone.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || c.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateClientSubmit = (e) => {
    e.preventDefault();
    const success = addClient({
      ...newClient,
      currentWeight: Number(newClient.initialWeight)
    });
    if (success) {
      setIsAddModalOpen(false);
      setNewClient({
        name: '',
        phone: '+237 6 ',
        objective: 'Prise de masse',
        initialWeight: 75,
        targetWeight: 70,
        notes: '',
        status: 'actif'
      });
    }
  };

  const handleAddProgressSubmit = (e) => {
    e.preventDefault();
    if (!selectedClient || !newWeight) return;
    updateClientProgress(selectedClient.id, newWeight, newPerfScore);
    const updated = clients.find(c => c.id === selectedClient.id);
    if (updated) setSelectedClient(updated);
    setNewWeight('');
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Top Header & Threshold Counter Banner */}
      <div className={`bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-3`}>
        <div>
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-emerald-400" />
            <h1 className="text-xl font-extrabold text-white">Gestion des Clients</h1>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Fiches sportifs, suivi d'objectifs, progression et statut d'activité
          </p>
        </div>

        {/* Counter Badge Display continuously */}
        <div className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
          <div>
            <div className="text-[10px] text-slate-400">Compteur clients actifs :</div>
            <div className="text-lg font-extrabold text-white flex items-center space-x-1.5">
              <span className={isThresholdReached ? 'text-amber-400 font-black' : 'text-emerald-400'}>
                {activeClientsCount}
              </span>
              <span className="text-slate-500">/</span>
              <span>{currentTier.maxClients >= 9999 ? 'Illimité' : currentTier.maxClients}</span>
              {isThresholdReached && <Lock className="w-3.5 h-3.5 text-amber-400" />}
            </div>
          </div>

          <button
            onClick={() => {
              if (isThresholdReached) {
                setIsLimitModalOpen(true);
              } else {
                setIsAddModalOpen(true);
              }
            }}
            className={`px-3 py-2 rounded-xl font-bold text-xs flex items-center space-x-1.5 shadow-lg transition-all ${
              isThresholdReached
                ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-950/40'
                : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-950/40'
            }`}
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>+ Client</span>
          </button>
        </div>
      </div>

      {/* Search & Filters Toolbar */}
      <div className="flex flex-col gap-3">
        {/* Search Bar */}
        <div className="relative w-full">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Rechercher nom ou téléphone..."
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center space-x-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-[11px] justify-between">
          <button
            onClick={() => setStatusFilter('all')}
            className={`flex-1 py-1 rounded-lg font-medium transition-colors text-center ${
              statusFilter === 'all' ? 'bg-emerald-600 text-white' : 'text-slate-400'
            }`}
          >
            Tous ({clients.length})
          </button>
          <button
            onClick={() => setStatusFilter('actif')}
            className={`flex-1 py-1 rounded-lg font-medium transition-colors text-center ${
              statusFilter === 'actif' ? 'bg-emerald-600 text-white' : 'text-slate-400'
            }`}
          >
            Actifs ({activeClientsCount})
          </button>
          <button
            onClick={() => setStatusFilter('inactif')}
            className={`flex-1 py-1 rounded-lg font-medium transition-colors text-center ${
              statusFilter === 'inactif' ? 'bg-emerald-600 text-white' : 'text-slate-400'
            }`}
          >
            Inactifs ({clients.length - activeClientsCount})
          </button>
        </div>
      </div>

      {/* Clients Cards Grid - Clean 1-Column on Mobile */}
      <div className={isMobile ? "grid grid-cols-1 gap-3" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"}>
        {filteredClients.map(c => {
          const isActive = c.status === 'actif';
          const clientSessionsCount = sessions.filter(s => s.clientId === c.id).length;

          return (
            <div
              key={c.id}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-sm font-bold text-white">{c.name}</h3>
                    <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                      <Phone className="w-3 h-3 text-emerald-400" />
                      {c.phone}
                    </p>
                  </div>

                  <button
                    onClick={() => updateClientStatus(c.id, isActive ? 'inactif' : 'actif')}
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold border transition-all flex items-center space-x-1 ${
                      isActive
                        ? 'bg-emerald-950 text-emerald-300 border-emerald-800/80'
                        : 'bg-slate-800 text-slate-400 border-slate-700'
                    }`}
                  >
                    {isActive ? (
                      <>
                        <CheckCircle className="w-3 h-3 text-emerald-400" />
                        <span>Actif</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3 h-3 text-slate-500" />
                        <span>Inactif</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="space-y-1.5 mb-3 text-xs">
                  <div className="bg-slate-950 p-2 rounded-xl border border-slate-800 text-[11px]">
                    <span className="text-slate-400">Objectif : </span>
                    <span className="text-emerald-300 font-medium">{c.objective}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-center">
                    <div className="bg-slate-950 p-1.5 rounded-xl border border-slate-800">
                      <span className="text-[9px] text-slate-500 block">Poids Actuel</span>
                      <span className="font-bold text-white text-xs">{c.currentWeight || c.initialWeight} kg</span>
                    </div>
                    <div className="bg-slate-950 p-1.5 rounded-xl border border-slate-800">
                      <span className="text-[9px] text-slate-500 block">Cible</span>
                      <span className="font-bold text-emerald-400 text-xs">{c.targetWeight} kg</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between text-xs">
                <span className="text-slate-500 text-[10px]">{clientSessionsCount} séance(s)</span>
                <button
                  onClick={() => setSelectedClient(c)}
                  className="text-emerald-400 text-xs font-bold hover:underline flex items-center space-x-1"
                >
                  <span>Fiche</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Client Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-5 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-emerald-400" />
              Ajouter une fiche client
            </h3>

            <form onSubmit={handleCreateClientSubmit} className="space-y-3">
              <div>
                <label className="text-[11px] font-semibold text-slate-300 mb-1 block">Nom complet *</label>
                <input
                  type="text"
                  required
                  value={newClient.name}
                  onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                  placeholder="ex: Martial Mbida"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-300 mb-1 block">Téléphone *</label>
                <input
                  type="text"
                  required
                  value={newClient.phone}
                  onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                  placeholder="+237 6XX XX XX XX"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-300 mb-1 block">Poids initial (kg)</label>
                  <input
                    type="number"
                    value={newClient.initialWeight}
                    onChange={(e) => setNewClient({ ...newClient, initialWeight: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-300 mb-1 block">Poids cible (kg)</label>
                  <input
                    type="number"
                    value={newClient.targetWeight}
                    onChange={(e) => setNewClient({ ...newClient, targetWeight: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-300 mb-1 block">Objectif principal</label>
                <input
                  type="text"
                  value={newClient.objective}
                  onChange={(e) => setNewClient({ ...newClient, objective: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 bg-slate-800"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-emerald-500"
                >
                  Créer la fiche
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Client Detail Modal */}
      {selectedClient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-5 shadow-2xl relative my-6 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedClient(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              ✕
            </button>

            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center text-emerald-400 font-extrabold text-lg">
                {selectedClient.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-base font-bold text-white">{selectedClient.name}</h2>
                <p className="text-[11px] text-slate-400">{selectedClient.phone}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="bg-slate-950 p-2 rounded-xl border border-slate-800 text-center">
                <span className="text-[9px] text-slate-500 block">Initial</span>
                <span className="font-bold text-slate-300 text-xs">{selectedClient.initialWeight} kg</span>
              </div>
              <div className="bg-slate-950 p-2 rounded-xl border border-slate-800 text-center">
                <span className="text-[9px] text-slate-500 block">Actuel</span>
                <span className="font-bold text-emerald-400 text-xs">{selectedClient.currentWeight || selectedClient.initialWeight} kg</span>
              </div>
              <div className="bg-slate-950 p-2 rounded-xl border border-slate-800 text-center">
                <span className="text-[9px] text-slate-500 block">Cible</span>
                <span className="font-bold text-amber-400 text-xs">{selectedClient.targetWeight} kg</span>
              </div>
            </div>

            {/* Recharts Progress Chart (Medium+) */}
            {currentTier.id !== 'freemium' && currentTier.id !== 'starter' ? (
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 mb-4">
                <h4 className="text-[11px] font-bold text-white mb-2 flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  Graphique de progression (Medium+)
                </h4>
                <div className="h-36 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={selectedClient.progressHistory || []}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="date" stroke="#64748b" fontSize={9} />
                      <YAxis stroke="#64748b" fontSize={9} domain={['dataMin - 2', 'dataMax + 2']} />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155' }} />
                      <Line type="monotone" dataKey="weight" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            ) : (
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 mb-4 text-center">
                <p className="text-[11px] text-amber-400 font-semibold mb-0.5">
                  🔒 Graphique de suivi de progression réservé au palier Medium
                </p>
              </div>
            )}

            <form onSubmit={handleAddProgressSubmit} className="bg-slate-950 p-3 rounded-xl border border-slate-800 mb-4 flex flex-col sm:flex-row items-end gap-2">
              <div className="w-full sm:flex-1">
                <label className="text-[10px] text-slate-400 mb-0.5 block">Nouveau poids (kg)</label>
                <input
                  type="number"
                  step="0.5"
                  required
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  placeholder="ex: 75.5"
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white"
                />
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold"
              >
                + Mesure
              </button>
            </form>

            <div className="flex justify-end">
              <button
                onClick={() => setSelectedClient(null)}
                className="px-4 py-1.5 bg-slate-800 text-slate-200 text-xs font-bold rounded-xl"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
