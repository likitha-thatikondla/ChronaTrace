'use client';

import { useInvestigationStore } from '@/store/investigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Activity, ChevronRight, CheckCircle2 } from 'lucide-react';

export default function ContradictionPanel() {
  const { 
    contradictions, 
    runCoreAudit, 
    processingPipeline, 
    resolveContradiction 
  } = useInvestigationStore();

  const handleManualAudit = async () => {
    await runCoreAudit();
  };

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-2xl font-light text-white mb-1 tracking-tight">Contradiction Engine</h2>
           <p className="text-[13px] text-forensic-muted font-light">Cross-source temporal analysis · integrity violations detected</p>
        </div>

        <button 
          onClick={handleManualAudit}
          disabled={processingPipeline.isProcessing}
          className="px-6 py-2 bg-forensic-alert/10 border border-forensic-alert/30 rounded-lg text-[10px] font-mono text-forensic-alert uppercase tracking-widest hover:bg-forensic-alert/20 transition-all disabled:opacity-50"
        >
          {processingPipeline.isProcessing ? <Activity className="w-3 h-3 animate-spin" /> : 'Run Contradiction Scan'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 overflow-y-auto pr-2 custom-scrollbar flex-1 pb-10">
        <AnimatePresence mode="popLayout">
          {contradictions.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="col-span-2 p-20 border border-dashed border-forensic-border rounded-lg text-center"
            >
               <ShieldAlert className="w-8 h-8 mx-auto mb-4 text-forensic-muted/20" />
               <p className="text-[10px] font-mono text-forensic-muted uppercase tracking-[0.2em]">System Integrity Nominal</p>
            </motion.div>
          ) : (
            contradictions.map((con, i) => (
              <motion.div 
                key={con.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`p-6 rounded-lg bg-[#111113] border relative overflow-hidden transition-all group ${
                  con.severity === 'critical' 
                    ? 'border-forensic-alert/50 glow-crimson animate-pulse-slow' 
                    : 'border-forensic-border hover:border-forensic-muted'
                }`}
              >
                {/* Severity Badge */}
                <div className="absolute top-6 right-6 flex items-center space-x-2">
                   <div className={`w-1.5 h-1.5 rounded-full ${con.severity === 'critical' ? 'bg-forensic-alert' : 'bg-forensic-accent'}`} />
                   <span className={`text-[10px] font-bold uppercase tracking-tighter ${con.severity === 'critical' ? 'text-forensic-alert' : 'text-forensic-accent'}`}>
                      {con.severity}
                   </span>
                </div>

                <span className="text-[10px] font-mono text-forensic-mono uppercase tracking-[0.2em] block mb-2">{con.category || 'Logic Violation'}</span>
                <h4 className="text-lg font-semibold text-white mb-2 leading-tight tracking-tight pr-20">{con.contradiction_type}</h4>
                <p className="text-[13px] text-forensic-muted mb-6 leading-relaxed font-light">{con.description}</p>

                {/* Confidence Bar */}
                <div className="flex items-center justify-between mb-8">
                   <div className="flex-1 mr-6">
                      <div className="h-1 w-full bg-black/40 rounded-full overflow-hidden">
                         <motion.div 
                           initial={{ width: 0 }}
                           animate={{ width: `${con.confidence * 100}%` }}
                           className="h-full bg-gradient-to-r from-forensic-accent to-forensic-alert"
                         />
                      </div>
                   </div>
                   <span className="text-[13px] font-mono text-forensic-muted">{Math.round(con.confidence * 100)}%</span>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-white/5">
                   <div className="flex items-center space-x-4">
                      {con.timeline_relation_timestamps?.[0] && (
                        <div className="flex items-center space-x-1.5">
                           <span className="text-[9px] font-mono text-forensic-muted uppercase">T:</span>
                           <span className="text-[9px] font-mono text-forensic-accent uppercase">{con.timeline_relation_timestamps[0].split(' ')[1]}</span>
                        </div>
                      )}
                      <div className="flex items-center space-x-1.5">
                         <span className="text-[9px] font-mono text-forensic-muted uppercase">EV:</span>
                         <span className="text-[9px] font-mono text-forensic-accent uppercase">{con.evidence_ids[0].slice(-4)}</span>
                      </div>
                   </div>
                   
                   <button 
                     onClick={() => resolveContradiction(con.id)}
                     className="px-4 py-1.5 rounded bg-white/5 border border-white/10 hover:bg-forensic-accent hover:text-black hover:border-forensic-accent transition-all text-[9px] font-mono uppercase tracking-widest flex items-center space-x-2"
                   >
                     <CheckCircle2 className="w-3 h-3" />
                     <span>Resolve</span>
                   </button>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
