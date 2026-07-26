import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Sparkles, Network, Mic, UserCheck, Database, Layers, CheckCircle } from 'lucide-react';

export const FeatureGrid: React.FC = () => {
  const { setCurrentView } = useAppState();

  const features = [
    {
      icon: Lock,
      title: "Active vs. Sealed Persona Modes",
      category: "SOVEREIGN CONTROL",
      description: "Instantly toggle between Active Mode (enabling real-time RAG query responses) and Sealed Mode (air-gapping all memory indices from query engines).",
      action: "Try Persona Modes",
      target: "dashboard" as const
    },
    {
      icon: Database,
      title: "Knowledge Vault Ingestion",
      category: "DOCUMENT PARSING",
      description: "Upload PDFs, personal journals, audio recordings, and strategic briefs. Auto-tag metadata, categories, and confidence weights with zero-knowledge encryption.",
      action: "Open Knowledge Vault",
      target: "vault" as const
    },
    {
      icon: Network,
      title: "Memory Relationship Graph",
      category: "COGNITIVE GRAPH",
      description: "Visualize how core principles, strategic milestones, and relationships interconnect in an interactive 2D node-link map.",
      action: "Explore Graph Canvas",
      target: "graph" as const
    },
    {
      icon: Sparkles,
      title: "RAG Synthesis with Expandable Citations",
      category: "DECISION ENGINE",
      description: "Query your digital twin for advice or decision support. Every response features a confidence percentage badge and expandable document citations.",
      action: "Launch RAG Chat",
      target: "chat" as const
    },
    {
      icon: Mic,
      title: "Neural Acoustic Voice Studio",
      category: "VOICE CLONING",
      description: "Record voice samples or upload past speeches to generate a high-fidelity 48kHz neural acoustic tone model with expressiveness controls.",
      action: "Open Voice Studio",
      target: "voice" as const
    },
    {
      icon: UserCheck,
      title: "Interactive Digital Avatar",
      category: "VISUAL TWIN",
      description: "Simulate a live digital twin avatar with real-time lip-sync, mood selection (Empathetic, Analytical, Executive), and custom studio backgrounds.",
      action: "View Digital Avatar",
      target: "avatar" as const
    }
  ];

  return (
    <section className="py-20 bg-[#F4F2EB] border-t border-[#E1DCD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#A39C8C]">ARCHITECTURAL CAPABILITIES</span>
          <h2 className="font-editorial text-4xl sm:text-6xl italic font-normal text-[#1C1A17]">
            Handcrafted for intellectual longevity.
          </h2>
          <p className="text-base text-[#686052] font-light max-w-xl mx-auto">
            Every feature is engineered to preserve the exact cognitive tone, moral compass, and strategic heuristics of visionary leaders.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="bg-[#FAF9F5] border border-[#E1DCD0] rounded-3xl p-6 sm:p-8 space-y-4 shadow-subtle hover:shadow-floating transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-[#F4F2EB] border border-[#ECE8DD] flex items-center justify-center shadow-subtle">
                    <Icon className="w-6 h-6 text-[#1C1A17]" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#A39C8C]">{item.category}</span>
                  <h3 className="font-editorial text-2xl italic text-[#1C1A17]">{item.title}</h3>
                  <p className="text-xs text-[#686052] font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#ECE8DD]">
                  <button
                    onClick={() => setCurrentView(item.target)}
                    className="text-xs font-mono text-[#1C1A17] hover:text-[#C8A468] transition-colors flex items-center space-x-1"
                  >
                    <span>{item.action}</span>
                    <span>→</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
