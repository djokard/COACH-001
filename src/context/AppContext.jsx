import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  INITIAL_TIERS,
  INITIAL_ADMIN_CONFIG,
  INITIAL_COACH,
  INITIAL_CLIENTS,
  INITIAL_SESSIONS,
  INITIAL_PAYMENTS,
  INITIAL_INVOICES,
  INITIAL_REFERRALS,
  INITIAL_ALL_COACHES
} from '../data/initialData';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Display Modes: 'android' | 'desktop' | 'admin'
  const [displayMode, setDisplayMode] = useState('android');
  
  // Navigation Tabs for Coach
  const [coachTab, setCoachTab] = useState('dashboard');
  const [adminTab, setAdminTab] = useState('dashboard');

  // Mobile Onboarding state
  const [isMobileOnboardingDone, setIsMobileOnboardingDone] = useState(true);

  // Dynamic Tiers & Admin Configuration
  const [tiers, setTiers] = useState(() => {
    const saved = localStorage.getItem('coachcm_tiers');
    return saved ? JSON.parse(saved) : INITIAL_TIERS;
  });

  const [adminConfig, setAdminConfig] = useState(() => {
    const saved = localStorage.getItem('coachcm_admin_config');
    return saved ? JSON.parse(saved) : INITIAL_ADMIN_CONFIG;
  });

  // Coach Data
  const [coach, setCoach] = useState(() => {
    const saved = localStorage.getItem('coachcm_coach');
    return saved ? JSON.parse(saved) : INITIAL_COACH;
  });

  const [clients, setClients] = useState(() => {
    const saved = localStorage.getItem('coachcm_clients');
    return saved ? JSON.parse(saved) : INITIAL_CLIENTS;
  });

  const [sessions, setSessions] = useState(() => {
    const saved = localStorage.getItem('coachcm_sessions');
    return saved ? JSON.parse(saved) : INITIAL_SESSIONS;
  });

  const [payments, setPayments] = useState(() => {
    const saved = localStorage.getItem('coachcm_payments');
    return saved ? JSON.parse(saved) : INITIAL_PAYMENTS;
  });

  const [invoices, setInvoices] = useState(() => {
    const saved = localStorage.getItem('coachcm_invoices');
    return saved ? JSON.parse(saved) : INITIAL_INVOICES;
  });

  const [referrals, setReferrals] = useState(() => {
    const saved = localStorage.getItem('coachcm_referrals');
    return saved ? JSON.parse(saved) : INITIAL_REFERRALS;
  });

  const [allCoaches, setAllCoaches] = useState(() => {
    const saved = localStorage.getItem('coachcm_all_coaches');
    return saved ? JSON.parse(saved) : INITIAL_ALL_COACHES;
  });

  // UI Modals State
  const [isLimitModalOpen, setIsLimitModalOpen] = useState(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('coachcm_tiers', JSON.stringify(tiers));
  }, [tiers]);

  useEffect(() => {
    localStorage.setItem('coachcm_admin_config', JSON.stringify(adminConfig));
  }, [adminConfig]);

  useEffect(() => {
    localStorage.setItem('coachcm_coach', JSON.stringify(coach));
  }, [coach]);

  useEffect(() => {
    localStorage.setItem('coachcm_clients', JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem('coachcm_sessions', JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem('coachcm_payments', JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem('coachcm_invoices', JSON.stringify(invoices));
  }, [invoices]);

  // Derived Calculations
  const currentTier = tiers.find(t => t.id === coach.tierId) || tiers[0];
  const activeClientsCount = clients.filter(c => c.status === 'actif').length;
  const isThresholdReached = activeClientsCount >= currentTier.maxClients;

  // Toast Helper
  const showToast = (msg, type = 'info') => {
    setToastMessage({ text: msg, type });
    setTimeout(() => setToastMessage(null), 3500);
  };

  // CLIENT MANAGEMENT WITH STRICT THRESHOLD BLOCKING (§3.2 & §8)
  const addClient = (newClientData) => {
    if (newClientData.status === 'actif' && activeClientsCount >= currentTier.maxClients) {
      setIsLimitModalOpen(true);
      return false;
    }

    const newClient = {
      ...newClientData,
      id: `cli-${Date.now()}`,
      status: newClientData.status || 'actif',
      createdAt: new Date().toISOString().split('T')[0],
      progressHistory: [
        { date: new Date().toISOString().split('T')[0], weight: Number(newClientData.initialWeight) || 70, perfScore: 60 }
      ]
    };

    setClients(prev => [newClient, ...prev]);
    showToast(`Client ${newClient.name} ajouté avec succès !`, 'success');
    return true;
  };

  const updateClientStatus = (clientId, newStatus) => {
    if (newStatus === 'actif') {
      const targetClient = clients.find(c => c.id === clientId);
      if (targetClient && targetClient.status !== 'actif' && activeClientsCount >= currentTier.maxClients) {
        setIsLimitModalOpen(true);
        return false;
      }
    }

    setClients(prev => prev.map(c => c.id === clientId ? { ...c, status: newStatus } : c));
    showToast(`Statut du client mis à jour (${newStatus})`, 'info');
    return true;
  };

  const updateClientProgress = (clientId, newWeight, perfScore) => {
    setClients(prev => prev.map(c => {
      if (c.id === clientId) {
        const today = new Date().toISOString().split('T')[0];
        const newHistory = [...(c.progressHistory || []), { date: today, weight: Number(newWeight), perfScore: Number(perfScore) }];
        return {
          ...c,
          currentWeight: Number(newWeight),
          progressHistory: newHistory
        };
      }
      return c;
    }));
    showToast('Nouvelle mesure de progression enregistrée !', 'success');
  };

  // PLANNING & CONFLICT DETECTION (§3.3)
  const addSession = (sessionData) => {
    const hasConflict = sessions.some(s => {
      if (s.date === sessionData.date && s.status !== 'annulee') {
        return s.time === sessionData.time;
      }
      return false;
    });

    const newSession = {
      ...sessionData,
      id: `sess-${Date.now()}`,
      status: sessionData.status || 'planifiee'
    };

    setSessions(prev => [newSession, ...prev]);

    if (hasConflict) {
      showToast(`Séance créée avec avertissement : un conflit d'horaire a été détecté à ${sessionData.time} !`, 'warning');
    } else {
      showToast(`Séance planifiée le ${sessionData.date} à ${sessionData.time}`, 'success');
    }
  };

  const updateSessionStatus = (sessionId, newStatus) => {
    setSessions(prev => prev.map(s => s.id === sessionId ? { ...s, status: newStatus } : s));
    showToast(`Séance mise à jour : ${newStatus}`, 'info');
  };

  // PAYMENTS & INVOICING (§3.4 & §3.6)
  const addPayment = (paymentData) => {
    const newPayment = {
      ...paymentData,
      id: `pay-${Date.now()}`
    };
    setPayments(prev => [newPayment, ...prev]);
    showToast('Règlement enregistré avec succès', 'success');
  };

  const updatePaymentStatus = (paymentId, newStatus) => {
    setPayments(prev => prev.map(p => p.id === paymentId ? {
      ...p,
      status: newStatus,
      paidAt: newStatus === 'paye' ? new Date().toISOString().split('T')[0] : p.paidAt
    } : p));
    showToast('Statut de paiement mis à jour', 'info');
  };

  const createInvoice = (clientId, clientName, amount, description) => {
    const nextNumber = invoices.length + 1;
    const invId = `INV-2026-${String(nextNumber).padStart(3, '0')}`;
    const newInv = {
      id: invId,
      clientId,
      clientName,
      amount,
      date: new Date().toISOString().split('T')[0],
      description,
      status: 'Payée',
      pdfGenerated: true
    };
    setInvoices(prev => [newInv, ...prev]);
    showToast(`Facture ${invId} générée !`, 'success');
    return newInv;
  };

  // WHATSAPP RELANCES (§3.5)
  const triggerWhatsApp = (type, clientPhone, clientName, extra = {}) => {
    let cleanPhone = clientPhone.replace(/[^0-9]/g, '');
    if (!cleanPhone.startsWith('237') && cleanPhone.length === 9) {
      cleanPhone = '237' + cleanPhone;
    }

    let textTemplate = adminConfig.whatsappTemplates.overdue_j1;

    if (type === 'j1') textTemplate = adminConfig.whatsappTemplates.overdue_j1;
    if (type === 'j3') textTemplate = adminConfig.whatsappTemplates.overdue_j3;
    if (type === 'j7') textTemplate = adminConfig.whatsappTemplates.overdue_j7;
    if (type === 'session') textTemplate = adminConfig.whatsappTemplates.reminder_session;
    if (type === 'invoice') textTemplate = `Bonjour ${clientName}, voici le détail de votre facture de coaching (${extra.amount || 0} FCFA) : ${extra.description || 'Prestation de coaching'}. Merci pour votre confiance !`;

    let formattedText = textTemplate
      .replace(/{client_name}/g, clientName)
      .replace(/{amount}/g, extra.amount || '0')
      .replace(/{time}/g, extra.time || '')
      .replace(/{location}/g, extra.location || '');

    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(formattedText)}`;
    window.open(whatsappUrl, '_blank');
    showToast(`Ouverture de WhatsApp pour ${clientName}...`, 'info');
  };

  // UPGRADE & SUBSCRIPTION (§3.8)
  const upgradeTier = (newTierId) => {
    const targetTier = tiers.find(t => t.id === newTierId);
    if (!targetTier) return;

    setCoach(prev => ({ ...prev, tierId: newTierId }));
    setAllCoaches(prev => prev.map(c => c.id === coach.id ? { ...c, tierId: newTierId, mrrContribution: targetTier.price } : c));
    showToast(`Bravo ! Votre compte a été mis à jour vers le palier ${targetTier.name}`, 'success');
    setIsUpgradeModalOpen(false);
  };

  // ADMIN ACTIONS (A2, A3)
  const updateAdminTiersConfig = (updatedTiers) => {
    setTiers(updatedTiers);
    showToast('Paliers et tarifs mis à jour au niveau administrateur !', 'success');
  };

  const updateAdminCommissionConfig = (newConfig) => {
    setAdminConfig(prev => ({ ...prev, ...newConfig }));
    showToast('Paramètres de parrainage et WhatsApp enregistrés !', 'success');
  };

  const toggleCoachStatus = (coachId) => {
    setAllCoaches(prev => prev.map(c => c.id === coachId ? { ...c, status: c.status === 'actif' ? 'suspendu' : 'actif' } : c));
    showToast('Statut du coach modifié par l\'administrateur', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        displayMode,
        setDisplayMode,
        coachTab,
        setCoachTab,
        adminTab,
        setAdminTab,
        isMobileOnboardingDone,
        setIsMobileOnboardingDone,
        tiers,
        adminConfig,
        coach,
        setCoach,
        clients,
        sessions,
        payments,
        invoices,
        referrals,
        allCoaches,
        currentTier,
        activeClientsCount,
        isThresholdReached,
        isLimitModalOpen,
        setIsLimitModalOpen,
        isUpgradeModalOpen,
        setIsUpgradeModalOpen,
        toastMessage,
        showToast,
        addClient,
        updateClientStatus,
        updateClientProgress,
        addSession,
        updateSessionStatus,
        addPayment,
        updatePaymentStatus,
        createInvoice,
        triggerWhatsApp,
        upgradeTier,
        updateAdminTiersConfig,
        updateAdminCommissionConfig,
        toggleCoachStatus
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
