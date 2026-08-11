import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar as CalendarIcon,
  MapPin,
  Plus,
  AlertTriangle,
  Repeat
} from 'lucide-react';

export const PlanningManager = () => {
  const {
    sessions,
    clients,
    currentTier,
    displayMode,
    addSession,
    updateSessionStatus,
    triggerWhatsApp
  } = useApp();

  const isMobile = displayMode === 'android';

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [viewMode, setViewMode] = useState('list');

  const [newSession, setNewSession] = useState({
    clientId: clients[0]?.id || '',
    date: new Date().toISOString().split('T')[0],
    time: '17:00',
    duration: 60,
    location: 'Stade Ahmadou Ahidjo, Yaoundé',
    recurrence: 'aucune',
    note: ''
  });

  const activeClients = clients.filter(c => c.status === 'actif');

  const formConflict = sessions.some(s => s.date === newSession.date && s.time === newSession.time && s.status !== 'annulee');

  const handleAddSessionSubmit = (e) => {
    e.preventDefault();
    const selectedClientObj = clients.find(c => c.id === newSession.clientId);
    if (!selectedClientObj) return;

    addSession({
      ...newSession,
      clientName: selectedClientObj.name
    });

    setIsAddModalOpen(false);
  };

  const filteredSessions = sessions.filter(s => {
    if (viewMode === 'day') return s.date === selectedDate;
    return true;
  });

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <CalendarIcon className="w-5 h-5 text-emerald-400" />
            <h1 className="text-xl font-extrabold text-white">Planning & Séances</h1>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Gestion du calendrier, détection de conflits et récurrence (Medium+)
          </p>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
            <button
              onClick={() => setViewMode('list')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors text-[11px] ${
                viewMode === 'list' ? 'bg-emerald-600 text-white' : 'text-slate-400'
              }`}
            >
              Toutes
            </button>
            <button
              onClick={() => setViewMode('day')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors text-[11px] ${
                viewMode === 'day' ? 'bg-emerald-600 text-white' : 'text-slate-400'
              }`}
            >
              Vue Jour
            </button>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-3 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center space-x-1 shadow-lg"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ Séance</span>
          </button>
        </div>
      </div>

      {/* Date Picker if Day View */}
      {viewMode === 'day' && (
        <div className="flex items-center justify-between bg-slate-900 border border-slate-800 p-3 rounded-xl">
          <label className="text-xs font-semibold text-slate-300">Date :</label>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-white"
          />
        </div>
      )}

      {/* Sessions Grid */}
      <div className="space-y-2.5">
        {filteredSessions.length === 0 ? (
          <div className="text-center py-8 bg-slate-900/60 border border-slate-800 rounded-2xl">
            <CalendarIcon className="w-8 h-8 text-slate-600 mx-auto mb-2" />
            <h3 className="text-xs font-bold text-white">Aucune séance programmée</h3>
          </div>
        ) : (
          filteredSessions.map(s => {
            const isCompleted = s.status === 'effectuee';
            const isCancelled = s.status === 'annulee';
            const clientObj = clients.find(c => c.id === s.clientId) || { phone: '+237699000000' };

            return (
              <div
                key={s.id}
                className={`p-3.5 rounded-2xl border transition-all flex flex-col gap-2.5 ${
                  isCompleted ? 'bg-slate-950/60 border-slate-800 opacity-80' :
                  isCancelled ? 'bg-rose-950/20 border-rose-950/40' :
                  'bg-slate-900 border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="px-2.5 py-1 bg-slate-950 border border-slate-800 rounded-lg text-center">
                      <span className="text-[10px] text-slate-400 block">{s.date}</span>
                      <span className="text-sm font-black text-emerald-400">{s.time}</span>
                    </div>

                    <div>
                      <div className="flex items-center space-x-1">
                        <h3 className="text-xs font-bold text-white">{s.clientName}</h3>
                        {s.recurrence !== 'aucune' && (
                          <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-indigo-950 text-indigo-300 border border-indigo-800">
                            Récursif
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-slate-500" />
                        {s.location} ({s.duration}m)
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions & Status Controls */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                  <button
                    onClick={() => triggerWhatsApp('session', clientObj.phone, s.clientName, { time: s.time, location: s.location })}
                    className="px-2.5 py-1 bg-emerald-600/20 border border-emerald-500/40 text-emerald-300 rounded-lg text-[10px] font-semibold"
                  >
                    Rappel WA
                  </button>

                  <select
                    value={s.status}
                    onChange={(e) => updateSessionStatus(s.id, e.target.value)}
                    className="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-[11px] text-white font-medium focus:outline-none"
                  >
                    <option value="planifiee">Planifiée</option>
                    <option value="effectuee">Effectuée ✅</option>
                    <option value="annulee">Annulée ❌</option>
                    <option value="absence_client">Absence ⚠️</option>
                  </select>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add Session Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-5 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <CalendarIcon className="w-4 h-4 text-emerald-400" />
              Planifier une séance
            </h3>

            {formConflict && (
              <div className="mb-3 bg-amber-950/60 border border-amber-500/50 p-2.5 rounded-xl flex items-center space-x-2 text-amber-300 text-xs">
                <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>Attention : Conflit d'horaire détecté le {newSession.date} à {newSession.time} !</span>
              </div>
            )}

            <form onSubmit={handleAddSessionSubmit} className="space-y-3">
              <div>
                <label className="text-[11px] font-semibold text-slate-300 mb-1 block">Client *</label>
                <select
                  required
                  value={newSession.clientId}
                  onChange={(e) => setNewSession({ ...newSession, clientId: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                >
                  {activeClients.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-300 mb-1 block">Date *</label>
                  <input
                    type="date"
                    required
                    value={newSession.date}
                    onChange={(e) => setNewSession({ ...newSession, date: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-300 mb-1 block">Heure *</label>
                  <input
                    type="time"
                    required
                    value={newSession.time}
                    onChange={(e) => setNewSession({ ...newSession, time: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-300 mb-1 block">Lieu / Adresse</label>
                <input
                  type="text"
                  value={newSession.location}
                  onChange={(e) => setNewSession({ ...newSession, location: e.target.value })}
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
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
