'use client';

import { useInvestigationStore } from '@/store/investigation';
import { AlertCircle, Share2, ShieldCheck, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

interface ModuleCardProps {
  id: string;
  title: string;
  subtitle: string;
  icon: any;
  metric: string;
  label: string;
  onClick?: () => void;
}

function ModuleCard({ title, subtitle, icon: Icon, metric, label, onClick }: ModuleCardProps) {
  return (
    <motion.div 
      whileHover={{ 
        backgroundColor: 'rgba(26, 26, 30, 0.8)',
        borderColor: 'rgba(192, 57, 43, 0.4)'
      }}
      onClick={onClick}
      className="bg-[#111113] border border-[#1f1f23] rounded-lg p-6 flex items-start justify-between cursor-pointer group transition-all"
    >
      <div className="flex flex-col">
        <div className="flex items-center space-x-3 mb-4">
          <div className="p-2 rounded bg-black/40 border border-[#1f1f23] group-hover:border-forensic-alert/50 transition-colors">
            <Icon className="w-4 h-4 text-forensic-muted group-hover:text-forensic-alert transition-colors" />
          </div>
          <span className="text-[10px] font-mono text-forensic-mono uppercase tracking-[0.15em]">{title}</span>
        </div>
        <h4 className="text-[13px] font-medium text-forensic-text mb-1">{title.split('—')[0]}</h4>
        <p className="text-[11px] text-forensic-muted tracking-tight">{subtitle}</p>
      </div>

      <div className="flex flex-col items-end justify-center h-full">
         <span className="text-2xl font-bold text-forensic-accent group-hover:text-white transition-colors">{metric}</span>
         <span className="text-[10px] font-mono text-forensic-muted uppercase tracking-tighter">{label}</span>
      </div>
    </motion.div>
  );
}

export default function ModuleCards({ onOpenObservations }: { onOpenObservations: () => void }) {
  const { contradictions, evidenceList } = useInvestigationStore();

  const observationsCount = contradictions.filter(c => c.type === 'observation').length;
  const avgReliability = evidenceList.length > 0 
    ? Math.round(evidenceList.reduce((acc, curr) => acc + (curr.file_metadata.confidence || 0.8), 0) / evidenceList.length * 100)
    : 84;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-10">
      <ModuleCard 
        id="MODULE-01"
        title="MODULE 01 — Critical Observations"
        subtitle="Autopsy · Toxicology · Behavioral"
        icon={AlertCircle}
        metric={observationsCount.toString()}
        label="signals"
        onClick={onOpenObservations}
      />
      <ModuleCard 
        id="MODULE-02"
        title="MODULE 02 — Contradiction Engine"
        subtitle="Cross-source temporal analysis"
        icon={Share2}
        metric={contradictions.length.toString()}
        label="conflicts"
      />
      <ModuleCard 
        id="MODULE-03"
        title="MODULE 03 — Evidence Reliability"
        subtitle="Trust weighting & corroboration"
        icon={ShieldCheck}
        metric={`avg ${avgReliability}%`}
        label="corroboration"
      />
    </div>
  );
}
