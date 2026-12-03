import React from 'react';
import { Cpu, Monitor } from 'lucide-react';

const TABS = [
  { id: 'workspace', label: 'Reasoner' },
  { id: 'rules', label: 'Rules' },
  { id: 'tests', label: 'Test Cases' },
  { id: 'history', label: 'History' },
  { id: 'about', label: 'About' },
];

export default function Navbar({
  activeRoute,
  onNavigate,
  presentationMode,
  onTogglePresentation,
  historyCount,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#0B1120]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate('workspace')}
          className="flex items-center gap-2.5 text-left"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 text-white">
            <Cpu className="h-5 w-5" />
          </div>
          <div>
            <span className="text-base font-bold tracking-tight text-white">
              LOGICMIND <span className="text-cyan-400">AI</span>
            </span>
            <p className="hidden text-[11px] text-slate-400 sm:block">
              Logical Reasoning &amp; Inference Engine
            </p>
          </div>
        </button>

        {/* Simple Top Navigation */}
        <nav className="flex flex-wrap items-center gap-1" aria-label="Main navigation">
          {TABS.map((tab) => {
            const isActive = activeRoute === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition sm:text-sm ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {tab.label}
                {tab.id === 'history' && historyCount > 0 ? ` (${historyCount})` : ''}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onTogglePresentation}
            title="Toggle larger text for TV or projector presentation"
            className={`ml-1 inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition ${
              presentationMode
                ? 'border-cyan-400 bg-cyan-500/20 text-cyan-200'
                : 'border-slate-700 bg-slate-900 text-slate-300 hover:text-white'
            }`}
          >
            <Monitor className="h-3.5 w-3.5" />
            <span className="hidden md:inline">{presentationMode ? 'TV Mode: ON' : 'TV Mode'}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
