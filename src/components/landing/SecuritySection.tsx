import React from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ShieldCheck, Lock, Key, Server, Cpu, FileCheck } from 'lucide-react';

export const SecuritySection: React.FC = () => {
  const { setCurrentView } = useAppState();

  const pillars = [
    {
      icon: Key,
      title: "Client-Side Zero-Knowledge Encryption",
      desc: "Your memory vault is encrypted client-side using AES-256-GCM before reaching any network boundary. Only your master passkey decrypts vectors."
    },
    {
      icon: Server,
      title: "Air-Gapped Sovereign Hosting",
      desc: "Choose isolated single-tenant infrastructure hosted in Switzerland or on-premises inside your private enterprise hardware."
    },
    {
      icon: Cpu,
      title: "Sovereign AI Weight Fine-Tuning",
      desc: "Your cognitive twin models are never trained on shared public datasets. Weights are private to your sovereign encryption key."
    },
    {
      icon: FileCheck,
      title: "Immutable Consent & Audit Log",
      desc: "Every voice generation, memory query, and avatar synthesis is logged to an immutable cryptographic audit ledger."
    }
  ];

  return (
    <section className="py-24 bg-[#F4F2EB] border-t border-[#E1DCD0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FAF9F5] border border-[#E1DCD0] text-xs font-mono text-[#686052]">
              <ShieldCheck className="w-4 h-4 text-sage-500" />
              <span>ZERO-TRUST SECURITY PROTOCOL</span>
            </div>

            <h2 className="font-editorial text-4xl sm:text-6xl italic font-normal text-[#1C1A17] leading-tight">
              Absolute sovereignty over your intellect.
            </h2>

            <p className="text-base text-[#686052] font-light leading-relaxed">
              Software passes, but your thoughts belong to eternity. We built Aetheria from the ground up to operate under mathematical zero-trust principles.
            </p>

            <div className="pt-2">
              <button
                onClick={() => setCurrentView('docs')}
                className="px-6 py-3 rounded-full bg-[#1C1A17] text-[#FAF9F5] text-xs font-medium hover:bg-[#33373B] transition-all shadow-subtle"
              >
                Read Security & Compliance Specs
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#FAF9F5] border border-[#E1DCD0] rounded-2xl p-6 space-y-3 shadow-subtle hover:border-[#D5CFC0] transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F4F2EB] border border-[#ECE8DD] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-[#1C1A17]" />
                  </div>
                  <h4 className="font-editorial text-xl italic text-[#1C1A17]">{item.title}</h4>
                  <p className="text-xs text-[#686052] font-light leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
