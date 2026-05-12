'use client';

import { useInvestigationStore } from '@/store/investigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, FileText, ShieldAlert, Cpu } from 'lucide-react';

export default function ScenarioHero() {
  const { scenarios, selectedScenarioId, setSelectedScenario } = useInvestigationStore();
  const activeScenario = scenarios.find(s => s.id === selectedScenarioId) || scenarios[0];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
           <span className="text-[10px] font-mono text-forensic-accent uppercase tracking-[0.2em]">✦ HERO MODULE · GENERATIVE INFERENCE</span>
           <div className="flex items-center space-x-4 px-4 py-1 rounded bg-forensic-accent/5 border border-forensic-accent/10">
              <span className="text-[9px] font-mono text-forensic-accent uppercase tracking-widest">{scenarios.length} hypotheses · ranked</span>
              <div className="w-1 h-1 rounded-full bg-forensic-accent/30" />
              <div className="overflow-hidden w-[200px] relative">
                 <motion.div 
                   animate={{ x: [200, -400] }}
                   transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
                   className="text-[9px] font-mono text-forensic-accent/40 uppercase whitespace-nowrap italic tracking-tighter"
                 >
                   posterior · Bayesian forensic prior · Neural reasoning active · Grounding citations indexed...
                 </motion.div>
                 <div className="absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-[#09090b] to-transparent z-10" />
                 <div className="absolute inset-y-0 right-0 w-4 bg-gradient-to-l from-[#09090b] to-transparent z-10" />
              </div>
           </div>
        </div>
      </div>

      <h2 className="text-[28px] font-light text-forensic-text mb-6">Most Probable Scenarios</h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch min-h-[450px]">
        {/* Left Panel: Scenario List */}
        <div className="lg:col-span-5 space-y-3">
           {scenarios.map((scenario, i) => (
             <motion.div 
               key={scenario.id}
               onClick={() => setSelectedScenario(scenario.id)}
               className={`p-6 rounded-lg border relative overflow-hidden cursor-pointer group transition-all ${
                 selectedScenarioId === scenario.id || (!selectedScenarioId && i === 0)
                   ? 'bg-forensic-accent/5 border-forensic-accent/50' 
                   : 'bg-[#111113] border-[#1f1f23] hover:border-forensic-muted'
               }`}
             >
                {/* Background Number */}
                <span className="absolute -left-1 -bottom-4 text-[64px] font-thin text-white opacity-[0.03] pointer-events-none select-none">
                  0{i + 1}
                </span>

                <div className="relative z-10">
                   <div className="flex items-start justify-between mb-4">
                      <h4 className="text-base font-semibold text-white tracking-tight">{scenario.title}</h4>
                      <ChevronRight className={`w-4 h-4 text-forensic-muted transition-transform ${selectedScenarioId === scenario.id ? 'translate-x-1 text-forensic-accent' : 'group-hover:translate-x-1'}`} />
                   </div>

                   <div className="flex items-center justify-between">
                      <div className="flex-1 mr-4">
                         <div className="h-1 w-full bg-black/40 rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${scenario.confidence * 100}%` }}
                              className="h-full bg-gradient-to-r from-forensic-accent to-forensic-alert"
                            />
                         </div>
                      </div>
                      <span className="text-[13px] font-mono text-forensic-muted">
                        {Math.round(scenario.confidence * 100)}%
                      </span>
                   </div>
                </div>
             </motion.div>
           ))}
        </div>

        {/* Right Panel: Detail View */}
        <div className="lg:col-span-7">
           <AnimatePresence mode="wait">
             {activeScenario && (
               <motion.div 
                 key={activeScenario.id}
                 initial={{ opacity: 0, x: 20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: -20 }}
                 className="h-full bg-[#111113] border border-[#1f1f23] rounded-lg p-10 flex flex-col"
               >
                  <div className="flex flex-col mb-10">
                     <span className="text-[10px] font-mono text-forensic-accent uppercase tracking-[0.2em] mb-2">SCENARIO · POSTERIOR {Math.round(activeScenario.confidence * 100)}%</span>
                     <h3 className="text-2xl font-light text-white mb-4 tracking-tight">{activeScenario.title}</h3>
                     <p className="text-[13px] text-forensic-muted leading-relaxed font-light">{activeScenario.narrative}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-10 mb-12 flex-1">
                     <div className="space-y-4">
                        <div className="flex items-center space-x-3 pb-3 border-b border-[#1f1f23]">
                           <Cpu className="w-3.5 h-3.5 text-forensic-accent" />
                           <span className="text-[10px] font-mono text-forensic-text uppercase tracking-widest">AI Reasoning</span>
                        </div>
                        <ul className="space-y-3">
                           {activeScenario.ai_reasoning?.map((point, i) => (
                             <li key={i} className="text-[12px] text-forensic-muted flex items-start">
                                <div className="w-1 h-1 rounded-full bg-forensic-accent/40 mt-1.5 mr-3 shrink-0" />
                                {point}
                             </li>
                           ))}
                        </ul>
                     </div>

                     <div className="space-y-4">
                        <div className="flex items-center space-x-3 pb-3 border-b border-[#1f1f23]">
                           <ShieldAlert className="w-3.5 h-3.5 text-forensic-accent" />
                           <span className="text-[10px] font-mono text-forensic-text uppercase tracking-widest">Forensic Indicators</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                           {activeScenario.forensic_indicators?.map((tag, i) => (
                             <span key={i} className="px-2.5 py-1 rounded bg-black/40 border border-forensic-border text-[9px] font-mono text-forensic-text uppercase tracking-tighter">
                               {tag}
                             </span>
                           ))}
                        </div>
                     </div>
                  </div>

                  <div className="grid grid-cols-2 gap-10 border-t border-[#1f1f23] pt-8">
                     <div>
                        <span className="text-[9px] font-mono text-forensic-muted uppercase tracking-widest block mb-4">Supporting Evidence</span>
                        <div className="flex flex-wrap gap-2">
                           {activeScenario.supporting_evidence?.map((id, i) => (
                             <button key={i} className="flex items-center space-x-2 px-2.5 py-1 rounded bg-forensic-accent/5 border border-forensic-accent/20 hover:border-forensic-accent/50 transition-colors">
                                <FileText className="w-2.5 h-2.5 text-forensic-accent" />
                                <span className="text-[9px] font-mono text-forensic-accent uppercase">EV-{id.slice(-6).toUpperCase()}</span>
                             </button>
                           ))}
                        </div>
                     </div>

                     <div>
                        <span className="text-[9px] font-mono text-forensic-muted uppercase tracking-widest block mb-4">Contradiction References</span>
                        <div className="flex flex-wrap gap-2">
                           {activeScenario.conflict_points?.map((ref, i) => (
                             <button key={i} className="text-[9px] font-mono text-forensic-alert uppercase tracking-tighter hover:underline decoration-forensic-alert/50 underline-offset-4">
                               {ref}
                             </button>
                           ))}
                        </div>
                     </div>
                  </div>
               </motion.div>
             )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
