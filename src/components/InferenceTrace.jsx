import React from 'react';
import { AlertTriangle, CheckCircle2, Info, ArrowRight } from 'lucide-react';

export default function InferenceTrace({ result }) {
  if (!result) {
    return (
      <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-5 text-sm text-slate-400">
        Click <strong className="text-white">Run Reasoning</strong> to derive conclusions and view
        the step-by-step trace.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h2 className="text-sm font-semibold text-white">Step-by-Step Inference Trace</h2>
        <span className="font-mono text-xs text-slate-400">
          {result.steps.length} Step{result.steps.length === 1 ? '' : 's'}
        </span>
      </div>

      {/* Validation Errors */}
      {!result.valid &&
        result.errors.map((err, i) => (
          <div
            key={i}
            role="alert"
            className="mt-3 flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-200 sm:text-sm"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
            <span>{err.message}</span>
          </div>
        ))}

      {/* Contradictions */}
      {result.contradictions.map((c, idx) => (
        <div
          key={idx}
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-lg border border-red-500/50 bg-red-950/50 p-3 text-xs text-red-200 sm:text-sm"
        >
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
          <div>
            <strong className="text-red-300">Contradiction Warning: </strong>
            {c.message}
          </div>
        </div>
      ))}

      {/* No Steps Message */}
      {result.valid && result.steps.length === 0 && (
        <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-200 sm:text-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <span>{result.statusMessage}</span>
        </div>
      )}

      {/* Trace Steps */}
      {result.steps.length > 0 && (
        <div className="mt-3 space-y-3">
          {result.steps.map((step) => (
            <div
              key={step.stepNumber}
              className={`rounded-lg border p-3.5 ${
                step.triggersContradiction
                  ? 'border-red-500/40 bg-red-950/20'
                  : 'border-slate-800 bg-slate-900/70'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-blue-500/20 px-2 py-0.5 font-mono text-xs font-bold text-blue-300">
                    STEP {step.stepNumber}
                  </span>
                  <span className="text-xs font-semibold text-violet-300">
                    {step.ruleName}
                  </span>
                </div>
                <span className="font-mono text-xs text-cyan-300">{step.operation}</span>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-400">Using:</span>
                {step.supportingPremises.map((p, idx) => (
                  <span
                    key={`${p.id}-${idx}`}
                    className="rounded border border-slate-700 bg-slate-950 px-2 py-0.5 font-mono text-slate-200"
                  >
                    {p.expression}
                  </span>
                ))}
                <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
                <span className="inline-flex items-center gap-1 rounded border border-emerald-500/35 bg-emerald-500/15 px-2 py-0.5 font-mono font-bold text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  {step.derivedConclusion.expression}
                </span>
              </div>

              <p className="mt-2 tv-text-base text-xs text-slate-300">{step.explanation}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
