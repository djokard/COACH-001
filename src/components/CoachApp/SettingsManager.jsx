import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Settings, Save, MessageSquare, User } from 'lucide-react';

export const SettingsManager = () => {
  const {
    coach,
    setCoach,
    adminConfig,
    displayMode,
    updateAdminCommissionConfig,
    showToast
  } = useApp();

  const isMobile = displayMode === 'android';
  const [profile, setProfile] = useState({ ...coach });
  const [templates, setTemplates] = useState({ ...adminConfig.whatsappTemplates });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setCoach(profile);
    showToast('Profil mis à jour !', 'success');
  };

  const handleSaveTemplates = (e) => {
    e.preventDefault();
    updateAdminCommissionConfig({ whatsappTemplates: templates });
    showToast('Modèles WhatsApp enregistrés !', 'success');
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
        <div className="flex items-center space-x-2">
          <Settings className="w-5 h-5 text-emerald-400" />
          <h1 className="text-xl font-extrabold text-white">Paramètres du Compte</h1>
        </div>
        <p className="text-xs text-slate-400 mt-0.5">
          Informations du profil et relances WhatsApp
        </p>
      </div>

      <div className={isMobile ? "grid grid-cols-1 gap-4" : "grid grid-cols-1 md:grid-cols-2 gap-6"}>
        {/* Profile Settings */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
            <User className="w-4 h-4 text-emerald-400" />
            Profil Coach
          </h3>

          <form onSubmit={handleSaveProfile} className="space-y-3">
            <div>
              <label className="text-[11px] text-slate-300 mb-0.5 block">Nom complet</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-300 mb-0.5 block">Téléphone</label>
              <input
                type="text"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-300 mb-0.5 block">Ville (Cameroun)</label>
              <input
                type="text"
                value={profile.city}
                onChange={(e) => setProfile({ ...profile, city: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-emerald-500 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center space-x-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Sauvegarder</span>
            </button>
          </form>
        </div>

        {/* WhatsApp Templates Settings */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
          <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            Modèles WhatsApp
          </h3>

          <form onSubmit={handleSaveTemplates} className="space-y-3">
            <div>
              <label className="text-[11px] text-slate-300 mb-0.5 block">Relance J+1</label>
              <textarea
                rows={2}
                value={templates.overdue_j1}
                onChange={(e) => setTemplates({ ...templates, overdue_j1: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-[11px] text-white"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-300 mb-0.5 block">Relance J+3</label>
              <textarea
                rows={2}
                value={templates.overdue_j3}
                onChange={(e) => setTemplates({ ...templates, overdue_j3: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-1.5 text-[11px] text-white"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-emerald-500 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center space-x-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Enregistrer modèles</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
