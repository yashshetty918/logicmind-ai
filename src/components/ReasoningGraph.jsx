import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Simple, readable visual reasoning flow:
 * Original Premises -> Inference Steps -> Final Conclusions
 */
export default function ReasoningGraph({ result }) {
  if (!result || !result.valid) return null;

  return (
    <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-4">
      <h2 className="text-sm font-semibold text-white">Reasoning Flow</h2>

      <div className="mt-3 flex flex-wrap items-center gap-2.5">
        {/* Original Premises Box */}
        <div className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-3 py-2">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-blue-300">
            Premises
          </p>
          <p className="mt-0.5 font-mono text-xs text-white">
            {result.originalPremises.map((p) => p.expression).join(', ')}
          </p>
        </div>

        {/* Dynamic Inference Steps */}
        {result.steps.map((step) => (
          <React.Fragment key={step.stepNumber}>
            <ArrowRight className="h-4 w-4 shrink-0 text-slate-500" />
            <div
              className={`rounded-lg border px-3 py-2 ${
                step.triggersContradiction
                  ? 'border-red-500/40 bg-red-500/10'
                  : 'border-violet-500/30 bg-violet-500/10'
              }`}
            >
              <p className="text-[10px] font-semibold uppercase tracking-wider text-violet-300">
                Step {step.stepNumber}: {step.ruleName}
              </p>
              <p className="mt-0.5 font-mono text-xs font-semibold text-white">
                {step.supportingPremises.map((s) => s.expression).join(' + ')} →{' '}
                <span className="text-emerald-300">{step.derivedConclusion.expression}</span>
              </p>
            </div>
          </React.Fragment>
        ))}

        {/* Final Output Box */}
        <ArrowRight className="h-4 w-4 shrink-0 text-slate-500" />
        <div
          className={`rounded-lg border px-3 py-2 ${
            result.contradictions.length > 0
              ? 'border-red-500/40 bg-red-500/10'
              : result.finalConclusions.length > 0
              ? 'border-emerald-500/35 bg-emerald-500/15'
              : 'border-amber-500/30 bg-amber-500/10'
          }`}
        >
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-300">
            Final Result
          </p>
          <p className="mt-0.5 font-mono text-xs font-bold text-white">
            {result.contradictions.length > 0
              ? 'Contradiction'
              : result.finalConclusions.length > 0
              ? result.finalConclusions.join(', ')
              : 'No new conclusion'}
          </p>
        </div>
      </div>
    </div>
  );
}
