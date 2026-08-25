import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Play, TrendingUp, Cpu, Radar, Zap, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';

interface HeroProps {
  onEmailSubmit: (email: string) => void;
  onExploreDemoClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onEmailSubmit, onExploreDemoClick }) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [activeScanIndex, setActiveScanIndex] = useState(0);

  const scanFeeds = [
    { platform: 'YouTube Shorts', title: '50/30/20 Rule Trap', views: '342k', subs: '8.4k', mult: '18.5x' },
    { platform: 'Instagram Reels', title: 'Knee Pain Friction Fix', views: '680k', subs: '9.1k', mult: '31.2x' },
    { platform: 'YouTube Shorts', title: 'AI Invoice Extraction', views: '419k', subs: '6.2k', mult: '24.1x' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    
    // Trigger celebratory confetti
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    onEmailSubmit(email);
    setSubmitted(true);
  };

  return (
    <section id="hero" className="relative pt-8 pb-20 md:pt-14 md:pb-28 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-indigo-100/70 via-violet-50/40 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-indigo-100/60 rounded-full blur-[90px] pointer-events-none -z-10" />
      <div className="absolute top-1/4 right-1/4 w-72 h-72 bg-emerald-100/60 rounded-full blur-[90px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Core Value Proposition & CRO Hook */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Urgency Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-indigo-200 shadow-sm">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
              </span>
              <span className="text-xs font-bold text-indigo-700 tracking-wide">
                Short-Form Trend Discovery & SEO Intelligence
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight text-slate-900 leading-[1.12]">
              Find High-ROI Video Trends{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-indigo-800 to-emerald-600">
                Before Your Competitors Saturate Them.
              </span>
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              Stop guessing what to film. Discover viral outlier concepts from small accounts, deconstruct their 3-second retention DNA, and generate ready-to-shoot scripts for Shorts & Reels in 60 seconds.
            </p>

            {/* Waitlist Form Block */}
            <div className="pt-2 max-w-xl">
              {submitted ? (
                <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 flex items-center gap-3 shadow-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-emerald-950">You're in VIP Cohort #4!</p>
                    <p className="text-xs text-emerald-700">Check your inbox for onboarding access & token credentials.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <div className="relative flex-1">
                      <input
                        id="hero-email-input"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your creator or agency email..."
                        className="w-full px-4 py-3.5 rounded-xl bg-white border border-slate-300 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm"
                      />
                    </div>
                    <button
                      id="hero-submit-btn"
                      type="submit"
                      className="cursor-pointer px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-md shadow-indigo-600/30 active:scale-98 transition-all shrink-0 border border-indigo-500/20"
                    >
                      <Sparkles className="w-4 h-4 text-indigo-100" />
                      <span>Get Free Beta Access</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-500 flex items-center gap-2 pl-1 font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Join 500+ creators on the beta waitlist • Zero credit card required</span>
                  </p>
                </form>
              )}
            </div>

            {/* Proof Metric Pills */}
            <div className="pt-4 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                <span>15,000+ daily videos indexed</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-50/80 border border-emerald-200 text-xs font-semibold text-emerald-800 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Sub-10k underdog detection</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-amber-50/80 border border-amber-200 text-xs font-semibold text-amber-800 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                <span>&lt; 1.8s script remixing</span>
              </div>
            </div>

          </div>

          {/* Right Column: Live Outlier Radar & Algorithm Mockup */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-white border border-slate-200 p-5 shadow-xl shadow-slate-200/80">
              
              {/* Top window header */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="ml-2 text-xs font-mono text-slate-500">viralpulse-engine // v2.4</span>
                </div>
                <div className="flex items-center gap-1 text-[11px] font-mono text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 font-semibold">
                  <Radar className="w-3 h-3 animate-spin text-indigo-600" style={{ animationDuration: '6s' }} />
                  <span>Scanning FYP & Shorts...</span>
                </div>
              </div>

              {/* Dynamic Detection Card */}
              <div className="mt-4 space-y-3">
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center justify-between font-mono">
                  <span>Live Outlier Detection Feed</span>
                  <span className="text-emerald-700 font-mono font-bold">3 New Anomalies</span>
                </div>

                <div className="space-y-2.5">
                  {scanFeeds.map((item, idx) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.15 }}
                      onClick={() => {
                        setActiveScanIndex(idx);
                        onExploreDemoClick();
                      }}
                      className={`p-3 rounded-xl border cursor-pointer transition-all ${
                        activeScanIndex === idx
                          ? 'bg-indigo-50/60 border-indigo-400 shadow-md shadow-indigo-100'
                          : 'bg-slate-50/70 border-slate-200 hover:border-indigo-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-white text-slate-700 border border-slate-200 shadow-xs">
                          {item.platform}
                        </span>
                        <span className="text-xs font-bold font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
                          🔥 {item.mult} Outlier Multiplier
                        </span>
                      </div>

                      <p className="text-sm font-bold text-slate-900 truncate">{item.title}</p>
                      
                      <div className="mt-2 flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                        <div className="flex items-center gap-3 font-mono text-[11px]">
                          <span>Subs: <strong className="text-slate-700">{item.subs}</strong></span>
                          <span>Views: <strong className="text-emerald-700">{item.views}</strong></span>
                        </div>
                        <span className="text-indigo-600 text-[11px] font-bold flex items-center gap-1">
                          Test-Drive Demo &rarr;
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Micro CTA inside card */}
                <button
                  id="hero-jump-to-demo-btn"
                  onClick={onExploreDemoClick}
                  className="w-full mt-2 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-xs font-bold text-indigo-700 flex items-center justify-center gap-2 border border-slate-200 transition-colors"
                >
                  <TrendingUp className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Launch Interactive Demo Sandbox (Pages 2 & 3)</span>
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
