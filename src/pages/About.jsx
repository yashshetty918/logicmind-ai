import React from 'react';

const CONCEPTS = [
  'Artificial Intelligence',
  'Knowledge Representation',
  'Rule-Based Reasoning',
  'Modus Ponens',
  'Modus Tollens',
  'Forward Chaining',
  'Logical Inference',
];

export default function About() {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
          VTU 2022 CSE Mini Project
        </p>
        <h1 className="mt-1 text-xl font-bold text-white">
          AI-Based Logical Reasoning Using Inference Rules
        </h1>
        <p className="mt-3 tv-text-base text-sm leading-relaxed text-slate-300">
          <strong className="text-white">Problem Statement: </strong>
          Develop a reasoning engine that applies logical inference rules (such as Modus Ponens and
          Modus Tollens) to derive conclusions from given premises, validate inputs, prevent
          duplicate conclusions, detect contradictions, and display a clear step-by-step trace.
        </p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-5">
        <h2 className="text-sm font-bold text-white">How It Works (System Workflow)</h2>
        <ol className="mt-2.5 list-inside list-decimal space-y-1.5 text-xs text-slate-300 sm:text-sm">
          <li>
            <strong>Parser &amp; Validator:</strong> Checks premise syntax and rejects invalid
            expressions before execution.
          </li>
          <li>
            <strong>Rule Matching &amp; Forward Chaining:</strong> Applies Modus Ponens, Modus
            Tollens, and compound rules iteratively so derived facts feed later steps.
          </li>
          <li>
            <strong>Safety Checks:</strong> Prevents duplicate conclusions, detects contradictions
            (e.g., <code className="text-red-300">P</code> and{' '}
            <code className="text-red-300">NOT P</code>), and halts cleanly.
          </li>
          <li>
            <strong>Trace Output:</strong> Displays numbered reasoning steps and final conclusions.
          </li>
        </ol>
        <p className="mt-3 text-xs text-slate-400">
          Note: This system implements a deterministic symbolic rule-based reasoning engine, not a
          probabilistic or general-purpose generative AI model.
        </p>
      </div>

      <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-5">
        <h2 className="text-sm font-bold text-white">Core Concepts</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {CONCEPTS.map((concept) => (
            <span
              key={concept}
              className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-medium text-slate-200"
            >
              {concept}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
