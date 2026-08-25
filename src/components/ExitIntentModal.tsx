import React from 'react';
import { AlertCircle, ArrowDown, ExternalLink, X, Sparkles, MessageSquareHeart } from 'lucide-react';

interface ExitIntentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScrollToForm: () => void;
  formUrl: string;
}

export const ExitIntentModal: React.FC<ExitIntentModalProps> = ({
  isOpen,
  onClose,
  onScrollToForm,
  formUrl,
}) => {
  if (!isOpen) return null;

  return (
    <div
      id="exit-intent-alert-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
      role="dialog"
      aria-modal="true"
    >
      <div
        id="exit-intent-alert-card"
        className="relative w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-slate-900/20 overflow-hidden transform transition-all animate-scaleUp"
      >
        {/* Top Accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-indigo-600 via-violet-600 to-emerald-500" />

        {/* Close Button */}
        <button
          id="close-exit-alert-btn"
          onClick={onClose}
          className="cursor-pointer absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icon & Heading */}
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 shadow-2xs">
            <MessageSquareHeart className="w-6 h-6 animate-bounce" />
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-wider mb-1">
              <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
              <span>Wait! Before You Leave</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-display">
              Help Shape ViralPulse & Claim 6 Months Free
            </h3>
          </div>
        </div>

        {/* Body Text */}
        <p className="text-slate-600 text-sm leading-relaxed mb-6">
          We noticed you’re about to close the page! We’d love your 1-minute feedback on our creator survey to tailor the AI hook & script engine to your specific niche.
        </p>

        {/* Perk Highlights */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 mb-6 space-y-2 text-xs text-slate-700 font-medium">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span>Guaranteed spot in VIP Cohort #4 (Free Pro Access)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
            <span>Takes under 60 seconds with simple multiple-choice questions</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            id="exit-alert-scroll-to-form-btn"
            onClick={onScrollToForm}
            className="cursor-pointer flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-sm rounded-xl shadow-md shadow-indigo-600/30 active:scale-95 transition-all"
          >
            <ArrowDown className="w-4 h-4" />
            <span>Fill Creator Survey</span>
          </button>

          <a
            id="exit-alert-open-form-btn"
            href={formUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="cursor-pointer inline-flex items-center justify-center gap-2 py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm rounded-xl border border-slate-300 transition-colors shadow-2xs"
          >
            <span>Open in New Tab</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="mt-4 text-center">
          <button
            onClick={onClose}
            className="cursor-pointer text-xs text-slate-500 hover:text-slate-800 transition-colors py-1"
          >
            No thanks, I'll explore later
          </button>
        </div>
      </div>
    </div>
  );
};
