'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, Activity, ShieldAlert, Cpu, Database, Eye, Search, Layers } from 'lucide-react';
import api from '@/lib/api';
import { useInvestigationStore } from '@/store/investigation';

const PIPELINE_STAGES = [
  { id: 'ingest', label: 'Extracting Evidence Packet', icon: Database, delay: 0 },
  { id: 'ocr', label: 'OCR Neural Processing', icon: Eye, delay: 1000 },
  { id: 'metadata', label: 'Parsing Forensic Metadata', icon: FileText, delay: 2000 },
  { id: 'correlate', label: 'Correlating Timeline Events', icon: Activity, delay: 3500 },
  { id: 'contradict', label: 'Scanning for Logic Violations', icon: ShieldAlert, delay: 5000 },
  { id: 'memory', label: 'Building Investigative Memory', icon: Search, delay: 7000 },
];

export default function UploadZone() {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [currentStage, setCurrentStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const { setEvidenceList, runCoreAudit } = useInvestigationStore();

  const uploadFile = async (file: File) => {
    setUploading(true);
    setCurrentStage(0);
    setProgress(0);
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('case_id', 'default_case');

    // Simulate pipeline stages for visual impact
    const stageInterval = setInterval(() => {
      setCurrentStage(prev => (prev < PIPELINE_STAGES.length - 1 ? prev + 1 : prev));
    }, 1500);

    try {
      const response = await api.post('/evidence/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (p) => {
          if (p.total) setProgress(Math.round((p.loaded * 100) / p.total));
        },
      });

      if (response.data.status === 'uploaded') {
        setTimeout(async () => {
          clearInterval(stageInterval);
          setCurrentStage(PIPELINE_STAGES.length - 1);
          
          const listResponse = await api.get('/evidence/list');
          setEvidenceList(listResponse.data);
          
          // Trigger Unified Core Audit
          await runCoreAudit();
          
          setTimeout(() => setUploading(false), 1000);
        }, 2000);
      }
    } catch (error) {
      console.error('Upload failed', error);
      setUploading(false);
      clearInterval(stageInterval);
    }
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      uploadFile(e.dataTransfer.files[0]);
    }
  }, []);

  return (
    <div className="w-full">
      <motion.div
        className={`relative border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center transition-all duration-300 min-h-[220px] ${
          isDragging 
            ? 'border-forensic-accent bg-forensic-accent/5 shadow-[0_0_40px_rgba(0,229,255,0.1)]' 
            : 'border-forensic-border bg-black/40 hover:border-forensic-border/60'
        }`}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        {!uploading && (
           <input
             type="file"
             className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
             onChange={(e) => e.target.files && uploadFile(e.target.files[0])}
           />
        )}
        
        <AnimatePresence mode="wait">
          {uploading ? (
            <motion.div 
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center space-y-6 w-full"
            >
              <div className="relative">
                <div className="w-16 h-16 rounded-full border-2 border-forensic-accent/20 flex items-center justify-center">
                   <Activity className="w-8 h-8 text-forensic-accent animate-pulse" />
                </div>
                <motion.div 
                  className="absolute inset-0 border-2 border-forensic-accent rounded-full border-t-transparent"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              </div>

              <div className="w-full space-y-4">
                <div className="flex flex-col items-center space-y-1">
                  <motion.p 
                    key={PIPELINE_STAGES[currentStage].id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[10px] font-mono text-forensic-accent uppercase tracking-[0.2em] font-bold"
                  >
                    {PIPELINE_STAGES[currentStage].label}
                  </motion.p>
                  <p className="text-[8px] font-mono text-forensic-muted uppercase">AI PIPELINE STAGE {currentStage + 1}/{PIPELINE_STAGES.length}</p>
                </div>

                <div className="flex justify-center space-x-1">
                  {PIPELINE_STAGES.map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-1 w-6 rounded-full transition-all duration-500 ${
                        i <= currentStage ? 'bg-forensic-accent shadow-[0_0_8px_rgba(0,229,255,0.5)]' : 'bg-forensic-border'
                      }`} 
                    />
                  ))}
                </div>
              </div>
              
              <div className="text-[8px] font-mono text-forensic-muted/40 uppercase tracking-widest">
                DO NOT DISCONNECT STORAGE
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center space-y-4"
            >
              <div className={`p-5 rounded-2xl border transition-all duration-500 ${isDragging ? 'bg-forensic-accent/20 border-forensic-accent shadow-[0_0_30px_rgba(0,229,255,0.2)]' : 'bg-forensic-surface border-forensic-border'}`}>
                <Upload className={`w-8 h-8 transition-colors ${isDragging ? 'text-forensic-accent' : 'text-forensic-muted'}`} />
              </div>
              <div className="text-center space-y-1">
                <p className="text-sm font-mono text-white uppercase tracking-widest">Forensic Data Ingestion</p>
                <p className="text-[9px] font-mono text-forensic-muted uppercase tracking-tighter">Drag and drop evidence for AI analysis</p>
              </div>
              <div className="flex space-x-4 pt-2">
                 <FileText className="w-3 h-3 text-forensic-muted/40" />
                 <Video className="w-3 h-3 text-forensic-muted/40" />
                 <Database className="w-3 h-3 text-forensic-muted/40" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {isDragging && <div className="absolute inset-0 overflow-hidden rounded-xl opacity-20"><div className="scanline" /></div>}
      </motion.div>
    </div>
  );
}
