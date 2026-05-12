'use client';

import { useInvestigationStore } from '@/store/investigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShieldAlert, AlertCircle } from 'lucide-react';

export default function CriticalObservationsModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const { contradictions, activeCase } = useInvestigationStore();
  const observations = contradictions.filter(c => c.type === 'observation');

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[500] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal Content */}
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            className="relative w-full max-w-4xl bg-[#111113] border border-[#1f1f23] rounded-lg shadow-2xl overflow-hidden flex flex-col"
          >
             {/* Header */}
             <div className="h-16 border-b border-[#1f1f23] px-8 flex items-center justify-between bg-black/20">
                <div className="flex items-center space-x-4">
                   <span className="text-xs font-mono text-forensic-muted uppercase tracking-widest">{activeCase?.id}</span>
                   <div className="w-1 h-1 rounded-full bg-forensic-border" />
                   <h3 className="text-sm font-semibold text-white uppercase tracking-[0.2em]">Critical Observations</h3>
                </div>
                <button onClick={onClose} className="p-2 text-forensic-muted hover:text-white transition-colors group">
                   <X className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                </button>
             </div>

             {/* Content */}
             <div className="p-8 overflow-y-auto max-h-[70vh] custom-scrollbar bg-black/40">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   {observations.length === 0 ? (
                     <div className="col-span-2 py-20 text-center text-forensic-muted font-mono uppercase tracking-widest text-xs">
                        No critical signals detected in current memory corpus.
                     </div>
                   ) : (
                     observations.map((obs, i) => (
                       <motion.div 
                         key={obs.id}
                         initial={{ opacity: 0, x: -10 }}
                         animate={{ opacity: 1, x: 0 }}
                         transition={{ delay: i * 0.1 }}
                         className="p-6 rounded-lg bg-[#1a1a1e] border border-[#1f1f23] hover:border-forensic-muted transition-all group"
                       >
                          <div className="flex items-center justify-between mb-4">
                             <span className="text-[10px] font-mono text-forensic-mono uppercase tracking-widest">{obs.category}</span>
                             <div className="flex items-center space-x-2">
                                <div className={`w-1.5 h-1.5 rounded-full ${obs.severity === 'critical' ? 'bg-forensic-alert shadow-[0_0_8px_rgba(192,57,43,0.5)]' : 'bg-forensic-accent shadow-[0_0_8px_rgba(212,160,23,0.5)]'}`} />
                                <span className={`text-[10px] font-bold uppercase tracking-tighter ${obs.severity === 'critical' ? 'text-forensic-alert' : 'text-forensic-accent'}`}>
                                  ● {obs.severity}
                                </span>
                             </div>
                          </div>

                          <h4 className="text-lg font-semibold text-white mb-2 leading-tight tracking-tight">{obs.contradiction_type}</h4>
                          <p className="text-[13px] text-forensic-muted mb-6 leading-relaxed line-clamp-2">{obs.description}</p>

                          <div className="flex items-center justify-between">
                             <div className="flex-1 mr-6">
                                <div className="h-1 w-full bg-black/40 rounded-full overflow-hidden">
                                   <motion.div 
                                     initial={{ width: 0 }}
                                     animate={{ width: `${obs.confidence * 100}%` }}
                                     className="h-full bg-gradient-to-r from-forensic-accent to-forensic-alert"
                                     transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
                                   />
                                </div>
                             </div>
                             <span className="text-[13px] font-mono text-forensic-muted">{Math.round(obs.confidence * 100)}%</span>
                          </div>
                       </motion.div>
                     ))
                   )}
                </div>
             </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
