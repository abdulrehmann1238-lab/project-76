import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { motion } from 'framer-motion';
import { Sparkles, Shield, ArrowUpRight, Lock, Play, Cpu, CheckCircle2 } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { setCurrentView } = useAppState();

  return (
    <section className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32">
      {/* Background Soft Organic Blob */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-gradient-to-tr from-[#E8E4D9]/50 via-[#F4F2EB]/80 to-[#E1DCD0]/40 rounded-full filter blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Tagline Pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass-sand border border-[#E1DCD0] text-xs font-mono text-[#686052] shadow-subtle hover:scale-105 transition-transform cursor-pointer" onClick={() => setCurrentView('features')}>
            <span className="w-2 h-2 rounded-full bg-sage-500 animate-pulse" />
            <span>INTRODUCING AETHERIA OS v4.12</span>
            <span className="text-[#A39C8C]">|</span>
            <span className="text-[#1C1A17] font-medium flex items-center">
              Read Investor Briefing <ArrowUpRight className="w-3 h-3 ml-0.5" />
            </span>
          </div>
        </motion.div>

        {/* Main Editorial Hero Headline */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="font-editorial text-5xl sm:text-7xl lg:text-8xl italic font-normal tracking-tight text-[#1C1A17] leading-[1.05]"
          >
            The sovereign twin for human wisdom.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-lg sm:text-xl font-light text-[#686052] max-w-2xl mx-auto leading-relaxed"
          >
            Preserve your non-negotiable values, decision heuristics, and strategic frameworks in an encrypted digital twin. Built for visionary leaders who think across decades.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <button
              onClick={() => setCurrentView('dashboard')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#1C1A17] text-[#FAF9F5] font-medium text-sm hover:bg-[#33373B] transition-all shadow-floating flex items-center justify-center space-x-2 group"
            >
              <span>Explore Interactive Demo</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            <button
              onClick={() => setCurrentView('wizard')}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#F4F2EB] border border-[#E1DCD0] text-[#1C1A17] font-medium text-sm hover:bg-[#E8E4D9] transition-all shadow-subtle flex items-center justify-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-[#C8A468]" />
              <span>Launch 10-Step Persona Wizard</span>
            </button>
          </motion.div>
        </div>

        {/* Hero Interactive App Preview Stack */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="mt-16 sm:mt-24 relative max-w-5xl mx-auto"
        >
          {/* Main App Container Preview */}
          <div className="rounded-3xl border border-[#E1DCD0] bg-[#FAF9F5] shadow-floating overflow-hidden p-4 sm:p-6 space-y-6">
            
            {/* Header Mock Bar */}
            <div className="flex items-center justify-between pb-4 border-b border-[#ECE8DD]">
              <div className="flex items-center space-x-3">
                <div className="flex space-x-1.5">
                  <div className="w-3 h-3 rounded-full bg-[#E1DCD0]" />
                  <div className="w-3 h-3 rounded-full bg-[#E8E4D9]" />
                  <div className="w-3 h-3 rounded-full bg-[#D5CFC0]" />
                </div>
                <span className="text-xs font-mono text-[#A39C8C]">aetheria.internal/executive-twin</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-sage-50 text-sage-700 border border-sage-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-sage-500 mr-1 animate-pulse" /> 98.4% VECTOR FIDELITY
                </span>
              </div>
            </div>

            {/* Grid of Interactive Preview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              {/* Card 1: Active Memory Mode */}
              <div className="p-5 rounded-2xl bg-[#F4F2EB] border border-[#ECE8DD] space-y-3 hover:border-[#D5CFC0] transition-colors cursor-pointer" onClick={() => setCurrentView('vault')}>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono uppercase text-[#A39C8C]">SOVEREIGN VAULT</span>
                  <Lock className="w-3.5 h-3.5 text-coral-500" />
                </div>
                <h4 className="font-editorial text-xl italic text-[#1C1A17]">First Principles Framework</h4>
                <p className="text-xs text-[#686052] font-light leading-relaxed">
                  "Strip legacy valuation multiples down to fundamental unit economics and founder clarity under pressure."
                </p>
                <div className="pt-2 flex justify-between items-center text-[10px] font-mono text-[#A39C8C]">
                  <span>CONFIDENCE: 98%</span>
                  <span>VERIFIED</span>
                </div>
              </div>

              {/* Card 2: Neural Voice & Acoustic Model */}
              <div className="p-5 rounded-2xl bg-[#F4F2EB] border border-[#ECE8DD] space-y-3 hover:border-[#D5CFC0] transition-colors cursor-pointer" onClick={() => setCurrentView('voice')}>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono uppercase text-[#A39C8C]">NEURAL ACOUSTICS</span>
                  <span className="w-2 h-2 rounded-full bg-sky-500" />
                </div>
                <h4 className="font-editorial text-xl italic text-[#1C1A17]">Master Voice Clone</h4>
                {/* Waveform Visualization Mock */}
                <div className="flex items-center space-x-1 h-6 py-1">
                  {[40, 70, 30, 90, 60, 100, 45, 80, 25, 65, 95, 50, 85].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-[#1C1A17] rounded-full transition-all duration-300"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="pt-2 flex justify-between items-center text-[10px] font-mono text-[#A39C8C]">
                  <span>TIMBRE: EXECUTIVE MASTER</span>
                  <span>48 kHz</span>
                </div>
              </div>

              {/* Card 3: RAG Decision Synthesis */}
              <div className="p-5 rounded-2xl bg-[#F4F2EB] border border-[#ECE8DD] space-y-3 hover:border-[#D5CFC0] transition-colors cursor-pointer" onClick={() => setCurrentView('chat')}>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono uppercase text-[#A39C8C]">DECISION SYNTHESIS</span>
                  <Cpu className="w-3.5 h-3.5 text-gold-500" />
                </div>
                <h4 className="font-editorial text-xl italic text-[#1C1A17]">Negotiation Playbook</h4>
                <p className="text-xs text-[#686052] font-light leading-relaxed">
                  "Never discount contract value. Offer value-added sovereign memory vault hosting instead."
                </p>
                <div className="pt-2 flex justify-between items-center text-[10px] font-mono text-[#A39C8C]">
                  <span>CITATIONS: 4 SOURCES</span>
                  <span>RAG READY</span>
                </div>
              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
