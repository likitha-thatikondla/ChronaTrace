'use client';

import { useInvestigationStore, PipelineStage } from '@/store/investigation';
import { motion, AnimatePresence } from 'framer-motion';

const STAGES: { id: PipelineStage; label: string }[] = [
  { id: 'extracting', label: 'OCR Extraction' },
  { id: 'correlating', label: 'Metadata Correlation' },
  { id: 'reasoning', label: 'Contradiction Analysis' },
  { id: 'reconstructing', label: 'Scenario Reconstruction' },
  { id: 'visualizing', label: 'Graph Synchronization' },
];

export default function InvestigativeHUD() {
  const { processingPipeline } = useInvestigationStore();
  const { currentStage, completedStages, isProcessing } = processingPipeline;

  return (
    <AnimatePresence>
      {isProcessing && currentStage !== 'stable' && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-[#0f0d09] border-b border-forensic-accent shadow-[0_0_30px_rgba(212,160,23,0.1)] px-10 py-3 sticky top-14 z-[90] overflow-hidden"
        >
          <div className="flex items-center justify-between">
             <div className="flex items-center space-x-4">
                <span className="text-[10px] font-mono text-forensic-accent uppercase tracking-[0.2em] font-bold">Investigative Pipeline Active</span>
             </div>

             <div className="flex items-center space-x-10">
                {STAGES.map((stage, i) => {
                  const isCompleted = completedStages.includes(stage.id);
                  const isActive = currentStage === stage.id;
                  
                  return (
                    <div key={stage.id} className="flex items-center space-x-3">
                       <div className="flex items-center justify-center">
                          {isCompleted ? (
                            <span className="text-forensic-accent font-mono text-[10px]"> [✓] </span>
                          ) : isActive ? (
                            <motion.span 
                              animate={{ opacity: [1, 0.4, 1] }}
                              transition={{ repeat: Infinity, duration: 1.5 }}
                              className="text-forensic-accent font-mono text-[10px]"
                            >
                               [•] 
                            </motion.span>
                          ) : (
                            <span className="text-forensic-muted font-mono text-[10px]"> [ ] </span>
                          )}
                       </div>
                       <span className={`text-[10px] font-mono uppercase tracking-widest ${isCompleted || isActive ? 'text-forensic-accent' : 'text-forensic-muted'}`}>
                          {stage.label}
                       </span>
                    </div>
                  );
                })}
             </div>

             <div className="text-[9px] font-mono text-forensic-accent/40 uppercase tracking-[0.3em]">
                Live Inference
             </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
