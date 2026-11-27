import React from 'react';
import PremiseInput from '../components/PremiseInput.jsx';
import PremiseList from '../components/PremiseList.jsx';
import InferenceTrace from '../components/InferenceTrace.jsx';
import ConclusionPanel from '../components/ConclusionPanel.jsx';
import ReasoningGraph from '../components/ReasoningGraph.jsx';
import StatisticsCards from '../components/StatisticsCards.jsx';

export default function ReasoningWorkspace({
  premises,
  result,
  onAddPremise,
  onRemovePremise,
  onBulkReplace,
  onLoadSample,
  onRunReasoning,
  onClearAll,
}) {
  return (
    <div className="space-y-6">
      <StatisticsCards premisesCount={premises.length} result={result} />

      {/* Main Two-Column Desktop / Single-Column Mobile Workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <PremiseInput
            premises={premises}
            onAddPremise={onAddPremise}
            onBulkReplace={onBulkReplace}
            onLoadSample={onLoadSample}
          />
          <PremiseList
            premises={premises}
            onRemovePremise={onRemovePremise}
            onRunReasoning={onRunReasoning}
            onClearAll={onClearAll}
          />
        </div>

        <div className="space-y-6 lg:col-span-7">
          <InferenceTrace result={result} />
          <ConclusionPanel result={result} />
        </div>
      </div>

      {/* Live Visual Reasoning Flow & Graph */}
      <ReasoningGraph result={result} />
    </div>
  );
}
