import React from 'react';
import { Logo } from './Logo';
import {
  Globe,
  CheckCircle2,
  AlertTriangle,
  Code2,
  Terminal,
} from 'lucide-react';

export const BrandShowcase: React.FC = () => {
  return (
    <div className="relative flex flex-col justify-between h-full p-8 lg:p-12 text-left bg-slate-50 border-r border-slate-200">
      {/* Top Brand Header */}
      <div className="space-y-6">
        <Logo size="lg" />

        <div className="space-y-2.5 max-w-md">
          <h1 className="text-xl lg:text-2xl font-semibold tracking-tight text-slate-900 leading-snug">
            Deterministic website auditing for engineering teams.
          </h1>
          <p className="text-xs lg:text-sm text-slate-600 leading-relaxed">
            Continuous synthetic audits, Core Web Vitals profiling, accessibility checks, and regression alerts built for modern web architectures.
          </p>
        </div>
      </div>

      {/* Realistic Miniature Website Audit Report Preview */}
      <div className="my-8 space-y-3 max-w-md">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm space-y-3.5">
          {/* Target URL Bar */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-mono text-[11px]">
                <Globe className="w-3 h-3 text-slate-500" />
                <span>acme-store.com/checkout</span>
              </div>
            </div>
            <span className="text-[11px] font-mono text-slate-500">
              1.14s scan
            </span>
          </div>

          {/* 4 Score Metric Pills */}
          <div className="grid grid-cols-4 gap-2">
            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2 text-center">
              <div className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Perf</div>
              <div className="text-base font-bold font-mono text-emerald-600 mt-0.5">98</div>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2 text-center">
              <div className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">A11y</div>
              <div className="text-base font-bold font-mono text-emerald-600 mt-0.5">100</div>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2 text-center">
              <div className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">Best</div>
              <div className="text-base font-bold font-mono text-emerald-600 mt-0.5">96</div>
            </div>

            <div className="bg-slate-50 border border-slate-200/80 rounded-lg p-2 text-center">
              <div className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">SEO</div>
              <div className="text-base font-bold font-mono text-emerald-600 mt-0.5">95</div>
            </div>
          </div>

          {/* Core Web Vitals Micro Table */}
          <div className="rounded-lg border border-slate-100 bg-slate-50/50 p-2.5 space-y-1.5">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-700">
              <span>Core Web Vitals</span>
              <span className="text-emerald-700 font-mono text-[10px]">All thresholds passed</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-white py-1 px-1.5 rounded border border-slate-200">
                <div className="text-[10px] text-slate-400 font-mono">LCP</div>
                <div className="text-emerald-700 font-mono text-xs font-semibold">0.78s</div>
              </div>
              <div className="bg-white py-1 px-1.5 rounded border border-slate-200">
                <div className="text-[10px] text-slate-400 font-mono">CLS</div>
                <div className="text-emerald-700 font-mono text-xs font-semibold">0.002</div>
              </div>
              <div className="bg-white py-1 px-1.5 rounded border border-slate-200">
                <div className="text-[10px] text-slate-400 font-mono">INP</div>
                <div className="text-emerald-700 font-mono text-xs font-semibold">42ms</div>
              </div>
            </div>
          </div>

          {/* Realistic Developer Diagnostic Sample */}
          <div className="flex items-start gap-2.5 p-2.5 rounded-lg border border-amber-200/80 bg-amber-50/60 text-xs">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <div className="font-medium text-amber-900 text-[11px]">
                Opportunity: Add explicit width/height to hero asset
              </div>
              <p className="text-[11px] text-amber-800/80 leading-normal">
                Prevents potential layout shifting during responsive image decode.
              </p>
            </div>
          </div>
        </div>

        {/* Technical Architecture Notes */}
        <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-500 pt-1">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>WCAG 2.1 AA Compliant</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span>Deterministic Chromium Runner</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>CLI &amp; CI/CD Gating Ready</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Code2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>Schema &amp; Meta Validation</span>
          </div>
        </div>
      </div>

      {/* Footer Credibility Statement */}
      <div className="pt-4 border-t border-slate-200 text-xs text-slate-500">
        <span>Engineered for engineering teams and technical auditors.</span>
      </div>
    </div>
  );
};
