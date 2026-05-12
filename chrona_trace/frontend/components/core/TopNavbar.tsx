'use client';

import { useInvestigationStore } from '@/store/investigation';
import { Bell, Search, User, LogOut, ChevronDown, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TopNavbar() {
  const { activeCase, processingPipeline } = useInvestigationStore();

  return (
    <nav className="h-14 bg-[#0d0d0f] border-b border-[#1f1f23] flex items-center justify-between px-8 sticky top-0 z-[100]">
      {/* Left: Logo */}
      <div className="flex items-center space-x-3">
        <div className="relative">
           <div className="w-4 h-4 rounded-full bg-forensic-alert shadow-[0_0_10px_rgba(192,57,43,0.5)]" />
           <motion.div 
             animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
             transition={{ repeat: Infinity, duration: 2 }}
             className="absolute inset-0 rounded-full border border-forensic-alert"
           />
        </div>
        <span className="text-sm font-bold tracking-[0.2em] text-forensic-text uppercase">CHRONATRACE</span>
      </div>

      {/* Center-Left: Case Selector */}
      <div className="flex items-center space-x-6 ml-12">
         <div className="flex items-center space-x-3 bg-forensic-surface px-4 py-1.5 rounded-full border border-forensic-border hover:border-forensic-muted transition-all cursor-pointer group">
            <span className="text-[11px] font-mono text-forensic-accent">{activeCase?.id}</span>
            <div className="w-1 h-1 rounded-full bg-forensic-muted" />
            <span className="text-xs font-light text-forensic-text">{activeCase?.name}</span>
            <ChevronDown className="w-3 h-3 text-forensic-muted group-hover:text-forensic-text transition-colors" />
         </div>
         <button className="p-1.5 rounded-full bg-forensic-surface border border-forensic-border hover:border-forensic-accent transition-colors">
            <Plus className="w-3 h-3 text-forensic-accent" />
         </button>
      </div>

      {/* Center: Location/Date */}
      <div className="flex items-center space-x-3 text-[10px] font-mono text-forensic-muted uppercase tracking-widest">
         <span>{activeCase?.location}</span>
         <div className="w-1 h-1 rounded-full bg-forensic-border" />
         <span>{activeCase?.date}</span>
      </div>

      {/* Right: Controls */}
      <div className="flex items-center space-x-6">
         <div className="flex items-center space-x-4 border-r border-forensic-border pr-6">
            <Search className="w-4 h-4 text-forensic-muted hover:text-forensic-text cursor-pointer transition-colors" />
            <div className="relative">
               <Bell className="w-4 h-4 text-forensic-muted hover:text-forensic-text cursor-pointer transition-colors" />
               <div className="absolute top-0 right-0 w-1.5 h-1.5 bg-forensic-alert rounded-full border border-forensic-bg" />
            </div>
         </div>
         
         <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="flex flex-col items-end">
               <div className="flex items-center space-x-2">
                  <motion.div 
                    animate={{ opacity: [1, 0.4, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-1.5 h-1.5 rounded-full bg-forensic-alert"
                  />
                  <span className="text-[9px] font-mono text-forensic-alert uppercase tracking-widest">LIVE</span>
                  <span className="text-xs text-forensic-text font-medium">Agent K. Solis</span>
               </div>
               <span className="text-[9px] font-mono text-forensic-accent uppercase tracking-tighter">Tier-1 Investigator</span>
            </div>
            <div className="w-8 h-8 rounded-lg bg-forensic-surface border border-forensic-border flex items-center justify-center group-hover:border-forensic-accent transition-all overflow-hidden relative">
               <User className="w-5 h-5 text-forensic-muted" />
               <div className="absolute inset-0 bg-forensic-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
         </div>

         <button className="flex items-center space-x-2 text-[10px] font-mono text-forensic-alert hover:brightness-125 transition-all pl-2 uppercase tracking-[0.2em]">
            <LogOut className="w-3.5 h-3.5" />
            <span>EXIT</span>
         </button>
      </div>
    </nav>
  );
}
