import React, { useEffect, useState } from 'react';
import { FlaskConical, Play, CheckCircle2, XCircle, ExternalLink } from 'lucide-react';
import {
  COMPULSORY_TEST_CASES,
  executeAllCompulsoryTests,
  executeCompulsoryTestCase,
} from '../engine/compulsoryTests.js';

export default function TestCases({ onLoadInWorkspace }) {
  const [results, setResults] = useState([]);
  const [lastRunAt, setLastRunAt] = useState(null);

  const handleRunAll = () => {
    const executed = executeAllCompulsoryTests();
    setResults(executed);
    setLastRunAt(new Date().toLocaleTimeString());
  };

  const handleRunSingle = (tc) => {
    const single = executeCompulsoryTestCase(tc);
    setResults((prev) => {
      const map = new Map(prev.map((r) => [r.id, r]));
      map.set(single.id, single);
      return COMPULSORY_TEST_CASES.map((item) => map.get(item.id)).filter(Boolean);
    });
    setLastRunAt(new Date().toLocaleTimeString());
  };

  useEffect(() => {
    handleRunAll();
  }, []);

  const passedCount = results.filter((r) => r.passed).length;
  const failedCount = results.length - passedCount;

  return (
    <div className="space-y-6">
      {/* Header Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800/80 bg-[#0B1120] p-5 shadow-lg">
        <div className="flex items-start gap-3">
          <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 p-2.5 text-cyan-400">
            <FlaskConical className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">
              Compulsory Automated Verification Suite (10 Cases)
            </h2>
            <p className="text-xs text-slate-400 sm:text-sm">
              Executes live against <code className="text-cyan-300">runInference()</code>—results
              are computed dynamically, never hardcoded.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {results.length > 0 && (
            <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-xs font-semibold">
              <span className="text-emerald-400">{passedCount} PASS</span>
              <span className="text-slate-600">/</span>
              <span className={failedCount > 0 ? 'text-red-400' : 'text-slate-400'}>
                {failedCount} FAIL
              </span>
              {lastRunAt && <span className="ml-2 text-slate-500">@ {lastRunAt}</span>}
            </div>
          )}

          <button
            type="button"
            onClick={handleRunAll}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-4 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:from-blue-500 hover:to-cyan-500"
          >
            <Play className="h-4 w-4 fill-current" />
            <span>Run All Tests</span>
          </button>
        </div>
      </div>

      {/* Test Cases List */}
      <div className="space-y-3">
        {COMPULSORY_TEST_CASES.map((tc) => {
          const res = results.find((r) => r.id === tc.id);
          return (
            <div
              key={tc.id}
              className={`rounded-2xl border bg-[#0B1120] p-5 shadow-lg transition ${
                res
                  ? res.passed
                    ? 'border-emerald-500/30'
                    : 'border-red-500/40'
                  : 'border-slate-800/80'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded bg-slate-800 px-2 py-0.5 font-mono text-xs font-bold text-slate-300">
                      {tc.id}
                    </span>
                    <span className="rounded bg-blue-500/15 px-2 py-0.5 text-xs font-medium text-blue-300">
                      {tc.category}
                    </span>
                    <h3 className="text-sm font-bold text-white sm:text-base">{tc.name}</h3>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {res && (
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                        res.passed
                          ? 'border border-emerald-500/35 bg-emerald-500/15 text-emerald-300'
                          : 'border border-red-500/35 bg-red-500/15 text-red-300'
                      }`}
                    >
                      {res.passed ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5" />
                      )}
                      <span>{res.passed ? 'PASS' : 'FAIL'}</span>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => handleRunSingle(tc)}
                    className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-600 hover:text-white"
                  >
                    Re-run
                  </button>

                  <button
                    type="button"
                    onClick={() => onLoadInWorkspace(tc.premises)}
                    title="Inspect this test case in the Reasoning Workspace"
                    className="inline-flex items-center gap-1 rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1.5 text-xs font-medium text-blue-300 hover:bg-blue-600 hover:text-white"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>Inspect</span>
                  </button>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Input Premises
                  </p>
                  <p className="mt-1 font-mono text-xs text-cyan-300">
                    {tc.premises.join('  |  ')}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Expected Output
                  </p>
                  <p className="mt-1 text-xs text-slate-300">{tc.expectedSummary}</p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    Actual Engine Output {res ? `(${res.executionTimeMs} ms)` : ''}
                  </p>
                  <p className="mt-1 font-mono text-xs text-slate-200">
                    {res ? res.actualSummary : 'Pending execution...'}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
