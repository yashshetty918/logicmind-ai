import React from 'react';
import { CheckCircle2, ShieldAlert, Layers, CopyCheck } from 'lucide-react';

export default function ConclusionPanel({ result }) {
  if (!result) return null;

  return (
    <div className="rounded-2xl border border-slate-800/80 bg-[#0B1120] p-5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3.5">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-emerald-400" />
          <h2 className="text-base font-semibold text-white">Conclusion Tracking & Summary</h2>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            result.reachedCompletion
              ? 'border border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
              : result.contradictions.length > 0
              ? 'border border-red-500/30 bg-red-500/10 text-red-300'
              : 'border border-amber-500/30 bg-amber-500/10 text-amber-300'
          }`}
        >
          {result.reachedCompletion
            ? 'Reasoning Reached Completion'
            : result.contradictions.length > 0
            ? 'Halted on Contradiction'
            : 'Incomplete / Invalid'}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* Original Premises */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
            Original Premises ({result.originalPremises.length})
          </p>
          {result.originalPremises.length === 0 ? (
            <p className="mt-2 text-xs text-slate-500">None</p>
          ) : (
            <div className="mt-2.5 flex flex-wrap gap-2">
              {result.originalPremises.map((p) => (
                <span
                  key={p.id}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 font-mono text-xs text-blue-200"
                >
                  <span className="text-[10px] font-bold text-blue-400">{p.id}</span>
                  <span>{p.expression}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Newly Derived Conclusions */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
            Newly Derived Conclusions ({result.derivedConclusions.length})
          </p>
          {result.derivedConclusions.length === 0 ? (
            <p className="mt-2 text-xs text-slate-400">No new conclusions derived.</p>
          ) : (
            <div className="mt-2.5 flex flex-wrap gap-2">
              {result.derivedConclusions.map((d) => (
                <span
                  key={d.id}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs ${
                    d.isContradictory
                      ? 'border-red-500/40 bg-red-500/15 text-red-200'
                      : 'border-emerald-500/35 bg-emerald-500/15 text-emerald-200'
                  }`}
                >
                  {d.isContradictory ? (
                    <ShieldAlert className="h-3.5 w-3.5 text-red-400" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  )}
                  <span className="font-semibold">{d.expression}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Metrics Footer */}
      <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-3.5 sm:grid-cols-4">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-slate-500">Final Conclusions</p>
          <p className="mt-1 font-mono text-sm font-semibold text-white">
            {result.finalConclusions.length > 0 ? result.finalConclusions.join(', ') : 'None'}
          </p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-slate-500">Inference Steps</p>
          <p className="mt-1 font-mono text-sm font-semibold text-white">{result.steps.length}</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-slate-500">Rules Applied</p>
          <p className="mt-1 text-xs font-medium text-violet-300">
            {result.rulesApplied.length > 0 ? result.rulesApplied.join(', ') : 'None'}
          </p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-slate-500">Duplicate Guard</p>
          <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-cyan-300">
            <CopyCheck className="h-3.5 w-3.5" />
            <span>{result.duplicatesPrevented} prevented</span>
          </p>
        </div>
      </div>
    </div>
  );
}
