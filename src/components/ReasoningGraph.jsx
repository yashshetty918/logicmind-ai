import React, { useMemo, useState } from 'react';
import { Network, ArrowRight } from 'lucide-react';

/**
 * Interactive SVG Reasoning Flow & Derivation DAG
 * Reflects actual inference results dynamically (never decorative placeholder data).
 */
export default function ReasoningGraph({ result }) {
  const [selectedNodeId, setSelectedNodeId] = useState(null);

  const layout = useMemo(() => {
    if (!result || !result.valid) return null;

    const nodes = [];
    const edges = [];
    const nodeDepth = new Map();

    // Depth 0: Original Premises
    result.originalPremises.forEach((p) => {
      nodeDepth.set(p.id, 0);
      nodes.push({
        id: p.id,
        kind: 'premise',
        label: p.expression,
        badge: p.id,
        depth: 0,
        contradictory: p.isContradictory,
      });
    });

    // Build Rule Step nodes & Derived Conclusion nodes across topological depth
    result.steps.forEach((step) => {
      const parentDepths = step.supportingPremises.map((sp) => nodeDepth.get(sp.id) ?? 0);
      const stepDepth = Math.max(...parentDepths) + 1;
      const concDepth = stepDepth + 1;
      const stepId = `S${step.stepNumber}`;

      nodes.push({
        id: stepId,
        kind: 'rule',
        label: step.ruleName,
        badge: `STEP ${step.stepNumber}`,
        depth: stepDepth,
        contradictory: step.triggersContradiction,
      });

      nodeDepth.set(step.derivedConclusion.id, concDepth);
      nodes.push({
        id: step.derivedConclusion.id,
        kind: 'conclusion',
        label: step.derivedConclusion.expression,
        badge: step.derivedConclusion.id,
        depth: concDepth,
        contradictory: step.triggersContradiction,
      });

      step.supportingPremises.forEach((sp) => {
        edges.push({
          from: sp.id,
          to: stepId,
          contradictory: step.triggersContradiction,
        });
      });

      edges.push({
        from: stepId,
        to: step.derivedConclusion.id,
        contradictory: step.triggersContradiction,
      });
    });

    // Group nodes by column (depth)
    const columns = new Map();
    let maxDepth = 0;
    nodes.forEach((n) => {
      if (n.depth > maxDepth) maxDepth = n.depth;
      if (!columns.has(n.depth)) columns.set(n.depth, []);
      columns.get(n.depth).push(n);
    });

    const colWidth = 240;
    const nodeW = 180;
    const nodeH = 56;
    const rowGap = 24;
    const padX = 32;
    const padY = 32;

    let maxRows = 1;
    columns.forEach((col) => {
      if (col.length > maxRows) maxRows = col.length;
    });

    const totalHeight = Math.max(220, padY * 2 + maxRows * nodeH + Math.max(0, maxRows - 1) * rowGap);
    const totalWidth = Math.max(640, padX * 2 + (maxDepth + 1) * nodeW + maxDepth * (colWidth - nodeW));

    const positioned = new Map();
    columns.forEach((colNodes, depth) => {
      const colContentH = colNodes.length * nodeH + Math.max(0, colNodes.length - 1) * rowGap;
      const startY = (totalHeight - colContentH) / 2;
      const x = padX + depth * colWidth;

      colNodes.forEach((node, idx) => {
        const y = startY + idx * (nodeH + rowGap);
        positioned.set(node.id, { ...node, x, y, w: nodeW, h: nodeH });
      });
    });

    return {
      nodes: Array.from(positioned.values()),
      edges,
      positioned,
      width: totalWidth,
      height: totalHeight,
    };
  }, [result]);

  const stages = [
    {
      label: 'Original Premises',
      count: result?.originalPremises?.length ?? 0,
      active: (result?.originalPremises?.length ?? 0) > 0,
    },
    {
      label: 'Rule Matching',
      count: result?.valid ? result.rulesApplied.length : 0,
      active: Boolean(result?.valid),
    },
    {
      label: 'Inference Engine',
      count: result?.steps?.length ?? 0,
      active: (result?.steps?.length ?? 0) > 0,
    },
    {
      label: 'Derived Conclusions',
      count: result?.derivedConclusions?.length ?? 0,
      active: (result?.derivedConclusions?.length ?? 0) > 0,
    },
    {
      label: 'Final Results',
      count: result?.finalConclusions?.length ?? 0,
      active: result?.status === 'completed' || result?.status === 'contradiction',
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-800/80 bg-[#0B1120] p-5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-3.5">
        <div className="flex items-center gap-2">
          <Network className="h-4 w-4 text-cyan-400" />
          <h2 className="text-base font-semibold text-white">AI Reasoning Visualization</h2>
        </div>
        <span className="text-xs text-slate-400">
          {result?.steps?.length > 0
            ? 'Click any node to inspect connections'
            : 'Pipeline reflects live engine execution'}
        </span>
      </div>

      {/* 5-Stage Pipeline Flow */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {stages.map((stage, idx) => (
          <React.Fragment key={stage.label}>
            <div
              className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                stage.active
                  ? 'border-cyan-500/35 bg-cyan-500/10 text-cyan-200'
                  : 'border-slate-800 bg-slate-900/60 text-slate-400'
              }`}
            >
              <span>{stage.label}</span>
              <span className="rounded-md bg-slate-950/70 px-1.5 py-0.5 font-mono text-[11px] font-bold text-white">
                {stage.count}
              </span>
            </div>
            {idx < stages.length - 1 && (
              <ArrowRight className="hidden h-4 w-4 text-slate-600 sm:block" />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Interactive DAG */}
      {layout && layout.nodes.length > 0 ? (
        <div className="mt-4 overflow-x-auto rounded-xl border border-slate-800 bg-[#060913] p-2">
          <svg
            viewBox={`0 0 ${layout.width} ${layout.height}`}
            className="h-auto min-w-[600px] w-full"
            role="img"
            aria-label="Logical derivation graph"
          >
            <defs>
              <marker
                id="arrow-cyan"
                markerWidth="8"
                markerHeight="8"
                refX="7"
                refY="4"
                orient="auto"
              >
                <path d="M0,1 L7,4 L0,7 Z" fill="#38bdf8" />
              </marker>
              <marker
                id="arrow-red"
                markerWidth="8"
                markerHeight="8"
                refX="7"
                refY="4"
                orient="auto"
              >
                <path d="M0,1 L7,4 L0,7 Z" fill="#f87171" />
              </marker>
            </defs>

            {/* Edges */}
            {layout.edges.map((edge, idx) => {
              const fromNode = layout.positioned.get(edge.from);
              const toNode = layout.positioned.get(edge.to);
              if (!fromNode || !toNode) return null;
              const x1 = fromNode.x + fromNode.w;
              const y1 = fromNode.y + fromNode.h / 2;
              const x2 = toNode.x;
              const y2 = toNode.y + toNode.h / 2;
              const midX = (x1 + x2) / 2;
              const isHighlighted =
                selectedNodeId && (selectedNodeId === edge.from || selectedNodeId === edge.to);

              return (
                <path
                  key={`${edge.from}-${edge.to}-${idx}`}
                  d={`M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`}
                  fill="none"
                  stroke={edge.contradictory ? '#f87171' : isHighlighted ? '#22d3ee' : '#3b82f6'}
                  strokeOpacity={selectedNodeId && !isHighlighted ? 0.25 : 0.75}
                  strokeWidth={isHighlighted ? 2.5 : 1.75}
                  markerEnd={edge.contradictory ? 'url(#arrow-red)' : 'url(#arrow-cyan)'}
                />
              );
            })}

            {/* Nodes */}
            {layout.nodes.map((node) => {
              const isSelected = selectedNodeId === node.id;
              let fill = '#0f172a';
              let stroke = '#3b82f6';
              let badgeColor = '#93c5fd';

              if (node.kind === 'rule') {
                fill = '#1e1b4b';
                stroke = '#8b5cf6';
                badgeColor = '#c4b5fd';
              } else if (node.kind === 'conclusion') {
                fill = node.contradictory ? '#450a0a' : '#052e16';
                stroke = node.contradictory ? '#ef4444' : '#10b981';
                badgeColor = node.contradictory ? '#fca5a5' : '#6ee7b7';
              }

              const truncatedLabel =
                node.label.length > 21 ? `${node.label.slice(0, 19)}…` : node.label;

              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  onClick={() =>
                    setSelectedNodeId((prev) => (prev === node.id ? null : node.id))
                  }
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    width={node.w}
                    height={node.h}
                    rx="10"
                    fill={fill}
                    stroke={isSelected ? '#22d3ee' : stroke}
                    strokeWidth={isSelected ? 2.5 : 1.5}
                  />
                  <text
                    x="12"
                    y="19"
                    fill={badgeColor}
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {node.badge}
                  </text>
                  <text
                    x="12"
                    y="39"
                    fill="#f8fafc"
                    fontSize="12.5"
                    fontWeight="600"
                    fontFamily="monospace"
                  >
                    {truncatedLabel}
                  </text>
                  <title>{node.label}</title>
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <div className="mt-4 rounded-xl border border-dashed border-slate-800 bg-slate-950/50 p-6 text-center text-xs text-slate-400">
          Run reasoning with valid premises to generate the interactive derivation graph.
        </div>
      )}
    </div>
  );
}
