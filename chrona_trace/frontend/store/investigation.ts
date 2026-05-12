import { create } from 'zustand';
import api from '@/lib/api';

export type PipelineStage = 'idle' | 'ingesting' | 'extracting' | 'reconstructing' | 'reasoning' | 'correlating' | 'visualizing' | 'stable';

export interface Evidence {
  evidence_id: string;
  case_id: string;
  source_type: string;
  file_type: string;
  timestamp: string | null;
  raw_text: string;
  file_metadata: Record<string, any>;
  entities: any[];
  source_path: string;
  ingestion_status: string;
  created_at: string;
}

export interface TimelineEvent {
  id: number;
  evidence_id: string;
  timestamp: string;
  event_description: string;
  source: string;
  lane: 'GPS' | 'PHONE' | 'CCTV' | 'METADATA' | 'AUTOPSY' | 'WITNESS';
  is_anomaly: boolean;
  confidence: number;
  ocr_snippet?: string;
  linked_contradiction_ids?: number[];
}

export interface Contradiction {
  id: number;
  contradiction_type: string;
  category: string;
  description: string;
  evidence_ids: string[];
  severity: 'critical' | 'high' | 'medium';
  confidence: number;
  resolved: boolean;
  timeline_relation_timestamps?: string[];
  type?: 'observation' | 'conflict';
}

export interface Scenario {
  id: string;
  title: string;
  narrative: string;
  supporting_evidence: string[];
  conflict_points: string[];
  confidence: number;
  global_summary: string;
  ai_reasoning: string[];
  forensic_indicators: string[];
}

interface InvestigationStore {
  // Case
  activeCase: { 
    id: string; 
    name: string; 
    location: string; 
    date: string; 
    victim: string;
    status: string;
  } | null;

  // Data
  evidenceList: Evidence[];
  timelineEvents: TimelineEvent[];
  contradictions: Contradiction[];
  scenarios: Scenario[];
  graphData: { nodes: any[]; edges: any[] } | null;
  
  // UI Selection State
  selectedScenarioId: string | null;
  activeEvidenceId: string | null;
  focusedTimelineEventId: number | null;
  
  // Processing
  processingPipeline: {
    isProcessing: boolean;
    currentStage: PipelineStage;
    completedStages: PipelineStage[];
    progress: number;
  };

  // Assistant Context
  assistantContext: {
    contradictions: number[];
    scenario: string | null;
    evidence: string | null;
    timelineEvent: number | null;
  };
  
  // Actions
  fetchEvidence: () => Promise<void>;
  fetchTimeline: () => Promise<void>;
  fetchContradictions: () => Promise<void>;
  fetchScenarios: () => Promise<void>;
  fetchGraph: () => Promise<void>;
  
  setActiveEvidence: (id: string | null) => void;
  setSelectedScenario: (id: string | null) => void;
  setFocusedTimelineEvent: (id: number | null) => void;
  
  resolveContradiction: (id: number) => Promise<void>;
  runCoreAudit: () => Promise<void>;
  syncAssistantContext: () => void;
  bootSystem: () => Promise<void>;
}

export const useInvestigationStore = create<InvestigationStore>((set, get) => ({
  activeCase: {
    id: 'CT-2418-A',
    name: 'Poolside Incident',
    location: 'Villa Aurelia · Marina Bay',
    date: '03 · 11 · 2026',
    victim: 'M. Vance',
    status: 'ACTIVE'
  },

  evidenceList: [],
  timelineEvents: [],
  contradictions: [],
  scenarios: [],
  graphData: null,
  
  selectedScenarioId: null,
  activeEvidenceId: null,
  focusedTimelineEventId: null,

  processingPipeline: {
    isProcessing: false,
    currentStage: 'idle',
    completedStages: [],
    progress: 0
  },

  assistantContext: {
    contradictions: [],
    scenario: null,
    evidence: null,
    timelineEvent: null
  },

  setActiveEvidence: (id) => {
    set({ activeEvidenceId: id });
    get().syncAssistantContext();
  },

  setSelectedScenario: (id) => {
    set({ selectedScenarioId: id });
    get().syncAssistantContext();
  },

  setFocusedTimelineEvent: (id) => {
    set({ focusedTimelineEventId: id });
    get().syncAssistantContext();
  },

  syncAssistantContext: () => {
    const state = get();
    set({
      assistantContext: {
        contradictions: state.contradictions.slice(0, 3).map(c => c.id),
        scenario: state.selectedScenarioId,
        evidence: state.activeEvidenceId,
        timelineEvent: state.focusedTimelineEventId
      }
    });
  },

  fetchEvidence: async () => {
    const res = await api.get('/evidence/list');
    set({ evidenceList: res.data });
  },

  fetchTimeline: async () => {
    const res = await api.get('/timeline');
    set({ timelineEvents: res.data });
  },

  fetchContradictions: async () => {
    const res = await api.get('/contradiction/');
    set({ contradictions: res.data });
  },

  fetchScenarios: async () => {
    const res = await api.get('/reasoning/scenarios');
    // Ensure it's an array if backend returns the wrapped object
    const data = Array.isArray(res.data) ? res.data : (res.data.scenarios || []);
    set({ scenarios: data });
  },

  fetchGraph: async () => {
    const res = await api.get('/graph/');
    set({ graphData: res.data });
  },

  resolveContradiction: async (id) => {
    await api.patch(`/contradiction/${id}/resolve`);
    await Promise.all([get().fetchContradictions(), get().fetchGraph()]);
  },

  runCoreAudit: async () => {
    set(state => ({ 
      processingPipeline: { ...state.processingPipeline, isProcessing: true, currentStage: 'reconstructing', completedStages: [] } 
    }));

    try {
      // 1. Reconstruct Timeline
      await api.post('/timeline/generate');
      await get().fetchTimeline();
      set(state => ({ processingPipeline: { ...state.processingPipeline, currentStage: 'reasoning', completedStages: ['reconstructing'] } }));

      // 2. Analyze Contradictions
      await api.post('/contradiction/analyze');
      await get().fetchContradictions();
      set(state => ({ processingPipeline: { ...state.processingPipeline, currentStage: 'correlating', completedStages: ['reconstructing', 'reasoning'] } }));

      // 3. Refresh Graph
      await get().fetchGraph();
      set(state => ({ processingPipeline: { ...state.processingPipeline, currentStage: 'visualizing', completedStages: ['reconstructing', 'reasoning', 'correlating'] } }));

      // 4. Scenarios
      await get().fetchScenarios();
      set(state => ({ processingPipeline: { ...state.processingPipeline, currentStage: 'stable', completedStages: ['reconstructing', 'reasoning', 'correlating', 'visualizing'] } }));

      setTimeout(() => {
        set(state => ({ processingPipeline: { ...state.processingPipeline, isProcessing: false, currentStage: 'idle' } }));
      }, 3000);
    } catch (e) {
      console.error('Core Audit Failed', e);
      set(state => ({ processingPipeline: { ...state.processingPipeline, isProcessing: false, currentStage: 'idle' } }));
    }
  },

  bootSystem: async () => {
    await Promise.all([
      get().fetchEvidence(),
      get().fetchTimeline(),
      get().fetchContradictions(),
      get().fetchScenarios(),
      get().fetchGraph()
    ]);
  }
}));
