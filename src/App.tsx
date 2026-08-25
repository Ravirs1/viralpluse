import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InteractiveDemo } from './components/InteractiveDemo';
import { ComparisonTable } from './components/ComparisonTable';
import { FaqSection } from './components/FaqSection';
import { WaitlistSection } from './components/WaitlistSection';
import { GoogleFormSection } from './components/GoogleFormSection';
import { ExitIntentModal } from './components/ExitIntentModal';
import { Footer } from './components/Footer';
import { ToastContainer, ToastMessage } from './components/Toast';
import { AlertCircle, MessageSquarePlus, ArrowDown } from 'lucide-react';

const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdGePJA4prckJZq4jW-7A9yns834YogDltU9WxdDZ8PDMI6MQ/viewform?usp=publish-editor';

export default function App() {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isExitModalOpen, setIsExitModalOpen] = useState(false);
  const [isFormHighlighted, setIsFormHighlighted] = useState(false);
  const [hasTriggeredExitIntent, setHasTriggeredExitIntent] = useState(false);

  const addToast = (title: string, description?: string, type: 'success' | 'copy' | 'info' = 'copy') => {
    const newToast: ToastMessage = {
      id: Math.random().toString(36).substring(2, 9),
      title,
      description,
      type,
    };
    setToasts((prev) => [...prev, newToast]);
    setTimeout(() => {
      removeToast(newToast.id);
    }, 3800);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleScrollToForm = () => {
    setIsExitModalOpen(false);
    const el = document.getElementById('google-form-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsFormHighlighted(true);
      setTimeout(() => {
        setIsFormHighlighted(false);
      }, 4000);
    }
  };

  const handleScrollToWaitlist = () => {
    const el = document.getElementById('waitlist');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToDemo = () => {
    const el = document.getElementById('interactive-demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Exit intent detection & tab close handler
  useEffect(() => {
    // 1. Browser tab close / reload / navigation warning
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      // Standard browser close confirmation alert
      e.preventDefault();
      e.returnValue = 'Wait! Please complete the 1-minute creator survey before leaving to secure free 6-month access.';
      return e.returnValue;
    };

    // 2. Mouse exit-intent detection (cursor moving up towards browser tabs / close button)
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 15 && !hasTriggeredExitIntent) {
        setIsExitModalOpen(true);
        setHasTriggeredExitIntent(true);
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [hasTriggeredExitIntent]);

  const handleHeroEmailSubmit = (email: string) => {
    addToast(
      'VIP Beta Waitlist Confirmed!',
      `We added ${email} to priority Cohort #4 (Free 6-month access).`,
      'info'
    );
  };

  const handleWaitlistFormSubmit = (email: string, niche: string) => {
    addToast(
      'Welcome to ViralPulse VIP!',
      `Your priority queue spot for ${niche} is reserved.`,
      'success'
    );
  };

  const handleCopyHook = (hookText: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hookText);
    }
    addToast(
      'Hook Copied to Clipboard!',
      'Paste directly into your notes or teleprompter app.',
      'copy'
    );
  };

  const handleCopyScript = (scriptText: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(scriptText);
    }
    addToast(
      'Teleprompter Script Copied!',
      'Includes 3-second hook, pacing cues, B-roll directions, and CTA.',
      'copy'
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Sticky Navigation */}
      <Navbar
        onJoinWaitlistClick={handleScrollToWaitlist}
        onSurveyClick={handleScrollToForm}
      />

      {/* Main Single-Page Flow */}
      <main className="flex-1">
        {/* Section 1: Hero */}
        <Hero
          onEmailSubmit={handleHeroEmailSubmit}
          onExploreDemoClick={handleScrollToDemo}
        />

        {/* Section 2: Core Interactive Demo (Page 2 Feed & Page 3 Studio Tabs) */}
        <InteractiveDemo
          onCopyHook={handleCopyHook}
          onCopyScript={handleCopyScript}
        />

        {/* Section 3: The Old Way vs The ViralPulse Way */}
        <ComparisonTable />

        {/* Section 4: Frequently Asked Questions */}
        <FaqSection />

        {/* Section 5: Final High-Converting Waitlist Form */}
        <WaitlistSection onEmailSubmitted={handleWaitlistFormSubmit} />

        {/* Section 6: Official Google Form Survey Section */}
        <GoogleFormSection
          formUrl={GOOGLE_FORM_URL}
          isHighlighted={isFormHighlighted}
        />
      </main>

      {/* Sticky Quick Survey Prompt Bar on Mobile / Desktop bottom */}
      <aside
        id="bottom-survey-callout-bar"
        className="sticky bottom-0 z-30 bg-white/95 backdrop-blur-md border-t border-slate-200 py-2.5 px-4 shadow-lg text-slate-800"
        aria-label="Quick Survey Notice"
      >
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-slate-700">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
            </span>
            <span className="font-semibold text-slate-900">Creator Feedback Survey:</span>
            <span className="text-slate-500 hidden md:inline">Take 1 min to help train our AI and unlock 6 months of VIP Pro.</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="test-exit-intent-alert-btn"
              onClick={() => setIsExitModalOpen(true)}
              className="px-2.5 py-1 text-xs text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded border border-slate-300 transition-colors"
              title="Test the exit-intent alert prompt"
            >
              Test Tab Alert
            </button>

            <button
              id="scroll-to-survey-btn"
              onClick={handleScrollToForm}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg shadow-sm shadow-indigo-600/30 active:scale-95 transition-all"
            >
              <MessageSquarePlus className="w-3.5 h-3.5" />
              <span>Fill Survey</span>
              <ArrowDown className="w-3 h-3" />
            </button>
          </div>
        </div>
      </aside>

      {/* Footer */}
      <Footer onSurveyClick={handleScrollToForm} />

      {/* Dynamic Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={removeToast} />

      {/* Exit Intent & Tab Close Alert Modal */}
      <ExitIntentModal
        isOpen={isExitModalOpen}
        onClose={() => setIsExitModalOpen(false)}
        onScrollToForm={handleScrollToForm}
        formUrl={GOOGLE_FORM_URL}
      />
    </div>
  );
}
