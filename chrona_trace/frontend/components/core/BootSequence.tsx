'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInvestigationStore } from '@/store/investigation';

export default function BootSequence({ children }: { children: React.ReactNode }) {
  const [booting, setBooting] = useState(true);
  const [lines, setLines] = useState<string[]>([]);
  const { bootSystem } = useInvestigationStore();

  const bootText = [
    '> Initializing Investigative Memory...',
    '> Synchronizing Timeline Events...',
    '> Contradiction Engine Online...',
    '> ChronaTrace Ready.'
  ];

  useEffect(() => {
    const sequence = async () => {
      // Load actual data in background
      await bootSystem();
      
      for (let i = 0; i < bootText.length; i++) {
        await new Promise(r => setTimeout(r, 600));
        setLines(prev => [...prev, bootText[i]]);
      }
      
      await new Promise(r => setTimeout(r, 800));
      setBooting(false);
    };

    sequence();
  }, []);

  return (
    <>
      <AnimatePresence>
        {booting && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed inset-0 z-[1000] bg-forensic-bg flex flex-col items-center justify-center font-mono"
          >
            <div className="w-full max-w-md space-y-2">
               {lines.map((line, i) => (
                 <motion.p 
                   key={i}
                   initial={{ opacity: 0, x: -10 }}
                   animate={{ opacity: 1, x: 0 }}
                   className={i === bootText.length - 1 ? 'text-forensic-accent' : 'text-forensic-muted'}
                 >
                   {line}
                 </motion.p>
               ))}
               <motion.div 
                 animate={{ opacity: [1, 0] }}
                 transition={{ repeat: Infinity, duration: 0.8 }}
                 className="w-2 h-4 bg-forensic-accent inline-block ml-1 mt-2"
               />
            </div>
            
            <div className="absolute bottom-12 text-[10px] text-forensic-muted/20 tracking-[0.5em] uppercase">
               Forensic OS v4.0.2 // Neural Link Active
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: booting ? 0 : 1 }}
        transition={{ duration: 0.5 }}
      >
        {!booting && children}
      </motion.div>
    </>
  );
}
