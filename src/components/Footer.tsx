import React from 'react';
import { Activity, Mail } from 'lucide-react';

interface FooterProps {
  onSurveyClick?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSurveyClick }) => {
  return (
    <footer className="bg-white border-t border-slate-200 py-12 text-slate-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-200">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-indigo-600 shadow-md shadow-indigo-600/30">
              <Activity className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-base font-bold font-display text-slate-900 tracking-tight">
                Viral<span className="text-indigo-600">Pulse</span>
              </span>
              <p className="text-[11px] text-slate-500">
                Next-Gen Short-Form Video Trend Intelligence
              </p>
            </div>
          </div>

          {/* Quick links & Contact */}
          <div className="flex flex-wrap items-center justify-center gap-6 font-medium">
            <a href="#hero" className="hover:text-indigo-600 transition-colors">Hero</a>
            <a href="#interactive-demo" className="hover:text-indigo-600 transition-colors">Interactive Demo</a>
            <a href="#comparison" className="hover:text-indigo-600 transition-colors">Comparison</a>
            <a href="#faq" className="hover:text-indigo-600 transition-colors">FAQ</a>
            <a
              href="#google-form-section"
              onClick={(e) => {
                if (onSurveyClick) {
                  e.preventDefault();
                  onSurveyClick();
                }
              }}
              className="text-indigo-600 hover:text-indigo-700 font-bold transition-colors"
            >
              Creator Survey
            </a>
            <a
              href="mailto:harsh@viralpulse.ai"
              className="inline-flex items-center gap-1.5 text-indigo-700 hover:text-indigo-900 transition-colors font-semibold bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200 shadow-2xs"
            >
              <Mail className="w-3 h-3 text-indigo-600" />
              <span>harsh@viralpulse.ai</span>
            </a>
          </div>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} ViralPulse AI. All rights reserved. Built for YouTube Shorts & Instagram Reels creators.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-700 cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-700 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="text-slate-500 flex items-center gap-1">
              Made for high-converting creators
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

