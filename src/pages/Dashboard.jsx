import React from 'react';
import {
  Cpu,
  Play,
  FlaskConical,
  BookOpen,
  ShieldCheck,
  ArrowRight,
  Zap,
  GitBranch,
  History,
} from 'lucide-react';
import StatisticsCards from '../components/StatisticsCards.jsx';
import { INFERENCE_RULES, SAMPLE_PROBLEMS } from '../engine/rules.js';

export default function Dashboard({
  premises,
  result,
  history,
  onNavigate,
  onLoadAndRunSample,
}) {
  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-gradient-to-br from-[#0F172A] via-[#0B1120] to-[#131B36] p-6 shadow-xl sm:p-8">
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-600/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-violet-600/15 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
              <Cpu className="h-3.5 w-3.5" />
              <span>AI-Based Logical Reasoning Using Inference Rules</span>
            </div>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              LOGICMIND AI
            </h2>
            <p className="mt-1 text-sm font-medium text-blue-300 sm:text-base">
              Intelligent Logical Reasoning &amp; Inference Engine
            </p>
            <p className="mt-3 tv-text-base text-sm leading-relaxed text-slate-300">
              A deterministic, symbolic AI reasoning platform that validates propositional premises,
              applies formal deductive inference rules (Modus Ponens, Modus Tollens, and compound
              logic), tracks multi-step forward chaining, prevents duplicates, and detects
              contradictions—without random or probabilistic guessing.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('workspace')}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:from-blue-500 hover:to-violet-500"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Launch Reasoning Workspace</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('tests')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-cyan-500/40 hover:text-white"
              >
                <FlaskConical className="h-4 w-4 text-cyan-400" />
                <span>Run 10 Compulsory Tests</span>
              </button>
            </div>
          </div>

          {/* Active Rules Indicator Card */}
          <div className="w-full rounded-2xl border border-slate-800 bg-slate-950/75 p-4 lg:w-80">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Active Inference Rules
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{INFERENCE_RULES.length} Active</span>
              </span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {INFERENCE_RULES.map((rule) => (
                <span
                  key={rule.id}
                  className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-200"
                >
                  {rule.name}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('rules')}
              className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-cyan-400 hover:text-cyan-300"
            >
              <span>Inspect formal rule formulas</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Live Statistics */}
      <StatisticsCards premisesCount={premises.length} result={result} />

      {/* Quick Start Sample Scenarios + System Highlights */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-800/80 bg-[#0B1120] p-5 shadow-lg lg:col-span-7">
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-amber-400" />
              <h3 className="text-base font-semibold text-white">One-Click Reasoning Scenarios</h3>
            </div>
            <span className="text-xs text-slate-400">Loads &amp; runs live</span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {SAMPLE_PROBLEMS.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => onLoadAndRunSample(sample)}
                className="group flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/65 p-3.5 text-left transition hover:border-blue-500/40 hover:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-blue-500/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-blue-300">
                      {sample.category}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-cyan-400" />
                  </div>
                  <p className="mt-2 text-sm font-semibold text-white">{sample.title}</p>
                  <p className="mt-1 text-xs text-slate-400">{sample.description}</p>
                </div>
                <p className="mt-2.5 truncate font-mono text-[11px] text-cyan-300/90">
                  {sample.premises.join('  |  ')}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* Recent Sessions & Quick Links */}
        <div className="space-y-4 lg:col-span-5">
          <div className="rounded-2xl border border-slate-800/80 bg-[#0B1120] p-5 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-2">
                <GitBranch className="h-4 w-4 text-violet-400" />
                <h3 className="text-base font-semibold text-white">Engine Guarantees</h3>
              </div>
            </div>
            <ul className="mt-3 space-y-2.5 text-xs text-slate-300 sm:text-sm">
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                <span>
                  <strong className="text-white">Syntax &amp; Operator Validation:</strong> Rejects
                  incomplete expressions like <code className="text-red-300">P -&gt;</code> before
                  inference runs.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-400" />
                <span>
                  <strong className="text-white">Forward Chaining:</strong> Newly derived facts
                  automatically feed subsequent inference steps.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>
                  <strong className="text-white">Duplicate &amp; Loop Prevention:</strong> Canonical
                  AST comparison prevents repeated conclusions and enforces iteration bounds.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" />
                <span>
                  <strong className="text-white">Contradiction Detection:</strong> Flags direct or
                  derived conflicts such as <code className="text-red-300">P</code> and{' '}
                  <code className="text-red-300">NOT P</code>.
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-slate-800/80 bg-[#0B1120] p-5 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <History className="h-4 w-4 text-emerald-400" />
                <h3 className="text-sm font-semibold text-white">Recent Reasoning Sessions</h3>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('history')}
                className="text-xs font-medium text-blue-400 hover:text-blue-300"
              >
                View All ({history.length})
              </button>
            </div>
            {history.length === 0 ? (
              <p className="mt-3 text-xs text-slate-400">
                No sessions recorded yet. Run reasoning in the workspace to record history.
              </p>
            ) : (
              <div className="mt-3 space-y-2">
                {history.slice(0, 3).map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-mono text-slate-200">
                        #{item.sessionNumber}: {item.premises.join(', ')}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        Derived:{' '}
                        {item.derivedConclusions.length > 0
                          ? item.derivedConclusions.join(', ')
                          : 'None'}
                      </p>
                    </div>
                    <span className="shrink-0 rounded bg-slate-800 px-2 py-0.5 text-[10px] font-semibold uppercase text-slate-300">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
