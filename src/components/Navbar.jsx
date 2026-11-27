import React from 'react';
import { Menu, Monitor, Sparkles, Play } from 'lucide-react';

const ROUTE_TITLES = {
  dashboard: {
    title: 'System Dashboard',
    subtitle: 'Overview of symbolic knowledge base, inference metrics, and reasoning status',
  },
  workspace: {
    title: 'Reasoning Workspace',
    subtitle: 'Enter premises, validate syntax, and inspect step-by-step forward chaining',
  },
  rules: {
    title: 'Inference Rules Reference',
    subtitle: 'Formal deductive rules, schemas, and interactive examples',
  },
  history: {
    title: 'Inference History',
    subtitle: 'Saved reasoning sessions from this browser',
  },
  tests: {
    title: 'Automated Test Cases',
    subtitle: 'Live verification suite executing all 10 compulsory logic tests',
  },
  about: {
    title: 'About Project',
    subtitle: 'AI-Based Logical Reasoning Using Inference Rules — Architecture & Concepts',
  },
};

export default function Navbar({
  activeRoute,
  onOpenMobile,
  presentationMode,
  onTogglePresentation,
  onNavigate,
  status,
}) {
  const info = ROUTE_TITLES[activeRoute] || ROUTE_TITLES.dashboard;

  const statusMeta = {
    idle: { label: 'Ready', dot: 'bg-cyan-400', badge: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300' },
    completed: { label: 'Inference Complete', dot: 'bg-emerald-400', badge: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300' },
    contradiction: { label: 'Contradiction Flagged', dot: 'bg-red-400', badge: 'border-red-500/30 bg-red-500/10 text-red-300' },
    no_inference: { label: 'No Rules Fired', dot: 'bg-amber-400', badge: 'border-amber-500/30 bg-amber-500/10 text-amber-300' },
    already_known: { label: 'Facts Already Known', dot: 'bg-blue-400', badge: 'border-blue-500/30 bg-blue-500/10 text-blue-300' },
    invalid: { label: 'Validation Error', dot: 'bg-red-400', badge: 'border-red-500/30 bg-red-500/10 text-red-300' },
  }[status || 'idle'];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#060913]/90 px-4 py-3.5 backdrop-blur-md sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobile}
            className="rounded-lg border border-slate-800 bg-slate-900 p-2 text-slate-300 hover:bg-slate-800 hover:text-white lg:hidden"
            aria-label="Open navigation menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                {info.title}
              </h1>
              <span
                className={`hidden items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium sm:inline-flex ${statusMeta.badge}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${statusMeta.dot}`} />
                {statusMeta.label}
              </span>
            </div>
            <p className="text-xs text-slate-400 sm:text-sm">{info.subtitle}</p>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onTogglePresentation}
            title="Toggle large-text Presentation / Smart TV display mode"
            className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition-all sm:text-sm ${
              presentationMode
                ? 'border-cyan-400/50 bg-cyan-500/20 text-cyan-200 shadow-glow'
                : 'border-slate-700/80 bg-slate-900/90 text-slate-300 hover:border-slate-600 hover:text-white'
            }`}
          >
            <Monitor className="h-4 w-4" />
            <span className="hidden sm:inline">
              {presentationMode ? 'TV / Presentation: ON' : 'Presentation Mode'}
            </span>
          </button>

          {activeRoute !== 'workspace' && (
            <button
              type="button"
              onClick={() => onNavigate('workspace')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-3.5 py-2 text-xs font-semibold text-white shadow-glow transition hover:from-blue-500 hover:to-violet-500 sm:text-sm"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Open Workspace</span>
            </button>
          )}
          {activeRoute === 'workspace' && (
            <span className="hidden items-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3 py-2 text-xs font-medium text-violet-300 md:inline-flex">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Forward Chaining Active</span>
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
