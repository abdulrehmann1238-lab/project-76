import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { motion } from 'framer-motion';
import { Check, Shield, Sparkles, ArrowRight } from 'lucide-react';

export const PricingSection: React.FC = () => {
  const { setCurrentView } = useAppState();
  const [billingCycle, setBillingCycle] = useState<'annual' | 'monthly'>('annual');

  const tiers = [
    {
      name: "Sovereign Executive",
      priceAnnual: "$490",
      priceMonthly: "$590",
      description: "For executives, founders, and investors preserving personal wisdom and decision frameworks.",
      features: [
        "10,000 Verified Vector Memories",
        "Active & Sealed Persona Modes",
        "Neural Acoustic Voice Cloning (1 Tone)",
        "2D Memory Relationship Canvas",
        "Zero-Knowledge AES-256 Encryption",
        "Unlimited RAG Decision Queries",
        "Exportable Sovereign Data Vault"
      ],
      highlight: false,
      cta: "Initialize Sovereign Vault"
    },
    {
      name: "Legacy Sovereign Twin",
      priceAnnual: "$1,490",
      priceMonthly: "$1,890",
      description: "For multi-generational family offices and founders building complete cognitive digital twins.",
      features: [
        "Unlimited Verified Vector Memories",
        "Multi-Tone Voice Cloning (5 Acoustic Tones)",
        "Full Interactive 3D Digital Avatar",
        "Air-Gapped Sovereign Hosting Option",
        "10-Step Persona Onboarding Concierge",
        "Custom Decision Heuristics Model",
        "Direct API & GraphQL Integration",
        "Dedicated Memory Curation Architect"
      ],
      highlight: true,
      cta: "Deploy Legacy Twin"
    },
    {
      name: "Enterprise Sovereign Vault",
      priceAnnual: "Custom",
      priceMonthly: "Custom",
      description: "For enterprise boards, venture funds, and sovereign entities requiring air-gapped infrastructure.",
      features: [
        "On-Premises / Air-Gapped Deployment",
        "Multi-Persona Boardroom Simulation",
        "Custom Hardware Security Modules (HSM)",
        "SOC2 Type II & HIPAA Compliance",
        "24/7 Priority Emergency Vault Access",
        "Custom Neural Model Fine-Tuning",
        "Bespoke SLA Guarantees"
      ],
      highlight: false,
      cta: "Schedule Sovereign Briefing"
    }
  ];

  return (
    <section className="py-24 bg-[#FAF9F5] border-t border-[#E1DCD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="font-mono text-xs uppercase tracking-widest text-[#A39C8C]">INVESTMENT ARCHITECTURE</span>
          <h2 className="font-editorial text-4xl sm:text-6xl italic font-normal text-[#1C1A17]">
            Invest in your cognitive legacy.
          </h2>
          <p className="text-base text-[#686052] font-light max-w-xl mx-auto">
            Transparent, zero-compromise sovereign vault tiers engineered for long-term security.
          </p>

          {/* Billing Switcher Toggle */}
          <div className="pt-4 flex justify-center items-center">
            <div className="bg-[#F4F2EB] p-1 rounded-full border border-[#E1DCD0] flex items-center space-x-1">
              <button
                onClick={() => setBillingCycle('annual')}
                className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
                  billingCycle === 'annual'
                    ? 'bg-[#1C1A17] text-[#FAF9F5] shadow-subtle'
                    : 'text-[#686052] hover:text-[#1C1A17]'
                }`}
              >
                ANNUAL (20% SAVINGS)
              </button>
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-[#1C1A17] text-[#FAF9F5] shadow-subtle'
                    : 'text-[#686052] hover:text-[#1C1A17]'
                }`}
              >
                MONTHLY
              </button>
            </div>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {tiers.map((tier, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.2 }}
              className={`rounded-3xl p-8 space-y-6 flex flex-col justify-between transition-all ${
                tier.highlight
                  ? 'bg-[#F4F2EB] border-2 border-[#1C1A17] shadow-floating relative'
                  : 'bg-[#FAF9F5] border border-[#E1DCD0] shadow-subtle'
              }`}
            >
              {tier.highlight && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#1C1A17] text-[#FAF9F5] font-mono text-[10px] uppercase tracking-wider flex items-center space-x-1">
                  <Sparkles className="w-3 h-3 text-[#C8A468]" />
                  <span>MOST PREFERRED BY FOUNDERS</span>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="font-editorial text-3xl italic text-[#1C1A17]">{tier.name}</h3>
                  <p className="text-xs text-[#686052] font-light mt-2">{tier.description}</p>
                </div>

                <div className="flex items-baseline space-x-2">
                  <span className="font-editorial text-5xl italic text-[#1C1A17]">
                    {billingCycle === 'annual' ? tier.priceAnnual : tier.priceMonthly}
                  </span>
                  {tier.priceAnnual !== 'Custom' && (
                    <span className="text-xs font-mono text-[#A39C8C]">/ month</span>
                  )}
                </div>

                <div className="space-y-3 pt-4 border-t border-[#ECE8DD]">
                  <p className="text-[10px] font-mono uppercase text-[#A39C8C] tracking-wider">VAULT SPECIFICATIONS</p>
                  {tier.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start space-x-2.5 text-xs text-[#1C1A17]">
                      <Check className="w-4 h-4 text-sage-500 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => setCurrentView('wizard')}
                  className={`w-full py-3.5 rounded-full text-xs font-medium transition-all shadow-subtle flex items-center justify-center space-x-2 ${
                    tier.highlight
                      ? 'bg-[#1C1A17] text-[#FAF9F5] hover:bg-[#33373B]'
                      : 'bg-[#E8E4D9] text-[#1C1A17] hover:bg-[#E1DCD0]'
                  }`}
                >
                  <span>{tier.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
