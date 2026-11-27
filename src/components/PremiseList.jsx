import React from 'react';
import { Trash2, Play, RotateCcw, ListChecks, AlertTriangle } from 'lucide-react';
import { parseExpression } from '../engine/parser.js';
import { classifyAst } from '../engine/normalizer.js';

const TYPE_BADGE_STYLES = {
  Implication: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
  Negation: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
  Conjunction: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
  Disjunction: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  Proposition: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  Invalid: 'border-red-500/40 bg-red-500/15 text-red-300',
};

export default function PremiseList({
  premises,
  onRemovePremise,
  onRunReasoning,
  onClearAll,
}) {
  return (
    <div className="rounded-2xl border border-slate-800/80 bg-[#0B1120] p-5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ListChecks className="h-4 w-4 text-blue-400" />
          <h2 className="text-base font-semibold text-white">
            Knowledge Base ({premises.length})
          </h2>
        </div>

        <button
          type="button"
          onClick={onClearAll}
          disabled={premises.length === 0}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-red-500/40 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Clear All</span>
        </button>
      </div>

      {/* Premise Items */}
      <div className="mt-4 space-y-2">
        {premises.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-800 bg-slate-950/50 px-4 py-8 text-center">
            <p className="text-sm font-medium text-slate-400">No premises in the knowledge base</p>
            <p className="mt-1 text-xs text-slate-500">
              Add premises above or choose a sample reasoning scenario to begin.
            </p>
          </div>
        ) : (
          premises.map((item, idx) => {
            const parsed = parseExpression(item);
            const category = parsed.ok ? classifyAst(parsed.ast) : 'Invalid';
            const badgeStyle = TYPE_BADGE_STYLES[category];

            return (
              <div
                key={`${item}-${idx}`}
                className={`group flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition ${
                  parsed.ok
                    ? 'border-slate-800 bg-slate-900/70 hover:border-slate-700'
                    : 'border-red-500/40 bg-red-500/10'
                }`}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-800 font-mono text-xs font-semibold text-slate-300">
                    P{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="tv-mono truncate font-mono text-sm font-medium text-white">
                      {item}
                    </p>
                    {!parsed.ok && (
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-red-300">
                        <AlertTriangle className="h-3 w-3 shrink-0" />
                        <span>{parsed.error}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span
                    className={`hidden rounded-md border px-2 py-0.5 text-[11px] font-medium sm:inline-block ${badgeStyle}`}
                  >
                    {category}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemovePremise(idx)}
                    aria-label={`Remove premise ${item}`}
                    className="rounded-lg p-1.5 text-slate-500 transition hover:bg-red-500/15 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Run Reasoning Action */}
      <button
        type="button"
        onClick={onRunReasoning}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:from-blue-500 hover:via-violet-500 hover:to-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-400/50"
      >
        <Play className="h-4 w-4 fill-current" />
        <span>Run Logical Reasoning</span>
      </button>
    </div>
  );
}
