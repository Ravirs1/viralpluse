import React, { useState } from 'react';
import { MOCK_TREND_ITEMS } from '../data/mockData';
import { VideoTrendItem } from '../types';
import { TrendDiscoveryFeed } from './demo/TrendDiscoveryFeed';
import { InsightScriptStudio } from './demo/InsightScriptStudio';
import { Layers, Compass, Sparkles, SlidersHorizontal, ArrowRight, Laptop, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface InteractiveDemoProps {
  onCopyHook: (text: string) => void;
  onCopyScript: (text: string) => void;
}

export const InteractiveDemo: React.FC<InteractiveDemoProps> = ({
  onCopyHook,
  onCopyScript,
}) => {
  const [activeTab, setActiveTab] = useState<'feed' | 'studio'>('feed');
  const [selectedVideo, setSelectedVideo] = useState<VideoTrendItem>(MOCK_TREND_ITEMS[0]);

  const handleDeepDive = (item: VideoTrendItem) => {
    setSelectedVideo(item);
    setActiveTab('studio');
  };

  return (
    <section id="interactive-demo" className="py-16 md:py-24 relative">
      {/* Background glow accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-6xl h-96 bg-indigo-100/40 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            <span>Interactive Product Sandbox</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            Test-Drive the 2-Step Viral Discovery Workflow
          </h2>

          <p className="text-sm sm:text-base text-slate-600">
            Switch between the <strong className="text-slate-900">Discovery Feed</strong> (identifying small-creator outliers) and the <strong className="text-slate-900">Script Studio</strong> (1-click audience-audited remixer).
          </p>

          {/* Prominent Tab Switcher */}
          <div className="pt-4 flex justify-center">
            <div className="inline-flex p-1.5 rounded-2xl bg-slate-100 border-2 border-slate-200 shadow-sm max-w-xl w-full">
              <button
                id="demo-tab-page-2-btn"
                onClick={() => setActiveTab('feed')}
                className={`cursor-pointer flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                  activeTab === 'feed'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span className="truncate">Page 2: Trend Discovery Feed</span>
              </button>

              <button
                id="demo-tab-page-3-btn"
                onClick={() => setActiveTab('studio')}
                className={`cursor-pointer flex-1 py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                  activeTab === 'studio'
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                }`}
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                <span className="truncate">Page 3: Insight Audit & Script Studio</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mock Application Container */}
        <div className="rounded-3xl bg-white border border-slate-200 shadow-xl shadow-slate-200/80 overflow-hidden">
          
          {/* Mock Browser Top Chrome Header */}
          <div className="px-4 py-3 bg-slate-100/90 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-slate-300 inline-block" />
                <span className="w-3 h-3 rounded-full bg-slate-300 inline-block" />
                <span className="w-3 h-3 rounded-full bg-slate-300 inline-block" />
              </div>
              <span className="hidden sm:inline-block ml-3 px-3 py-1 rounded-md bg-white border border-slate-200 text-[11px] font-mono text-slate-600 shadow-2xs">
                app.viralpulse.ai/{activeTab === 'feed' ? 'discovery' : `studio/${selectedVideo.id}`}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono text-emerald-700 font-semibold flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                <Activity className="w-3 h-3" />
                <span>Live Mode</span>
              </span>
            </div>
          </div>

          {/* Tab Viewport Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'feed' ? (
              <motion.div
                key="feed-tab"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.2 }}
              >
                <TrendDiscoveryFeed
                  items={MOCK_TREND_ITEMS}
                  selectedItem={selectedVideo}
                  onSelectItem={setSelectedVideo}
                  onDeepDiveClick={handleDeepDive}
                  onCopyHook={onCopyHook}
                />
              </motion.div>
            ) : (
              <motion.div
                key="studio-tab"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
              >
                <InsightScriptStudio
                  item={selectedVideo}
                  onBackToFeed={() => setActiveTab('feed')}
                  onCopyScript={onCopyScript}
                />
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>
    </section>
  );
};
