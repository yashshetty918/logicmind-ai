import { describe, expect, it } from 'vitest';
import { runInference } from '../engine/inferenceEngine.js';
import { parseExpression } from '../engine/parser.js';
import { formatAst } from '../engine/normalizer.js';
import { validateSinglePremise } from '../engine/validator.js';
import { executeAllCompulsoryTests } from '../engine/compulsoryTests.js';

describe('LOGICMIND AI - Compulsory Test Cases (1 to 10)', () => {
  it('TEST CASE 1: VALID MODUS PONENS (P -> Q, P => Q)', () => {
    const result = runInference(['P -> Q', 'P']);
    expect(result.valid).toBe(true);
    expect(result.status).toBe('completed');
    expect(result.finalConclusions).toContain('Q');
    expect(result.steps.length).toBe(1);
    expect(result.steps[0].ruleName).toBe('Modus Ponens');
  });

  it('TEST CASE 2: VALID MODUS TOLLENS (P -> Q, NOT Q => NOT P)', () => {
    const result = runInference(['P -> Q', 'NOT Q']);
    expect(result.valid).toBe(true);
    expect(result.status).toBe('completed');
    expect(result.finalConclusions).toContain('NOT P');
    expect(result.steps.length).toBe(1);
    expect(result.steps[0].ruleName).toBe('Modus Tollens');
  });

  it('TEST CASE 3: MISSING PREMISE (P -> Q => Insufficient premises)', () => {
    const result = runInference(['P -> Q']);
    expect(result.valid).toBe(true);
    expect(result.status).toBe('no_inference');
    expect(result.finalConclusions).not.toContain('Q');
    expect(result.finalConclusions).toEqual([]);
    expect(result.statusMessage).toContain('Insufficient premises. The antecedent P is not available.');
  });

  it('TEST CASE 4: IRRELEVANT PREMISES (P -> Q, R => No applicable inference rule found)', () => {
    const result = runInference(['P -> Q', 'R']);
    expect(result.valid).toBe(true);
    expect(result.status).toBe('no_inference');
    expect(result.finalConclusions).not.toContain('Q');
    expect(result.finalConclusions).toEqual([]);
    expect(result.statusMessage).toContain('No applicable inference rule found.');
  });

  it('TEST CASE 5: MULTI-STEP INFERENCE (P -> Q, Q -> R, P => Q, R)', () => {
    const result = runInference(['P -> Q', 'Q -> R', 'P']);
    expect(result.valid).toBe(true);
    expect(result.status).toBe('completed');
    expect(result.steps.length).toBe(2);
    expect(result.steps[0].derivedConclusion.expression).toBe('Q');
    expect(result.steps[1].derivedConclusion.expression).toBe('R');
    expect(result.finalConclusions).toEqual(['Q', 'R']);
  });

  it('TEST CASE 6: DUPLICATE PREVENTION (P -> Q, P, Q => Q appears only once)', () => {
    const result = runInference(['P -> Q', 'P', 'Q']);
    expect(result.valid).toBe(true);
    const qOccurrencesInKB = result.knowledgeBase.filter((f) => f.expression === 'Q');
    expect(qOccurrencesInKB.length).toBe(1);
    expect(result.derivedConclusions.filter((f) => f.expression === 'Q').length).toBe(0);
    expect(result.duplicatesPrevented).toBeGreaterThanOrEqual(1);
  });

  it('TEST CASE 7: INVALID EXPRESSION (P -> => Syntax validation error)', () => {
    const result = runInference(['P ->']);
    expect(result.valid).toBe(false);
    expect(result.status).toBe('invalid');
    expect(result.errors.length).toBeGreaterThan(0);
    expect(result.steps.length).toBe(0);
    expect(result.finalConclusions).toEqual([]);
  });

  it('TEST CASE 8: NEGATIVE PREMISE VALIDATION (P -> Q, NOT Q, P => Contradiction warning)', () => {
    const result = runInference(['P -> Q', 'NOT Q', 'P']);
    expect(result.valid).toBe(true);
    expect(result.status).toBe('contradiction');
    expect(result.contradictions.length).toBeGreaterThanOrEqual(1);
    const hasPConflict = result.contradictions.some(
      (c) =>
        (c.factA === 'P' && c.factB === 'NOT P') ||
        (c.factA === 'NOT P' && c.factB === 'P')
    );
    expect(hasPConflict).toBe(true);
    expect(result.statusMessage.toLowerCase()).toContain('contradiction');
  });

  it('TEST CASE 9: MULTIPLE RULE APPLICATIONS (P -> Q, P -> R, P => Q and R)', () => {
    const result = runInference(['P -> Q', 'P -> R', 'P']);
    expect(result.valid).toBe(true);
    expect(result.status).toBe('completed');
    expect(result.finalConclusions).toContain('Q');
    expect(result.finalConclusions).toContain('R');
    expect(result.finalConclusions.length).toBe(2);
  });

  it('TEST CASE 10: NO AVAILABLE INFERENCE (P, R => No applicable rules)', () => {
    const result = runInference(['P', 'R']);
    expect(result.valid).toBe(true);
    expect(result.status).toBe('no_inference');
    expect(result.finalConclusions).toEqual([]);
    expect(result.statusMessage).toContain('knowledge base contains no applicable rules');
  });
});

describe('Parser, Validator, and Extended Rules Verification', () => {
  it('supports P AND Q and goal-directed conjunction introduction', () => {
    const result = runInference(['P', 'Q', '(P AND Q) -> R']);
    expect(result.valid).toBe(true);
    expect(result.finalConclusions).toContain('P AND Q');
    expect(result.finalConclusions).toContain('R');
  });

  it('supports Conjunction Elimination (Simplification)', () => {
    const result = runInference(['RAIN AND WIND', 'RAIN -> UMBRELLA']);
    expect(result.valid).toBe(true);
    expect(result.finalConclusions).toContain('RAIN');
    expect(result.finalConclusions).toContain('WIND');
    expect(result.finalConclusions).toContain('UMBRELLA');
  });

  it('supports Disjunctive Syllogism (P OR Q, NOT P => Q)', () => {
    const result = runInference(['P OR Q', 'NOT P']);
    expect(result.valid).toBe(true);
    expect(result.finalConclusions).toEqual(['Q']);
  });

  it('rejects empty, malformed, and unsupported operators cleanly', () => {
    expect(parseExpression('').ok).toBe(false);
    expect(parseExpression('-> Q').ok).toBe(false);
    expect(parseExpression('P <-> Q').ok).toBe(false);
    expect(parseExpression('(P -> Q').ok).toBe(false);
    expect(parseExpression('P Q').ok).toBe(false);
    expect(validateSinglePremise('P', ['P']).valid).toBe(false);
  });

  it('normalizes symbol aliases to canonical notation', () => {
    const parsed = parseExpression('!p -> q && r');
    expect(parsed.ok).toBe(true);
    expect(formatAst(parsed.ast)).toBe('NOT p -> q AND r');
  });

  it('executes all 10 UI compulsory test evaluators cleanly', () => {
    const results = executeAllCompulsoryTests();
    expect(results).toHaveLength(10);
    results.forEach((r) => {
      expect(r.passed).toBe(true);
    });
  });
});
