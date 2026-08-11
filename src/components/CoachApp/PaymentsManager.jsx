import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  DollarSign,
  Plus,
  Send,
  CreditCard
} from 'lucide-react';

export const PaymentsManager = () => {
  const {
    payments,
    clients,
    currentTier,
    displayMode,
    addPayment,
    updatePaymentStatus,
    triggerWhatsApp,
    createInvoice
  } = useApp();

  const isMobile = displayMode === 'android';

  const [filterStatus, setFilterStatus] = useState('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [newPayment, setNewPayment] = useState({
    clientId: clients[0]?.id || '',
    amount: 25000,
    dueDate: new Date().toISOString().split('T')[0],
    status: 'paye',
    mode: 'Mobile Money (MTN)',
    type: 'Forfait Mensuel'
  });

  const filteredPayments = payments.filter(p => filterStatus === 'all' || p.status === filterStatus);
  const activeClients = clients.filter(c => c.status === 'actif');

  const handleAddPaymentSubmit = (e) => {
    e.preventDefault();
    const selectedClientObj = clients.find(c => c.id === newPayment.clientId);
    if (!selectedClientObj) return;

    addPayment({
      ...newPayment,
      clientName: selectedClientObj.name,
      amount: Number(newPayment.amount),
      paidAt: newPayment.status === 'paye' ? new Date().toISOString().split('T')[0] : null
    });

    if (newPayment.status === 'paye') {
      createInvoice(
        newPayment.clientId,
        selectedClientObj.name,
        Number(newPayment.amount),
        `Règlement ${newPayment.type}`
      );
    }

    setIsAddModalOpen(false);
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <DollarSign className="w-5 h-5 text-emerald-400" />
            <h1 className="text-xl font-extrabold text-white">Suivi des Paiements</h1>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Traçabilité des échéances clients et relances WhatsApp (Starter+)
          </p>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-[11px]">
            <button
              onClick={() => setFilterStatus('all')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                filterStatus === 'all' ? 'bg-emerald-600 text-white' : 'text-slate-400'
              }`}
            >
              Tous
            </button>
            <button
              onClick={() => setFilterStatus('paye')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                filterStatus === 'paye' ? 'bg-emerald-600 text-white' : 'text-slate-400'
              }`}
            >
              Payés
            </button>
            <button
              onClick={() => setFilterStatus('en_retard')}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                filterStatus === 'en_retard' ? 'bg-emerald-600 text-white' : 'text-slate-400'
              }`}
            >
              Retards
            </button>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-3 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center space-x-1 shadow-lg"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ Règlement</span>
          </button>
        </div>
      </div>

      {/* Render as Clean Cards on Mobile, Table on Desktop */}
      {isMobile ? (
        <div className="space-y-3">
          {filteredPayments.map(p => {
            const clientObj = clients.find(c => c.id === p.clientId) || { phone: '+237699000000' };

            return (
              <div key={p.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-white">{p.clientName}</h3>
                  <span className="text-sm font-black text-emerald-400">{p.amount.toLocaleString()} FCFA</span>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>{p.type} • {p.mode}</span>
                  <span>Échéance : {p.dueDate}</span>
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                  <select
                    value={p.status}
                    onChange={(e) => updatePaymentStatus(p.id, e.target.value)}
                    className={`bg-slate-950 border rounded-lg px-2 py-1 text-xs font-bold focus:outline-none ${
                      p.status === 'paye' ? 'border-emerald-700 text-emerald-300' :
                      p.status === 'en_retard' ? 'border-rose-700 text-rose-300' :
                      'border-amber-700 text-amber-300'
                    }`}
                  >
                    <option value="paye">Payé ✅</option>
                    <option value="en_attente">En attente ⏳</option>
                    <option value="en_retard">En retard ⚠️</option>
                  </select>

                  {currentTier.id !== 'freemium' && (
                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => triggerWhatsApp('j1', clientObj.phone, p.clientName, { amount: p.amount })}
                        className="px-2 py-1 bg-emerald-950 text-emerald-300 border border-emerald-800 rounded text-[10px] font-semibold"
                      >
                        J+1
                      </button>
                      <button
                        onClick={() => triggerWhatsApp('j3', clientObj.phone, p.clientName, { amount: p.amount })}
                        className="px-2 py-1 bg-amber-950 text-amber-300 border border-amber-800 rounded text-[10px] font-semibold"
                      >
                        J+3
                      </button>
                      <button
                        onClick={() => triggerWhatsApp('j7', clientObj.phone, p.clientName, { amount: p.amount })}
                        className="px-2 py-1 bg-rose-950 text-rose-300 border border-rose-800 rounded text-[10px] font-semibold"
                      >
                        J+7
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Desktop Table */
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950 text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-800">
                  <th className="p-4">Client</th>
                  <th className="p-4">Montant</th>
                  <th className="p-4">Type / Offre</th>
                  <th className="p-4">Échéance</th>
                  <th className="p-4">Mode</th>
                  <th className="p-4">Statut</th>
                  <th className="p-4 text-right">Relance WA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-xs">
                {filteredPayments.map(p => {
                  const clientObj = clients.find(c => c.id === p.clientId) || { phone: '+237699000000' };
                  return (
                    <tr key={p.id} className="hover:bg-slate-800/40 transition-colors">
                      <td className="p-4 font-bold text-white">{p.clientName}</td>
                      <td className="p-4 font-extrabold text-emerald-400">{p.amount.toLocaleString()} FCFA</td>
                      <td className="p-4 text-slate-300">{p.type}</td>
                      <td className="p-4 text-slate-400">{p.dueDate}</td>
                      <td className="p-4 text-slate-400">{p.mode}</td>
                      <td className="p-4">
                        <select
                          value={p.status}
                          onChange={(e) => updatePaymentStatus(p.id, e.target.value)}
                          className="bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-xs text-white"
                        >
                          <option value="paye">Payé ✅</option>
                          <option value="en_attente">En attente ⏳</option>
                          <option value="en_retard">En retard ⚠️</option>
                        </select>
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => triggerWhatsApp('j1', clientObj.phone, p.clientName, { amount: p.amount })}
                          className="px-3 py-1 bg-emerald-600 text-white rounded text-xs font-bold"
                        >
                          WhatsApp
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Payment Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-5 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-emerald-400" />
              Saisir un règlement client
            </h3>

            <form onSubmit={handleAddPaymentSubmit} className="space-y-3">
              <div>
                <label className="text-[11px] font-semibold text-slate-300 mb-1 block">Client *</label>
                <select
                  required
                  value={newPayment.clientId}
                  onChange={(e) => setNewPayment({ ...newPayment, clientId: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                >
                  {activeClients.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] font-semibold text-slate-300 mb-1 block">Montant (FCFA) *</label>
                  <input
                    type="number"
                    required
                    step="1000"
                    value={newPayment.amount}
                    onChange={(e) => setNewPayment({ ...newPayment, amount: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-slate-300 mb-1 block">Échéance *</label>
                  <input
                    type="date"
                    required
                    value={newPayment.dueDate}
                    onChange={(e) => setNewPayment({ ...newPayment, dueDate: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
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
