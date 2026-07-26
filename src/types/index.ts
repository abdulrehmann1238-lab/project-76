export type ViewMode = 
  | 'landing' 
  | 'features' 
  | 'security' 
  | 'pricing' 
  | 'blog' 
  | 'docs' 
  | 'dashboard' 
  | 'vault' 
  | 'graph' 
  | 'chat' 
  | 'voice' 
  | 'avatar' 
  | 'wizard' 
  | 'analytics' 
  | 'settings'
  | 'audit';

export type PersonaMode = 'active' | 'sealed';

export interface MemoryItem {
  id: string;
  title: string;
  category: 'Values' | 'Career' | 'Relationships' | 'Heuristics' | 'Philosophies' | 'Tactical';
  date: string;
  source: string;
  confidenceScore: number; // 0-100
  summary: string;
  content: string;
  tags: string[];
  status: 'Ingested' | 'Verified' | 'Sealed';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  confidenceScore?: number;
  sources?: { id: string; title: string; excerpt: string; confidence: number }[];
  isStreaming?: boolean;
}

export interface GraphNode {
  id: string;
  label: string;
  category: string;
  x: number;
  y: number;
  connections: string[];
  importance: number;
}

export interface VoiceSample {
  id: string;
  title: string;
  date: string;
  duration: string;
  fidelityScore: number;
  audioUrl?: string;
  status: 'Cloned' | 'Processing' | 'Ready';
}

export interface PersonaWizardData {
  fullName: string;
  title: string;
  primaryDomain: string;
  lifeStory: string;
  keyRelationships: string;
  coreValues: string;
  decisionHeuristics: string;
  careerMilestones: string;
  personalityTraits: {
    openness: number;
    conscientiousness: number;
    extraversion: number;
    agreeableness: number;
    neuroticism: number;
  };
  communicationStyle: string;
  uploadedFiles: File[];
}
