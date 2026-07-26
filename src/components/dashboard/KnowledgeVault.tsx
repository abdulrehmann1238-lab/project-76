import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { MemoryItem } from '../../types';
import { Search, Filter, Plus, Trash2, Edit3, ShieldCheck, Tag, FileText, Lock, LayoutGrid, List } from 'lucide-react';

export const KnowledgeVault: React.FC = () => {
  const { memories, deleteMemory, setIsUploadModalOpen, setIsCorrectionModalOpen, setSelectedMemoryForCorrection } = useAppState();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [viewStyle, setViewStyle] = useState<'grid' | 'table'>('grid');

  const categories = ['All', 'Heuristics', 'Values', 'Career', 'Relationships', 'Philosophies', 'Tactical'];

  const filteredMemories = memories.filter((mem) => {
    const matchesSearch =
      mem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mem.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mem.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesCategory = selectedCategory === 'All' || mem.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleEdit = (mem: MemoryItem) => {
    setSelectedMemoryForCorrection(mem);
    setIsCorrectionModalOpen(true);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#ECE8DD]">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-widest text-[#A39C8C]">SOVEREIGN INDEX</span>
          <h1 className="font-editorial text-4xl italic text-[#1C1A17]">Knowledge Vault</h1>
          <p className="text-xs text-[#686052]">Encrypted vector memories and foundational document artifacts.</p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsUploadModalOpen(true)}
            className="px-4 py-2.5 rounded-full text-xs font-medium bg-[#1C1A17] text-[#FAF9F5] hover:bg-[#33373B] transition-all shadow-subtle flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Ingest Artifact</span>
          </button>
        </div>
      </div>

      {/* Search & Category Filter Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#F4F2EB] p-4 rounded-2xl border border-[#E1DCD0]">
        
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#A39C8C]" />
          <input
            type="text"
            placeholder="Search memories by title, tag, or heuristic..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#FAF9F5] border border-[#E1DCD0] text-xs focus:outline-none focus:border-[#1C1A17]"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center space-x-1 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat
                  ? 'bg-[#1C1A17] text-[#FAF9F5] shadow-subtle'
                  : 'bg-[#FAF9F5] text-[#686052] hover:text-[#1C1A17] border border-[#E1DCD0]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* View Switcher Icons */}
        <div className="hidden sm:flex items-center space-x-1 border-l border-[#E1DCD0] pl-3">
          <button
            onClick={() => setViewStyle('grid')}
            className={`p-1.5 rounded-lg ${viewStyle === 'grid' ? 'bg-[#FAF9F5] text-[#1C1A17]' : 'text-[#A39C8C]'}`}
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewStyle('table')}
            className={`p-1.5 rounded-lg ${viewStyle === 'table' ? 'bg-[#FAF9F5] text-[#1C1A17]' : 'text-[#A39C8C]'}`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* Grid or Table Layout */}
      {viewStyle === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMemories.map((mem) => (
            <div
              key={mem.id}
              className="bg-[#FAF9F5] border border-[#E1DCD0] rounded-3xl p-6 space-y-4 shadow-subtle hover:shadow-floating transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono uppercase bg-[#E8E4D9] text-[#686052] px-2 py-0.5 rounded font-semibold">
                    {mem.category}
                  </span>
                  <span className="text-[10px] font-mono text-[#A39C8C]">{mem.date}</span>
                </div>

                <h3 className="font-editorial text-2xl italic text-[#1C1A17]">{mem.title}</h3>
                
                <p className="text-xs text-[#686052] font-light leading-relaxed">
                  {mem.summary}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {mem.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[10px] font-mono bg-[#F4F2EB] text-[#686052] px-2 py-0.5 rounded-full border border-[#ECE8DD]">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Bar */}
              <div className="pt-4 border-t border-[#ECE8DD] flex justify-between items-center text-xs font-mono">
                <span className="text-sage-700 font-semibold">{mem.confidenceScore}% CONFIDENCE</span>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleEdit(mem)}
                    className="p-1.5 text-[#686052] hover:text-[#1C1A17] rounded-lg hover:bg-[#F4F2EB]"
                    title="Correct or refine memory"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteMemory(mem.id)}
                    className="p-1.5 text-coral-500 hover:text-coral-700 rounded-lg hover:bg-coral-50"
                    title="Delete record"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="bg-[#FAF9F5] border border-[#E1DCD0] rounded-3xl overflow-hidden shadow-subtle">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F4F2EB] font-mono text-[10px] uppercase text-[#A39C8C] border-b border-[#E1DCD0]">
              <tr>
                <th className="p-4">Title</th>
                <th className="p-4">Category</th>
                <th className="p-4">Source</th>
                <th className="p-4">Confidence</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE8DD]">
              {filteredMemories.map((mem) => (
                <tr key={mem.id} className="hover:bg-[#F4F2EB]/50 transition-colors">
                  <td className="p-4 font-semibold text-[#1C1A17]">{mem.title}</td>
                  <td className="p-4">
                    <span className="font-mono text-[10px] bg-[#E8E4D9] text-[#686052] px-2 py-0.5 rounded">
                      {mem.category}
                    </span>
                  </td>
                  <td className="p-4 text-[#686052]">{mem.source}</td>
                  <td className="p-4 font-mono text-sage-700">{mem.confidenceScore}%</td>
                  <td className="p-4 text-[#A39C8C] font-mono">{mem.date}</td>
                  <td className="p-4 text-right space-x-2">
                    <button onClick={() => handleEdit(mem)} className="text-[#686052] hover:text-[#1C1A17]">Edit</button>
                    <button onClick={() => deleteMemory(mem.id)} className="text-coral-500 hover:text-coral-700">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};
