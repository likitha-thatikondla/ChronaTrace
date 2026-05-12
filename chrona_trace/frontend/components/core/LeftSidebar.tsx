'use client';

import { useState } from 'react';
import { useInvestigationStore } from '@/store/investigation';
import { 
  Upload, FileText, File, Image as ImageIcon, Database, FileJson, 
  Share2, ChevronRight, Activity, CheckCircle2, Loader2 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '@/lib/api';

export default function LeftSidebar() {
  const { evidenceList, fetchEvidence, runCoreAudit, processingPipeline, setActiveEvidence, activeEvidenceId } = useInvestigationStore();
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (file: File) => {
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('case_id', 'default_case');

    try {
      await api.post('/evidence/upload', formData);
      await fetchEvidence();
      await runCoreAudit();
    } catch (e) {
      console.error('Upload failed', e);
    } finally {
      setUploading(false);
    }
  };

  return (
    <aside className="w-[280px] h-full bg-[#111113] border-r border-[#1f1f23] flex flex-col p-6 fixed left-0 overflow-y-auto custom-scrollbar">
      {/* Header */}
      <div className="mb-8">
        <h4 className="text-[10px] font-mono text-forensic-mono uppercase tracking-[0.2em] mb-1">Forensic Evidence</h4>
        <h3 className="text-sm font-semibold text-forensic-text">Ingestion Pipeline</h3>
      </div>

      {/* Upload Zone */}
      <div className="relative group mb-8">
        <input 
          type="file" 
          className="absolute inset-0 opacity-0 cursor-pointer z-10" 
          onChange={(e) => e.target.files && handleUpload(e.target.files[0])}
          disabled={processingPipeline.isProcessing}
        />
        <div className={`p-6 border-2 border-dashed rounded-lg flex flex-col items-center justify-center transition-all ${
          processingPipeline.isProcessing 
            ? 'border-forensic-border opacity-50 bg-black/20' 
            : 'border-forensic-border hover:border-forensic-accent bg-black/40 group-hover:bg-forensic-accent/5'
        }`}>
           <Upload className={`w-6 h-6 mb-3 transition-colors ${processingPipeline.isProcessing ? 'text-forensic-muted' : 'text-forensic-muted group-hover:text-forensic-accent'}`} />
           <p className="text-[11px] font-medium text-forensic-text mb-1 uppercase tracking-wider">Upload Evidence</p>
           <p className="text-[8px] font-mono text-forensic-muted uppercase text-center">CCTV · PDF · DOC · IMG · CSV · JSON</p>
        </div>
      </div>

      {/* Type Filters/Shortcuts */}
      <div className="grid grid-cols-5 gap-2 mb-10">
         {[FileText, File, ImageIcon, Database, FileJson].map((Icon, i) => (
           <button key={i} className="p-2 rounded bg-black/40 border border-forensic-border hover:border-forensic-accent/50 transition-colors flex items-center justify-center">
              <Icon className="w-3.5 h-3.5 text-forensic-muted" />
           </button>
         ))}
      </div>

      {/* Evidence List */}
      <div className="flex-1 space-y-3">
        <div className="flex items-center justify-between mb-2">
           <span className="text-[9px] font-mono text-forensic-mono uppercase tracking-widest">Repository</span>
           <span className="text-[9px] font-mono text-forensic-muted uppercase">{evidenceList.length} Items</span>
        </div>
        
        {evidenceList.map((file) => (
          <motion.div 
            key={file.evidence_id}
            onClick={() => setActiveEvidence(file.evidence_id)}
            className={`p-4 rounded-lg border cursor-pointer transition-all ${
              activeEvidenceId === file.evidence_id 
                ? 'bg-forensic-accent/5 border-forensic-accent/50 ring-1 ring-forensic-accent/20' 
                : 'bg-black/20 border-forensic-border hover:border-forensic-muted'
            }`}
          >
            <div className="flex items-start justify-between mb-2">
               <div className="max-w-[70%]">
                  <p className="text-[13px] font-semibold text-forensic-text truncate">
                    {file.file_metadata.original_filename || 'Unknown File'}
                  </p>
                  <p className="text-[10px] font-mono text-forensic-muted uppercase mt-0.5">
                    {file.ingestion_status === 'processed' ? 'Indexed · embeddings cached' : '→ Processing...'}
                  </p>
               </div>
               <div className={`px-2 py-0.5 rounded-full border text-[9px] font-bold tracking-tighter ${
                 file.ingestion_status === 'processed' ? 'border-forensic-accent/30 text-forensic-accent bg-forensic-accent/5' : 'border-forensic-muted text-forensic-muted'
               }`}>
                 {file.ingestion_status === 'processed' ? 'READY' : '3/6'}
               </div>
            </div>

            {/* Progress Bar */}
            <div className="h-[3px] w-full bg-forensic-border rounded-full overflow-hidden mt-3">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: file.ingestion_status === 'processed' ? '100%' : '50%' }}
                 className="h-full bg-gradient-to-r from-forensic-accent to-forensic-alert"
               />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Action */}
      <div className="mt-8 pt-6 border-t border-[#1f1f23]">
         <button className="w-full p-4 rounded-lg bg-forensic-accent/5 border border-forensic-accent/20 flex items-center justify-between group hover:bg-forensic-accent/10 hover:border-forensic-accent/50 hover:glow-amber transition-all duration-300">
            <div className="flex items-center space-x-3">
               <Share2 className="w-4 h-4 text-forensic-accent group-hover:scale-110 transition-transform" />
               <span className="text-[11px] font-mono text-forensic-accent uppercase tracking-widest">Intelligence Graph</span>
            </div>
            <ChevronRight className="w-3 h-3 text-forensic-accent group-hover:translate-x-1 transition-transform" />
         </button>
      </div>
    </aside>
  );
}
