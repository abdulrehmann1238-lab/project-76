import React, { createContext, useContext, useState, ReactNode } from 'react';
import { ViewMode, PersonaMode, MemoryItem, ChatMessage, GraphNode, VoiceSample, PersonaWizardData } from '../types';
import { INITIAL_MEMORIES, INITIAL_CHAT_MESSAGES, INITIAL_GRAPH_NODES, INITIAL_VOICE_SAMPLES } from '../mockData/initialData';

interface Toast {
  id: string;
  type: 'success' | 'info' | 'warning';
  title: string;
  message: string;
}

interface AppStateContextType {
  currentView: ViewMode;
  setCurrentView: (view: ViewMode) => void;
  personaMode: PersonaMode;
  setPersonaMode: (mode: PersonaMode) => void;
  memories: MemoryItem[];
  addMemory: (memory: Partial<MemoryItem>) => void;
  deleteMemory: (id: string) => void;
  chatMessages: ChatMessage[];
  sendChatMessage: (text: string) => void;
  graphNodes: GraphNode[];
  voiceSamples: VoiceSample[];
  addVoiceSample: (sample: Partial<VoiceSample>) => void;
  wizardData: PersonaWizardData;
  updateWizardData: (data: Partial<PersonaWizardData>) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  toasts: Toast[];
  showToast: (title: string, message: string, type?: 'success' | 'info' | 'warning') => void;
  removeToast: (id: string) => void;
  isUploadModalOpen: boolean;
  setIsUploadModalOpen: (open: boolean) => void;
  isCorrectionModalOpen: boolean;
  setIsCorrectionModalOpen: (open: boolean) => void;
  selectedMemoryForCorrection: MemoryItem | null;
  setSelectedMemoryForCorrection: (memory: MemoryItem | null) => void;
}

const defaultWizardData: PersonaWizardData = {
  fullName: 'Alexander Vance',
  title: 'Managing Partner & Systems Architect',
  primaryDomain: 'Venture & Deep Tech Governance',
  lifeStory: 'Co-founded two enterprise automation protocols after spending a decade studying complex system dynamics in Zurich. Driven by a desire to preserve cognitive decision frameworks.',
  keyRelationships: 'Dr. Aris Thorne (Cognitive Science Mentor), Elena Rostova (Product Partner)',
  coreValues: 'Truth over consensus. Radical clarity. Long-term reputation compounding.',
  decisionHeuristics: 'First principles reduction, partner surplus value share, asymmetric upside protection.',
  careerMilestones: 'Scales 3 tech platforms to 10M+ users, published manifesto on sovereign human intelligence digital twins.',
  personalityTraits: {
    openness: 92,
    conscientiousness: 96,
    extraversion: 68,
    agreeableness: 74,
    neuroticism: 18,
  },
  communicationStyle: 'Measured, precise, structured, avoiding fluff or hype.',
  uploadedFiles: [],
};

const AppStateContext = createContext<AppStateContextType | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentView, setCurrentView] = useState<ViewMode>('landing');
  const [personaMode, setPersonaMode] = useState<PersonaMode>('active');
  const [memories, setMemories] = useState<MemoryItem[]>(INITIAL_MEMORIES);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT_MESSAGES);
  const [graphNodes] = useState<GraphNode[]>(INITIAL_GRAPH_NODES);
  const [voiceSamples, setVoiceSamples] = useState<VoiceSample[]>(INITIAL_VOICE_SAMPLES);
  const [wizardData, setWizardData] = useState<PersonaWizardData>(defaultWizardData);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState<boolean>(false);
  const [isCorrectionModalOpen, setIsCorrectionModalOpen] = useState<boolean>(false);
  const [selectedMemoryForCorrection, setSelectedMemoryForCorrection] = useState<MemoryItem | null>(null);

  const showToast = (title: string, message: string, type: 'success' | 'info' | 'warning' = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addMemory = (memory: Partial<MemoryItem>) => {
    const newMem: MemoryItem = {
      id: `mem-${Date.now()}`,
      title: memory.title || 'Untitled Memory',
      category: memory.category || 'Values',
      date: new Date().toISOString().split('T')[0],
      source: memory.source || 'Manual Entry',
      confidenceScore: 99,
      summary: memory.summary || '',
      content: memory.content || '',
      tags: memory.tags || ['Personal'],
      status: 'Verified',
    };
    setMemories((prev) => [newMem, ...prev]);
    showToast('Memory Ingested', `"${newMem.title}" has been verified & vectorized into Knowledge Vault.`, 'success');
  };

  const deleteMemory = (id: string) => {
    setMemories((prev) => prev.filter((m) => m.id !== id));
    showToast('Memory Removed', 'Record safely archived from memory index.', 'info');
  };

  const addVoiceSample = (sample: Partial<VoiceSample>) => {
    const newSample: VoiceSample = {
      id: `v-${Date.now()}`,
      title: sample.title || 'Voice Sample Recording',
      date: new Date().toISOString().split('T')[0],
      duration: sample.duration || '01:30',
      fidelityScore: 98.9,
      status: 'Ready',
    };
    setVoiceSamples((prev) => [newSample, ...prev]);
    showToast('Voice Model Updated', 'Acoustic timbre vector updated with 98.9% neural fidelity.', 'success');
  };

  const updateWizardData = (data: Partial<PersonaWizardData>) => {
    setWizardData((prev) => ({ ...prev, ...data }));
  };

  const sendChatMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatMessages((prev) => [...prev, userMsg]);

    // Simulate AI synthesis latency & response
    setTimeout(() => {
      let aiText = `Analyzing your memory vault for "${text}"...`;
      let sources = [
        {
          id: memories[0]?.id || 'mem-001',
          title: memories[0]?.title || 'First Principles Framework',
          excerpt: memories[0]?.summary || 'Core strategic heuristics for decision clarity under high uncertainty.',
          confidence: 97,
        },
      ];

      if (text.toLowerCase().includes('value') || text.toLowerCase().includes('ethic')) {
        aiText = 'Your core values prioritize **Truth Over Comfort**, **Radical Empathy**, and protecting long-term trust over short-term leverage.';
        sources = [
          {
            id: 'mem-002',
            title: 'Core Values & Non-Negotiable Ethics',
            excerpt: '1. Truth over comfort. 2. Never sacrifice long-term trust for short-term leverage.',
            confidence: 99,
          },
        ];
      } else if (text.toLowerCase().includes('design') || text.toLowerCase().includes('ui') || text.toLowerCase().includes('style')) {
        aiText = 'Your design philosophy rejects noisy cyberpunk and hyper-saturated dark modes. You advocate for **Scandinavian minimal aesthetics**, warm organic tones, and software that feels calm and spatial.';
        sources = [
          {
            id: 'mem-005',
            title: 'Scandinavian Minimalist Design Philosophy',
            excerpt: 'True luxury in software is silence. Avoid distracting neon glows and artificial dark modes.',
            confidence: 98,
          },
        ];
      } else {
        aiText = `According to your digital twin's cognitive heuristics, when addressing this: prioritize first-principles reduction, verify data integrity, and ensure 80% surplus value allocation for long-term partner alignment.`;
      }

      const aiMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'assistant',
        text: aiText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        confidenceScore: 96,
        sources,
      };

      setChatMessages((prev) => [...prev, aiMsg]);
    }, 1200);
  };

  return (
    <AppStateContext.Provider
      value={{
        currentView,
        setCurrentView,
        personaMode,
        setPersonaMode,
        memories,
        addMemory,
        deleteMemory,
        chatMessages,
        sendChatMessage,
        graphNodes,
        voiceSamples,
        addVoiceSample,
        wizardData,
        updateWizardData,
        isLoading,
        setIsLoading,
        toasts,
        showToast,
        removeToast,
        isUploadModalOpen,
        setIsUploadModalOpen,
        isCorrectionModalOpen,
        setIsCorrectionModalOpen,
        selectedMemoryForCorrection,
        setSelectedMemoryForCorrection,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) throw new Error('useAppState must be used within an AppStateProvider');
  return context;
};
