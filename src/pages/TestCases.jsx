import React, { useEffect, useState } from 'react';
import { Play, CheckCircle2, XCircle, ExternalLink } from 'lucide-react';
import {
  COMPULSORY_TEST_CASES,
  executeAllCompulsoryTests,
} from '../engine/compulsoryTests.js';

export default function TestCases({ onLoadInWorkspace }) {
  const [results, setResults] = useState([]);

  const handleRunAll = () => {
    setResults(executeAllCompulsoryTests());
  };

  useEffect(() => {
    handleRunAll();
  }, []);

  const passedCount = results.filter((r) => r.passed).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0B1120] p-4">
        <div>
          <h1 className="text-lg font-bold text-white">Compulsory Test Cases (10)</h1>
          <p className="text-xs text-slate-400">
            Executed live against the symbolic inference engine ({passedCount}/{COMPULSORY_TEST_CASES.length} passed).
          </p>
        </div>

        <button
          type="button"
          onClick={handleRunAll}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-500 sm:text-sm"
        >
          <Play className="h-3.5 w-3.5 fill-current" />
          <span>Run All Tests</span>
        </button>
      </div>

      <div className="space-y-2.5">
        {COMPULSORY_TEST_CASES.map((tc) => {
          const res = results.find((r) => r.id === tc.id);
          return (
            <div
              key={tc.id}
              className="rounded-xl border border-slate-800 bg-[#0B1120] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-white">
                  <span className="mr-2 font-mono text-slate-400">{tc.id}</span>
                  {tc.name}
                </h2>

                <div className="flex items-center gap-2">
                  {res && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        res.passed
                          ? 'bg-emerald-500/15 text-emerald-300'
                          : 'bg-red-500/15 text-red-300'
                      }`}
                    >
                      {res.passed ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5" />
                      )}
                      {res.passed ? 'PASS' : 'FAIL'}
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => onLoadInWorkspace(tc.premises)}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-300 hover:border-blue-500 hover:text-white"
                  >
                    <ExternalLink className="h-3 w-3" />
                    <span>Open</span>
                  </button>
                </div>
              </div>

              <div className="mt-2.5 grid grid-cols-1 gap-2 text-xs md:grid-cols-3">
                <div className="rounded-lg bg-slate-950/70 p-2.5">
                  <span className="text-slate-500">Input: </span>
                  <span className="font-mono text-cyan-300">{tc.premises.join(' | ')}</span>
                </div>
                <div className="rounded-lg bg-slate-950/70 p-2.5">
                  <span className="text-slate-500">Expected: </span>
                  <span className="text-slate-300">{tc.expectedSummary}</span>
                </div>
                <div className="rounded-lg bg-slate-950/70 p-2.5">
                  <span className="text-slate-500">Actual: </span>
                  <span className="font-mono text-slate-200">
                    {res ? res.actualSummary : 'Pending...'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
