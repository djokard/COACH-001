import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { FileText, Send, Download, Plus } from 'lucide-react';
import jsPDF from 'jspdf';

export const InvoicingManager = () => {
  const {
    invoices,
    clients,
    coach,
    currentTier,
    displayMode,
    createInvoice,
    triggerWhatsApp,
    showToast
  } = useApp();

  const isMobile = displayMode === 'android';
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const [newInv, setNewInv] = useState({
    clientId: clients[0]?.id || '',
    amount: 25000,
    description: 'Forfait Coaching Sportif — Mois courant'
  });

  const isStarterPlus = currentTier.id !== 'freemium';

  const handleCreateInvoiceSubmit = (e) => {
    e.preventDefault();
    const clientObj = clients.find(c => c.id === newInv.clientId);
    if (!clientObj) return;

    createInvoice(newInv.clientId, clientObj.name, Number(newInv.amount), newInv.description);
    setIsCreateModalOpen(false);
  };

  const downloadPDFInvoice = (inv) => {
    try {
      const doc = new jsPDF();
      doc.setFontSize(20);
      doc.setTextColor(22, 163, 74);
      doc.text('CoachCM — FACTURE DE COACHING', 20, 20);

      doc.setFontSize(10);
      doc.setTextColor(100);
      doc.text(`N° Facture : ${inv.id}`, 20, 30);
      doc.text(`Date : ${inv.date}`, 20, 36);

      doc.setDrawColor(200);
      doc.line(20, 42, 190, 42);

      doc.setFontSize(12);
      doc.setTextColor(0);
      doc.text(`Émetteur : ${coach.name}`, 20, 52);
      doc.text(`Téléphone : ${coach.phone}`, 20, 58);
      doc.text(`Ville : ${coach.city}, Cameroun`, 20, 64);

      doc.text(`Client : ${inv.clientName}`, 120, 52);

      doc.line(20, 72, 190, 72);

      doc.text('Description de la prestation', 20, 82);
      doc.text('Montant (FCFA)', 150, 82);

      doc.setFontSize(10);
      doc.text(inv.description, 20, 92);
      doc.text(`${inv.amount.toLocaleString()} FCFA`, 150, 92);

      doc.line(20, 102, 190, 102);

      doc.setFontSize(14);
      doc.setTextColor(22, 163, 74);
      doc.text(`TOTAL PAYÉ : ${inv.amount.toLocaleString()} FCFA`, 110, 115);

      doc.setFontSize(9);
      doc.setTextColor(150);
      doc.text('Merci pour votre confiance ! Reçu généré par CoachCM SaaS.', 20, 140);

      doc.save(`Facture_${inv.id}_${inv.clientName.replace(/\s+/g, '_')}.pdf`);
      showToast(`Téléchargement de la facture PDF ${inv.id}...`, 'success');
    } catch (err) {
      console.error(err);
      showToast('Erreur lors de la génération PDF', 'error');
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-emerald-400" />
            <h1 className="text-xl font-extrabold text-white">Facturation PDF (Starter+)</h1>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Génération de reçus PDF et envoi instantané WhatsApp
          </p>
        </div>

        {isStarterPlus && (
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-lg"
          >
            <Plus className="w-4 h-4" />
            <span>+ Reçu PDF</span>
          </button>
        )}
      </div>

      {!isStarterPlus ? (
        <div className="bg-slate-900 border border-amber-500/40 rounded-2xl p-6 text-center">
          <div className="p-3 bg-amber-950/80 text-amber-400 border border-amber-500/50 rounded-2xl w-12 h-12 mx-auto flex items-center justify-center mb-3">
            <FileText className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-white mb-1">
            Module de Facturation PDF réservé aux paliers Starter+
          </h3>
          <p className="text-xs text-slate-400">
            Passez au palier Starter (5 000 FCFA/mois) pour générer vos reçus PDF !
          </p>
        </div>
      ) : (
        <div className={isMobile ? "grid grid-cols-1 gap-3" : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"}>
          {invoices.map(inv => {
            const clientObj = clients.find(c => c.id === inv.clientId) || { phone: '+237699000000' };

            return (
              <div
                key={inv.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 bg-emerald-950 border border-emerald-800 text-emerald-300 rounded-full text-xs font-bold">
                      {inv.id}
                    </span>
                    <span className="text-[11px] text-slate-400">{inv.date}</span>
                  </div>

                  <h3 className="text-sm font-bold text-white mb-1">{inv.clientName}</h3>
                  <p className="text-xs text-slate-400 mb-2">{inv.description}</p>

                  <div className="text-lg font-black text-emerald-400 mb-3">
                    {inv.amount.toLocaleString()} FCFA
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-center space-x-2">
                  <button
                    onClick={() => downloadPDFInvoice(inv)}
                    className="flex-1 py-1.5 bg-slate-800 text-slate-200 rounded-xl text-xs font-semibold flex items-center justify-center space-x-1"
                  >
                    <Download className="w-3.5 h-3.5 text-emerald-400" />
                    <span>PDF</span>
                  </button>

                  <button
                    onClick={() => triggerWhatsApp('invoice', clientObj.phone, inv.clientName, { amount: inv.amount, description: inv.description })}
                    className="py-1.5 px-3 bg-emerald-600 text-white rounded-xl text-xs font-bold flex items-center space-x-1"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal Generate Invoice */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full p-5 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-white mb-3 flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-400" />
              Générer une facture PDF
            </h3>

            <form onSubmit={handleCreateInvoiceSubmit} className="space-y-3">
              <div>
                <label className="text-[11px] font-semibold text-slate-300 mb-1 block">Client *</label>
                <select
                  required
                  value={newInv.clientId}
                  onChange={(e) => setNewInv({ ...newInv, clientId: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                >
                  {clients.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-300 mb-1 block">Montant encaissé (FCFA) *</label>
                <input
                  type="number"
                  required
                  step="1000"
                  value={newInv.amount}
                  onChange={(e) => setNewInv({ ...newInv, amount: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-300 mb-1 block">Description</label>
                <input
                  type="text"
                  value={newInv.description}
                  onChange={(e) => setNewInv({ ...newInv, description: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 bg-slate-800"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-950 bg-emerald-500"
                >
                  Générer le PDF
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
