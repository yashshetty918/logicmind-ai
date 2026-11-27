import React, { useState } from 'react';
import {
  Plus,
  HelpCircle,
  AlertCircle,
  Sparkles,
  ChevronDown,
  ChevronUp,
  FileText,
} from 'lucide-react';
import { SAMPLE_PROBLEMS } from '../engine/rules.js';
import { validateSinglePremise } from '../engine/validator.js';

const OPERATOR_CHIPS = [
  { label: '->', title: 'Implication (If ... then ...)', insert: ' -> ' },
  { label: 'NOT', title: 'Logical Negation', insert: 'NOT ' },
  { label: 'AND', title: 'Logical Conjunction', insert: ' AND ' },
  { label: 'OR', title: 'Logical Disjunction', insert: ' OR ' },
  { label: '(', title: 'Open Parenthesis', insert: '(' },
  { label: ')', title: 'Close Parenthesis', insert: ')' },
];

export default function PremiseInput({
  premises,
  onAddPremise,
  onBulkReplace,
  onLoadSample,
}) {
  const [inputValue, setInputValue] = useState('');
  const [bulkMode, setBulkMode] = useState(false);
  const [bulkText, setBulkText] = useState('');
  const [fieldError, setFieldError] = useState(null);
  const [fieldWarning, setFieldWarning] = useState(null);
  const [showGuide, setShowGuide] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    const check = validateSinglePremise(inputValue, premises);
    if (!check.valid) {
      setFieldError(check.error);
      setFieldWarning(null);
      return;
    }

    setFieldError(null);
    setFieldWarning(check.warning);
    onAddPremise(check.normalized);
    setInputValue('');
  };

  const handleChipInsert = (snippet) => {
    setFieldError(null);
    setInputValue((prev) => {
      if (!prev) return snippet.trimStart();
      return `${prev}${snippet}`;
    });
  };

  const handleBulkSubmit = () => {
    const lines = bulkText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length > 0);
    if (lines.length === 0) {
      setFieldError('Enter at least one premise line to load.');
      return;
    }
    setFieldError(null);
    setFieldWarning(null);
    onBulkReplace(lines);
    setBulkMode(false);
    setBulkText('');
  };

  return (
    <div className="rounded-2xl border border-slate-800/80 bg-[#0B1120] p-5 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold text-white">Premise Input System</h2>
          <p className="text-xs text-slate-400">
            Enter propositions, negations, conjunctions, disjunctions, or implications
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setBulkMode((v) => !v);
              setFieldError(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-600 hover:text-white"
          >
            <FileText className="h-3.5 w-3.5 text-cyan-400" />
            <span>{bulkMode ? 'Single Input' : 'Multi-Line Paste'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowGuide((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-600 hover:text-white"
          >
            <HelpCircle className="h-3.5 w-3.5 text-blue-400" />
            <span>Syntax Guide</span>
            {showGuide ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Collapsible Syntax Guide */}
      {showGuide && (
        <div className="mt-4 rounded-xl border border-blue-500/25 bg-slate-900/90 p-4 text-xs text-slate-300">
          <p className="font-semibold text-blue-300">Supported Logical Syntax & Examples</p>
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-2.5">
              <span className="font-mono font-semibold text-cyan-300">P -&gt; Q</span>
              <p className="mt-0.5 text-slate-400">Implication ("If P then Q"). Also accepts =&gt; or →.</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-2.5">
              <span className="font-mono font-semibold text-cyan-300">NOT P</span>
              <p className="mt-0.5 text-slate-400">Negation ("P is false"). Also accepts !P or ~P.</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-2.5">
              <span className="font-mono font-semibold text-cyan-300">P AND Q</span>
              <p className="mt-0.5 text-slate-400">Conjunction ("Both P and Q"). Also accepts && or ^.</p>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950/70 p-2.5">
              <span className="font-mono font-semibold text-cyan-300">P OR Q</span>
              <p className="mt-0.5 text-slate-400">Disjunction ("Either P or Q"). Also accepts ||.</p>
            </div>
          </div>
          <p className="mt-2.5 text-slate-400">
            Identifiers start with a letter and may include underscores (e.g.,{' '}
            <code className="text-slate-200">RAIN</code>,{' '}
            <code className="text-slate-200">ROAD_WET</code>,{' '}
            <code className="text-slate-200">(A AND B) -&gt; C</code>). Invalid expressions such as{' '}
            <code className="text-red-300">P -&gt;</code> are rejected before reasoning.
          </p>
        </div>
      )}

      {/* Sample Problem Selector */}
      <div className="mt-4">
        <label
          htmlFor="sample-selector"
          className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-400"
        >
          <Sparkles className="h-3.5 w-3.5 text-violet-400" />
          <span>Load Sample Reasoning Scenario</span>
        </label>
        <select
          id="sample-selector"
          defaultValue=""
          onChange={(e) => {
            const selected = SAMPLE_PROBLEMS.find((s) => s.id === e.target.value);
            if (selected) {
              setFieldError(null);
              setFieldWarning(null);
              onLoadSample(selected);
              e.target.value = '';
            }
          }}
          className="w-full rounded-xl border border-slate-700/80 bg-slate-900 px-3.5 py-2.5 text-sm text-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          <option value="" disabled>
            Select a sample problem to populate & analyze...
          </option>
          {SAMPLE_PROBLEMS.map((sample) => (
            <option key={sample.id} value={sample.id}>
              [{sample.category}] {sample.title}
            </option>
          ))}
        </select>
      </div>

      {/* Single vs Bulk Input */}
      {!bulkMode ? (
        <form onSubmit={handleAdd} className="mt-4 space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => {
                setInputValue(e.target.value);
                if (fieldError) setFieldError(null);
              }}
              placeholder="e.g., P -> Q, NOT Q, P AND Q, RAIN"
              aria-label="Enter logical premise"
              className="tv-mono flex-1 rounded-xl border border-slate-700/80 bg-slate-950/90 px-4 py-2.5 font-mono text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400/40"
            >
              <Plus className="h-4 w-4" />
              <span>Add Premise</span>
            </button>
          </div>

          {/* Operator Quick-Insert Chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs text-slate-500">Operators:</span>
            {OPERATOR_CHIPS.map((chip) => (
              <button
                key={chip.label}
                type="button"
                title={chip.title}
                onClick={() => handleChipInsert(chip.insert)}
                className="rounded-lg border border-slate-700/80 bg-slate-900 px-2.5 py-1 font-mono text-xs font-medium text-cyan-300 transition hover:border-cyan-500/40 hover:bg-slate-800"
              >
                {chip.label}
              </button>
            ))}
          </div>
        </form>
      ) : (
        <div className="mt-4 space-y-3">
          <textarea
            rows={4}
            value={bulkText}
            onChange={(e) => setBulkText(e.target.value)}
            placeholder={'P -> Q\nQ -> R\nP'}
            aria-label="Enter multiple premises one per line"
            className="w-full rounded-xl border border-slate-700/80 bg-slate-950/90 p-3 font-mono text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/25"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setBulkMode(false)}
              className="rounded-xl border border-slate-700 px-3.5 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleBulkSubmit}
              className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-500"
            >
              Load Premises
            </button>
          </div>
        </div>
      )}

      {/* Inline Validation Feedback */}
      {fieldError && (
        <div
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-xs text-red-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
          <span>{fieldError}</span>
        </div>
      )}

      {fieldWarning && !fieldError && (
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <span>{fieldWarning}</span>
        </div>
      )}
    </div>
  );
}
