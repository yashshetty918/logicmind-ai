import React from 'react';
import { CheckCircle2, ShieldAlert } from 'lucide-react';

export default function ConclusionPanel({ result }) {
  if (!result) return null;

  return (
    <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <h2 className="text-sm font-semibold text-white">Conclusions Summary</h2>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
            result.reachedCompletion
              ? 'bg-emerald-500/15 text-emerald-300'
              : result.contradictions.length > 0
              ? 'bg-red-500/15 text-red-300'
              : 'bg-amber-500/15 text-amber-300'
          }`}
        >
          {result.reachedCompletion
            ? 'Completed'
            : result.contradictions.length > 0
            ? 'Contradiction Detected'
            : 'No New Inference'}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-300">
            Original Premises
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {result.originalPremises.length === 0 ? (
              <span className="text-xs text-slate-500">None</span>
            ) : (
              result.originalPremises.map((p) => (
                <span
                  key={p.id}
                  className="rounded border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 font-mono text-xs text-blue-200"
                >
                  {p.expression}
                </span>
              ))
            )}
          </div>
        </div>

        <div className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            Derived Conclusions
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {result.derivedConclusions.length === 0 ? (
              <span className="text-xs text-slate-400">None</span>
            ) : (
              result.derivedConclusions.map((d) => (
                <span
                  key={d.id}
                  className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-xs font-semibold ${
                    d.isContradictory
                      ? 'border-red-500/40 bg-red-500/15 text-red-200'
                      : 'border-emerald-500/35 bg-emerald-500/15 text-emerald-200'
                  }`}
                >
                  {d.isContradictory ? (
                    <ShieldAlert className="h-3 w-3" />
                  ) : (
                    <CheckCircle2 className="h-3 w-3" />
                  )}
                  {d.expression}
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-400">
        <span>
          <strong className="text-slate-200">Rules Applied:</strong>{' '}
          {result.rulesApplied.length > 0 ? result.rulesApplied.join(', ') : 'None'}
        </span>
        <span>
          <strong className="text-slate-200">Duplicates Prevented:</strong>{' '}
          {result.duplicatesPrevented}
        </span>
      </div>
    </div>
  );
}
