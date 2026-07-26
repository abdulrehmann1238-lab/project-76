import React from 'react';
import { useAppState } from '../../context/AppStateContext';

export const BlogView: React.FC = () => {
  const articles = [
    {
      title: "The Architecture of Cognitive Durability",
      date: "July 14, 2026",
      readTime: "6 min read",
      author: "Alexander Vance",
      excerpt: "Why enterprise leaders must treat personal decision frameworks as sovereign intellectual assets that compound across decades."
    },
    {
      title: "Why Minimal Scandinavian Aesthetics Foster Deep Work",
      date: "June 28, 2026",
      readTime: "4 min read",
      author: "Elena Rostova",
      excerpt: "Eliminating saturated neon noise and dark mode fatigue to create software interfaces that honor human cognitive calm."
    },
    {
      title: "Zero-Knowledge AES-256 for Sovereign Memory Vaults",
      date: "May 19, 2026",
      readTime: "8 min read",
      author: "Dr. Aris Thorne",
      excerpt: "Mathematical proof structures for client-side encrypted vector indices in high-stakes executive digital twins."
    }
  ];

  return (
    <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="max-w-3xl space-y-4">
        <span className="font-mono text-xs uppercase tracking-widest text-[#A39C8C]">EDITORIAL DISPATCHES</span>
        <h1 className="font-editorial text-5xl sm:text-6xl italic text-[#1C1A17]">Wisdom & Systems</h1>
        <p className="text-base text-[#686052] font-light">Perspectives on cognitive longevity, design philosophy, and sovereign AI security.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {articles.map((art, idx) => (
          <div
            key={idx}
            className="bg-[#FAF9F5] border border-[#E1DCD0] rounded-3xl p-6 sm:p-8 space-y-4 shadow-subtle hover:shadow-floating transition-all flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex justify-between text-[10px] font-mono text-[#A39C8C]">
                <span>{art.date}</span>
                <span>{art.readTime}</span>
              </div>
              <h3 className="font-editorial text-2xl italic text-[#1C1A17]">{art.title}</h3>
              <p className="text-xs text-[#686052] font-light leading-relaxed">{art.excerpt}</p>
            </div>
            <div className="pt-4 border-t border-[#ECE8DD] text-[11px] font-mono text-[#1C1A17]">
              BY {art.author.toUpperCase()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
