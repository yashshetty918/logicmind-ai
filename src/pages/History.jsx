import React from 'react';
import { History as HistoryIcon, Trash2, RotateCcw, ExternalLink } from 'lucide-react';

const STATUS_BADGES = {
  completed: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  contradiction: 'border-red-500/30 bg-red-500/10 text-red-300',
  no_inference: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  already_known: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
  invalid: 'border-red-500/30 bg-red-500/10 text-red-300',
};

export default function History({ history, onReopenSession, onDeleteSession, onClearHistory }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800/80 bg-[#0B1120] p-5 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-violet-500/30 bg-violet-500/10 p-2.5 text-violet-400">
            <HistoryIcon className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Inference Session History</h2>
            <p className="text-xs text-slate-400 sm:text-sm">
              Stored locally in your browser ({history.length} saved session
              {history.length === 1 ? '' : 's'})
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClearHistory}
          disabled={history.length === 0}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-300 transition hover:border-red-500/40 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Clear History</span>
        </button>
      </div>

      {history.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-800 bg-[#0B1120] p-10 text-center">
          <p className="text-base font-semibold text-slate-300">No inference sessions recorded yet</p>
          <p className="mt-1 text-sm text-slate-500">
            Execute a reasoning run in the Reasoning Workspace to save it to session history.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {history.map((entry) => {
            const badgeCls = STATUS_BADGES[entry.status] || STATUS_BADGES.no_inference;
            return (
              <div
                key={entry.id}
                className="rounded-2xl border border-slate-800/80 bg-[#0B1120] p-5 shadow-lg transition hover:border-slate-700"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-slate-800 px-2.5 py-1 font-mono text-xs font-bold text-white">
                      Session #{entry.sessionNumber}
                    </span>
                    <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold uppercase ${badgeCls}`}>
                      {entry.status.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-slate-500">
                      {new Date(entry.timestamp).toLocaleString()}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onReopenSession(entry.premises)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600/20 px-3 py-1.5 text-xs font-semibold text-blue-300 ring-1 ring-blue-500/30 transition hover:bg-blue-600 hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Reopen</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteSession(entry.id)}
                      aria-label={`Delete session ${entry.sessionNumber}`}
                      className="rounded-xl border border-slate-800 p-1.5 text-slate-400 transition hover:border-red-500/40 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
                  <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Input Premises
                    </p>
                    <p className="mt-1 font-mono text-xs text-blue-200">
                      {entry.premises.join(' | ')}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Derived Conclusions
                    </p>
                    <p className="mt-1 font-mono text-xs text-emerald-300">
                      {entry.derivedConclusions.length > 0
                        ? entry.derivedConclusions.join(', ')
                        : 'None'}
                    </p>
                  </div>

                  <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Rules Applied ({entry.stepsCount} step{entry.stepsCount === 1 ? '' : 's'})
                    </p>
                    <p className="mt-1 text-xs text-violet-300">
                      {entry.rulesApplied.length > 0 ? entry.rulesApplied.join(', ') : 'None'}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
