import React from 'react';
import { COMPARISON_DATA } from '../data/mockData';
import { XCircle, CheckCircle2, Zap } from 'lucide-react';

export const ComparisonTable: React.FC = () => {
  return (
    <section id="comparison" className="py-16 md:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-800">
            <Zap className="w-3.5 h-3.5 text-indigo-600" />
            <span>ROI & Efficiency Comparison</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
            The Old Way vs. The ViralPulse Way
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Why traditional analytics tools fail short-form creators, and how normalized outlier intelligence cuts your ideation time by 90%.
          </p>
        </div>

        {/* Comparison Matrix Table Card */}
        <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-md">
          
          {/* Table Header */}
          <div className="grid grid-cols-1 md:grid-cols-12 bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase font-mono tracking-wider">
            <div className="md:col-span-4 p-4 text-slate-700">Dimension</div>
            <div className="md:col-span-4 p-4 text-rose-800 bg-rose-50/60 border-t md:border-t-0 md:border-l border-slate-200 flex items-center gap-1.5 font-bold">
              <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>The Old Way (Manual & Generic AI)</span>
            </div>
            <div className="md:col-span-4 p-4 text-emerald-800 bg-emerald-50/60 border-t md:border-t-0 md:border-l border-slate-200 flex items-center gap-1.5 font-bold">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>The ViralPulse Way (Outlier AI)</span>
            </div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-slate-100">
            {COMPARISON_DATA.map((row, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 md:grid-cols-12 text-xs sm:text-sm hover:bg-slate-50/70 transition-colors"
              >
                {/* Feature Title */}
                <div className="md:col-span-4 p-4 font-bold text-slate-900 flex items-center">
                  <span>{row.feature}</span>
                </div>

                {/* The Old Way */}
                <div className="md:col-span-4 p-4 text-slate-600 bg-rose-50/20 md:border-l border-slate-200 flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{row.oldWay}</span>
                </div>

                {/* The ViralPulse Way */}
                <div className="md:col-span-4 p-4 text-slate-800 bg-emerald-50/20 md:border-l border-slate-200 flex items-start gap-2.5 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="leading-relaxed text-slate-900 font-semibold">{row.viralPulseWay}</span>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

