import React from 'react';
import { BookOpen, Play, ArrowRight } from 'lucide-react';
import { INFERENCE_RULES } from '../engine/rules.js';

const COLOR_MAP = {
  blue: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
  violet: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
  cyan: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300',
  emerald: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
  amber: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
  rose: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
};

export default function InferenceRules({ onTryExample }) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-800/80 bg-[#0B1120] p-5 shadow-lg">
        <div className="flex items-start gap-3">
          <div className="rounded-xl border border-blue-500/30 bg-blue-500/10 p-2.5 text-blue-400">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">Formal Deductive Inference Rules</h2>
            <p className="mt-1 text-sm text-slate-400">
              LOGICMIND AI derives conclusions strictly through sound symbolic rules of
              propositional logic. Click <strong className="text-slate-200">Try in Workspace</strong>{' '}
              on any rule to execute its example live.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {INFERENCE_RULES.map((rule) => {
          const badgeCls = COLOR_MAP[rule.color] || COLOR_MAP.blue;
          return (
            <article
              key={rule.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-[#0B1120] p-5 shadow-lg transition hover:border-slate-700"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className={`inline-block rounded-lg border px-2.5 py-0.5 text-xs font-semibold ${badgeCls}`}>
                      {rule.latinAlias}
                    </span>
                    <h3 className="mt-2 text-xl font-bold text-white">{rule.name}</h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onTryExample(rule.example.premises)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600/20 px-3 py-2 text-xs font-semibold text-blue-300 ring-1 ring-blue-500/30 transition hover:bg-blue-600 hover:text-white"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Try in Workspace</span>
                  </button>
                </div>

                {/* Logical Formula Box */}
                <div className="mt-4 rounded-xl border border-slate-800 bg-[#060913] px-4 py-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Logical Formula
                  </p>
                  <p className="tv-mono mt-1 font-mono text-base font-bold text-cyan-300">
                    {rule.formula}
                  </p>
                </div>

                {/* Visual Representation */}
                <div className="mt-4 rounded-xl border border-slate-800/80 bg-slate-950/60 p-3.5">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Visual Deduction Pattern
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {rule.premisesSchema.map((ps) => (
                        <span
                          key={ps}
                          className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-blue-200"
                        >
                          {ps}
                        </span>
                      ))}
                    </div>
                    <ArrowRight className="h-4 w-4 text-slate-500" />
                    <span className="rounded-lg border border-violet-500/30 bg-violet-500/10 px-2.5 py-1 text-xs font-semibold text-violet-300">
                      {rule.name}
                    </span>
                    <ArrowRight className="h-4 w-4 text-slate-500" />
                    <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-bold text-emerald-300">
                      {rule.conclusionSchema}
                    </span>
                  </div>
                </div>

                {/* Explanation */}
                <p className="mt-4 tv-text-base text-sm leading-relaxed text-slate-300">
                  {rule.explanation}
                </p>
              </div>

              {/* Example */}
              <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Example: {rule.example.title}
                </p>
                <ul className="mt-2 space-y-1 text-xs text-slate-300">
                  {rule.example.naturalLanguage.map((line, i) => (
                    <li key={i}>• {line}</li>
                  ))}
                </ul>
                <p className="mt-2 font-mono text-xs text-cyan-300">
                  Premises: {rule.example.premises.join(' | ')}
                </p>
                <p className="mt-1 text-xs font-semibold text-emerald-300">
                  {rule.example.conclusionText}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
