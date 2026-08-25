import React, { useState } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, CheckCircle2, Users, Star, Gift, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

interface WaitlistSectionProps {
  onEmailSubmitted: (email: string, niche: string) => void;
}

export const WaitlistSection: React.FC<WaitlistSectionProps> = ({ onEmailSubmitted }) => {
  const [email, setEmail] = useState('');
  const [niche, setNiche] = useState('YouTube Shorts Creator');
  const [submitted, setSubmitted] = useState(false);
  const [queueNumber, setQueueNumber] = useState(542);

  const nicheOptions = [
    'YouTube Shorts Creator',
    'Instagram Reels Creator',
    'TikTok Creator',
    'Social Media Agency / Ghostwriter',
    'SaaS / E-commerce Brand'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;

    // Confetti effect
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.7 }
    });

    setQueueNumber((prev) => prev + 1);
    setSubmitted(true);
    onEmailSubmitted(email, niche);
  };

  return (
    <section id="waitlist" className="py-20 md:py-28 relative overflow-hidden">
      {/* Background illumination */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[500px] bg-gradient-to-tr from-indigo-200/40 via-violet-200/30 to-emerald-200/30 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="rounded-3xl bg-white border border-indigo-200/80 p-6 sm:p-10 md:p-14 shadow-xl shadow-indigo-100/50 text-center relative">
          
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>VIP Cohort #4 (Free 6-Month Premium Pass)</span>
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display text-slate-900 tracking-tight leading-tight max-w-2xl mx-auto">
            Stop spending 10 hours a week{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600">
              guessing what to film.
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-xl mx-auto leading-relaxed">
            Reserve your early access pass to the short-form outlier engine. Get 6 months of complimentary creator tier features and direct priority onboarding.
          </p>

          {/* Form container */}
          <div className="mt-8 max-w-lg mx-auto">
            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-300 text-left space-y-3 shadow-sm">
                <div className="flex items-center gap-2 text-emerald-700">
                  <CheckCircle2 className="w-6 h-6 shrink-0" />
                  <h3 className="text-base font-bold text-slate-900">VIP Waitlist Spot Confirmed!</h3>
                </div>
                <p className="text-xs text-slate-700">
                  You are registered as <strong className="text-slate-900">{email}</strong> for <strong className="text-emerald-800 font-bold">{niche}</strong>.
                </p>
                <div className="p-3 rounded-xl bg-white border border-emerald-200 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-600">Queue Position:</span>
                  <span className="text-emerald-700 font-bold">#{queueNumber} (Priority Tier)</span>
                </div>
                <p className="text-[11px] text-slate-500">
                  We release beta tokens in weekly batches of 50. Watch for an invite from harsh@viralpulse.ai!
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                
                {/* 1-Question Selector */}
                <div>
                  <label htmlFor="waitlist-niche-select" className="block text-xs font-bold text-slate-700 mb-1.5">
                    1. What is your primary content focus?
                  </label>
                  <select
                    id="waitlist-niche-select"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    className="cursor-pointer w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-2xs"
                  >
                    {nicheOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-white text-slate-900">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Email Input */}
                <div>
                  <label htmlFor="waitlist-email-input" className="block text-xs font-bold text-slate-700 mb-1.5">
                    2. Where should we send your VIP onboarding link?
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      id="waitlist-email-input"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your creator or agency email..."
                      className="flex-1 px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-300 text-slate-900 placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-2xs font-medium"
                    />
                    <button
                      id="waitlist-submit-btn"
                      type="submit"
                      className="cursor-pointer px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 text-white text-xs sm:text-sm font-bold flex items-center justify-center gap-2 shadow-md shadow-indigo-600/30 shrink-0 active:scale-95 transition-all border border-indigo-500/20"
                    >
                      <Sparkles className="w-4 h-4 text-indigo-100" />
                      <span>Claim Free VIP Spot</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Guarantee Microcopy */}
                <div className="flex flex-wrap items-center justify-center gap-4 pt-2 text-[11px] text-slate-500 font-medium">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>No credit card required</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <Gift className="w-3.5 h-3.5 text-indigo-600" />
                    <span>6 Months Free Beta Access</span>
                  </span>
                </div>

              </form>
            )}
          </div>

          {/* Social Proof Stats */}
          <div className="mt-12 pt-8 border-t border-slate-100 grid grid-cols-3 gap-4 max-w-lg mx-auto text-center">
            <div>
              <p className="text-xl sm:text-2xl font-extrabold font-mono text-slate-900">540+</p>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">Creators in Queue</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-extrabold font-mono text-indigo-600">18.5x</p>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">Avg Outlier Boost</p>
            </div>
            <div>
              <p className="text-xl sm:text-2xl font-extrabold font-mono text-emerald-600">100%</p>
              <p className="text-[11px] text-slate-500 font-medium mt-0.5">Organic Detection</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
