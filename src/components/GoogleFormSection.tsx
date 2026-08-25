import React, { useState } from 'react';
import { ExternalLink, ClipboardCheck, Sparkles, HelpCircle, CheckCircle2, RefreshCw, MessageSquarePlus } from 'lucide-react';

interface GoogleFormSectionProps {
  formUrl?: string;
  isHighlighted?: boolean;
}

export const GoogleFormSection: React.FC<GoogleFormSectionProps> = ({
  formUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSdGePJA4prckJZq4jW-7A9yns834YogDltU9WxdDZ8PDMI6MQ/viewform?usp=publish-editor',
  isHighlighted = false,
}) => {
  const [iframeKey, setIframeKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  // Construct embedded URL safely
  const embedUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSdGePJA4prckJZq4jW-7A9yns834YogDltU9WxdDZ8PDMI6MQ/viewform?embedded=true';

  const handleRefresh = () => {
    setIsLoading(true);
    setIframeKey((prev) => prev + 1);
  };

  return (
    <section
      id="google-form-section"
      className={`py-20 px-4 sm:px-6 lg:px-8 relative transition-all duration-700 ${
        isHighlighted
          ? 'bg-gradient-to-b from-indigo-50 via-white to-slate-50 ring-4 ring-indigo-400/50 shadow-2xl shadow-indigo-100'
          : 'bg-slate-50/70 border-t border-slate-200'
      }`}
    >
      {/* Background Subtle Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-96 bg-indigo-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header Badge & Title */}
        <div className="text-center space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-bold uppercase tracking-wider">
            <MessageSquarePlus className="w-3.5 h-3.5 text-indigo-600" />
            <span>Creator Survey & Early Feedback</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-display">
            Help Shape the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">ViralPulse</span>
          </h2>

          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Tell us about your short-form content workflow, the niches you target, and features you want most.
            Survey participants receive <strong className="text-emerald-700 font-bold">Priority VIP Cohort Access</strong> and free 6-month AI credits.
          </p>

          {/* Quick Perks Pill Group */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 pt-2 text-xs text-slate-700 font-semibold">
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3.5 py-1.5 rounded-full shadow-2xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Takes ~60 Seconds</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3.5 py-1.5 rounded-full shadow-2xs">
              <Sparkles className="w-4 h-4 text-indigo-600" />
              <span>Direct Influence on Roadmap</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3.5 py-1.5 rounded-full shadow-2xs">
              <ClipboardCheck className="w-4 h-4 text-violet-600" />
              <span>Free 6-Month Pro Access</span>
            </div>
          </div>
        </div>

        {/* Action Bar (Direct Link + Reload) */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white border border-slate-200 rounded-t-2xl p-4 sm:px-6 shadow-xs">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-bold text-slate-900">Official Google Form</span>
            <span className="text-slate-300 hidden sm:inline">•</span>
            <span className="text-slate-500 text-xs hidden sm:inline">Embed interactive frame</span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <button
              id="refresh-form-btn"
              onClick={handleRefresh}
              className="cursor-pointer p-2 text-slate-600 hover:text-slate-900 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-xs flex items-center gap-1.5 transition-colors font-medium shadow-2xs"
              title="Reload form if needed"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reload Frame</span>
            </button>

            <a
              id="open-google-form-newtab-btn"
              href={formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs sm:text-sm font-bold rounded-lg shadow-sm shadow-indigo-600/30 transition-all"
            >
              <span>Open in New Tab</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Embedded Google Form Container */}
        <div className="relative bg-white rounded-b-2xl border-x border-b border-slate-200 shadow-md overflow-hidden min-h-[750px]">
          {isLoading && (
            <div className="absolute inset-0 bg-slate-50/90 backdrop-blur-sm z-20 flex flex-col items-center justify-center gap-3 text-slate-700">
              <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
              <p className="text-sm font-bold text-slate-800">Loading Google Form Survey...</p>
              <p className="text-xs text-slate-500">If it takes too long, you can open it directly in a new tab.</p>
            </div>
          )}

          <iframe
            key={iframeKey}
            id="google-form-iframe"
            title="ViralPulse Creator Survey Google Form"
            src={embedUrl}
            width="100%"
            height="800"
            frameBorder="0"
            marginHeight={0}
            marginWidth={0}
            onLoad={() => setIsLoading(false)}
            className="w-full h-[750px] sm:h-[820px] bg-white border-0"
          >
            Loading…
          </iframe>
        </div>

        {/* Bottom Helper Note */}
        <div className="mt-4 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
          <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
          <span>Having trouble viewing the embedded form?</span>
          <a
            href={formUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-600 hover:text-indigo-700 underline font-semibold"
          >
            Click here to launch the Google Form directly
          </a>
        </div>
      </div>
    </section>
  );
};
