import React from 'react';
import { ArrowRight, GitCommit, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

export default function InferenceTrace({ result }) {
  if (!result) {
    return (
      <div className="rounded-2xl border border-slate-800/80 bg-[#0B1120] p-6 shadow-lg">
        <h2 className="text-base font-semibold text-white">Step-by-Step Inference Trace</h2>
        <p className="mt-2 text-sm text-slate-400">
          Click <span className="font-semibold text-blue-400">Run Logical Reasoning</span> to
          execute the symbolic inference engine and view every deductive step.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-800/80 bg-[#0B1120] p-5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3.5">
        <div>
          <h2 className="text-base font-semibold text-white">Step-by-Step Inference Trace</h2>
          <p className="text-xs text-slate-400">
            Exact provenance from supporting premises to each derived conclusion
          </p>
        </div>
        <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-300">
          {result.steps.length} Step{result.steps.length === 1 ? '' : 's'} • {result.executionTimeMs} ms
        </span>
      </div>

      {/* Validation Errors */}
      {!result.valid && result.errors.length > 0 && (
        <div className="mt-4 space-y-2">
          {result.errors.map((err, i) => (
            <div
              key={i}
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-200"
            >
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
              <div>
                <p className="font-semibold text-red-300">Syntax Validation Error</p>
                <p className="mt-0.5 text-xs text-red-200/90 sm:text-sm">{err.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Contradiction Banner */}
      {result.contradictions.length > 0 && (
        <div className="mt-4 space-y-2">
          {result.contradictions.map((c, idx) => (
            <div
              key={idx}
              role="alert"
              className="flex items-start gap-3 rounded-xl border border-red-500/50 bg-red-950/50 p-4 text-sm text-red-100"
            >
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" />
              <div>
                <p className="font-semibold text-red-300">Contradiction Detected</p>
                <p className="mt-0.5 tv-text-base text-red-100">{c.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Warnings (e.g., duplicate input) */}
      {result.warnings
        .filter((w) => w.code !== 'CONTRADICTION_DETECTED' && w.code !== 'INPUT_CONTRADICTION')
        .map((w, idx) => (
          <div
            key={idx}
            className="mt-3 flex items-start gap-2.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200 sm:text-sm"
          >
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <span>{w.message}</span>
          </div>
        ))}

      {/* No Steps State */}
      {result.valid && result.steps.length === 0 && (
        <div className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
            <div>
              <p className="font-semibold text-amber-200">No Inference Steps Executed</p>
              <p className="mt-1 tv-text-base text-sm text-amber-100/90">{result.statusMessage}</p>
            </div>
          </div>
        </div>
      )}

      {/* Reasoning Timeline Steps */}
      {result.steps.length > 0 && (
        <div className="relative mt-5 space-y-4 pl-4 before:absolute before:bottom-4 before:left-[1.35rem] before:top-4 before:w-0.5 before:bg-gradient-to-b before:from-blue-500/60 before:via-violet-500/60 before:to-emerald-500/60">
          {result.steps.map((step) => (
            <div key={step.stepNumber} className="relative pl-6">
              <div
                className={`absolute left-0 top-5 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full ring-4 ring-[#0B1120] ${
                  step.triggersContradiction
                    ? 'bg-red-500 text-white'
                    : 'bg-gradient-to-br from-blue-500 to-violet-500 text-white'
                }`}
              >
                <GitCommit className="h-3 w-3" />
              </div>

              <div
                className={`rounded-xl border p-4 transition ${
                  step.triggersContradiction
                    ? 'border-red-500/40 bg-red-950/25'
                    : 'border-slate-800 bg-slate-900/75 hover:border-slate-700'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-blue-500/20 px-2.5 py-0.5 font-mono text-xs font-bold uppercase tracking-wider text-blue-300 ring-1 ring-blue-500/30">
                      STEP {step.stepNumber}
                    </span>
                    <span className="rounded-md bg-violet-500/20 px-2.5 py-0.5 text-xs font-semibold text-violet-300 ring-1 ring-violet-500/30">
                      {step.ruleName}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-cyan-300">{step.operation}</span>
                </div>

                {/* Premises -> Derived Conclusion */}
                <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto_1fr] md:items-center">
                  <div className="space-y-1.5 rounded-lg border border-slate-800 bg-slate-950/70 p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Supporting Premises
                    </p>
                    {step.supportingPremises.map((p, idx) => (
                      <div key={`${p.id}-${idx}`} className="flex items-center gap-2">
                        <span
                          className={`rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold ${
                            p.origin === 'derived'
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-blue-500/20 text-blue-300'
                          }`}
                        >
                          {p.id}
                        </span>
                        <span className="tv-mono font-mono text-sm text-slate-200">
                          {p.expression}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="hidden justify-center md:flex">
                    <ArrowRight className="h-5 w-5 text-cyan-400" />
                  </div>

                  <div
                    className={`rounded-lg border p-3 ${
                      step.triggersContradiction
                        ? 'border-red-500/40 bg-red-500/10'
                        : 'border-emerald-500/30 bg-emerald-500/10'
                    }`}
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Derived Conclusion
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      {step.triggersContradiction ? (
                        <AlertTriangle className="h-4 w-4 shrink-0 text-red-400" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      )}
                      <span className="tv-mono font-mono text-base font-bold text-white">
                        {step.derivedConclusion.expression}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-3 tv-text-base text-xs leading-relaxed text-slate-300 sm:text-sm">
                  <span className="font-semibold text-slate-200">Explanation: </span>
                  {step.explanation}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Duplicate Prevention Log */}
      {result.skippedDuplicates.length > 0 && (
        <div className="mt-5 rounded-xl border border-cyan-500/25 bg-cyan-500/5 p-3.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
            Duplicate Prevention Guard ({result.skippedDuplicates.length})
          </p>
          <ul className="mt-1.5 space-y-1 text-xs text-slate-300">
            {result.skippedDuplicates.map((dup, i) => (
              <li key={i} className="font-mono">
                • {dup.ruleName} ({dup.supportingPremises.join(', ')}) → {dup.expression} [Skipped: already known]
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
