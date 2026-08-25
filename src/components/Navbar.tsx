import React, { useState, useEffect } from 'react';
import { Activity, Zap, Sparkles, Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  onJoinWaitlistClick: () => void;
  onSurveyClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onJoinWaitlistClick, onSurveyClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Hero', href: '#hero' },
    { name: 'Interactive Demo (Pages 2 & 3)', href: '#interactive-demo' },
    { name: 'Comparison', href: '#comparison' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Creator Survey', href: '#google-form-section', isSpecial: true },
  ];

  return (
    <header
      id="main-navbar"
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-slate-200/90 py-3 shadow-sm'
          : 'bg-transparent py-4 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-lg p-1"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 shadow-md shadow-indigo-500/20 group-hover:shadow-indigo-500/30 transition-shadow">
            <Activity className="w-5 h-5 text-white animate-pulse" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-white animate-ping opacity-75" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-white" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="text-xl font-bold font-display tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                Viral<span className="text-indigo-600">Pulse</span>
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-semibold font-mono tracking-wide uppercase bg-indigo-50 border border-indigo-200 text-indigo-700 rounded">
                AI MVP
              </span>
            </div>
            <span className="text-[10px] text-slate-500 -mt-0.5 tracking-wide hidden sm:inline font-medium">
              Shorts & Reels Intelligence
            </span>
          </div>
        </a>

        {/* Desktop Nav Jump Links */}
        <nav className="hidden md:flex items-center gap-1 bg-white/90 border border-slate-200 rounded-full px-4 py-1.5 shadow-sm backdrop-blur-md">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                if (link.isSpecial && onSurveyClick) {
                  e.preventDefault();
                  onSurveyClick();
                }
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-150 ${
                link.isSpecial
                  ? 'text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <div className="hidden lg:flex items-center gap-1.5 text-xs text-emerald-700 font-semibold px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Cohort #4 Enrolling</span>
          </div>

          <button
            id="nav-join-waitlist-btn"
            onClick={onJoinWaitlistClick}
            className="cursor-pointer inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg text-white bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-indigo-400 active:scale-95 transition-all shadow-sm shadow-indigo-600/20 border border-indigo-500/20"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Join VIP Beta (Free Access)</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-600 hover:text-slate-900 rounded-lg bg-white border border-slate-200 shadow-sm"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-3 shadow-lg">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  if (link.isSpecial && onSurveyClick) {
                    e.preventDefault();
                    onSurveyClick();
                  }
                }}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  link.isSpecial
                    ? 'text-indigo-700 bg-indigo-50 border border-indigo-200'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onJoinWaitlistClick();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-md shadow-indigo-600/30"
            >
              <Sparkles className="w-4 h-4" />
              <span>Join VIP Beta (Free Access)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
