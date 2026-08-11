import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';

// Android Shell Wrapper
import { AndroidShell } from './components/MobileAndroid/AndroidShell';

// Modals
import { LimitBlockModal } from './components/CoachApp/LimitBlockModal';
import { UpgradeModal } from './components/CoachApp/UpgradeModal';

// Coach Views
import { Dashboard } from './components/CoachApp/Dashboard';
import { ClientsManager } from './components/CoachApp/ClientsManager';
import { PlanningManager } from './components/CoachApp/PlanningManager';
import { PaymentsManager } from './components/CoachApp/PaymentsManager';
import { InvoicingManager } from './components/CoachApp/InvoicingManager';
import { ReportsManager } from './components/CoachApp/ReportsManager';
import { ReferralManager } from './components/CoachApp/ReferralManager';
import { SubscriptionManager } from './components/CoachApp/SubscriptionManager';
import { SettingsManager } from './components/CoachApp/SettingsManager';

// Admin Views
import { AdminDashboard } from './components/AdminApp/AdminDashboard';
import { TiersConfig } from './components/AdminApp/TiersConfig';
import { ReferralConfig } from './components/AdminApp/ReferralConfig';
import { CoachesManager } from './components/AdminApp/CoachesManager';
import { ReferralsOverview } from './components/AdminApp/ReferralsOverview';
import { AdminBilling } from './components/AdminApp/AdminBilling';

// Icons
import {
  LayoutDashboard,
  Users,
  Calendar,
  DollarSign,
  FileText,
  BarChart3,
  Share2,
  Sparkles,
  Settings,
  ShieldCheck,
  CreditCard
} from 'lucide-react';

const CoachViewsContainer = () => {
  const { coachTab } = useApp();
  return (
    <>
      {coachTab === 'dashboard' && <Dashboard />}
      {coachTab === 'clients' && <ClientsManager />}
      {coachTab === 'planning' && <PlanningManager />}
      {coachTab === 'payments' && <PaymentsManager />}
      {coachTab === 'invoicing' && <InvoicingManager />}
      {coachTab === 'reports' && <ReportsManager />}
      {coachTab === 'referrals' && <ReferralManager />}
      {coachTab === 'subscription' && <SubscriptionManager />}
      {coachTab === 'settings' && <SettingsManager />}
    </>
  );
};

const MainContent = () => {
  const {
    displayMode,
    coachTab,
    setCoachTab,
    adminTab,
    setAdminTab,
    isThresholdReached
  } = useApp();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-16">
      <Header />

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">

        {/* 1. Android Mobile Mode */}
        {displayMode === 'android' && (
          <AndroidShell>
            <CoachViewsContainer />
          </AndroidShell>
        )}

        {/* 2. Desktop Web Mode */}
        {displayMode === 'desktop' && (
          <>
            <div className="mb-6 overflow-x-auto pb-2 scrollbar-none">
              <div className="flex space-x-1 sm:space-x-2 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800 w-max min-w-full sm:w-auto">
                <button
                  onClick={() => setCoachTab('dashboard')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    coachTab === 'dashboard'
                      ? 'bg-emerald-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Accueil</span>
                </button>

                <button
                  onClick={() => setCoachTab('clients')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all relative ${
                    coachTab === 'clients'
                      ? 'bg-emerald-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>Clients</span>
                  {isThresholdReached && (
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping absolute top-1 right-1" />
                  )}
                </button>

                <button
                  onClick={() => setCoachTab('planning')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    coachTab === 'planning'
                      ? 'bg-emerald-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>Planning</span>
                </button>

                <button
                  onClick={() => setCoachTab('payments')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    coachTab === 'payments'
                      ? 'bg-emerald-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <DollarSign className="w-4 h-4" />
                  <span>Paiements</span>
                </button>

                <button
                  onClick={() => setCoachTab('invoicing')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    coachTab === 'invoicing'
                      ? 'bg-emerald-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <FileText className="w-4 h-4" />
                  <span>Factures PDF</span>
                </button>

                <button
                  onClick={() => setCoachTab('reports')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    coachTab === 'reports'
                      ? 'bg-emerald-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <BarChart3 className="w-4 h-4" />
                  <span>Rapports</span>
                </button>

                <button
                  onClick={() => setCoachTab('referrals')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    coachTab === 'referrals'
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'text-amber-400 hover:bg-slate-800'
                  }`}
                >
                  <Share2 className="w-4 h-4" />
                  <span>Parrainage</span>
                </button>

                <button
                  onClick={() => setCoachTab('subscription')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    coachTab === 'subscription'
                      ? 'bg-emerald-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Formules</span>
                </button>

                <button
                  onClick={() => setCoachTab('settings')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    coachTab === 'settings'
                      ? 'bg-emerald-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  <span>Paramètres</span>
                </button>
              </div>
            </div>

            <CoachViewsContainer />
          </>
        )}

        {/* 3. Admin Back-Office Mode */}
        {displayMode === 'admin' && (
          <>
            <div className="mb-6 overflow-x-auto pb-2 scrollbar-none">
              <div className="flex space-x-1 sm:space-x-2 bg-amber-950/40 p-1.5 rounded-2xl border border-amber-500/40 w-max min-w-full sm:w-auto">
                <button
                  onClick={() => setAdminTab('dashboard')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    adminTab === 'dashboard'
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'text-amber-200 hover:text-white hover:bg-amber-900/40'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Dashboard Admin</span>
                </button>

                <button
                  onClick={() => setAdminTab('tiers')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    adminTab === 'tiers'
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'text-amber-200 hover:text-white hover:bg-amber-900/40'
                  }`}
                >
                  <Settings className="w-4 h-4" />
                  <span>Paliers & Tarifs (A2)</span>
                </button>

                <button
                  onClick={() => setAdminTab('referral_config')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    adminTab === 'referral_config'
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'text-amber-200 hover:text-white hover:bg-amber-900/40'
                  }`}
                >
                  <Share2 className="w-4 h-4" />
                  <span>Commission Affiliation (A3)</span>
                </button>

                <button
                  onClick={() => setAdminTab('coaches')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    adminTab === 'coaches'
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'text-amber-200 hover:text-white hover:bg-amber-900/40'
                  }`}
                >
                  <Users className="w-4 h-4" />
                  <span>Supervision Coachs (A4)</span>
                </button>

                <button
                  onClick={() => setAdminTab('referrals_overview')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    adminTab === 'referrals_overview'
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'text-amber-200 hover:text-white hover:bg-amber-900/40'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Parrainages Globaux (A5)</span>
                </button>

                <button
                  onClick={() => setAdminTab('billing')}
                  className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    adminTab === 'billing'
                      ? 'bg-amber-500 text-slate-950 shadow-md'
                      : 'text-amber-200 hover:text-white hover:bg-amber-900/40'
                  }`}
                >
                  <CreditCard className="w-4 h-4" />
                  <span>Facturation SaaS (A6)</span>
                </button>
              </div>
            </div>

            {adminTab === 'dashboard' && <AdminDashboard />}
            {adminTab === 'tiers' && <TiersConfig />}
            {adminTab === 'referral_config' && <ReferralConfig />}
            {adminTab === 'coaches' && <CoachesManager />}
            {adminTab === 'referrals_overview' && <ReferralsOverview />}
            {adminTab === 'billing' && <AdminBilling />}
          </>
        )}
      </div>

      {/* Global Modals */}
      <LimitBlockModal />
      <UpgradeModal />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
