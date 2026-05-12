'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TopNavbar from '@/components/core/TopNavbar';
import LeftSidebar from '@/components/core/LeftSidebar';
import CaseHeader from '@/components/intelligence/CaseHeader';
import ModuleCards from '@/components/intelligence/ModuleCards';
import ScenarioHero from '@/components/intelligence/ScenarioHero';
import TimelineView from '@/components/timeline/TimelineView';
import InvestigationGraph from '@/components/graph/InvestigationGraph';
import ContradictionPanel from '@/components/intelligence/ContradictionPanel';
import InvestigativeAssistant from '@/components/intelligence/InvestigativeAssistant';
import InvestigativeHUD from '@/components/intelligence/InvestigativeHUD';
import CriticalObservationsModal from '@/components/modals/CriticalObservationsModal';
import { useInvestigationStore } from '@/store/investigation';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'intelligence' | 'timeline' | 'graph' | 'contradictions'>('intelligence');
  const [isObservationsOpen, setIsObservationsOpen] = useState(false);
  const { processingPipeline } = useInvestigationStore();

  return (
    <div className="flex flex-col h-screen bg-forensic-bg overflow-hidden text-forensic-text">
      {/* Top HUD */}
      <TopNavbar />
      
      {/* Investigative Pipeline HUD */}
      <InvestigativeHUD />

      <div className="flex flex-1 overflow-hidden relative">
        {/* Left Sidebar */}
        <LeftSidebar />

        {/* Center Intelligence Space */}
        <main className="flex-1 ml-[280px] overflow-y-auto custom-scrollbar p-10 pb-32">
          {activeTab === 'intelligence' && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-[1400px] mx-auto"
            >
              <CaseHeader />
              <ModuleCards onOpenObservations={() => setIsObservationsOpen(true)} />
              <ScenarioHero />
            </motion.div>
          )}

          {activeTab === 'timeline' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full"
            >
              <TimelineView />
            </motion.div>
          )}

          {activeTab === 'graph' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full"
            >
              <InvestigationGraph />
            </motion.div>
          )}

          {activeTab === 'contradictions' && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="h-full"
            >
              <ContradictionPanel />
            </motion.div>
          )}
        </main>

        {/* Tab Navigation (Floating) */}
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 bg-forensic-surface border border-forensic-border rounded-full px-2 py-2 flex items-center space-x-1 shadow-2xl">
          {[
            { id: 'intelligence', label: 'Intelligence Space' },
            { id: 'timeline', label: 'Timeline View' },
            { id: 'graph', label: 'Topology Map' },
            { id: 'contradictions', label: 'Conflict Engine' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-2 rounded-full text-[10px] font-mono uppercase tracking-widest transition-all ${
                activeTab === tab.id 
                  ? 'bg-forensic-accent text-black font-bold shadow-[0_0_15px_rgba(212,160,23,0.4)]' 
                  : 'text-forensic-muted hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Right Assistant Panel (Floating Toggle) */}
        <InvestigativeAssistant />
      </div>

      {/* Modals */}
      <CriticalObservationsModal 
        isOpen={isObservationsOpen} 
        onClose={() => setIsObservationsOpen(false)} 
      />

      {/* Global Background Scanline Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02] z-[1000] overflow-hidden">
         <div className="scanline" />
      </div>
    </div>
  );
}
