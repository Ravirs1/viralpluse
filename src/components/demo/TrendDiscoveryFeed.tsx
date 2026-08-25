import React, { useState } from 'react';
import { NicheCategory, VelocityFilter, VideoTrendItem } from '../../types';
import { 
  Filter, 
  Flame, 
  Sparkles, 
  Copy, 
  Search, 
  ArrowRight, 
  Clock, 
  Eye, 
  Users, 
  TrendingUp, 
  Share2, 
  Check, 
  Play, 
  SlidersHorizontal,
  Youtube,
  Instagram
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TrendDiscoveryFeedProps {
  items: VideoTrendItem[];
  selectedItem: VideoTrendItem;
  onSelectItem: (item: VideoTrendItem) => void;
  onDeepDiveClick: (item: VideoTrendItem) => void;
  onCopyHook: (hookText: string) => void;
}

export const TrendDiscoveryFeed: React.FC<TrendDiscoveryFeedProps> = ({
  items,
  selectedItem,
  onSelectItem,
  onDeepDiveClick,
  onCopyHook,
}) => {
  const [activeNiche, setActiveNiche] = useState<NicheCategory | 'All'>('Personal Finance');
  const [underdogOnly, setUnderdogOnly] = useState<boolean>(true);
  const [activeVelocity, setActiveVelocity] = useState<VelocityFilter>('Last 24h');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const niches: (NicheCategory | 'All')[] = ['All', 'Personal Finance', 'Tech & AI', 'Fitness', 'Cooking'];
  const velocities: VelocityFilter[] = ['Last 24h', 'Last 72h', 'Past 7d'];

  // Filter items
  const filteredItems = items.filter((item) => {
    if (activeNiche !== 'All' && item.niche !== activeNiche) return false;
    if (underdogOnly && !item.isUnderdog) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchHook = item.hookText.toLowerCase().includes(q);
      const matchCreator = item.creatorHandle.toLowerCase().includes(q) || item.creatorName.toLowerCase().includes(q);
      if (!matchTitle && !matchHook && !matchCreator) return false;
    }
    return true;
  });

  const handleCopy = (id: string, text: string) => {
    onCopyHook(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div id="trend-discovery-feed-container" className="p-4 sm:p-6 space-y-6">
      
      {/* Feed Top Control Bar */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 text-xs font-bold rounded bg-indigo-100 text-indigo-800 border border-indigo-200">
              LIVE INDEX
            </span>
            <h3 className="text-lg font-bold font-display text-slate-900">
              Underdog Trend Radar (FYP Outliers)
            </h3>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            Real-time feed indexing Shorts & Reels with disproportionate view-to-subscriber ratios.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="feed-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search keywords, hooks, or @handles..."
            className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-2xs"
          />
        </div>
      </div>

      {/* Grid: Left Filter Rail + Right Video Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Filter Rail */}
        <div className="lg:col-span-4 bg-slate-50 border border-slate-200 rounded-xl p-4 sm:p-5 space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold font-mono uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-600" />
              <span>Filter Controls</span>
            </span>
            <span className="text-[11px] font-medium text-slate-500">{filteredItems.length} Outliers Found</span>
          </div>

          {/* Underdog Mode Toggle Switch */}
          <div className="p-3.5 rounded-xl bg-white border border-indigo-200 shadow-2xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-amber-50 text-amber-600 border border-amber-200">
                  <Flame className="w-4 h-4" />
                </div>
                <div>
                  <label htmlFor="underdog-toggle" className="text-xs font-bold text-slate-900 cursor-pointer flex items-center gap-1">
                    Underdog Mode
                    <span className="text-[10px] text-emerald-700 font-mono font-medium">(&lt;10k Subs)</span>
                  </label>
                  <p className="text-[10px] text-slate-500">Isolate channels with pure organic virality</p>
                </div>
              </div>

              {/* Toggle switch control */}
              <button
                id="underdog-toggle"
                role="switch"
                aria-checked={underdogOnly}
                onClick={() => setUnderdogOnly(!underdogOnly)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                  underdogOnly ? 'bg-indigo-600' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-200 ease-in-out ${
                    underdogOnly ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Niche Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700">Content Niche</label>
            <div className="grid grid-cols-2 gap-1.5">
              {niches.map((niche) => (
                <button
                  key={niche}
                  onClick={() => setActiveNiche(niche)}
                  className={`cursor-pointer px-3 py-2 text-xs font-semibold rounded-lg text-left transition-all flex items-center justify-between ${
                    activeNiche === niche
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'bg-white text-slate-700 hover:text-slate-900 hover:bg-slate-100 border border-slate-200'
                  }`}
                >
                  <span className="truncate">{niche}</span>
                  {activeNiche === niche && <Check className="w-3.5 h-3.5 shrink-0 ml-1" />}
                </button>
              ))}
            </div>
          </div>

          {/* Velocity Pills */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-indigo-600" />
              <span>Velocity Horizon</span>
            </label>
            <div className="flex gap-1.5 bg-white p-1 rounded-lg border border-slate-200 shadow-2xs">
              {velocities.map((vel) => (
                <button
                  key={vel}
                  onClick={() => setActiveVelocity(vel)}
                  className={`cursor-pointer flex-1 py-1.5 text-[11px] font-semibold rounded-md transition-all ${
                    activeVelocity === vel
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {vel}
                </button>
              ))}
            </div>
          </div>

          {/* Algorithm Info box */}
          <div className="p-3 rounded-lg bg-indigo-50 border border-indigo-200 text-[11px] text-slate-700 space-y-1">
            <div className="flex items-center gap-1 text-indigo-800 font-bold">
              <Sparkles className="w-3 h-3 text-indigo-600" />
              <span>ViralPulse Outlier Scoring</span>
            </div>
            <p className="text-slate-600 leading-normal">
              Score = (Total Views / Channel Subscribers) × Retention Velocity. An 18x+ score indicates viral content merit without prior audience bias.
            </p>
          </div>
        </div>

        {/* Right Video Cards Grid */}
        <div className="lg:col-span-8 space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.length === 0 ? (
              <div className="p-12 text-center bg-slate-50 rounded-xl border border-dashed border-slate-300">
                <Filter className="w-8 h-8 text-slate-400 mx-auto mb-3" />
                <p className="text-sm font-bold text-slate-800">No outliers match your exact filter criteria.</p>
                <p className="text-xs text-slate-500 mt-1">Try switching to "All" niches or disabling Underdog Mode.</p>
                <button
                  onClick={() => {
                    setActiveNiche('All');
                    setUnderdogOnly(false);
                    setSearchQuery('');
                  }}
                  className="mt-4 px-3.5 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold shadow-xs"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              filteredItems.map((item) => {
                const isSelected = selectedItem.id === item.id;
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                      isSelected
                        ? 'bg-indigo-50/40 border-indigo-500 shadow-md shadow-indigo-100 ring-2 ring-indigo-400/50'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="p-4 sm:p-5">
                      
                      {/* Card Header: Badges & Outlier Score */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="flex items-center gap-2">
                          <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            item.signalBadge === 'Early Signal (<24h)'
                              ? 'bg-emerald-50 border border-emerald-300 text-emerald-800'
                              : item.signalBadge === 'Peak Viral'
                              ? 'bg-amber-50 border border-amber-300 text-amber-800'
                              : 'bg-indigo-50 border border-indigo-300 text-indigo-800'
                          }`}>
                            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                            {item.signalBadge}
                          </span>

                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                            {item.platform === 'YouTube Shorts' ? (
                              <Youtube className="w-3 h-3 text-rose-600" />
                            ) : (
                              <Instagram className="w-3 h-3 text-pink-600" />
                            )}
                            {item.platform}
                          </span>

                          <span className="text-[11px] text-slate-500 font-mono">
                            {item.postedTimeAgo}
                          </span>
                        </div>

                        {/* Outlier Metric Pill */}
                        <div className="flex items-center gap-1.5 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-200 text-emerald-800 font-mono text-xs font-bold shadow-2xs">
                          <Flame className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{item.outlierScore}x Outlier Score</span>
                        </div>
                      </div>

                      {/* Video Title & Creator Details */}
                      <div className="mb-3">
                        <h4 className="text-base font-bold text-slate-900 font-display leading-snug">
                          {item.title}
                        </h4>
                        <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-slate-500 font-mono">
                          <span className="text-slate-800 font-semibold">{item.creatorHandle} ({item.creatorName})</span>
                          <span className="flex items-center gap-1 text-slate-600">
                            <Users className="w-3.5 h-3.5 text-slate-400" />
                            <strong className="text-slate-800">{item.followers.toLocaleString()}</strong> subs
                          </span>
                          <span className="flex items-center gap-1 text-slate-600">
                            <Eye className="w-3.5 h-3.5 text-slate-400" />
                            <strong className="text-emerald-700">{item.views.toLocaleString()}</strong> views
                          </span>
                          <span className="text-slate-600">
                            Retention: <strong className="text-indigo-700">{item.retentionRate}%</strong>
                          </span>
                        </div>
                      </div>

                      {/* Spoken Hook Preview Quote Box */}
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5 mb-4">
                        <div className="flex items-center justify-between text-[11px] text-indigo-700 font-mono font-bold">
                          <span className="flex items-center gap-1">
                            <Play className="w-3 h-3 text-indigo-600" />
                            <span>Spoken Hook (0:00 - 0:03)</span>
                          </span>
                          <span className="px-1.5 py-0.5 rounded bg-indigo-100 border border-indigo-200 text-indigo-800 text-[10px] font-bold">
                            {item.hookType}
                          </span>
                        </div>
                        <p className="text-slate-800 italic font-serif leading-relaxed text-[13px]">
                          "{item.hookText}"
                        </p>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100">
                        <button
                          id={`copy-hook-btn-${item.id}`}
                          onClick={() => handleCopy(item.id, item.hookText)}
                          className="w-full sm:w-auto cursor-pointer inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 transition-colors border border-slate-200 shadow-2xs"
                        >
                          {copiedId === item.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              <span className="text-emerald-700 font-bold">Hook Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-slate-500" />
                              <span>Copy Hook</span>
                            </>
                          )}
                        </button>

                        <button
                          id={`deep-dive-btn-${item.id}`}
                          onClick={() => onDeepDiveClick(item)}
                          className="w-full sm:w-auto cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-xs font-bold text-white shadow-sm shadow-indigo-600/30 transition-all border border-indigo-500/20"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-indigo-100" />
                          <span>Deep Dive & Remix Script (Page 3)</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
};
