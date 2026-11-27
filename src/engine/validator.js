/**
 * Premise Validation Module
 * Checks empty input, syntax errors, duplicate input premises,
 * contradictory input premises, and missing antecedents/premises.
 */

import { parseExpression } from './parser.js';
import { areComplementary, canonicalKey, formatAst } from './normalizer.js';

/**
 * Validate a single premise before adding it to the workspace list.
 * @param {string} rawInput
 * @param {string[]} existingPremises
 * @returns {{ valid: boolean, error: string|null, warning: string|null, normalized: string|null, ast: object|null }}
 */
export function validateSinglePremise(rawInput, existingPremises = []) {
  const parsed = parseExpression(rawInput);
  if (!parsed.ok) {
    return {
      valid: false,
      error: parsed.error,
      warning: null,
      normalized: null,
      ast: null,
      code: parsed.code,
    };
  }

  const normalized = formatAst(parsed.ast);
  const key = canonicalKey(parsed.ast);

  for (const existingRaw of existingPremises) {
    const existingParsed = parseExpression(existingRaw);
    if (!existingParsed.ok) continue;

    if (canonicalKey(existingParsed.ast) === key) {
      return {
        valid: false,
        error: `Duplicate premise: "${normalized}" is already in the knowledge base.`,
        warning: null,
        normalized,
        ast: parsed.ast,
        code: 'DUPLICATE_PREMISE',
      };
    }
  }

  // Check if directly contradicts an existing premise (warn, allow user to see or flag)
  let warning = null;
  for (const existingRaw of existingPremises) {
    const existingParsed = parseExpression(existingRaw);
    if (!existingParsed.ok) continue;
    if (areComplementary(parsed.ast, existingParsed.ast)) {
      warning = `Contradiction warning: "${normalized}" directly conflicts with existing premise "${formatAst(existingParsed.ast)}".`;
      break;
    }
  }

  return {
    valid: true,
    error: null,
    warning,
    normalized,
    ast: parsed.ast,
    code: 'OK',
  };
}

/**
 * Validate an entire list of raw premise strings before executing inference.
 * @param {string[]} rawPremises
 * @returns {object}
 */
export function validatePremises(rawPremises) {
  const errors = [];
  const warnings = [];
  const parsedPremises = [];
  const seenKeys = new Map();

  if (!Array.isArray(rawPremises) || rawPremises.length === 0) {
    errors.push({
      index: -1,
      code: 'NO_PREMISES',
      message: 'No premises provided. Add at least one valid logical premise to run reasoning.',
    });
    return {
      valid: false,
      errors,
      warnings,
      parsedPremises,
      contradictions: [],
    };
  }

  rawPremises.forEach((raw, index) => {
    const parsed = parseExpression(raw);
    if (!parsed.ok) {
      errors.push({
        index,
        raw,
        code: parsed.code,
        message: `Premise ${index + 1} ("${String(raw ?? '').trim()}"): ${parsed.error}`,
      });
      return;
    }

    const normalized = formatAst(parsed.ast);
    const key = canonicalKey(parsed.ast);

    if (seenKeys.has(key)) {
      warnings.push({
        index,
        code: 'DUPLICATE_INPUT_PREMISE',
        message: `Duplicate input premise detected at #${index + 1}: "${normalized}" was already entered at #${seenKeys.get(key) + 1}. Duplicate entry ignored.`,
      });
      return;
    }

    seenKeys.set(key, index);
    parsedPremises.push({
      index,
      raw: String(raw).trim(),
      normalized,
      key,
      ast: parsed.ast,
    });
  });

  // Detect direct contradictions among input premises
  const contradictions = [];
  for (let i = 0; i < parsedPremises.length; i++) {
    for (let j = i + 1; j < parsedPremises.length; j++) {
      if (areComplementary(parsedPremises[i].ast, parsedPremises[j].ast)) {
        const msg = `Contradiction in input premises: "${parsedPremises[i].normalized}" conflicts with "${parsedPremises[j].normalized}".`;
        contradictions.push({
          factA: parsedPremises[i].normalized,
          factB: parsedPremises[j].normalized,
          source: 'input',
          message: msg,
        });
        warnings.push({
          index: j,
          code: 'INPUT_CONTRADICTION',
          message: msg,
        });
      }
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    parsedPremises,
    contradictions,
  };
}
