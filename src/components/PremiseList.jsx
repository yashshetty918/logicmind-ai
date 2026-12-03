import React from 'react';
import { Trash2, Play, RotateCcw } from 'lucide-react';

export default function PremiseList({
  premises,
  onRemovePremise,
  onRunReasoning,
  onClearAll,
}) {
  return (
    <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-white">
          Entered Premises ({premises.length})
        </h2>
        <button
          type="button"
          onClick={onClearAll}
          disabled={premises.length === 0}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:border-red-500/40 hover:text-red-300 disabled:opacity-40"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Clear All</span>
        </button>
      </div>

      <div className="mt-3 space-y-2">
        {premises.length === 0 ? (
          <p className="rounded-lg border border-dashed border-slate-800 py-5 text-center text-xs text-slate-500">
            No premises added. Add one above or load a sample.
          </p>
        ) : (
          premises.map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center justify-between gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="font-mono text-xs font-semibold text-blue-400">
                  P{idx + 1}
                </span>
                <span className="tv-mono truncate font-mono text-sm text-white">
                  {item}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onRemovePremise(idx)}
                aria-label={`Remove premise ${item}`}
                className="rounded p-1 text-slate-500 hover:bg-red-500/15 hover:text-red-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))
        )}
      </div>

      <button
        type="button"
        onClick={onRunReasoning}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2.5 text-sm font-semibold text-white hover:from-blue-500 hover:to-violet-500"
      >
        <Play className="h-4 w-4 fill-current" />
        <span>Run Reasoning</span>
      </button>
    </div>
  );
}
