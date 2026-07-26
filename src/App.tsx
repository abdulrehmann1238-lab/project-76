import React, { useState } from 'react';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { LoadingScreen } from './components/common/LoadingScreen';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { ToastContainer } from './components/common/Toast';
import { Modals } from './components/common/Modals';

// Landing Pages
import { HeroSection } from './components/landing/HeroSection';
import { FeatureGrid } from './components/landing/FeatureGrid';
import { SecuritySection } from './components/landing/SecuritySection';
import { PricingSection } from './components/landing/PricingSection';
import { DocsView } from './components/public/DocsView';
import { BlogView } from './components/public/BlogView';

// Persona Builder Wizard
import { PersonaWizard } from './components/wizard/PersonaWizard';

// Dashboard Modules
import { DashboardLayout } from './components/dashboard/DashboardLayout';
import { DashboardHome } from './components/dashboard/DashboardHome';
import { KnowledgeVault } from './components/dashboard/KnowledgeVault';
import { RelationshipGraph } from './components/dashboard/RelationshipGraph';
import { AIChat } from './components/dashboard/AIChat';
import { VoiceStudio } from './components/dashboard/VoiceStudio';
import { AvatarStudio } from './components/dashboard/AvatarStudio';
import { AnalyticsView } from './components/dashboard/AnalyticsView';
import { AuditLogs } from './components/dashboard/AuditLogs';
import { AnimatePresence, motion } from 'framer-motion';

const MainContent: React.FC = () => {
  const { currentView, isLoading, setIsLoading } = useAppState();

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  // Dashboard routing helper
  const isDashboardView = [
    'dashboard', 'vault', 'graph', 'chat', 'voice', 'avatar', 'analytics', 'settings', 'audit'
  ].includes(currentView);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-[#1C1A17] selection:bg-[#E8E4D9]">
      <Navbar />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
          >
            {/* Landing Overview */}
            {currentView === 'landing' && (
              <>
                <HeroSection />
                <FeatureGrid />
                <SecuritySection />
                <PricingSection />
              </>
            )}

            {/* Public Standalone Views */}
            {currentView === 'features' && <FeatureGrid />}
            {currentView === 'security' && <SecuritySection />}
            {currentView === 'pricing' && <PricingSection />}
            {currentView === 'docs' && <DocsView />}
            {currentView === 'blog' && <BlogView />}

            {/* 10-Step Persona Wizard */}
            {currentView === 'wizard' && <PersonaWizard />}

            {/* Dashboard Workspace */}
            {isDashboardView && (
              <DashboardLayout>
                {currentView === 'dashboard' && <DashboardHome />}
                {currentView === 'vault' && <KnowledgeVault />}
                {currentView === 'graph' && <RelationshipGraph />}
                {currentView === 'chat' && <AIChat />}
                {currentView === 'voice' && <VoiceStudio />}
                {currentView === 'avatar' && <AvatarStudio />}
                {currentView === 'analytics' && <AnalyticsView />}
                {currentView === 'audit' && <AuditLogs />}
                {currentView === 'settings' && <AnalyticsView />}
              </DashboardLayout>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {!isDashboardView && currentView !== 'wizard' && <Footer />}
      
      <ToastContainer />
      <Modals />
    </div>
  );
};

export function App() {
  return (
    <AppStateProvider>
      <MainContent />
    </AppStateProvider>
  );
}

export default App;
