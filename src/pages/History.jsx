import React from 'react';
import { Trash2, RotateCcw, ExternalLink } from 'lucide-react';

export default function History({ history, onReopenSession, onDeleteSession, onClearHistory }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-lg font-bold text-white">Inference History</h1>
          <p className="text-xs text-slate-400">
            Previous reasoning runs saved in this browser ({history.length}).
          </p>
        </div>

        <button
          type="button"
          onClick={onClearHistory}
          disabled={history.length === 0}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-slate-300 hover:border-red-500/40 hover:text-red-300 disabled:opacity-40"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Clear History</span>
        </button>
      </div>

      {history.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 bg-[#0B1120] p-8 text-center text-sm text-slate-400">
          No sessions recorded yet. Run reasoning in the Reasoner tab to record history.
        </div>
      ) : (
        <div className="space-y-2.5">
          {history.map((entry) => (
            <div
              key={entry.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0B1120] p-4"
            >
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono font-bold text-white">
                    Session #{entry.sessionNumber}
                  </span>
                  <span className="rounded bg-slate-800 px-2 py-0.5 text-[11px] uppercase text-slate-300">
                    {entry.status.replace('_', ' ')}
                  </span>
                  <span className="text-slate-500">
                    {new Date(entry.timestamp).toLocaleTimeString()}
                  </span>
                </div>
                <p className="font-mono text-xs text-blue-300">
                  Premises: {entry.premises.join(' | ')}
                </p>
                <p className="font-mono text-xs text-emerald-300">
                  Derived:{' '}
                  {entry.derivedConclusions.length > 0
                    ? entry.derivedConclusions.join(', ')
                    : 'None'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onReopenSession(entry.premises)}
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-600/20 px-2.5 py-1.5 text-xs font-medium text-blue-300 hover:bg-blue-600 hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Reopen</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteSession(entry.id)}
                  aria-label={`Delete session ${entry.sessionNumber}`}
                  className="rounded-lg p-1.5 text-slate-500 hover:text-red-400"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
