import React, { useState } from 'react';
import { useAppState } from '../../context/AppStateContext';
import { ChatMessage } from '../../types';
import { Send, Sparkles, ShieldCheck, FileText, ChevronDown, ChevronUp, Copy, ThumbsUp, ThumbsDown, RefreshCw, Share2, Edit3, Bookmark, Search, Folder } from 'lucide-react';

export const AIChat: React.FC = () => {
  const { chatMessages, sendChatMessage, setIsCorrectionModalOpen, setSelectedMemoryForCorrection, showToast } = useAppState();
  const [inputText, setInputText] = useState('');
  const [expandedSources, setExpandedSources] = useState<Record<string, boolean>>({});

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendChatMessage(inputText);
    setInputText('');
  };

  const toggleSourceExpand = (msgId: string) => {
    setExpandedSources((prev) => ({ ...prev, [msgId]: !prev[msgId] }));
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    showToast('Copied to Clipboard', 'Response text copied successfully.', 'info');
  };

  return (
    <div className="h-[calc(100vh-8rem)] max-w-7xl mx-auto flex gap-6">
      
      {/* Left Sidebar: Conversations & Folders */}
      <div className="w-72 bg-[#F4F2EB] border border-[#E1DCD0] rounded-3xl p-4 hidden md:flex flex-col justify-between shrink-0 shadow-subtle">
        <div className="space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-[#ECE8DD]">
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#A39C8C]">CONVERSATIONS</span>
            <button className="p-1 rounded-lg hover:bg-[#FAF9F5] text-[#1C1A17]">
              <Bookmark className="w-4 h-4" />
            </button>
          </div>

          {/* Search past chats */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[#A39C8C]" />
            <input
              type="text"
              placeholder="Search chat history..."
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[#FAF9F5] border border-[#ECE8DD] text-xs focus:outline-none focus:border-[#1C1A17]"
            />
          </div>

          {/* Folders List */}
          <div className="space-y-1">
            <div className="flex items-center space-x-2 px-3 py-2 rounded-xl bg-[#FAF9F5] text-xs font-semibold text-[#1C1A17] border border-[#E1DCD0]">
              <Folder className="w-4 h-4 text-[#C8A468]" />
              <span>Venture & Strategy (4)</span>
            </div>
            <div className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs text-[#686052] hover:bg-[#FAF9F5]/60 cursor-pointer">
              <Folder className="w-4 h-4 text-[#A39C8C]" />
              <span>Ethical Frameworks (2)</span>
            </div>
            <div className="flex items-center space-x-2 px-3 py-2 rounded-xl text-xs text-[#686052] hover:bg-[#FAF9F5]/60 cursor-pointer">
              <Folder className="w-4 h-4 text-[#A39C8C]" />
              <span>Design Manifestos (5)</span>
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-[#ECE8DD] text-[10px] font-mono text-[#A39C8C]">
          RAG INDEX: 1,480 MEMORIES ACTIVE
        </div>
      </div>

      {/* Main Chat Interface */}
      <div className="flex-1 bg-[#FAF9F5] border border-[#E1DCD0] rounded-3xl flex flex-col justify-between shadow-floating overflow-hidden">
        
        {/* Chat Top Bar Header */}
        <div className="p-4 border-b border-[#ECE8DD] bg-[#F4F2EB]/60 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-xl bg-[#FAF9F5] border border-[#E1DCD0] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#C8A468]" />
            </div>
            <div>
              <h3 className="font-editorial text-xl italic text-[#1C1A17]">RAG Decision Synthesis Engine</h3>
              <p className="text-[10px] font-mono text-sage-700">98.4% CONFIDENCE VECTOR MATCH</p>
            </div>
          </div>
        </div>

        {/* Message Stream Scroll Area */}
        <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-6">
          {chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              {/* Sender label */}
              <span className="text-[10px] font-mono text-[#A39C8C] mb-1 px-1">
                {msg.sender === 'user' ? 'ALEXANDER VANCE' : 'SOVEREIGN DIGITAL TWIN'} • {msg.timestamp}
              </span>

              {/* Message Bubble */}
              <div
                className={`max-w-2xl p-5 rounded-3xl space-y-3 ${
                  msg.sender === 'user'
                    ? 'bg-[#1C1A17] text-[#FAF9F5] rounded-tr-none'
                    : 'bg-[#F4F2EB] text-[#1C1A17] border border-[#E1DCD0] rounded-tl-none shadow-subtle'
                }`}
              >
                <p className="text-sm font-light leading-relaxed">{msg.text}</p>

                {/* Assistant Features: Confidence & Citations */}
                {msg.sender === 'assistant' && (
                  <div className="pt-3 border-t border-[#ECE8DD] space-y-3">
                    
                    {/* Confidence Score Pill */}
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="text-sage-700 font-bold flex items-center">
                        <ShieldCheck className="w-3.5 h-3.5 mr-1 text-sage-500" />
                        {msg.confidenceScore}% CONFIDENCE ACCURACY
                      </span>

                      {/* Expand Citations Toggle */}
                      {msg.sources && (
                        <button
                          onClick={() => toggleSourceExpand(msg.id)}
                          className="text-[#686052] hover:text-[#1C1A17] flex items-center space-x-1 font-semibold"
                        >
                          <span>{msg.sources.length} CITATIONS</span>
                          {expandedSources[msg.id] ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                        </button>
                      )}
                    </div>

                    {/* Expandable Citations Box */}
                    {expandedSources[msg.id] && msg.sources && (
                      <div className="space-y-2 pt-2">
                        {msg.sources.map((src) => (
                          <div
                            key={src.id}
                            className="p-3 rounded-2xl bg-[#FAF9F5] border border-[#E1DCD0] text-xs space-y-1"
                          >
                            <div className="flex justify-between items-center font-semibold text-[#1C1A17]">
                              <span className="flex items-center">
                                <FileText className="w-3.5 h-3.5 mr-1 text-[#C8A468]" />
                                {src.title}
                              </span>
                              <span className="font-mono text-[10px] text-sage-700">{src.confidence}% Match</span>
                            </div>
                            <p className="text-[11px] text-[#686052] italic font-light">"{src.excerpt}"</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Interactive Action Icons (Copy, Like, Dislike, Correct) */}
                    <div className="flex justify-between items-center pt-2 text-[#686052]">
                      <div className="flex items-center space-x-2">
                        <button onClick={() => handleCopy(msg.text)} className="p-1 hover:text-[#1C1A17]" title="Copy">
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1 hover:text-sage-700" title="Like">
                          <ThumbsUp className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1 hover:text-coral-500" title="Dislike">
                          <ThumbsDown className="w-3.5 h-3.5" />
                        </button>
                        <button className="p-1 hover:text-[#1C1A17]" title="Share">
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => {
                          setSelectedMemoryForCorrection(null);
                          setIsCorrectionModalOpen(true);
                        }}
                        className="text-[10px] font-mono text-[#1C1A17] hover:text-[#C8A468] flex items-center space-x-1"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>CORRECT MEMORY</span>
                      </button>
                    </div>

                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-4 border-t border-[#ECE8DD] bg-[#F4F2EB]/60 flex space-x-3">
          <input
            type="text"
            placeholder="Query your memory vault for strategic guidance or decision heuristics..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 px-5 py-3 rounded-full bg-[#FAF9F5] border border-[#E1DCD0] text-xs focus:outline-none focus:border-[#1C1A17]"
          />
          <button
            type="submit"
            className="px-5 py-3 rounded-full bg-[#1C1A17] text-[#FAF9F5] hover:bg-[#33373B] transition-all shadow-subtle flex items-center justify-center"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>

    </div>
  );
};
