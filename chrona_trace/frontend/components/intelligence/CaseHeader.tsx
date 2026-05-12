'use client';

import { useInvestigationStore } from '@/store/investigation';
import { motion } from 'framer-motion';

export default function CaseHeader() {
  const { activeCase, evidenceList, timelineEvents, contradictions, scenarios, processingPipeline } = useInvestigationStore();

  const stats = [
    { label: 'EVIDENCE', value: evidenceList.length, sub: 'indexed' },
    { label: 'TIMELINE EVENTS', value: timelineEvents.length, sub: `${timelineEvents.filter(e => e.is_anomaly).length} anomalies` },
    { label: 'CONTRADICTIONS', value: contradictions.filter(c => !c.resolved).length, sub: 'active' },
    { label: 'SCENARIOS', value: scenarios.length, sub: 'ranked' },
  ];

  return (
    <div className="bg-[#111113] border border-[#1f1f23] rounded-lg p-8 mb-8 relative overflow-hidden">
      {/* Background Pulse */}
      <div className="absolute top-0 right-0 p-8">
        <div className="flex items-center space-x-2">
           <span className="text-[10px] font-mono text-forensic-mono uppercase tracking-[0.2em]">Active Case File · {activeCase?.id}</span>
           <div className="relative w-2 h-2">
              <div className="w-2 h-2 rounded-full bg-forensic-alert" />
              <motion.div 
                animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute inset-0 rounded-full border border-forensic-alert"
              />
           </div>
        </div>
      </div>

      <div className="max-w-2xl">
         <h1 className="text-[32px] font-light text-forensic-text mb-2 tracking-tight">{activeCase?.name}</h1>
         <p className="text-[13px] text-forensic-muted mb-8 tracking-wide">{activeCase?.location} · {activeCase?.date}</p>
         
         <div className="flex items-center space-x-4 mb-10">
            <div className="flex items-center space-x-2">
               <span className="text-[11px] font-mono text-forensic-mono uppercase">Victim:</span>
               <span className="text-[11px] font-mono text-forensic-text uppercase">{activeCase?.victim}</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-forensic-border" />
            <div className="flex items-center space-x-2">
               <span className="text-[11px] font-mono text-forensic-mono uppercase">Age/Sex:</span>
               <span className="text-[11px] font-mono text-forensic-text uppercase">34 · M</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-forensic-border" />
            <div className="flex items-center space-x-2">
               <span className="text-[11px] font-mono text-forensic-mono uppercase">Status:</span>
               <span className="text-[11px] font-mono text-forensic-accent uppercase">{activeCase?.status}</span>
            </div>
         </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-12 border-t border-[#1f1f23] pt-8">
         {stats.map((stat, i) => (
           <div key={i} className="flex flex-col">
              <span className="text-[10px] font-mono text-forensic-mono uppercase tracking-[0.15em] mb-3">{stat.label}</span>
              <span className="text-3xl font-light text-forensic-text mb-1">{stat.value}</span>
              <span className="text-[11px] font-mono text-forensic-muted uppercase">{stat.sub}</span>
           </div>
         ))}
      </div>
    </div>
  );
}
