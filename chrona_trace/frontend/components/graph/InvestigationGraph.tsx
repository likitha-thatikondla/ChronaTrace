'use client';

import React, { useEffect, useMemo, useState } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap, 
  useNodesState, 
  useEdgesState,
  MarkerType,
  ConnectionLineType,
  Panel
} from 'reactflow';
import 'reactflow/dist/style.css';
import { useInvestigationStore } from '@/store/investigation';
import { Share2, RefreshCw, Layers, Database, ShieldAlert, User, Clock, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const NODE_STYLES: Record<string, any> = {
  evidence: { border: '#d4a017', bg: '#1a160a', icon: Database, glow: 'rgba(212, 160, 23, 0.1)' },
  witness: { border: '#6b6b6b', bg: '#111113', icon: User, glow: 'none' },
  metadata: { border: '#00e5ff', bg: '#091518', icon: Layers, glow: 'rgba(0, 229, 255, 0.1)' },
  contradiction: { border: '#c0392b', bg: '#1a0a0a', icon: ShieldAlert, glow: 'rgba(192, 57, 43, 0.3)' },
  timeline_event: { border: '#a0a0a0', bg: '#111113', icon: Clock, glow: 'none' },
  scenario: { border: '#d4a017', bg: '#1a160a', icon: Zap, glow: 'rgba(212, 160, 23, 0.2)' },
};

const EDGE_STYLES: Record<string, any> = {
  supports: { stroke: '#00ffaa', strokeWidth: 1.5, strokeDasharray: '5,5' },
  contradicts: { stroke: '#c0392b', strokeWidth: 2.5, animated: true, glow: 'rgba(192, 57, 43, 0.5)' },
  references: { stroke: '#6b6b6b', strokeWidth: 1, strokeDasharray: '3,3' },
  occurs_before: { stroke: '#d4a017', strokeWidth: 1.5 },
  linked_to: { stroke: '#6b6b6b', strokeWidth: 1 },
};

export default function InvestigationGraph() {
  const { graphData, runCoreAudit, processingPipeline } = useInvestigationStore();
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);

  useEffect(() => {
    if (!graphData?.nodes) return;

    const processedNodes = graphData.nodes.map((n: any, i: number) => {
      const style = NODE_STYLES[n.type] || NODE_STYLES.evidence;
      const angle = (i / graphData.nodes.length) * 2 * Math.PI;
      const radius = n.type === 'scenario' ? 0 : n.type === 'contradiction' ? 300 : 500;
      
      return {
        id: n.id,
        type: 'default',
        data: { label: (
           <div className="flex flex-col items-center space-y-2">
              <style.icon className="w-4 h-4" style={{ color: style.border }} />
              <span className="text-[10px] font-mono text-white text-center font-bold tracking-tighter uppercase">{n.label}</span>
              <span className="text-[8px] font-mono text-forensic-muted uppercase">{n.type}</span>
           </div>
        )},
        position: n.position || { 
          x: Math.cos(angle) * radius + 500, 
          y: Math.sin(angle) * radius + 500 
        },
        style: {
          background: style.bg,
          color: '#fff',
          border: `1px solid ${style.border}`,
          borderRadius: '12px',
          padding: '16px',
          width: 140,
          boxShadow: `0 0 20px ${style.glow}`,
          backdropFilter: 'blur(12px)',
        },
      };
    });

    const processedEdges = graphData.edges.map((e: any) => {
      const style = EDGE_STYLES[e.type] || EDGE_STYLES.linked_to;
      return {
        id: e.id,
        source: e.source,
        target: e.target,
        label: e.label,
        type: ConnectionLineType.SmoothStep,
        animated: style.animated || false,
        markerEnd: {
          type: MarkerType.ArrowClosed,
          color: style.stroke,
          width: 20,
          height: 20,
        },
        style: { 
          stroke: style.stroke, 
          strokeWidth: style.strokeWidth, 
          strokeDasharray: style.strokeDasharray,
          filter: style.glow ? `drop-shadow(0 0 5px ${style.glow})` : 'none'
        },
      };
    });

    setNodes(processedNodes);
    setEdges(processedEdges);
  }, [graphData, setNodes, setEdges]);

  return (
    <div className="h-full w-full bg-black/40 rounded-lg border border-[#1f1f23] relative overflow-hidden group shadow-2xl">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        fitView
        className="bg-dot-pattern"
        minZoom={0.1}
        maxZoom={2}
      >
        <Background color="#1a1a1e" gap={25} size={1} />
        <Controls className="bg-[#111113] border-[#1f1f23] text-white fill-white rounded-lg overflow-hidden" />
        <MiniMap 
          nodeColor={(n) => (n.style?.border as string) || '#1f1f23'}
          maskColor="rgba(9, 9, 11, 0.9)"
          className="bg-[#111113] border-[#1f1f23] rounded-xl"
        />
        
        <Panel position="top-left" className="bg-black/80 backdrop-blur-xl p-5 border border-[#1f1f23] rounded-lg shadow-2xl">
           <div className="flex flex-col space-y-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-forensic-accent/10 rounded-lg">
                   <Share2 className="w-4 h-4 text-forensic-accent" />
                </div>
                <div>
                   <h3 className="text-[10px] font-mono text-forensic-accent uppercase tracking-[0.2em] font-bold">Investigation Topology</h3>
                   <p className="text-[8px] font-mono text-forensic-muted uppercase tracking-widest">Neural Correlation Map</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-x-6 gap-y-2 pt-2 border-t border-white/5">
                 {Object.entries(NODE_STYLES).map(([type, style]) => (
                    <div key={type} className="flex items-center space-x-2">
                       <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: style.border }} />
                       <span className="text-[8px] font-mono text-forensic-muted uppercase tracking-tighter">{type.replace('_', ' ')}</span>
                    </div>
                 ))}
              </div>
           </div>
        </Panel>

        <Panel position="top-right">
           <button 
             onClick={() => runCoreAudit()}
             disabled={processingPipeline.isProcessing}
             className="flex items-center space-x-2 px-4 py-2 bg-black/80 backdrop-blur-xl border border-[#1f1f23] rounded-lg text-[10px] font-mono text-forensic-muted hover:text-white hover:border-forensic-accent/30 transition-all shadow-2xl group/btn"
           >
             <RefreshCw className={`w-3 h-3 ${processingPipeline.isProcessing ? 'animate-spin text-forensic-accent' : 'group-hover/btn:text-forensic-accent'}`} />
             <span>{processingPipeline.isProcessing ? 'Syncing Map...' : 'Refresh Topology'}</span>
           </button>
        </Panel>

        <Panel position="bottom-center" className="bg-black/80 backdrop-blur-xl px-4 py-2 border border-[#1f1f23] rounded-full text-[8px] font-mono text-forensic-muted uppercase tracking-[0.3em]">
           Interactive Forensic Graph v4.0.2 // Node Positions Memoized
        </Panel>
      </ReactFlow>
    </div>
  );
}
