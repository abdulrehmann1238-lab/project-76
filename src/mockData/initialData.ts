import { MemoryItem, ChatMessage, GraphNode, VoiceSample } from '../types';

export const INITIAL_MEMORIES: MemoryItem[] = [
  {
    id: 'mem-001',
    title: 'First Principles Framework for Venture Investments',
    category: 'Heuristics',
    date: '2026-04-12',
    source: 'Executive Memo 2026.pdf',
    confidenceScore: 98,
    summary: 'Evaluate opportunities by stripping away industry assumptions down to fundamental physics and unit economics.',
    content: 'When analyzing high-growth technology platforms, legacy multiples are irrelevant. Look at marginal distribution cost, network effect retention slope, and founder cognitive clarity under pressure.',
    tags: ['Venture', 'First Principles', 'Decision Making'],
    status: 'Verified'
  },
  {
    id: 'mem-002',
    title: 'Core Values & Non-Negotiable Ethics',
    category: 'Values',
    date: '2026-02-18',
    source: 'Personal Journal Vol 14',
    confidenceScore: 99,
    summary: 'Substance over posturing. Radical clarity paired with deep empathy. Long-term reputation compounds fastest.',
    content: '1. Truth over comfort. 2. Never sacrifice long-term trust for short-term leverage. 3. Treat silence as a weapon of precision in negotiation.',
    tags: ['Ethics', 'Philosophy', 'Leadership'],
    status: 'Sealed'
  },
  {
    id: 'mem-003',
    title: 'Strategic Architecture of Ecosystem Partnerships',
    category: 'Career',
    date: '2025-11-04',
    source: 'Keynote Address Briefing',
    confidenceScore: 94,
    summary: 'Platform defensibility relies on developer friction reduction and zero-margin share protocols.',
    content: 'Build interfaces where third-party developers capture 80% of surplus value. When partners get rich on your rail, your rail becomes infrastructure.',
    tags: ['Strategy', 'Partnerships', 'Architecture'],
    status: 'Verified'
  },
  {
    id: 'mem-004',
    title: 'Mentorship Dynamics with Dr. Aris Thorne',
    category: 'Relationships',
    date: '2025-08-22',
    source: 'Audio Transcript #409',
    confidenceScore: 92,
    summary: 'Key insights from weekly sessions on cognitive durability and stress mitigation during hyper-scaling.',
    content: 'Aris emphasized that burnout is not caused by hard work, but by work without resonance or agency. Protect 2 hours daily for unstructured deep thinking.',
    tags: ['Mentorship', 'Psychology', 'Wellbeing'],
    status: 'Verified'
  },
  {
    id: 'mem-005',
    title: 'Scandinavian Minimalist Design Philosophy',
    category: 'Philosophies',
    date: '2026-01-30',
    source: 'Design Manifesto v3',
    confidenceScore: 97,
    summary: 'Eliminate every pixel that does not serve emotional calm or functional utility.',
    content: 'True luxury in software is silence. Avoid distracting neon glows, artificial dark modes, and high-saturation noise. Warm earth tones foster focused human cognition.',
    tags: ['Design', 'Aesthetics', 'UI/UX'],
    status: 'Verified'
  },
  {
    id: 'mem-006',
    title: 'Tactical Negotiation Playbook: Enterprise Tiering',
    category: 'Tactical',
    date: '2026-05-19',
    source: 'Commercial Strategy Doc',
    confidenceScore: 96,
    summary: 'Structure deals with multi-year escalation caps and custom SLA guarantees rather than price discounting.',
    content: 'Never discount contract value. Offer value-added sovereign memory vault hosting and dedicated air-gapped encryption instances instead.',
    tags: ['Negotiation', 'Commercial', 'SaaS'],
    status: 'Verified'
  }
];

export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'user',
    text: 'What is my core heuristic when evaluating high-risk strategic partnerships?',
    timestamp: '10:42 AM'
  },
  {
    id: 'msg-2',
    sender: 'assistant',
    text: 'Based on your verified memory vault, your primary decision heuristic for high-risk strategic partnerships focuses on **partner surplus value capture** and **radical friction reduction**.',
    timestamp: '10:42 AM',
    confidenceScore: 97,
    sources: [
      {
        id: 'mem-003',
        title: 'Strategic Architecture of Ecosystem Partnerships',
        excerpt: 'Build interfaces where third-party developers capture 80% of surplus value. When partners get rich on your rail, your rail becomes infrastructure.',
        confidence: 96
      },
      {
        id: 'mem-001',
        title: 'First Principles Framework for Venture Investments',
        excerpt: 'Look at marginal distribution cost, network effect retention slope, and founder cognitive clarity under pressure.',
        confidence: 94
      }
    ]
  }
];

export const INITIAL_GRAPH_NODES: GraphNode[] = [
  { id: 'n1', label: 'First Principles', category: 'Heuristics', x: 250, y: 180, connections: ['n2', 'n3', 'n5'], importance: 95 },
  { id: 'n2', label: 'Surplus Value Capture', category: 'Strategy', x: 420, y: 120, connections: ['n1', 'n4'], importance: 90 },
  { id: 'n3', label: 'Radical Empathy', category: 'Values', x: 180, y: 320, connections: ['n1', 'n6'], importance: 88 },
  { id: 'n4', label: 'Sovereign Memory Vault', category: 'Architecture', x: 550, y: 260, connections: ['n2', 'n7'], importance: 94 },
  { id: 'n5', label: 'Scandinavian Design', category: 'Philosophies', x: 120, y: 140, connections: ['n1'], importance: 85 },
  { id: 'n6', label: 'Truth Over Comfort', category: 'Values', x: 340, y: 380, connections: ['n3', 'n7'], importance: 98 },
  { id: 'n7', label: 'Air-Gapped Encryption', category: 'Security', x: 500, y: 410, connections: ['n4', 'n6'], importance: 91 }
];

export const INITIAL_VOICE_SAMPLES: VoiceSample[] = [
  { id: 'v1', title: 'Executive Presentation Master Tone', date: '2026-06-14', duration: '03:45', fidelityScore: 99.4, status: 'Ready' },
  { id: 'v2', title: 'Empathetic Mentorship Tone', date: '2026-05-20', duration: '05:12', fidelityScore: 98.7, status: 'Ready' },
  { id: 'v3', title: 'Keynote & Speech Synthesis', date: '2026-07-02', duration: '02:30', fidelityScore: 97.9, status: 'Ready' }
];
