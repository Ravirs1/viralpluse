import React, { useState, useEffect } from 'react';
import { TargetNiche, VideoTrendItem } from '../../types';
import { 
  Play, 
  Pause, 
  Sparkles, 
  Copy, 
  Check, 
  Music2, 
  TrendingUp, 
  MessageSquare, 
  Flame, 
  Clock, 
  Gauge, 
  FileText, 
  ArrowLeft,
  Share2,
  Video,
  Layers,
  ChevronDown,
  Volume2,
  Zap,
  Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface InsightScriptStudioProps {
  item: VideoTrendItem;
  onBackToFeed: () => void;
  onCopyScript: (scriptText: string) => void;
}

export const InsightScriptStudio: React.FC<InsightScriptStudioProps> = ({
  item,
  onBackToFeed,
  onCopyScript,
}) => {
  const [selectedTargetNiche, setSelectedTargetNiche] = useState<TargetNiche>('Personal Finance');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generationProgress, setGenerationProgress] = useState<number>(100);
  const [displayedScript, setDisplayedScript] = useState<any>(null);
  const [copiedTeleprompter, setCopiedTeleprompter] = useState<boolean>(false);
  const [isPlayingMock, setIsPlayingMock] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'script' | 'teleprompter'>('script');

  const availableNiches: TargetNiche[] = [
    'Personal Finance',
    'SaaS Founder',
    'Real Estate',
    'Fitness Trainer',
    'E-commerce Brand'
  ];

  // Initialize script with default selection
  useEffect(() => {
    if (item.remixedScripts[selectedTargetNiche]) {
      setDisplayedScript(item.remixedScripts[selectedTargetNiche]);
    }
  }, [item, selectedTargetNiche]);

  const handleGenerate = () => {
    setIsGenerating(true);
    setGenerationProgress(0);
    setDisplayedScript(null);

    const interval = setInterval(() => {
      setGenerationProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          setDisplayedScript(item.remixedScripts[selectedTargetNiche]);
          return 100;
        }
        return prev + 25;
      });
    }, 220);
  };

  const getFullFormattedScript = () => {
    if (!displayedScript) return '';
    let text = `[VIRAL HOOK 0:00-0:03]\n`;
    text += `Visual Direction: ${displayedScript.hookVisualCue}\n`;
    text += `Spoken Hook: "${displayedScript.hook}"\n\n`;
    text += `[RETENTION BODY 0:03-0:22]\n`;
    displayedScript.bodySteps.forEach((step: any, idx: number) => {
      text += `Beat ${idx + 1} (${step.timestamp}):\n- Visual Cue: ${step.instruction}\n- Spoken Line: "${step.dialog}"\n\n`;
    });
    text += `[HIGH CONVERSION CTA 0:22-0:30]\n`;
    text += `Spoken CTA: "${displayedScript.cta}"\n`;
    text += `Engagement Note: ${displayedScript.ctaNote}`;
    return text;
  };

  const handleCopy = () => {
    const fullText = getFullFormattedScript();
    onCopyScript(fullText);
    setCopiedTeleprompter(true);
    setTimeout(() => setCopiedTeleprompter(false), 2000);
  };

  return (
    <div id="insight-script-studio-container" className="p-4 sm:p-6 space-y-6">
      
      {/* Studio Header Bar */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToFeed}
            className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-xs font-semibold text-slate-700 border border-slate-300 shadow-2xs transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>&larr; Back to Feed</span>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-xs font-bold rounded bg-emerald-50 text-emerald-800 border border-emerald-300">
                AUDIT & SCRIPT STUDIO
              </span>
              <span className="text-xs text-slate-500 font-mono hidden md:inline">
                ID: {item.id}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Stats Banner */}
        <div className="flex items-center gap-3 text-xs">
          <span className="text-slate-600">
            Outlier Multiplier: <strong className="text-emerald-700 font-mono font-bold">{item.outlierScore}x</strong>
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-slate-600">
            Retention Score: <strong className="text-indigo-700 font-mono font-bold">{item.retentionRate}%</strong>
          </span>
        </div>
      </div>

      {/* Main 2-Column Studio Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Reference Asset (Mock Player, Transcript & Keywords) */}
        <div className="lg:col-span-5 space-y-5">
          
          {/* Mock Video Player Box */}
          <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm">
            <div className="relative aspect-[9/10] bg-slate-900 flex flex-col justify-between p-4 overflow-hidden group">
              
              {/* Top Video Overlay Details */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 rounded bg-black/70 backdrop-blur-md text-[11px] font-mono text-white border border-white/10 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>{item.duration}</span>
                  </span>
                  <span className="px-2 py-1 rounded bg-emerald-950/90 backdrop-blur-md text-[11px] font-mono font-bold text-emerald-300 border border-emerald-500/30">
                    {item.views.toLocaleString()} views
                  </span>
                </div>

                <span className="px-2 py-1 rounded-full bg-indigo-950/90 backdrop-blur-md text-[11px] font-semibold text-indigo-300 border border-indigo-500/30">
                  {item.platform}
                </span>
              </div>

              {/* Center Play Button Interaction */}
              <div className="relative z-10 my-auto text-center space-y-3">
                <button
                  onClick={() => setIsPlayingMock(!isPlayingMock)}
                  className="cursor-pointer w-14 h-14 mx-auto rounded-full bg-indigo-600 hover:bg-indigo-500 text-white flex items-center justify-center shadow-lg shadow-indigo-950/60 transition-transform active:scale-95 border border-indigo-400/40"
                  aria-label="Play reference video preview"
                >
                  {isPlayingMock ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
                </button>
                <p className="text-xs text-slate-200 font-medium drop-shadow-md">
                  {isPlayingMock ? 'Simulating 3-sec retention playback...' : 'Click to preview reference pacing'}
                </p>
              </div>

              {/* Audio Track Tag & Channel Attribution */}
              <div className="relative z-10 space-y-2 bg-gradient-to-t from-black/95 via-black/70 to-transparent p-3 -mx-4 -mb-4 rounded-b-2xl">
                <div className="flex items-center gap-1.5 text-xs text-indigo-300 font-mono">
                  <Music2 className="w-3.5 h-3.5 shrink-0 text-indigo-400" />
                  <span className="truncate">{item.audioTrack}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-slate-200">
                  <span>{item.creatorHandle}</span>
                  <span className="text-slate-400 font-mono text-[11px]">{item.followers.toLocaleString()} subscribers</span>
                </div>
              </div>

              {/* Background gradient graphic */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/40 via-slate-950 to-slate-900" />
              
              {/* Simulated scan lines */}
              <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
            </div>

            {/* Retention Curve Graph Mock */}
            <div className="p-4 border-t border-slate-200 bg-slate-50 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800 flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Audience Retention Curve</span>
                </span>
                <span className="text-emerald-700 font-mono font-bold text-[11px]">+52% Above Platform Avg</span>
              </div>
              
              {/* Visualized retention bar */}
              <div className="relative h-12 bg-white rounded-lg p-1.5 flex items-end gap-1 border border-slate-200">
                <div className="h-[95%] w-[12%] bg-emerald-500 rounded-t relative group">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 hidden group-hover:block bg-slate-900 text-[10px] px-1.5 py-0.5 rounded text-white whitespace-nowrap z-20">
                    0:03 (95% Hook Hold)
                  </div>
                </div>
                <div className="h-[88%] w-[15%] bg-emerald-400 rounded-t" />
                <div className="h-[84%] w-[15%] bg-emerald-400 rounded-t" />
                <div className="h-[82%] w-[15%] bg-indigo-500 rounded-t" />
                <div className="h-[78%] w-[15%] bg-indigo-500 rounded-t" />
                <div className="h-[80%] w-[15%] bg-indigo-400 rounded-t relative group">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 hidden group-hover:block bg-slate-900 text-[10px] px-1.5 py-0.5 rounded text-white whitespace-nowrap z-20">
                    0:24 (Re-hook spike)
                  </div>
                </div>
                <div className="h-[72%] w-[13%] bg-indigo-600 rounded-t" />
              </div>
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0:00 (Hook)</span>
                <span>0:15 (Payload)</span>
                <span>0:30 (Climax)</span>
                <span>0:42 (CTA)</span>
              </div>
            </div>
          </div>

          {/* Timestamped Transcript Preview */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold font-mono uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-indigo-600" />
                <span>Timestamped Transcript</span>
              </span>
              <span className="text-[10px] font-mono text-slate-500 font-semibold">100% Extracted</span>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {item.transcript.map((line, idx) => (
                <div
                  key={idx}
                  className={`p-2.5 rounded-lg text-xs leading-relaxed transition-colors ${
                    line.isHook
                      ? 'bg-indigo-50 border border-indigo-200 text-indigo-950 font-medium'
                      : 'bg-white border border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-mono text-[10px] font-bold text-indigo-700">{line.time}</span>
                    {line.isHook && (
                      <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded bg-indigo-100 text-indigo-800">
                        Viral Hook DNA
                      </span>
                    )}
                  </div>
                  <p className="text-[12px]">{line.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Keyword Tag Cloud */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
            <span className="text-xs font-bold font-mono uppercase tracking-wider text-slate-700">
              Target SEO & Discovery Keywords
            </span>
            <div className="flex flex-wrap gap-2">
              {item.keywords.map((kw, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-2xs"
                >
                  <span>{kw.tag}</span>
                  <span className={`text-[10px] px-1 rounded font-mono ${
                    kw.difficulty === 'Low Difficulty'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-amber-50 text-amber-800 border border-amber-200'
                  }`}>
                    {kw.difficulty}
                  </span>
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Actionable Studio (Audit Card, Comment Gaps & 1-Click Remixer) */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* 3-Second Retention Audit Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-indigo-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="text-xs font-bold font-mono uppercase tracking-wider text-indigo-800 flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-indigo-600" />
                <span>3-Second Retention Audit Breakdown</span>
              </span>
              <span className="text-[11px] font-mono text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded font-bold">
                High Virality Rating (9.4/10)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono font-semibold">Hook Classification</span>
                <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-600" />
                  <span>{item.hookType}</span>
                </p>
                <p className="text-[11px] text-slate-600 leading-normal">
                  Triggers instant cognitive dissonance by challenging established consensus.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono font-semibold">Pacing Speed</span>
                <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Gauge className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{item.wpm} Words Per Minute</span>
                </p>
                <p className="text-[11px] text-emerald-800 leading-normal font-medium">
                  Optimal high-energy zone for short-form scroll retention.
                </p>
              </div>
            </div>
          </div>

          {/* Audience Content Gap Extractor */}
          <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200 space-y-3 shadow-2xs">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <span className="text-xs font-bold font-mono uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-amber-500" />
                <span>Audience Content Gap Extractor (Mined from 400+ comments)</span>
              </span>
              <span className="text-[11px] text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded font-mono font-semibold">Unmet Demand</span>
            </div>

            <div className="space-y-2">
              {item.audienceGaps.map((gap, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 leading-relaxed flex items-start gap-2"
                >
                  <span>{gap}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 italic">
              *ViralPulse injects these exact audience objections directly into your remixed script below so you address what viewers are begging for.
            </p>
          </div>

          {/* Interactive 1-Click Script Remixer Studio */}
          <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-b from-indigo-50/70 via-white to-slate-50 border-2 border-indigo-300 shadow-lg shadow-indigo-100 space-y-5">
            
            {/* Header with Niche Selector and Generate Button */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-base font-bold text-slate-900 font-display flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                    <span>1-Click AI Script Remixer</span>
                  </h4>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Port this outlier's retention blueprint directly into your specific creator niche.
                  </p>
                </div>

                {/* Tab Switch: Script View vs Teleprompter */}
                <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200 shrink-0">
                  <button
                    onClick={() => setActiveTab('script')}
                    className={`cursor-pointer px-3 py-1 text-xs font-bold rounded-md transition-all ${
                      activeTab === 'script' ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Blueprint View
                  </button>
                  <button
                    onClick={() => setActiveTab('teleprompter')}
                    className={`cursor-pointer px-3 py-1 text-xs font-bold rounded-md transition-all ${
                      activeTab === 'teleprompter' ? 'bg-indigo-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Teleprompter Mode
                  </button>
                </div>
              </div>

              {/* Niche Selector Row */}
              <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                <div className="relative flex-1">
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Select Your Creator Niche:
                  </label>
                  <div className="relative">
                    <select
                      id="target-niche-select"
                      value={selectedTargetNiche}
                      onChange={(e) => setSelectedTargetNiche(e.target.value as TargetNiche)}
                      className="cursor-pointer w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500 font-semibold shadow-2xs"
                    >
                      {availableNiches.map((niche) => (
                        <option key={niche} value={niche} className="bg-white text-slate-900">
                          🎯 {niche}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div className="sm:self-end">
                  <button
                    id="generate-script-blueprint-btn"
                    onClick={handleGenerate}
                    disabled={isGenerating}
                    className="cursor-pointer w-full sm:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-indigo-600/30 active:scale-95 transition-all border border-indigo-500/20"
                  >
                    {isGenerating ? (
                      <>
                        <Sparkles className="w-4 h-4 animate-spin text-indigo-100" />
                        <span>Remixing DNA ({generationProgress}%)...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 text-amber-300" />
                        <span>⚡ Generate Script Blueprint</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Generated Script Display Area */}
            <div className="rounded-xl bg-white border border-slate-200 p-4 sm:p-5 relative min-h-[260px] shadow-2xs">
              
              {isGenerating ? (
                <div className="py-12 flex flex-col items-center justify-center space-y-3 text-center">
                  <div className="w-12 h-12 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin" />
                  <p className="text-xs font-mono text-indigo-700 font-bold">
                    Applying 3-second pattern interrupts for {selectedTargetNiche}...
                  </p>
                  <div className="w-48 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 transition-all duration-200"
                      style={{ width: `${generationProgress}%` }}
                    />
                  </div>
                </div>
              ) : displayedScript ? (
                activeTab === 'script' ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4 text-xs"
                  >
                    {/* Section 1: Hook */}
                    <div className="p-3 rounded-lg bg-indigo-50 border border-indigo-200 space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span className="font-bold text-indigo-800">[0:00 - 0:03] THE HOOK</span>
                        <span className="text-emerald-700 font-bold">92% Target Hold</span>
                      </div>
                      <p className="text-[11px] text-amber-800 font-mono font-medium">
                        Visual Cue: {displayedScript.hookVisualCue}
                      </p>
                      <p className="text-sm font-bold text-slate-900 leading-relaxed italic">
                        "{displayedScript.hook}"
                      </p>
                    </div>

                    {/* Section 2: Body Steps */}
                    <div className="space-y-2.5">
                      <span className="text-[11px] font-mono font-bold text-slate-600">
                        [0:03 - 0:22] VALUE BODY (3-BEAT RETENTION LADDER)
                      </span>
                      {displayedScript.bodySteps.map((step: any, idx: number) => (
                        <div key={idx} className="p-3 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                            <span>Beat {idx + 1} ({step.timestamp})</span>
                            <span className="text-indigo-700 font-semibold">B-Roll Cut Cue</span>
                          </div>
                          <p className="text-[11px] text-slate-500 italic">
                            Action: {step.instruction}
                          </p>
                          <p className="text-xs text-slate-800 font-medium leading-relaxed">
                            "{step.dialog}"
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Section 3: CTA */}
                    <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 space-y-1">
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span className="font-bold text-emerald-800">[0:22 - 0:30] HIGH-CONVERSION CTA</span>
                        <span className="text-slate-600">{displayedScript.ctaNote}</span>
                      </div>
                      <p className="text-xs font-bold text-slate-900">
                        "{displayedScript.cta}"
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  /* Teleprompter Clean Mode */
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="p-4 bg-slate-900 rounded-lg border border-slate-800 space-y-4 font-mono text-sm leading-relaxed text-emerald-300 selection:bg-emerald-500 selection:text-black shadow-inner"
                  >
                    <div className="flex items-center justify-between text-[11px] text-slate-400 border-b border-slate-800 pb-2 font-semibold">
                      <span>TELEPROMPTER AUTO-SCROLL READY</span>
                      <span>PACING: ~170 WPM</span>
                    </div>
                    <div className="whitespace-pre-line text-slate-100 text-xs sm:text-sm">
                      {getFullFormattedScript()}
                    </div>
                  </motion.div>
                )
              ) : null}

            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <span className="text-xs text-slate-600 font-medium">
                Ready to film? Copy directly into your teleprompter or Notes app.
              </span>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  id="copy-teleprompter-script-btn"
                  onClick={handleCopy}
                  className="cursor-pointer flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-md shadow-indigo-600/30 transition-all active:scale-95"
                >
                  {copiedTeleprompter ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-200" />
                      <span>Script Copied to Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>📋 Copy Script to Teleprompter</span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
