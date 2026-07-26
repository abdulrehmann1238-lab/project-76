import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { Code, Terminal, Play, Copy, Check, ShieldCheck } from 'lucide-react';

export const DocsView: React.FC = () => {
  const { showToast } = useAppState();
  const [copied, setCopied] = useState(false);

  const sampleQuery = `POST /v4/sovereign/rag/query HTTP/1.1
Host: api.aetheria.internal
Authorization: Bearer æ_live_9840294819
Content-Type: application/json

{
  "persona_id": "twin_alexander_vance_409",
  "query": "What is our primary decision heuristic for venture pricing?",
  "vault_mode": "ACTIVE",
  "min_confidence": 0.95,
  "include_sources": true
}`;

  const sampleResponse = `{
  "status": "success",
  "confidence_score": 0.984,
  "synthesis": "Never discount contract value. Structure deals with multi-year escalation caps and custom SLA guarantees.",
  "sources": [
    {
      "memory_id": "mem-006",
      "title": "Tactical Negotiation Playbook",
      "category": "Tactical",
      "confidence": 0.96
    }
  ]
}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(sampleQuery);
    setCopied(true);
    showToast('Code Copied', 'API Request payload copied to clipboard.', 'info');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      <div className="max-w-3xl space-y-4">
        <span className="font-mono text-xs uppercase tracking-widest text-[#A39C8C]">DEVELOPER & ARCHITECTURE SPECS</span>
        <h1 className="font-editorial text-5xl sm:text-6xl italic text-[#1C1A17]">API & Security Explorer</h1>
        <p className="text-base text-[#686052] font-light leading-relaxed">
          Direct REST and GraphQL endpoints for querying your sovereign memory vault programmatically with client-side decryption.
        </p>
      </div>

      {/* Interactive Code Explorer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Request Explorer */}
        <div className="lg:col-span-6 bg-[#1C1A17] text-[#FAF9F5] rounded-3xl p-6 space-y-4 shadow-floating">
          <div className="flex justify-between items-center pb-3 border-b border-[#33373B]">
            <span className="font-mono text-xs text-[#A39C8C]">HTTP REQUEST SPEC</span>
            <button onClick={handleCopy} className="text-xs font-mono text-[#A39C8C] hover:text-[#FAF9F5] flex items-center space-x-1">
              {copied ? <Check className="w-3.5 h-3.5 text-sage-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Payload'}</span>
            </button>
          </div>

          <pre className="font-mono text-xs text-[#D5CFC0] overflow-x-auto leading-relaxed p-2">
            {sampleQuery}
          </pre>
        </div>

        {/* Right Column: Simulated Live Response */}
        <div className="lg:col-span-6 bg-[#F4F2EB] border border-[#E1DCD0] rounded-3xl p-6 space-y-4 shadow-subtle">
          <div className="flex justify-between items-center pb-3 border-b border-[#ECE8DD]">
            <span className="font-mono text-xs text-[#686052]">SIMULATED API RESPONSE (200 OK)</span>
            <span className="font-mono text-[10px] text-sage-700 font-bold">LATENCY: 14ms</span>
          </div>

          <pre className="font-mono text-xs text-[#1C1A17] overflow-x-auto leading-relaxed p-2">
            {sampleResponse}
          </pre>
        </div>

      </div>

    </div>
  );
};
