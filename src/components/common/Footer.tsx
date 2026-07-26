import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ShieldCheck, Lock, Globe, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentView } = useAppState();

  return (
    <footer className="w-full bg-[#F4F2EB] border-t border-[#E1DCD0] pt-16 pb-12 text-[#1C1A17]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 pb-12 border-b border-[#ECE8DD]">
          
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-[#FAF9F5] border border-[#E1DCD0] flex items-center justify-center shadow-subtle">
                <span className="font-editorial text-lg italic text-[#1C1A17]">Æ</span>
              </div>
              <span className="font-editorial text-2xl italic">Aetheria</span>
            </div>
            <p className="text-sm font-light text-[#686052] max-w-sm leading-relaxed">
              The sovereign AI Personal Knowledge & Memory Platform. Preserving cognitive decision heuristics, emotional wisdom, and digital twin memory graphs for hyper-executive leaders.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <div className="flex items-center space-x-1 text-xs font-mono text-[#A39C8C]">
                <ShieldCheck className="w-4 h-4 text-sage-500" />
                <span>Zero-Knowledge AES-256</span>
              </div>
              <div className="flex items-center space-x-1 text-xs font-mono text-[#A39C8C]">
                <Lock className="w-4 h-4 text-gold-500" />
                <span>Sovereign Storage</span>
              </div>
            </div>
          </div>

          {/* Column 1: Platform */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#A39C8C]">PLATFORM</h4>
            <ul className="space-y-2 text-sm text-[#686052]">
              <li><button onClick={() => setCurrentView('landing')} className="hover:text-[#1C1A17] transition-colors">Overview</button></li>
              <li><button onClick={() => setCurrentView('features')} className="hover:text-[#1C1A17] transition-colors">Capabilities</button></li>
              <li><button onClick={() => setCurrentView('vault')} className="hover:text-[#1C1A17] transition-colors">Knowledge Vault</button></li>
              <li><button onClick={() => setCurrentView('graph')} className="hover:text-[#1C1A17] transition-colors">Relationship Graph</button></li>
              <li><button onClick={() => setCurrentView('chat')} className="hover:text-[#1C1A17] transition-colors">RAG Synthesis Engine</button></li>
            </ul>
          </div>

          {/* Column 2: Sovereign Twins */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#A39C8C]">SOVEREIGN TWINS</h4>
            <ul className="space-y-2 text-sm text-[#686052]">
              <li><button onClick={() => setCurrentView('voice')} className="hover:text-[#1C1A17] transition-colors">Neural Voice Studio</button></li>
              <li><button onClick={() => setCurrentView('avatar')} className="hover:text-[#1C1A17] transition-colors">Interactive Digital Avatar</button></li>
              <li><button onClick={() => setCurrentView('wizard')} className="hover:text-[#1C1A17] transition-colors">10-Step Persona Wizard</button></li>
              <li><button onClick={() => setCurrentView('analytics')} className="hover:text-[#1C1A17] transition-colors">Cognitive Metrics</button></li>
              <li><button onClick={() => setCurrentView('security')} className="hover:text-[#1C1A17] transition-colors">Audit & Compliance</button></li>
            </ul>
          </div>

          {/* Column 3: Enterprise */}
          <div className="space-y-3">
            <h4 className="font-mono text-xs uppercase tracking-widest text-[#A39C8C]">INVESTMENT</h4>
            <ul className="space-y-2 text-sm text-[#686052]">
              <li><button onClick={() => setCurrentView('pricing')} className="hover:text-[#1C1A17] transition-colors">Vault Tiers</button></li>
              <li><button onClick={() => setCurrentView('docs')} className="hover:text-[#1C1A17] transition-colors">API Architecture</button></li>
              <li><button onClick={() => setCurrentView('security')} className="hover:text-[#1C1A17] transition-colors">Air-Gapped Instances</button></li>
              <li><a href="#" className="flex items-center space-x-1 hover:text-[#1C1A17] transition-colors"><span>Investor Briefing</span><ArrowUpRight className="w-3 h-3" /></a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs font-mono text-[#A39C8C] space-y-4 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} Aetheria Memory Platform Inc. All rights reserved.
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-[#686052]">Privacy Policy</a>
            <a href="#" className="hover:text-[#686052]">Terms of Service</a>
            <a href="#" className="hover:text-[#686052]">Security Whitepaper</a>
            <a href="#" className="hover:text-[#686052]">System Status</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
