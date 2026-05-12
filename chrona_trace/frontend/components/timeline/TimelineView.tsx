'use client';

import { useInvestigationStore, TimelineEvent } from '@/store/investigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, AlertCircle, Video, Phone, MapPin, Tag, ShieldAlert, Activity, ChevronRight } from 'lucide-react';
import { useState, useRef, useMemo } from 'react';

const LANES = ['GPS', 'PHONE', 'CCTV', 'METADATA', 'AUTOPSY', 'WITNESS'] as const;
type Lane = typeof LANES[number];

const LANE_ICONS: Record<Lane, any> = {
  GPS: MapPin,
  PHONE: Phone,
  CCTV: Video,
  METADATA: Tag,
  AUTOPSY: ShieldAlert,
  WITNESS: Activity
};

const LANE_COLORS: Record<Lane, string> = {
  GPS: '#00e5ff',
  PHONE: '#d4a017',
  CCTV: '#c0392b',
  METADATA: '#a0a0a0',
  AUTOPSY: '#ff0055',
  WITNESS: '#00ffaa'
};

export default function TimelineView() {
  const { timelineEvents, runCoreAudit, processingPipeline, focusedTimelineEventId, setFocusedTimelineEvent } = useInvestigationStore();
  const [zoom, setZoom] = useState(1);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Group events by lane for rendering
  const laneData = useMemo(() => {
    const grouped: Record<Lane, TimelineEvent[]> = {
      GPS: [], PHONE: [], CCTV: [], METADATA: [], AUTOPSY: [], WITNESS: []
    };
    timelineEvents.forEach(event => {
      if (grouped[event.lane]) grouped[event.lane].push(event);
    });
    return grouped;
  }, [timelineEvents]);

  // Generate time scale (simple 24h for MVP, can be refined to case range)
  const hours = Array.from({ length: 24 }, (_, i) => i);

  return (
    <div className="flex flex-col h-full space-y-6">
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-2xl font-light text-white mb-1 tracking-tight">Chronological Reconstruction</h2>
           <p className="text-[13px] text-forensic-muted font-light">Multi-source events organized by lane · hover for detail</p>
        </div>

        <div className="flex items-center space-x-8">
           {/* Legend */}
           <div className="flex items-center space-x-4">
              {LANES.map(lane => (
                <div key={lane} className="flex items-center space-x-2">
                   <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: LANE_COLORS[lane] }} />
                   <span className="text-[9px] font-mono text-forensic-muted uppercase tracking-tighter">{lane}</span>
                </div>
              ))}
           </div>

           {/* Zoom Controls */}
           <div className="flex items-center bg-[#111113] border border-[#1f1f23] rounded-lg p-1 space-x-1">
              {[1, 1.4, 2, 3].map(z => (
                <button 
                  key={z} 
                  onClick={() => setZoom(z)}
                  className={`px-3 py-1 text-[10px] font-mono transition-all rounded ${
                    zoom === z 
                      ? 'bg-forensic-accent text-black font-bold shadow-[0_0_10px_rgba(212,160,23,0.3)]' 
                      : 'text-forensic-muted hover:text-white'
                  }`}
                >
                  {z}x
                </button>
              ))}
           </div>

           <button 
             onClick={() => runCoreAudit()}
             disabled={processingPipeline.isProcessing}
             className="px-6 py-2 bg-forensic-alert/10 border border-forensic-alert/30 rounded-lg text-[10px] font-mono text-forensic-alert uppercase tracking-widest hover:bg-forensic-alert/20 transition-all disabled:opacity-50"
           >
             {processingPipeline.isProcessing ? 'Reconstructing...' : 'Rebuild Timeline'}
           </button>
        </div>
      </div>

      {/* Timeline Grid Container */}
      <div className="flex-1 bg-[#111113] border border-[#1f1f23] rounded-lg overflow-hidden flex flex-col relative">
         
         {/* Time Ruler */}
         <div className="h-10 border-b border-[#1f1f23] bg-black/20 flex relative">
            <div className="w-24 shrink-0 border-r border-[#1f1f23]" />
            <div className="flex-1 overflow-x-auto custom-scrollbar-hidden" ref={scrollRef}>
               <div className="relative h-full" style={{ width: `${2400 * zoom}px` }}>
                  {hours.map(h => (
                    <div key={h} className="absolute top-0 bottom-0 border-l border-[#1f1f23]/20 text-[10px] font-mono text-forensic-muted pl-2 pt-2" style={{ left: `${h * 100 * zoom}px` }}>
                       {h.toString().padStart(2, '0')}:00
                    </div>
                  ))}
               </div>
            </div>
         </div>

         {/* Lanes Container */}
         <div className="flex-1 overflow-y-auto custom-scrollbar overflow-x-hidden relative">
            {LANES.map(lane => (
              <div key={lane} className="flex min-h-[80px] border-b border-[#1f1f23]/50 relative group">
                 {/* Lane Label */}
                 <div className="w-24 shrink-0 bg-black/10 border-r border-[#1f1f23] flex items-center justify-center p-4 relative overflow-hidden">
                    <div className="flex flex-col items-center space-y-2 opacity-60 group-hover:opacity-100 transition-opacity">
                       <div className="relative">
                          {(() => { const Icon = LANE_ICONS[lane]; return <Icon className="w-4 h-4" style={{ color: LANE_COLORS[lane] }} />; })()}
                          <div className="absolute -top-1 -right-1 w-1.5 h-1.5 rounded-full border border-forensic-bg" style={{ backgroundColor: LANE_COLORS[lane] }} />
                       </div>
                       <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-forensic-mono text-center rotate-[-90deg] origin-center translate-y-3 whitespace-nowrap">
                          {lane}
                       </span>
                    </div>
                    {/* Background Glow */}
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ background: `radial-gradient(circle at center, ${LANE_COLORS[lane]}, transparent)` }} />
                 </div>

                 {/* Lane Track */}
                 <div className="flex-1 overflow-x-auto custom-scrollbar-hidden bg-black/[0.02] relative" style={{ scrollLeft: scrollRef.current?.scrollLeft }}>
                    <div className="relative h-full" style={{ width: `${2400 * zoom}px` }}>
                       {/* Subtle 5-min Grid */}
                       {Array.from({ length: 24 * 12 }).map((_, i) => (
                         <div key={i} className="absolute top-0 bottom-0 border-l border-[#1f1f23]/05" style={{ left: `${(i * 100/12) * zoom}px` }} />
                       ))}

                       {/* Events */}
                       {laneData[lane].map(event => {
                         const date = new Date(event.timestamp);
                         const pos = (date.getHours() * 100 + (date.getMinutes() / 60) * 100) * zoom;
                         
                         return (
                           <motion.div 
                             key={event.id}
                             layoutId={`event-${event.id}`}
                             onClick={() => setFocusedTimelineEvent(event.id)}
                             className={`absolute top-1/2 -translate-y-1/2 h-8 px-4 rounded-full border transition-all cursor-pointer flex items-center space-x-2 group/event ${
                               event.is_anomaly 
                                 ? 'bg-forensic-alert/10 border-forensic-alert glow-crimson' 
                                 : 'bg-forensic-surface border-forensic-border hover:border-forensic-muted'
                             } ${focusedTimelineEventId === event.id ? 'ring-2 ring-forensic-accent ring-offset-2 ring-offset-forensic-bg z-30' : 'z-20'}`}
                             style={{ left: `${pos}px` }}
                           >
                              {event.is_anomaly && <AlertCircle className="w-3 h-3 text-forensic-alert animate-pulse" />}
                              <span className="text-[10px] font-mono text-white whitespace-nowrap uppercase tracking-tighter">
                                {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                              
                              {/* Hover Detail Tooltip */}
                              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 p-4 bg-forensic-elevated border border-forensic-border rounded-lg shadow-2xl opacity-0 group-hover/event:opacity-100 pointer-events-none transition-all z-50">
                                 <div className="flex items-center justify-between mb-2 pb-2 border-b border-white/5">
                                    <span className="text-[9px] font-mono text-forensic-accent uppercase tracking-widest">{lane} EVENT</span>
                                    <span className="text-[9px] font-mono text-forensic-muted uppercase tracking-tighter">Conf: {Math.round(event.confidence * 100)}%</span>
                                 </div>
                                 <p className="text-[11px] text-white/80 leading-relaxed mb-3 line-clamp-3">
                                    {event.ocr_snippet || event.event_description}
                                 </p>
                                 <div className="flex items-center justify-between text-[9px] font-mono text-forensic-muted">
                                    <span className="truncate max-w-[120px]">REF: {event.source}</span>
                                    <span className="text-forensic-accent">DETAIL ›</span>
                                 </div>
                              </div>
                           </motion.div>
                         );
                       })}
                    </div>
                 </div>
              </div>
            ))}

            {/* Contradiction Markers (Vertical Lines) */}
            <div className="absolute inset-0 pointer-events-none" style={{ left: '96px' }}>
               <div className="relative h-full overflow-x-hidden" style={{ width: `${2400 * zoom}px` }}>
                  {/* Logic markers could be placed here based on timestamp */}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
