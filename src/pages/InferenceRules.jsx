import React from 'react';
import { Play } from 'lucide-react';
import { INFERENCE_RULES } from '../engine/rules.js';

export default function InferenceRules({ onTryExample }) {
  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-lg font-bold text-white">Inference Rules</h1>
        <p className="text-xs text-slate-400 sm:text-sm">
          Core deductive rules implemented in the LOGICMIND AI reasoning engine.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {INFERENCE_RULES.map((rule) => (
          <div
            key={rule.id}
            className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0B1120] p-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-white">{rule.name}</h2>
                <button
                  type="button"
                  onClick={() => onTryExample(rule.example.premises)}
                  className="inline-flex items-center gap-1 rounded-lg bg-blue-600/20 px-2.5 py-1 text-xs font-medium text-blue-300 hover:bg-blue-600 hover:text-white"
                >
                  <Play className="h-3 w-3 fill-current" />
                  <span>Try</span>
                </button>
              </div>

              <div className="mt-2.5 rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 font-mono text-sm font-semibold text-cyan-300">
                {rule.formula}
              </div>

              <p className="mt-2.5 tv-text-base text-xs leading-relaxed text-slate-300 sm:text-sm">
                {rule.explanation}
              </p>
            </div>

            <div className="mt-3 rounded-lg border border-slate-800 bg-slate-900/60 p-3 text-xs">
              <p className="font-semibold text-slate-300">Example: {rule.example.title}</p>
              <p className="mt-1 font-mono text-blue-300">
                Input: {rule.example.premises.join(' | ')}
              </p>
              <p className="mt-0.5 font-mono text-emerald-300">
                Output: {rule.example.conclusion}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
