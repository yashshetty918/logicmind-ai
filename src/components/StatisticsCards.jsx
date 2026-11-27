import React from 'react';
import { Database, CheckCircle2, GitBranch, ShieldAlert, Activity } from 'lucide-react';

export default function StatisticsCards({ premisesCount, result }) {
  const derivedCount = result?.derivedConclusions?.length ?? 0;
  const stepsCount = result?.steps?.length ?? 0;
  const rulesCount = result?.rulesApplied?.length ?? 0;
  const status = result?.status || 'idle';

  const statusConfig = {
    idle: { text: 'Awaiting Run', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20' },
    completed: { text: 'Completed', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
    contradiction: { text: 'Contradiction', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
    no_inference: { text: 'No New Facts', color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
    already_known: { text: 'Deduplicated', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
    invalid: { text: 'Syntax Error', color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20' },
  }[status];

  const cards = [
    {
      label: 'Knowledge Base Premises',
      value: premisesCount,
      hint: 'Entered logical facts & rules',
      icon: Database,
      accent: 'text-blue-400',
      ring: 'border-blue-500/20 bg-blue-500/10',
    },
    {
      label: 'Derived Conclusions',
      value: derivedCount,
      hint: 'Unique newly inferred facts',
      icon: CheckCircle2,
      accent: 'text-emerald-400',
      ring: 'border-emerald-500/20 bg-emerald-500/10',
    },
    {
      label: 'Inference Steps',
      value: stepsCount,
      hint: `${rulesCount} rule type${rulesCount === 1 ? '' : 's'} applied`,
      icon: GitBranch,
      accent: 'text-violet-400',
      ring: 'border-violet-500/20 bg-violet-500/10',
    },
    {
      label: 'Reasoning Status',
      value: statusConfig.text,
      hint:
        result?.contradictions?.length > 0
          ? `${result.contradictions.length} conflict detected`
          : result?.duplicatesPrevented > 0
          ? `${result.duplicatesPrevented} duplicate prevented`
          : 'Active: MP, MT, AND, OR, DNE',
      icon: result?.contradictions?.length > 0 ? ShieldAlert : Activity,
      accent: statusConfig.color,
      ring: statusConfig.bg,
      isText: true,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-2xl border border-slate-800/80 bg-[#0B1120] p-4 shadow-lg transition hover:border-slate-700/80"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  {card.label}
                </p>
                <p
                  className={`mt-2 font-bold tracking-tight ${
                    card.isText ? `text-xl ${card.accent}` : 'text-3xl text-white'
                  }`}
                >
                  {card.value}
                </p>
                <p className="mt-1 text-xs text-slate-400">{card.hint}</p>
              </div>
              <div className={`rounded-xl border p-2.5 ${card.ring}`}>
                <Icon className={`h-5 w-5 ${card.accent}`} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
