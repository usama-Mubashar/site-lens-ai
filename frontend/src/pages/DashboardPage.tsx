import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Alert } from '../components/ui/Alert';
import {
  Globe,
  Zap,
  ShieldCheck,
  Search,
  Activity,
  ArrowUpRight,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Clock,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ExternalLink,
  Code,
  ArrowRight,
} from 'lucide-react';

interface AuditFinding {
  id: string;
  category: 'Performance' | 'SEO' | 'Accessibility' | 'Best Practices';
  severity: 'critical' | 'warning' | 'passed';
  title: string;
  description: string;
  element?: string;
  solution: string;
  impact: string;
}

const SAMPLE_FINDINGS: AuditFinding[] = [
  {
    id: 'f-1',
    category: 'Performance',
    severity: 'warning',
    title: 'Image elements lack explicit width and height attributes',
    description: 'Images without explicit dimensions cause cumulative layout shifts (CLS) when assets finish loading after initial layout calculations.',
    element: '<img src="/static/hero-checkout.webp" alt="Checkout banner" />',
    solution: 'Specify explicit width and height attributes or use an aspect-ratio CSS container on all hero assets.',
    impact: '-0.04 potential CLS recovery',
  },
  {
    id: 'f-2',
    category: 'Performance',
    severity: 'warning',
    title: 'Preload Largest Contentful Paint (LCP) image',
    description: 'The key hero asset was requested late in the resource waterfall because it was declared via an external stylesheet rule.',
    element: '<link rel="preload" as="image" href="/images/hero.webp" />',
    solution: 'Add a high-priority <link rel="preload"> tag in the HTML <head> for above-the-fold hero imagery.',
    impact: '~180ms LCP paint advance',
  },
  {
    id: 'f-3',
    category: 'Accessibility',
    severity: 'passed',
    title: 'Color contrast ratios exceed WCAG 2.1 AA minimums',
    description: 'All text content and interactive button labels provide sufficient contrast against their background colors (> 4.5:1 ratio).',
    element: 'body, button, a, h1, h2, h3, p',
    solution: 'Verified: Contrast compliance strictly maintained across all viewpoints.',
    impact: 'Compliant with Level AA',
  },
  {
    id: 'f-4',
    category: 'SEO',
    severity: 'passed',
    title: 'Valid structured metadata and Open Graph tags',
    description: 'Canonical URL, title, meta description, and schema.org Organization JSON-LD payload are correctly formed and validated.',
    element: '<script type="application/ld+json">',
    solution: 'No action required. Search engine parsers can index without warnings.',
    impact: 'Indexable & Rich Snippet ready',
  },
  {
    id: 'f-5',
    category: 'Best Practices',
    severity: 'passed',
    title: 'Strict Transport Security (HSTS) and secure cookie flags',
    description: 'All network responses enforce HTTPS redirection and cookies declare Secure, SameSite, and HttpOnly attributes.',
    element: 'Strict-Transport-Security: max-age=63072000; includeSubDomains',
    solution: 'Transport security matches industry production standards.',
    impact: 'A+ Security profile',
  },
];

export const DashboardPage: React.FC = () => {
  const { user, isDemo } = useAuth();
  const [urlInput, setUrlInput] = useState('https://acme-store.com/checkout');
  const [activeTab, setActiveTab] = useState<'overview' | 'report'>('overview');
  const [selectedSeverity, setSelectedSeverity] = useState<'all' | 'warning' | 'passed'>('all');
  const [expandedFinding, setExpandedFinding] = useState<string | null>('f-1');
  const [scanNotice, setScanNotice] = useState<string | null>(null);

  const handleScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    setScanNotice(`Audit queued for ${urlInput}. Headless runner integration is scheduled for Phase 2.`);
    setActiveTab('report');
  };

  const filteredFindings = SAMPLE_FINDINGS.filter((item) => {
    if (selectedSeverity === 'all') return true;
    return item.severity === selectedSeverity;
  });

  return (
    <div className="space-y-6 text-left">
      {/* Top Header & Context */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              Auditing Workspace
            </h1>
            <Badge variant="neutral" size="sm">
              Standard
            </Badge>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Signed in as <span className="font-medium text-slate-700">{user?.email || 'developer@sitelens.ai'}</span>
          </p>
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-100 border border-slate-200 text-xs self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
              activeTab === 'overview'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Workspace Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('report')}
            className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
              activeTab === 'report'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Technical Report
          </button>
        </div>
      </div>

      {/* Demo Sandbox Alert if active */}
      {isDemo && (
        <Alert variant="warning" title="Demo Sandbox Active">
          You are viewing a demonstration session. Forms validate cleanly, route protection is active, and session state is sandboxed. Real authentication with PostgreSQL can be configured via backend credentials.
        </Alert>
      )}

      {/* Primary Functional Action: Prominent Audit URL Launcher */}
      <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-semibold text-slate-900">
              Run Website Audit
            </h2>
            <p className="text-xs text-slate-500">
              Audit any public web page for Core Web Vitals, accessibility, SEO, and developer recommendations.
            </p>
          </div>
          <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
            Automated Chromium engine
          </span>
        </div>

        <form onSubmit={handleScanSubmit} className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <Globe className="w-4 h-4" />
            </div>
            <input
              type="url"
              required
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://yourwebsite.com/checkout"
              className="w-full bg-slate-50/50 hover:bg-white text-slate-900 placeholder:text-slate-400 text-sm rounded-lg border border-slate-300 pl-9 pr-3 py-2 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-500/15 focus:outline-none transition-colors"
            />
          </div>
          <Button
            type="submit"
            variant="primary"
            size="md"
            rightIcon={<ArrowRight className="w-4 h-4" />}
            className="sm:w-auto text-xs"
          >
            Run Audit
          </Button>
        </form>

        {scanNotice && (
          <div className="flex items-center justify-between p-2.5 rounded-lg bg-indigo-50/70 border border-indigo-100 text-xs text-indigo-900">
            <span className="flex items-center gap-1.5 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>{scanNotice}</span>
            </span>
            <button
              type="button"
              onClick={() => setScanNotice(null)}
              className="text-xs text-indigo-600 hover:text-indigo-900 font-medium"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>

      {/* Conditional Rendering: Workspace Overview Tab vs. Technical Report Tab */}
      {activeTab === 'overview' ? (
        <div className="space-y-6">
          {/* Summary Metric Panels (Restrained, high contrast, clean typography) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-1 shadow-xs">
              <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>Avg Performance</span>
                <Zap className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-2xl font-bold font-mono text-slate-900">98 / 100</div>
              <div className="text-[11px] text-emerald-700 font-medium">
                &uarr; 2.4% over last 7 days
              </div>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-1 shadow-xs">
              <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>Accessibility</span>
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
              </div>
              <div className="text-2xl font-bold font-mono text-slate-900">100%</div>
              <div className="text-[11px] text-slate-500">
                WCAG 2.1 Level AA compliant
              </div>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-1 shadow-xs">
              <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>SEO Indexability</span>
                <Search className="w-4 h-4 text-slate-700" />
              </div>
              <div className="text-2xl font-bold font-mono text-slate-900">95 / 100</div>
              <div className="text-[11px] text-slate-500">
                Structured data validated
              </div>
            </div>

            <div className="rounded-xl bg-white border border-slate-200 p-4 space-y-1 shadow-xs">
              <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                <span>Monitored Domains</span>
                <Activity className="w-4 h-4 text-slate-700" />
              </div>
              <div className="text-2xl font-bold font-mono text-slate-900">4 Active</div>
              <div className="text-[11px] text-slate-500">
                Scheduled hourly health scans
              </div>
            </div>
          </div>

          {/* Recent Audits Table (Clean, readable developer data table) */}
          <div className="rounded-xl bg-white border border-slate-200 overflow-hidden shadow-xs">
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Recent Audit Runs
                </h3>
                <p className="text-xs text-slate-500">
                  Target endpoints with synthetic performance records
                </p>
              </div>
              <span className="text-xs text-slate-400 font-mono">
                Showing 3 of 12 scans
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50/75 border-b border-slate-200 text-slate-500 font-medium">
                    <th className="py-2.5 px-4">Endpoint</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">Performance</th>
                    <th className="py-2.5 px-3">Accessibility</th>
                    <th className="py-2.5 px-3">SEO</th>
                    <th className="py-2.5 px-3">Timestamp</th>
                    <th className="py-2.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    {
                      url: 'https://acme-store.com/checkout',
                      status: 'Passed',
                      perf: 98,
                      a11y: 100,
                      seo: 95,
                      time: '12m ago',
                    },
                    {
                      url: 'https://docs.acme-store.com',
                      status: 'Passed',
                      perf: 94,
                      a11y: 98,
                      seo: 96,
                      time: '2h ago',
                    },
                    {
                      url: 'https://staging.acme-store.com/pricing',
                      status: 'Warning',
                      perf: 89,
                      a11y: 96,
                      seo: 92,
                      time: 'Yesterday',
                    },
                  ].map((scan, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3 px-4 font-mono font-medium text-slate-800">
                        <div className="flex items-center gap-2">
                          <Globe className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span>{scan.url}</span>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <Badge
                          variant={scan.status === 'Passed' ? 'success' : 'warning'}
                          size="sm"
                          dot
                        >
                          {scan.status}
                        </Badge>
                      </td>
                      <td className="py-3 px-3 font-mono font-semibold text-emerald-700">
                        {scan.perf}/100
                      </td>
                      <td className="py-3 px-3 font-mono text-slate-700">
                        {scan.a11y}%
                      </td>
                      <td className="py-3 px-3 font-mono text-slate-700">
                        {scan.seo}/100
                      </td>
                      <td className="py-3 px-3 text-slate-500 whitespace-nowrap">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>{scan.time}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => setActiveTab('report')}
                          className="inline-flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-800 font-medium"
                        >
                          <span>Inspect</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Technical Website Audit Report UI (Section 8) */
        <div className="space-y-6">
          {/* Audit Report Header Panel */}
          <div className="rounded-xl bg-white border border-slate-200 p-5 shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                    HTTP 200
                  </span>
                  <h2 className="text-base font-bold font-mono text-slate-900">
                    https://acme-store.com/checkout
                  </h2>
                </div>
                <p className="text-xs text-slate-500">
                  Target device: Desktop &bull; Chromium 128 &bull; Emulated 4G network throttling &bull; Scan duration: 1.14s
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="success" size="md" dot>
                  Audit Complete
                </Badge>
                <a
                  href="https://acme-store.com/checkout"
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 text-slate-400 hover:text-slate-600 rounded-md border border-slate-200 hover:bg-slate-50 transition-colors"
                  title="Open live URL"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Four Audit Category Scores (Performance, Accessibility, Best Practices, SEO) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="p-3 rounded-lg bg-emerald-50/60 border border-emerald-200 text-left">
                <div className="text-xs font-medium text-emerald-900">Performance</div>
                <div className="text-2xl font-bold font-mono text-emerald-700 mt-1">98 <span className="text-xs text-emerald-600 font-normal">/ 100</span></div>
                <div className="text-[11px] text-emerald-800 mt-0.5">LCP 0.78s &bull; CLS 0.002</div>
              </div>

              <div className="p-3 rounded-lg bg-emerald-50/60 border border-emerald-200 text-left">
                <div className="text-xs font-medium text-emerald-900">Accessibility</div>
                <div className="text-2xl font-bold font-mono text-emerald-700 mt-1">100 <span className="text-xs text-emerald-600 font-normal">/ 100</span></div>
                <div className="text-[11px] text-emerald-800 mt-0.5">WCAG 2.1 AA passing</div>
              </div>

              <div className="p-3 rounded-lg bg-emerald-50/60 border border-emerald-200 text-left">
                <div className="text-xs font-medium text-emerald-900">Best Practices</div>
                <div className="text-2xl font-bold font-mono text-emerald-700 mt-1">96 <span className="text-xs text-emerald-600 font-normal">/ 100</span></div>
                <div className="text-[11px] text-emerald-800 mt-0.5">HTTPS &bull; HSTS verified</div>
              </div>

              <div className="p-3 rounded-lg bg-emerald-50/60 border border-emerald-200 text-left">
                <div className="text-xs font-medium text-emerald-900">SEO Health</div>
                <div className="text-2xl font-bold font-mono text-emerald-700 mt-1">95 <span className="text-xs text-emerald-600 font-normal">/ 100</span></div>
                <div className="text-[11px] text-emerald-800 mt-0.5">Meta &amp; robots parsed</div>
              </div>
            </div>
          </div>

          {/* Diagnostic Findings Section (Severity Filter & Detailed Issue Table) */}
          <div className="rounded-xl bg-white border border-slate-200 overflow-hidden shadow-xs space-y-0">
            {/* Table Header & Severity Filters */}
            <div className="px-5 py-3.5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Diagnostic Findings &amp; Recommended Fixes
                </h3>
                <p className="text-xs text-slate-500">
                  Specific technical opportunities identified during analysis
                </p>
              </div>

              {/* Severity Filter Pills */}
              <div className="flex items-center gap-1.5 text-xs">
                <button
                  type="button"
                  onClick={() => setSelectedSeverity('all')}
                  className={`px-2.5 py-1 rounded-md font-medium text-xs transition-colors ${
                    selectedSeverity === 'all'
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                  }`}
                >
                  All ({SAMPLE_FINDINGS.length})
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedSeverity('warning')}
                  className={`px-2.5 py-1 rounded-md font-medium text-xs transition-colors ${
                    selectedSeverity === 'warning'
                      ? 'bg-amber-600 text-white'
                      : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
                  }`}
                >
                  Warnings (2)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedSeverity('passed')}
                  className={`px-2.5 py-1 rounded-md font-medium text-xs transition-colors ${
                    selectedSeverity === 'passed'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                  }`}
                >
                  Passed (3)
                </button>
              </div>
            </div>

            {/* Findings Accordion List */}
            <div className="divide-y divide-slate-100">
              {filteredFindings.map((finding) => {
                const isExpanded = expandedFinding === finding.id;

                return (
                  <div key={finding.id} className="transition-colors">
                    {/* Header Row */}
                    <div
                      onClick={() => setExpandedFinding(isExpanded ? null : finding.id)}
                      className="px-5 py-3.5 flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 select-none"
                    >
                      <div className="flex items-center gap-3">
                        {finding.severity === 'critical' ? (
                          <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                        ) : finding.severity === 'warning' ? (
                          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                        ) : (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        )}

                        <div>
                          <div className="text-xs font-semibold text-slate-900">
                            {finding.title}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5">
                            Category: <span className="font-medium text-slate-700">{finding.category}</span> &bull; Impact: <span className="text-slate-600">{finding.impact}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Badge
                          variant={
                            finding.severity === 'critical'
                              ? 'danger'
                              : finding.severity === 'warning'
                              ? 'warning'
                              : 'success'
                          }
                          size="sm"
                        >
                          {finding.severity === 'critical' ? 'Critical' : finding.severity === 'warning' ? 'Warning' : 'Passed'}
                        </Badge>

                        <button
                          type="button"
                          className="p-1 text-slate-400 hover:text-slate-600"
                          aria-label={isExpanded ? 'Collapse finding details' : 'Expand finding details'}
                        >
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4" />
                          ) : (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Expandable Technical Evidence & Fix Panel */}
                    {isExpanded && (
                      <div className="px-5 pb-4 pt-1 bg-slate-50/60 border-t border-slate-100 space-y-3 text-xs">
                        <p className="text-slate-600 leading-relaxed">
                          {finding.description}
                        </p>

                        {finding.element && (
                          <div className="space-y-1">
                            <span className="text-[11px] font-semibold text-slate-700 flex items-center gap-1.5">
                              <Code className="w-3.5 h-3.5 text-slate-500" />
                              <span>Detected Element / HTTP Header</span>
                            </span>
                            <pre className="p-2.5 rounded-md bg-white border border-slate-200 text-slate-800 font-mono text-[11px] overflow-x-auto">
                              {finding.element}
                            </pre>
                          </div>
                        )}

                        <div className="p-3 rounded-lg bg-indigo-50/70 border border-indigo-100 space-y-1 text-indigo-950">
                          <span className="font-semibold text-xs text-indigo-900 block">
                            Recommended Code Fix
                          </span>
                          <p className="text-xs text-indigo-900/90 leading-normal">
                            {finding.solution}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
