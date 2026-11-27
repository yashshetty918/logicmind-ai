import React from 'react';
import { Cpu, Layers, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';

const CONCEPTS = [
  {
    title: 'Artificial Intelligence',
    desc: 'Focuses on building intelligent agents capable of formal knowledge manipulation and rational deduction rather than black-box guessing.',
  },
  {
    title: 'Knowledge Representation',
    desc: 'Encodes domain facts and rules as structured propositional Abstract Syntax Trees (ASTs) with canonical normalization.',
  },
  {
    title: 'Rule-Based Reasoning',
    desc: 'Applies explicit symbolic IF-THEN rules against an active Knowledge Base only when all required supporting premises hold.',
  },
  {
    title: 'Modus Ponens',
    desc: 'Affirms the consequent: given P -> Q and P, deterministically derives Q with full provenance tracking.',
  },
  {
    title: 'Modus Tollens',
    desc: 'Denies the antecedent: given P -> Q and NOT Q, deterministically derives NOT P via contrapositive logic.',
  },
  {
    title: 'Forward Chaining',
    desc: 'Data-driven reasoning loop where newly derived conclusions immediately become premises for subsequent inference steps.',
  },
  {
    title: 'Logical Inference & Verification',
    desc: 'Prevents duplicate entries, enforces iteration limits, and flags contradictions such as P alongside derived NOT P.',
  },
];

const WORKFLOW_STAGES = [
  {
    step: '01',
    title: 'Lexical & Syntax Parsing',
    detail: 'Tokenizes premises and builds a validated AST, rejecting malformed operators or incomplete expressions.',
  },
  {
    step: '02',
    title: 'Normalization & Validation',
    detail: 'Canonicalizes expressions, checks duplicate inputs, and flags immediate conflicts in the knowledge base.',
  },
  {
    step: '03',
    title: 'Forward-Chaining Engine',
    detail: 'Iteratively matches Modus Ponens, Modus Tollens, Conjunction, Disjunction, and Double Negation rules.',
  },
  {
    step: '04',
    title: 'Trace & Graph Generation',
    detail: 'Records numbered reasoning steps, provenance links, contradictions, and renders the live derivation DAG.',
  },
];

export default function About() {
  return (
    <div className="space-y-6">
      {/* Header Card */}
      <section className="rounded-2xl border border-slate-800/80 bg-[#0B1120] p-6 shadow-lg">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 p-3 text-white shadow-glow">
            <Cpu className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
              VTU 2022 CSE Mini Project
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white">
              AI-Based Logical Reasoning Using Inference Rules
            </h2>
            <p className="mt-3 tv-text-base text-sm leading-relaxed text-slate-300">
              <strong className="text-white">Problem Statement: </strong>
              Develop a reasoning engine that applies logical inference rules to derive conclusions
              from given premises. The system accepts logical premises, validates expressions,
              matches applicable inference rules, executes multi-step forward chaining, prevents
              duplicates, detects contradictions, and renders a transparent reasoning trace.
            </p>
          </div>
        </div>
      </section>

      {/* Engine Scope & Honesty Statement */}
      <section className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" />
          <div>
            <h3 className="text-sm font-bold text-blue-200">
              Deterministic Symbolic Engine Scope
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
              LOGICMIND AI implements a strict, limited rule-based propositional reasoning engine—not
              a general-purpose generative AI or probabilistic language model. Every derived
              conclusion is mathematically proven from the entered premises using sound rules of
              deductive inference, with zero randomness and zero unverified predictions.
            </p>
          </div>
        </div>
      </section>

      {/* System Architecture & Workflow */}
      <section className="rounded-2xl border border-slate-800/80 bg-[#0B1120] p-6 shadow-lg">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-violet-400" />
          <h3 className="text-lg font-bold text-white">System Architecture &amp; Workflow</h3>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {WORKFLOW_STAGES.map((stage, idx) => (
            <div
              key={stage.step}
              className="relative rounded-xl border border-slate-800 bg-slate-900/70 p-4"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-md bg-violet-500/20 px-2 py-0.5 font-mono text-xs font-bold text-violet-300">
                  STAGE {stage.step}
                </span>
                {idx < WORKFLOW_STAGES.length - 1 && (
                  <ArrowRight className="hidden h-4 w-4 text-slate-600 xl:block" />
                )}
              </div>
              <h4 className="mt-3 text-sm font-bold text-white">{stage.title}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{stage.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Core Concepts Grid */}
      <section className="rounded-2xl border border-slate-800/80 bg-[#0B1120] p-6 shadow-lg">
        <h3 className="text-lg font-bold text-white">Core AI &amp; Logic Concepts</h3>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CONCEPTS.map((c) => (
            <div
              key={c.title}
              className="rounded-xl border border-slate-800 bg-slate-950/60 p-4"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <h4 className="text-sm font-semibold text-white">{c.title}</h4>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
