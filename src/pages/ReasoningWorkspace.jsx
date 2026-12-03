import React from 'react';
import PremiseInput from '../components/PremiseInput.jsx';
import PremiseList from '../components/PremiseList.jsx';
import InferenceTrace from '../components/InferenceTrace.jsx';
import ConclusionPanel from '../components/ConclusionPanel.jsx';
import ReasoningGraph from '../components/ReasoningGraph.jsx';

export default function ReasoningWorkspace({
  premises,
  result,
  onAddPremise,
  onRemovePremise,
  onLoadSample,
  onRunReasoning,
  onClearAll,
}) {
  return (
    <div className="space-y-5">
      {/* Compact Status Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0B1120] px-4 py-2.5 text-xs">
        <div className="flex flex-wrap items-center gap-4 text-slate-300">
          <span>
            Premises: <strong className="text-white">{premises.length}</strong>
          </span>
          <span>
            Steps: <strong className="text-white">{result?.steps?.length ?? 0}</strong>
          </span>
          <span>
            Conclusions:{' '}
            <strong className="text-emerald-300">
              {result?.derivedConclusions?.length ?? 0}
            </strong>
          </span>
        </div>
        <span className="text-slate-400">
          Rule-Based Engine: Modus Ponens • Modus Tollens • Forward Chaining
        </span>
      </div>

      {/* Main Two-Column Desktop / Single-Column Mobile Workspace */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <PremiseInput
            premises={premises}
            onAddPremise={onAddPremise}
            onLoadSample={onLoadSample}
          />
          <PremiseList
            premises={premises}
            onRemovePremise={onRemovePremise}
            onRunReasoning={onRunReasoning}
            onClearAll={onClearAll}
          />
        </div>

        <div className="space-y-4 lg:col-span-7">
          <InferenceTrace result={result} />
          <ConclusionPanel result={result} />
          <ReasoningGraph result={result} />
        </div>
      </div>
    </div>
  );
}
