import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Database, MessageSquare, Mic, UserCheck, Sparkles, Lock, ArrowUpRight, ShieldCheck, CheckCircle2, TrendingUp } from 'lucide-react';

export const DashboardHome: React.FC = () => {
  const { memories, personaMode, setPersonaMode, setCurrentView, setIsUploadModalOpen } = useAppState();

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      
      {/* Top Banner Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#ECE8DD]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#A39C8C]">SOVEREIGN DASHBOARD</span>
          <h1 className="font-editorial text-4xl italic text-[#1C1A17]">Executive Deck Overview</h1>
          <p className="text-xs text-[#686052] font-light">Alexander Vance • Digital Twin #409-B</p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="px-4 py-2 rounded-full text-xs font-medium bg-[#1C1A17] text-[#FAF9F5] hover:bg-[#33373B] transition-all shadow-subtle flex items-center space-x-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C8A468]" />
            <span>Ingest Document</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1 */}
        <div className="p-5 rounded-2xl bg-[#F4F2EB] border border-[#E1DCD0] space-y-2 shadow-subtle">
          <div className="flex justify-between items-center text-[#A39C8C]">
            <span className="text-[10px] font-mono uppercase">MEMORY VAULT INDEX</span>
            <Database className="w-4 h-4 text-[#1C1A17]" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="font-editorial text-4xl italic text-[#1C1A17]">1,480</span>
            <span className="text-xs font-mono text-sage-700 flex items-center"><TrendingUp className="w-3 h-3 mr-0.5" /> +14 this week</span>
          </div>
          <p className="text-[11px] text-[#686052]">Vectorized memories across 6 categories.</p>
        </div>

        {/* Metric 2 */}
        <div className="p-5 rounded-2xl bg-[#F4F2EB] border border-[#E1DCD0] space-y-2 shadow-subtle">
          <div className="flex justify-between items-center text-[#A39C8C]">
            <span className="text-[10px] font-mono uppercase">AVG CONFIDENCE SCORE</span>
            <ShieldCheck className="w-4 h-4 text-sage-500" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="font-editorial text-4xl italic text-[#1C1A17]">97.8%</span>
            <span className="text-xs font-mono text-sage-700">VERIFIED</span>
          </div>
          <p className="text-[11px] text-[#686052]">Precision weight across RAG queries.</p>
        </div>

        {/* Metric 3 */}
        <div className="p-5 rounded-2xl bg-[#F4F2EB] border border-[#E1DCD0] space-y-2 shadow-subtle">
          <div className="flex justify-between items-center text-[#A39C8C]">
            <span className="text-[10px] font-mono uppercase">NEURAL VOICE CLONE</span>
            <Mic className="w-4 h-4 text-sky-500" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="font-editorial text-4xl italic text-[#1C1A17]">99.4%</span>
            <span className="text-xs font-mono text-sky-700">48 kHz MASTER</span>
          </div>
          <p className="text-[11px] text-[#686052]">Executive pitch & acoustic clarity.</p>
        </div>

        {/* Metric 4 */}
        <div className="p-5 rounded-2xl bg-[#F4F2EB] border border-[#E1DCD0] space-y-2 shadow-subtle">
          <div className="flex justify-between items-center text-[#A39C8C]">
            <span className="text-[10px] font-mono uppercase">VAULT SECURITY MODE</span>
            <Lock className="w-4 h-4 text-coral-500" />
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="font-editorial text-3xl italic text-[#1C1A17] uppercase">
              {personaMode}
            </span>
          </div>
          <p className="text-[11px] text-[#686052]">Zero-knowledge AES-256 active.</p>
        </div>

      </div>

      {/* Main 2-Column Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Recent Knowledge Vault Ingestions */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-editorial text-2xl italic text-[#1C1A17]">Recent Ingested Memories</h3>
            <button
              onClick={() => setCurrentView('vault')}
              className="text-xs font-mono text-[#686052] hover:text-[#1C1A17] flex items-center space-x-1"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-3">
            {memories.slice(0, 4).map((mem) => (
              <div
                key={mem.id}
                onClick={() => setCurrentView('vault')}
                className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E1DCD0] hover:border-[#1C1A17] transition-all cursor-pointer shadow-subtle space-y-2"
              >
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono uppercase bg-[#E8E4D9] text-[#686052] px-2 py-0.5 rounded">
                    {mem.category}
                  </span>
                  <span className="text-[10px] font-mono text-[#A39C8C]">{mem.date}</span>
                </div>
                <h4 className="font-editorial text-xl italic text-[#1C1A17]">{mem.title}</h4>
                <p className="text-xs text-[#686052] line-clamp-2">{mem.summary}</p>
                <div className="flex justify-between items-center text-[10px] font-mono text-[#A39C8C] pt-1">
                  <span>CONFIDENCE: {mem.confidenceScore}%</span>
                  <span className="text-sage-700 flex items-center"><CheckCircle2 className="w-3 h-3 mr-1" /> {mem.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Quick Module Launchpad & Heuristics Preview */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Quick Launchpad Card */}
          <div className="p-6 rounded-3xl bg-[#F4F2EB] border border-[#E1DCD0] space-y-4 shadow-subtle">
            <h3 className="font-editorial text-2xl italic text-[#1C1A17]">Digital Twin Modules</h3>
            <p className="text-xs text-[#686052]">Test and interact with your personal memory twin across modalities.</p>
            
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => setCurrentView('chat')}
                className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E1DCD0] hover:border-[#1C1A17] transition-colors text-left space-y-2"
              >
                <MessageSquare className="w-5 h-5 text-[#1C1A17]" />
                <div>
                  <h4 className="text-xs font-semibold text-[#1C1A17]">RAG Chat</h4>
                  <p className="text-[10px] text-[#A39C8C]">Decision queries</p>
                </div>
              </button>

              <button
                onClick={() => setCurrentView('voice')}
                className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E1DCD0] hover:border-[#1C1A17] transition-colors text-left space-y-2"
              >
                <Mic className="w-5 h-5 text-sky-500" />
                <div>
                  <h4 className="text-xs font-semibold text-[#1C1A17]">Voice Clone</h4>
                  <p className="text-[10px] text-[#A39C8C]">Neural acoustics</p>
                </div>
              </button>

              <button
                onClick={() => setCurrentView('avatar')}
                className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E1DCD0] hover:border-[#1C1A17] transition-colors text-left space-y-2"
              >
                <UserCheck className="w-5 h-5 text-[#C8A468]" />
                <div>
                  <h4 className="text-xs font-semibold text-[#1C1A17]">Digital Avatar</h4>
                  <p className="text-[10px] text-[#A39C8C]">Visual simulation</p>
                </div>
              </button>

              <button
                onClick={() => setCurrentView('graph')}
                className="p-4 rounded-2xl bg-[#FAF9F5] border border-[#E1DCD0] hover:border-[#1C1A17] transition-colors text-left space-y-2"
              >
                <Database className="w-5 h-5 text-sage-500" />
                <div>
                  <h4 className="text-xs font-semibold text-[#1C1A17]">Memory Graph</h4>
                  <p className="text-[10px] text-[#A39C8C]">Node relations</p>
                </div>
              </button>
            </div>
          </div>

          {/* Persona Heuristics Summary Card */}
          <div className="p-6 rounded-3xl bg-[#FAF9F5] border border-[#E1DCD0] space-y-4 shadow-subtle">
            <span className="text-[10px] font-mono uppercase text-[#A39C8C]">COGNITIVE PROFILE</span>
            <h3 className="font-editorial text-2xl italic text-[#1C1A17]">Active Decision Heuristic</h3>
            <p className="text-xs text-[#686052] italic leading-relaxed">
              "Never discount contract value. Offer value-added sovereign memory vault hosting and dedicated air-gapped encryption instances instead."
            </p>
            <div className="pt-2 flex justify-between items-center text-[10px] font-mono text-[#A39C8C]">
              <span>SOURCE: Commercial Playbook 2026</span>
              <span className="text-[#1C1A17] font-semibold">98.4% MATCH</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
