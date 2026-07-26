import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ViewMode } from '../../types';
import { Shield, Sparkles, Lock, Command, Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentView, setCurrentView, personaMode, setPersonaMode } = useAppState();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const publicNavItems: { id: ViewMode; label: string }[] = [
    { id: 'landing', label: 'Overview' },
    { id: 'features', label: 'Capabilities' },
    { id: 'security', label: 'Zero-Knowledge' },
    { id: 'pricing', label: 'Investment' },
    { id: 'docs', label: 'API & Specs' },
  ];

  const dashboardNavItems: { id: ViewMode; label: string }[] = [
    { id: 'dashboard', label: 'Executive Deck' },
    { id: 'vault', label: 'Knowledge Vault' },
    { id: 'graph', label: 'Relationship Graph' },
    { id: 'chat', label: 'RAG Chat' },
    { id: 'voice', label: 'Voice Studio' },
    { id: 'avatar', label: 'Digital Avatar' },
  ];

  const isDashboardView = [
    'dashboard', 'vault', 'graph', 'chat', 'voice', 'avatar', 'wizard', 'analytics', 'settings', 'audit'
  ].includes(currentView);

  return (
    <header className="sticky top-0 z-40 w-full glass-sand-elevated transition-all duration-300 border-b border-[#ECE8DD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Title */}
        <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setCurrentView('landing')}>
          <div className="w-9 h-9 rounded-xl bg-[#F4F2EB] border border-[#E1DCD0] flex items-center justify-center shadow-subtle group-hover:scale-105 transition-transform">
            <span className="font-editorial text-xl italic text-[#1C1A17]">Æ</span>
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-editorial text-xl italic font-normal tracking-tight text-[#1C1A17]">Aetheria</span>
              <span className="text-[10px] font-mono uppercase bg-[#E8E4D9] text-[#686052] px-1.5 py-0.5 rounded">AI</span>
            </div>
            <p className="text-[10px] font-mono text-[#A39C8C] hidden sm:block">SOVEREIGN MEMORY PLATFORM</p>
          </div>
        </div>

        {/* Public Desktop Navigation Links */}
        {!isDashboardView ? (
          <nav className="hidden md:flex items-center space-x-1 bg-[#F4F2EB]/60 p-1.5 rounded-full border border-[#ECE8DD]">
            {publicNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  currentView === item.id
                    ? 'bg-[#FAF9F5] text-[#1C1A17] shadow-subtle font-semibold'
                    : 'text-[#686052] hover:text-[#1C1A17] hover:bg-[#FAF9F5]/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        ) : (
          /* Dashboard Desktop View Switcher Pills */
          <nav className="hidden lg:flex items-center space-x-1 bg-[#F4F2EB]/80 p-1 rounded-full border border-[#E1DCD0]">
            {dashboardNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                  currentView === item.id
                    ? 'bg-[#1C1A17] text-[#FAF9F5] shadow-subtle'
                    : 'text-[#686052] hover:text-[#1C1A17] hover:bg-[#E8E4D9]/60'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}

        {/* Right CTA / Persona Mode Controls */}
        <div className="hidden sm:flex items-center space-x-3">
          
          {/* Persona Mode Switcher Badge (Active vs Sealed) */}
          <button
            onClick={() => setPersonaMode(personaMode === 'active' ? 'sealed' : 'active')}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-xs font-mono transition-all border ${
              personaMode === 'active'
                ? 'bg-sage-50 text-sage-700 border-sage-500/30'
                : 'bg-coral-50 text-coral-700 border-coral-500/30'
            }`}
            title="Toggle between Active (queries enabled) and Sealed (vault locked)"
          >
            {personaMode === 'active' ? (
              <>
                <span className="w-2 h-2 rounded-full bg-sage-500 animate-pulse" />
                <span>ACTIVE PERSONA</span>
              </>
            ) : (
              <>
                <Lock className="w-3 h-3 text-coral-500" />
                <span>SEALED VAULT</span>
              </>
            )}
          </button>

          {/* Persona Builder Wizard Trigger */}
          <button
            onClick={() => setCurrentView('wizard')}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#E8E4D9] text-[#1C1A17] hover:bg-[#E1DCD0] transition-colors border border-[#D5CFC0]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C8A468]" />
            <span>Persona Wizard</span>
          </button>

          {/* Launch Dashboard / View App CTA */}
          {!isDashboardView ? (
            <button
              onClick={() => setCurrentView('dashboard')}
              className="flex items-center space-x-1.5 px-4 py-1.5 rounded-full text-xs font-medium bg-[#1C1A17] text-[#FAF9F5] hover:bg-[#33373B] transition-all shadow-subtle"
            >
              <span>Launch Platform</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={() => setCurrentView('landing')}
              className="text-xs text-[#686052] hover:text-[#1C1A17] font-medium"
            >
              Exit Demo
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center space-x-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-[#686052] hover:bg-[#E8E4D9]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#ECE8DD] bg-[#FAF9F5] p-4 space-y-2">
          <p className="text-[10px] font-mono text-[#A39C8C] uppercase tracking-wider mb-2">PUBLIC PAGES</p>
          {publicNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id);
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left px-3 py-2 rounded-lg text-sm text-[#1C1A17] hover:bg-[#F4F2EB]"
            >
              {item.label}
            </button>
          ))}
          <div className="border-t border-[#ECE8DD] my-2 pt-2">
            <p className="text-[10px] font-mono text-[#A39C8C] uppercase tracking-wider mb-2">PLATFORM MODULES</p>
            {dashboardNavItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView(item.id);
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left px-3 py-2 rounded-lg text-sm text-[#1C1A17] hover:bg-[#F4F2EB]"
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              setCurrentView('wizard');
              setMobileMenuOpen(false);
            }}
            className="w-full mt-2 py-2 rounded-xl text-center text-sm font-medium bg-[#1C1A17] text-[#FAF9F5]"
          >
            Open 10-Step Persona Wizard
          </button>
        </div>
      )}
    </header>
  );
};
