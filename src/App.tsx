import React from 'react';
import { AnimatePresence } from 'framer-motion';
import { useDemoState, DemoStateProvider } from './context/DemoState';
import { Sidebar } from './components/Layout/Sidebar';
import { Header } from './components/Layout/Header';
import { PageContainer } from './components/Layout/PageContainer';

// Import Pages
import { LoadingScreen } from './pages/LoadingScreen';
import { LandingPage } from './pages/LandingPage';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Opportunities } from './pages/Opportunities';
import { CreateOpportunity } from './pages/CreateOpportunity';
import { InvestorRegistry } from './pages/InvestorRegistry';
import { CapTable } from './pages/CapTable';
import { Compliance } from './pages/Compliance';
import { AdminDashboard } from './pages/AdminDashboard';
import { ProfileBilling } from './pages/ProfileBilling';

const AppContent: React.FC = () => {
  const { currentPage } = useDemoState();

  // Render isolated pages without dashboard structure
  if (currentPage === 'loading') {
    return <LoadingScreen />;
  }

  if (currentPage === 'landing') {
    return <LandingPage />;
  }

  if (currentPage === 'login') {
    return <Login />;
  }

  // Render pages with administrative dashboard layouts
  const renderDashboardPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <PageContainer title="Registry Operations Dashboard" subtitle="Real-time summary of regulated private market ledger pools.">
            <Dashboard />
          </PageContainer>
        );
      case 'opportunities':
        return (
          <PageContainer>
            <Opportunities />
          </PageContainer>
        );
      case 'wizard':
        return (
          <PageContainer>
            <CreateOpportunity />
          </PageContainer>
        );
      case 'registry':
        return (
          <PageContainer>
            <InvestorRegistry />
          </PageContainer>
        );
      case 'captable':
        return (
          <PageContainer>
            <CapTable />
          </PageContainer>
        );
      case 'compliance':
        return (
          <PageContainer>
            <Compliance />
          </PageContainer>
        );
      case 'admin':
        return (
          <PageContainer>
            <AdminDashboard />
          </PageContainer>
        );
      case 'billing':
        return (
          <PageContainer>
            <ProfileBilling />
          </PageContainer>
        );
      default:
        return (
          <PageContainer title="404 Ledger Error" subtitle="The requested registry segment was not resolved.">
            <div className="text-center py-20">
              <h2 className="text-lg font-bold text-brand-navy">Ledger Segment Missing</h2>
              <p className="text-xs text-text-secondary mt-1">Please navigate back to active consoles using sidebar links.</p>
            </div>
          </PageContainer>
        );
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background text-text-primary select-none font-sans">
      {/* Sidebar Navigation */}
      <Sidebar />

      {/* Main Workspace Frame */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <Header />

        {/* View Switcher content */}
        <main className="flex-1 overflow-y-auto flex flex-col focus:outline-none">
          <AnimatePresence mode="wait">
            <div key={currentPage} className="flex-1 flex flex-col">
              {renderDashboardPage()}
            </div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <DemoStateProvider>
      <AppContent />
    </DemoStateProvider>
  );
}
