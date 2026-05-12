'use client';

import { useState, useRef, useEffect } from 'react';
import { Send, Bot, X, Trash2, Terminal, ShieldCheck, Clock, FileText } from 'lucide-react';
import api from '@/lib/api';
import { motion, AnimatePresence } from 'framer-motion';
import { useInvestigationStore } from '@/store/investigation';

export default function InvestigativeAssistant() {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { assistantContext, setActiveEvidence, setSelectedScenario, setFocusedTimelineEvent } = useInvestigationStore();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleQuery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || loading) return;

    const userMsg = { role: 'user', content: query };
    setMessages(prev => [...prev, userMsg]);
    setQuery('');
    setLoading(true);

    try {
      const response = await api.post('/chatbot/query', { 
        query,
        context: assistantContext
      });

      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: response.data.answer, 
        citations: response.data.citations 
      }]);
    } catch (error) {
      console.error('Chat failed', error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Forensic retrieval error. Ensure core services are online.' }]);
    } finally {
      setLoading(false);
    }
  };

  const renderContent = (content: string) => {
    // Basic regex for anchors [EV-XXXX], [C-XXXX], [T:HH:MM]
    // In a real app, I'd use a more robust parser for these interactive spans
    return content.split(/(\[EV-[A-Z0-9]+\]|\[C-[A-Z0-9]+\]|\[T:\d{2}:\d{2}\])/g).map((part, i) => {
      if (part.startsWith('[EV-')) {
        return <button key={i} onClick={() => setActiveEvidence(part.slice(4, -1))} className="text-forensic-accent hover:underline font-mono">{part}</button>;
      }
      if (part.startsWith('[C-')) {
        return <button key={i} className="text-forensic-alert hover:underline font-mono">{part}</button>;
      }
      if (part.startsWith('[T:')) {
        return <button key={i} className="text-forensic-accent hover:underline font-mono">{part}</button>;
      }
      return part;
    });
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.1, backgroundColor: '#d94839' }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-forensic-alert shadow-[0_0_30px_rgba(192,57,43,0.4)] flex items-center justify-center text-white z-[400] group"
      >
        <Bot className="w-7 h-7 group-hover:rotate-12 transition-transform" />
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-forensic-bg rounded-full p-0.5">
           <div className="w-full h-full bg-forensic-accent rounded-full animate-pulse shadow-[0_0_8px_var(--accent-amber)]" />
        </div>
      </motion.button>

      {/* Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-[360px] bg-forensic-surface border-l border-forensic-border z-[500] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-forensic-border bg-black/20 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded bg-forensic-accent/10 border border-forensic-accent/20">
                  <Terminal className="w-4 h-4 text-forensic-accent" />
                </div>
                <div>
                   <h3 className="text-xs font-bold text-white uppercase tracking-wider">Investigative Assistant</h3>
                   <p className="text-[9px] font-mono text-forensic-muted uppercase tracking-tighter">Memory Corpus: CT-2418-A</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-1.5 text-forensic-muted hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Context Indicators */}
            <div className="px-6 py-3 border-b border-forensic-border bg-black/10 flex items-center space-x-4">
               <div className="flex items-center space-x-1.5">
                  <div className={`w-1.5 h-1.5 rounded-full ${assistantContext.evidence ? 'bg-forensic-accent shadow-[0_0_5px_var(--accent-amber)]' : 'bg-forensic-border'}`} />
                  <span className="text-[8px] font-mono text-forensic-muted uppercase">EV</span>
               </div>
               <div className="flex items-center space-x-1.5">
                  <div className={`w-1.5 h-1.5 rounded-full ${assistantContext.timelineEvent ? 'bg-forensic-accent shadow-[0_0_5px_var(--accent-amber)]' : 'bg-forensic-border'}`} />
                  <span className="text-[8px] font-mono text-forensic-muted uppercase">TM</span>
               </div>
               <div className="flex items-center space-x-1.5">
                  <div className={`w-1.5 h-1.5 rounded-full ${assistantContext.contradictions.length > 0 ? 'bg-forensic-alert shadow-[0_0_5px_var(--accent-crimson)]' : 'bg-forensic-border'}`} />
                  <span className="text-[8px] font-mono text-forensic-muted uppercase">CON</span>
               </div>
            </div>

            {/* Messages Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide bg-black/40">
              {messages.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center space-y-4 opacity-20">
                   <Bot className="w-12 h-12 text-forensic-muted" />
                   <p className="text-[10px] font-mono text-forensic-muted uppercase tracking-[0.3em] text-center px-12">
                     Ready for cross-source grounding queries.
                   </p>
                </div>
              )}

              {messages.map((msg, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[90%] p-4 rounded-xl text-[13px] leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-forensic-accent/10 border border-forensic-accent/20 text-white' 
                      : 'bg-forensic-elevated border border-forensic-border text-white/90'
                  }`}>
                    <div className="flex items-center space-x-2 mb-2">
                       {msg.role === 'user' ? <span className="text-[9px] font-mono text-forensic-muted uppercase">Investigator</span> : <span className="text-[9px] font-mono text-forensic-accent uppercase tracking-widest flex items-center"><ShieldCheck className="w-3 h-3 mr-1.5" /> Intelligence Output</span>}
                    </div>
                    <div>{renderContent(msg.content)}</div>
                    
                    {msg.citations && msg.citations.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-white/5 flex flex-wrap gap-1.5">
                        {msg.citations.map((cite: any, j: number) => (
                          <div key={j} className="flex items-center px-2 py-0.5 rounded bg-black/40 border border-forensic-border text-[9px] font-mono text-forensic-accent">
                            {cite.id.substring(0, 8)}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
              
              {loading && (
                <div className="flex justify-start">
                   <div className="bg-forensic-elevated border border-forensic-border p-4 rounded-xl flex items-center space-x-3">
                      <div className="flex space-x-1">
                         <div className="w-1.5 h-1.5 bg-forensic-accent rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                         <div className="w-1.5 h-1.5 bg-forensic-accent rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                         <div className="w-1.5 h-1.5 bg-forensic-accent rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                      <span className="text-[10px] font-mono text-forensic-muted uppercase tracking-widest">Generating Inference...</span>
                   </div>
                </div>
              )}
            </div>

            {/* Input Footer */}
            <div className="p-6 border-t border-forensic-border bg-black/60">
              <form onSubmit={handleQuery} className="relative">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="EXAMINE MEMORY CORPUS..."
                  className="w-full bg-forensic-bg border border-forensic-border rounded-lg pl-5 pr-14 py-4 text-[12px] font-mono placeholder:text-forensic-muted focus:outline-none focus:border-forensic-accent/50 transition-all text-white"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 text-forensic-muted hover:text-forensic-accent transition-colors disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
