import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ViewMode } from '../../types';
import { LayoutDashboard, Database, Network, MessageSquare, Mic, UserCheck, BarChart3, ShieldCheck, Settings, LogOut, Lock, Sparkles, UploadCloud } from 'lucide-react';

export const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentView, setCurrentView, personaMode, setPersonaMode, setIsUploadModalOpen } = useAppState();

  const sidebarLinks: { id: ViewMode; label: string; icon: any; badge?: string }[] = [
    { id: 'dashboard', label: 'Executive Deck', icon: LayoutDashboard },
    { id: 'vault', label: 'Knowledge Vault', icon: Database, badge: '6' },
    { id: 'graph', label: 'Relationship Graph', icon: Network },
    { id: 'chat', label: 'RAG Decision Engine', icon: MessageSquare, badge: 'Live' },
    { id: 'voice', label: 'Neural Voice Studio', icon: Mic },
    { id: 'avatar', label: 'Digital Twin Avatar', icon: UserCheck },
    { id: 'analytics', label: 'Cognitive Analytics', icon: BarChart3 },
    { id: 'audit', label: 'Audit & Security Logs', icon: ShieldCheck },
    { id: 'settings', label: 'Vault Settings', icon: Settings },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#FAF9F5] flex">
      
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-[#F4F2EB] border-r border-[#E1DCD0] p-4 flex flex-col justify-between hidden md:flex shrink-0">
        <div className="space-y-6">
          
          {/* User Profile Header */}
          <div className="p-3 bg-[#FAF9F5] rounded-2xl border border-[#ECE8DD] flex items-center space-x-3 shadow-subtle">
            <div className="w-10 h-10 rounded-xl bg-[#E8E4D9] flex items-center justify-center font-editorial text-xl italic font-bold text-[#1C1A17]">
              AV
            </div>
            <div className="overflow-hidden">
              <h4 className="text-xs font-semibold text-[#1C1A17] truncate">Alexander Vance</h4>
              <p className="text-[10px] font-mono text-[#A39C8C] truncate">SOVEREIGN EXECUTIVE</p>
            </div>
          </div>

          {/* Quick Ingest Button */}
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="w-full py-2.5 px-3 rounded-xl bg-[#1C1A17] text-[#FAF9F5] text-xs font-medium hover:bg-[#33373B] transition-all shadow-subtle flex items-center justify-center space-x-2"
          >
            <UploadCloud className="w-4 h-4 text-[#C8A468]" />
            <span>Ingest New Artifact</span>
          </button>

          {/* Sidebar Menu Items */}
          <nav className="space-y-1">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const isActive = currentView === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => setCurrentView(link.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-[#FAF9F5] text-[#1C1A17] shadow-subtle font-semibold border border-[#E1DCD0]'
                      : 'text-[#686052] hover:text-[#1C1A17] hover:bg-[#FAF9F5]/60'
                  }`}
                >
                  <div className="flex items-center space-x-2.5">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-[#1C1A17]' : 'text-[#A39C8C]'}`} />
                    <span>{link.label}</span>
                  </div>
                  {link.badge && (
                    <span
                      className={`text-[9px] font-mono px-1.5 py-0.5 rounded-full ${
                        link.badge === 'Live'
                          ? 'bg-sage-50 text-sage-700 font-bold'
                          : 'bg-[#E8E4D9] text-[#686052]'
                      }`}
                    >
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

        </div>

        {/* Bottom Persona Mode Lock Indicator */}
        <div className="pt-4 border-t border-[#ECE8DD]">
          <div
            onClick={() => setPersonaMode(personaMode === 'active' ? 'sealed' : 'active')}
            className={`p-3 rounded-2xl border cursor-pointer transition-all ${
              personaMode === 'active'
                ? 'bg-sage-50 border-sage-500/30 text-sage-700'
                : 'bg-coral-50 border-coral-500/30 text-coral-700'
            }`}
          >
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="font-bold">{personaMode === 'active' ? 'ACTIVE MODE' : 'SEALED MODE'}</span>
              {personaMode === 'active' ? (
                <span className="w-2 h-2 rounded-full bg-sage-500 animate-pulse" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-coral-500" />
              )}
            </div>
            <p className="text-[10px] text-[#686052] mt-1">
              {personaMode === 'active'
                ? 'Queries & synthesis engines active.'
                : 'Vault locked. Queries disabled.'}
            </p>
          </div>
        </div>

      </aside>

      {/* Main Dashboard Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        {children}
      </main>

    </div>
  );
};
