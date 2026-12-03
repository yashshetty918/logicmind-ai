import React, { useState } from 'react';
import { Plus, AlertCircle } from 'lucide-react';
import { SAMPLE_PROBLEMS } from '../engine/rules.js';
import { validateSinglePremise } from '../engine/validator.js';

const OPERATORS = ['->', 'NOT', 'AND', 'OR'];

export default function PremiseInput({ premises, onAddPremise, onLoadSample }) {
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState(null);
  const [warning, setWarning] = useState(null);

  const handleAdd = (e) => {
    e.preventDefault();
    const check = validateSinglePremise(inputValue, premises);
    if (!check.valid) {
      setError(check.error);
      setWarning(null);
      return;
    }
    setError(null);
    setWarning(check.warning);
    onAddPremise(check.normalized);
    setInputValue('');
  };

  const insertOp = (op) => {
    setError(null);
    const snippet = op === 'NOT' ? 'NOT ' : ` ${op} `;
    setInputValue((prev) => (prev ? `${prev}${snippet}` : snippet.trimStart()));
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-[#0B1120] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-sm font-semibold text-white">Add Logical Premise</h2>
        <select
          aria-label="Load sample example"
          defaultValue=""
          onChange={(e) => {
            const sample = SAMPLE_PROBLEMS.find((s) => s.id === e.target.value);
            if (sample) {
              setError(null);
              setWarning(null);
              onLoadSample(sample);
              e.target.value = '';
            }
          }}
          className="rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs text-slate-200 focus:border-blue-500 focus:outline-none"
        >
          <option value="" disabled>
            Load Sample...
          </option>
          {SAMPLE_PROBLEMS.map((s) => (
            <option key={s.id} value={s.id}>
              {s.title}
            </option>
          ))}
        </select>
      </div>

      <form onSubmit={handleAdd} className="mt-3 flex gap-2">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            if (error) setError(null);
          }}
          placeholder="e.g., P -> Q, NOT P, P, P AND Q"
          aria-label="Enter logical premise"
          className="tv-mono min-w-0 flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-blue-500"
        >
          <Plus className="h-4 w-4" />
          <span>Add</span>
        </button>
      </form>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {OPERATORS.map((op) => (
            <button
              key={op}
              type="button"
              onClick={() => insertOp(op)}
              className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-xs text-cyan-300 hover:border-slate-500"
            >
              {op}
            </button>
          ))}
        </div>
        <span className="text-[11px] text-slate-400">
          Syntax: <code className="text-slate-300">P -&gt; Q</code>,{' '}
          <code className="text-slate-300">NOT P</code>,{' '}
          <code className="text-slate-300">P AND Q</code>
        </span>
      </div>

      {error && (
        <div
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {warning && !error && (
        <div className="mt-3 flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-200">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>{warning}</span>
        </div>
      )}
    </div>
  );
}
