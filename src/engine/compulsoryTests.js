/**
 * Compulsory 10 Test Cases Suite
 * Executes directly against the symbolic inferenceEngine for both Vitest and the UI Test Runner.
 */

import { runInference } from './inferenceEngine.js';

export const COMPULSORY_TEST_CASES = [
  {
    id: 'TC-01',
    name: 'TEST CASE 1: VALID MODUS PONENS',
    category: 'Modus Ponens',
    premises: ['P -> Q', 'P'],
    expectedSummary: 'Q must be derived.',
    evaluate(result) {
      const ok =
        result.valid &&
        result.status === 'completed' &&
        result.finalConclusions.includes('Q') &&
        result.steps.some((s) => s.ruleName === 'Modus Ponens');
      return {
        passed: ok,
        actualSummary: result.finalConclusions.length
          ? `Derived: ${result.finalConclusions.join(', ')} (via ${result.rulesApplied.join(', ')})`
          : result.statusMessage,
      };
    },
  },
  {
    id: 'TC-02',
    name: 'TEST CASE 2: VALID MODUS TOLLENS',
    category: 'Modus Tollens',
    premises: ['P -> Q', 'NOT Q'],
    expectedSummary: 'NOT P must be derived.',
    evaluate(result) {
      const ok =
        result.valid &&
        result.status === 'completed' &&
        result.finalConclusions.includes('NOT P') &&
        result.steps.some((s) => s.ruleName === 'Modus Tollens');
      return {
        passed: ok,
        actualSummary: result.finalConclusions.length
          ? `Derived: ${result.finalConclusions.join(', ')} (via ${result.rulesApplied.join(', ')})`
          : result.statusMessage,
      };
    },
  },
  {
    id: 'TC-03',
    name: 'TEST CASE 3: MISSING PREMISE',
    category: 'Premise Validation',
    premises: ['P -> Q'],
    expectedSummary: 'Q must NOT be derived. Display: Insufficient premises. The antecedent P is not available.',
    evaluate(result) {
      const ok =
        result.valid &&
        result.status === 'no_inference' &&
        !result.finalConclusions.includes('Q') &&
        result.statusMessage.includes('Insufficient premises. The antecedent P is not available.');
      return {
        passed: ok,
        actualSummary: result.statusMessage,
      };
    },
  },
  {
    id: 'TC-04',
    name: 'TEST CASE 4: IRRELEVANT PREMISES',
    category: 'Rule Matching',
    premises: ['P -> Q', 'R'],
    expectedSummary: 'No conclusion Q derived. Display: No applicable inference rule found.',
    evaluate(result) {
      const ok =
        result.valid &&
        result.status === 'no_inference' &&
        !result.finalConclusions.includes('Q') &&
        result.statusMessage.includes('No applicable inference rule found.');
      return {
        passed: ok,
        actualSummary: result.statusMessage,
      };
    },
  },
  {
    id: 'TC-05',
    name: 'TEST CASE 5: MULTI-STEP INFERENCE',
    category: 'Forward Chaining',
    premises: ['P -> Q', 'Q -> R', 'P'],
    expectedSummary: 'Step 1: Derive Q. Step 2: Derive R. Final conclusions: Q, R.',
    evaluate(result) {
      const ok =
        result.valid &&
        result.status === 'completed' &&
        result.steps.length === 2 &&
        result.steps[0]?.derivedConclusion.expression === 'Q' &&
        result.steps[1]?.derivedConclusion.expression === 'R' &&
        result.finalConclusions.join(', ') === 'Q, R';
      return {
        passed: ok,
        actualSummary:
          result.steps.length > 0
            ? `${result.steps.map((s) => `Step ${s.stepNumber}: ${s.derivedConclusion.expression}`).join(' | ')} (Final: ${result.finalConclusions.join(', ')})`
            : result.statusMessage,
      };
    },
  },
  {
    id: 'TC-06',
    name: 'TEST CASE 6: DUPLICATE PREVENTION',
    category: 'Duplicate Guard',
    premises: ['P -> Q', 'P', 'Q'],
    expectedSummary: 'Q must appear only once in the knowledge base.',
    evaluate(result) {
      const qCount = result.knowledgeBase.filter((f) => f.expression === 'Q').length;
      const ok =
        result.valid &&
        qCount === 1 &&
        result.derivedConclusions.filter((f) => f.expression === 'Q').length === 0 &&
        result.duplicatesPrevented >= 1;
      return {
        passed: ok,
        actualSummary: `Knowledge base occurrences of Q: ${qCount}. Duplicates prevented: ${result.duplicatesPrevented}.`,
      };
    },
  },
  {
    id: 'TC-07',
    name: 'TEST CASE 7: INVALID EXPRESSION',
    category: 'Syntax Validation',
    premises: ['P ->'],
    expectedSummary: 'Display a syntax validation error. Do not execute invalid inference.',
    evaluate(result) {
      const ok =
        !result.valid &&
        result.status === 'invalid' &&
        result.errors.length > 0 &&
        result.steps.length === 0;
      return {
        passed: ok,
        actualSummary: result.errors[0]?.message || result.statusMessage,
      };
    },
  },
  {
    id: 'TC-08',
    name: 'TEST CASE 8: NEGATIVE PREMISE VALIDATION',
    category: 'Contradiction Detection',
    premises: ['P -> Q', 'NOT Q', 'P'],
    expectedSummary: 'Detect conflict between P and derived NOT P. Display contradiction warning.',
    evaluate(result) {
      const hasPConflict = result.contradictions.some(
        (c) =>
          (c.factA === 'P' && c.factB === 'NOT P') ||
          (c.factA === 'NOT P' && c.factB === 'P')
      );
      const ok = result.valid && result.status === 'contradiction' && hasPConflict;
      return {
        passed: ok,
        actualSummary: result.contradictions.map((c) => c.message).join(' | ') || result.statusMessage,
      };
    },
  },
  {
    id: 'TC-09',
    name: 'TEST CASE 9: MULTIPLE RULE APPLICATIONS',
    category: 'Branching Inference',
    premises: ['P -> Q', 'P -> R', 'P'],
    expectedSummary: 'Both Q and R must be derived.',
    evaluate(result) {
      const ok =
        result.valid &&
        result.status === 'completed' &&
        result.finalConclusions.includes('Q') &&
        result.finalConclusions.includes('R') &&
        result.finalConclusions.length === 2;
      return {
        passed: ok,
        actualSummary: `Derived: ${result.finalConclusions.join(', ')} in ${result.steps.length} steps.`,
      };
    },
  },
  {
    id: 'TC-10',
    name: 'TEST CASE 10: NO AVAILABLE INFERENCE',
    category: 'Knowledge Base Check',
    premises: ['P', 'R'],
    expectedSummary: 'No new conclusions. Display that knowledge base contains no applicable rules.',
    evaluate(result) {
      const ok =
        result.valid &&
        result.status === 'no_inference' &&
        result.finalConclusions.length === 0 &&
        result.statusMessage.toLowerCase().includes('no applicable rules');
      return {
        passed: ok,
        actualSummary: result.statusMessage,
      };
    },
  },
];

/**
 * Execute a single compulsory test case live against runInference.
 * @param {object} testCase
 * @returns {object}
 */
export function executeCompulsoryTestCase(testCase) {
  const result = runInference(testCase.premises);
  const evaluation = testCase.evaluate(result);
  return {
    ...testCase,
    passed: evaluation.passed,
    actualSummary: evaluation.actualSummary,
    executionTimeMs: result.executionTimeMs,
    rawResult: result,
  };
}

/**
 * Execute all 10 compulsory test cases live.
 * @returns {Array<object>}
 */
export function executeAllCompulsoryTests() {
  return COMPULSORY_TEST_CASES.map(executeCompulsoryTestCase);
}
