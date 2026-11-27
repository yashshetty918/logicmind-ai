/**
 * Symbolic Forward-Chaining Logical Inference Engine
 * Deterministic, rule-based reasoning engine supporting:
 * - Modus Ponens (P -> Q, P |- Q)
 * - Modus Tollens (P -> Q, NOT Q |- NOT P)
 * - Conjunction Elimination (P AND Q |- P, Q)
 * - Goal-Directed Conjunction Introduction (P, Q |- P AND Q when needed by a rule)
 * - Disjunctive Syllogism (P OR Q, NOT P |- Q; P OR Q, NOT Q |- P)
 * - Double Negation Elimination (NOT (NOT P) |- P)
 *
 * Guarantees:
 * - Full pre-inference syntax & structural validation
 * - Exact provenance tracking (source premises per conclusion)
 * - Canonical duplicate prevention
 * - Contradiction detection (both input and derived)
 * - Loop termination with safety iteration limit
 */

import {
  areComplementary,
  canonicalKey,
  classifyAst,
  formatAst,
  negateAst,
} from './normalizer.js';
import { validatePremises } from './validator.js';

const DEFAULT_MAX_ITERATIONS = 100;

/**
 * Flatten an AND AST into its conjuncts.
 * @param {object} ast
 * @returns {Array<object>}
 */
function getConjuncts(ast) {
  if (ast.type !== 'AND') return [ast];
  return [...getConjuncts(ast.left), ...getConjuncts(ast.right)];
}

/**
 * Execute forward-chaining logical inference on an array of premise strings.
 * @param {string[]} rawPremises
 * @param {{ maxIterations?: number }} [options]
 * @returns {object}
 */
export function runInference(rawPremises, options = {}) {
  const maxIterations = options.maxIterations ?? DEFAULT_MAX_ITERATIONS;
  const startTime = typeof performance !== 'undefined' ? performance.now() : Date.now();

  const validation = validatePremises(rawPremises);

  if (!validation.valid) {
    const endTime = typeof performance !== 'undefined' ? performance.now() : Date.now();
    return {
      status: 'invalid',
      valid: false,
      reachedCompletion: false,
      errors: validation.errors,
      warnings: validation.warnings,
      contradictions: validation.contradictions,
      originalPremises: [],
      derivedConclusions: [],
      finalConclusions: [],
      knowledgeBase: [],
      steps: [],
      rulesApplied: [],
      duplicatesPrevented: 0,
      skippedDuplicates: [],
      iterations: 0,
      maxIterationsHit: false,
      statusMessage: validation.errors.map((e) => e.message).join(' '),
      diagnostics: ['Inference aborted due to validation errors.'],
      executionTimeMs: Number((endTime - startTime).toFixed(3)),
    };
  }

  // Initialize Knowledge Base
  const factMap = new Map();
  const factList = [];

  const originalPremises = validation.parsedPremises.map((p, idx) => {
    const record = {
      id: `P${idx + 1}`,
      key: p.key,
      expression: p.normalized,
      raw: p.raw,
      type: classifyAst(p.ast),
      ast: p.ast,
      origin: 'premise',
      stepNumber: null,
      derivedByRule: null,
      parentIds: [],
      isContradictory: false,
    };
    factMap.set(record.key, record);
    factList.push(record);
    return record;
  });

  const contradictions = [...validation.contradictions];
  const contradictionKeys = new Set();
  for (const c of contradictions) {
    contradictionKeys.add(`${c.factA}::${c.factB}`);
    contradictionKeys.add(`${c.factB}::${c.factA}`);
  }

  const steps = [];
  const derivedConclusions = [];
  const skippedDuplicates = [];
  const skippedRuleSignature = new Set();
  const warnings = [...validation.warnings];

  let iterations = 0;
  let maxIterationsHit = false;
  let derivedCounter = 0;

  // Track whether input already had contradictions
  const hadInitialContradiction = contradictions.length > 0;
  if (hadInitialContradiction) {
    factList.forEach((f) => {
      if (contradictions.some((c) => c.factA === f.expression || c.factB === f.expression)) {
        f.isContradictory = true;
      }
    });
  }

  // Forward Chaining Loop
  while (iterations < maxIterations) {
    iterations++;
    let derivedInThisPass = false;

    // Snapshot of current facts for deterministic single-pass scanning
    const snapshot = [...factList];
    const passCandidates = [];

    // 1. Double Negation Elimination: NOT (NOT P) |- P
    for (const fact of snapshot) {
      if (fact.ast.type === 'NOT' && fact.ast.operand.type === 'NOT') {
        const innerAst = fact.ast.operand.operand;
        passCandidates.push({
          ruleId: 'DOUBLE_NEGATION',
          ruleName: 'Double Negation Elimination',
          operation: `NOT (NOT ${formatAst(innerAst)}) ⊢ ${formatAst(innerAst)}`,
          supporting: [fact],
          conclusionAst: innerAst,
          explanation: `Since "${fact.expression}" is a double negation, classical negation elimination derives "${formatAst(innerAst)}".`,
        });
      }
    }

    // 2. Conjunction Elimination (Simplification): P AND Q |- P, Q
    for (const fact of snapshot) {
      if (fact.ast.type === 'AND') {
        const parts = getConjuncts(fact.ast);
        for (const partAst of parts) {
          const partExpr = formatAst(partAst);
          passCandidates.push({
            ruleId: 'CONJUNCTION_ELIMINATION',
            ruleName: 'Conjunction Elimination',
            operation: `${fact.expression} ⊢ ${partExpr}`,
            supporting: [fact],
            conclusionAst: partAst,
            explanation: `Since the conjunction "${fact.expression}" is true, its component "${partExpr}" is logically true.`,
          });
        }
      }
    }

    // 3. Goal-Directed Conjunction Introduction: if (A AND B) -> C exists and A, B are in KB -> derive A AND B
    for (const implFact of snapshot) {
      if (implFact.ast.type === 'IMPLIES' && implFact.ast.left.type === 'AND') {
        const conjuncts = getConjuncts(implFact.ast.left);
        const matchingFacts = [];
        let allPresent = true;
        for (const cAst of conjuncts) {
          const match = factMap.get(canonicalKey(cAst));
          if (!match) {
            allPresent = false;
            break;
          }
          matchingFacts.push(match);
        }
        if (allPresent && matchingFacts.length > 1) {
          const conjExpr = formatAst(implFact.ast.left);
          passCandidates.push({
            ruleId: 'CONJUNCTION_INTRODUCTION',
            ruleName: 'Conjunction Introduction',
            operation: `${matchingFacts.map((m) => m.expression).join(', ')} ⊢ ${conjExpr}`,
            supporting: matchingFacts,
            conclusionAst: implFact.ast.left,
            explanation: `All required components (${matchingFacts.map((m) => m.expression).join(', ')}) are true, forming "${conjExpr}" needed for "${implFact.expression}".`,
          });
        }
      }
    }

    // 4. Modus Ponens: P -> Q, P |- Q
    for (const implFact of snapshot) {
      if (implFact.ast.type !== 'IMPLIES') continue;
      const antecedentKey = canonicalKey(implFact.ast.left);
      const antecedentFact = factMap.get(antecedentKey);
      if (antecedentFact) {
        const conclusionAst = implFact.ast.right;
        const conclusionExpr = formatAst(conclusionAst);
        passCandidates.push({
          ruleId: 'MODUS_PONENS',
          ruleName: 'Modus Ponens',
          operation: `${implFact.expression}, ${antecedentFact.expression} ⊢ ${conclusionExpr}`,
          supporting: [implFact, antecedentFact],
          conclusionAst,
          explanation: `Since "${antecedentFact.expression}" is true and "${implFact.expression}" holds, "${conclusionExpr}" is logically derived.`,
        });
      }
    }

    // 5. Modus Tollens: P -> Q, NOT Q |- NOT P
    for (const implFact of snapshot) {
      if (implFact.ast.type !== 'IMPLIES') continue;
      const consequentAst = implFact.ast.right;

      for (const candidateFact of snapshot) {
        if (candidateFact.id === implFact.id) continue;
        if (areComplementary(candidateFact.ast, consequentAst)) {
          const conclusionAst = negateAst(implFact.ast.left);
          const conclusionExpr = formatAst(conclusionAst);
          passCandidates.push({
            ruleId: 'MODUS_TOLLENS',
            ruleName: 'Modus Tollens',
            operation: `${implFact.expression}, ${candidateFact.expression} ⊢ ${conclusionExpr}`,
            supporting: [implFact, candidateFact],
            conclusionAst,
            explanation: `Since "${implFact.expression}" holds and "${candidateFact.expression}" denies the consequent "${formatAst(consequentAst)}", "${conclusionExpr}" is logically derived.`,
          });
        }
      }
    }

    // 6. Disjunctive Syllogism: P OR Q, NOT P |- Q (and symmetric)
    for (const orFact of snapshot) {
      if (orFact.ast.type !== 'OR') continue;
      for (const candidateFact of snapshot) {
        if (candidateFact.id === orFact.id) continue;
        if (areComplementary(candidateFact.ast, orFact.ast.left)) {
          const conclusionAst = orFact.ast.right;
          const conclusionExpr = formatAst(conclusionAst);
          passCandidates.push({
            ruleId: 'DISJUNCTIVE_SYLLOGISM',
            ruleName: 'Disjunctive Syllogism',
            operation: `${orFact.expression}, ${candidateFact.expression} ⊢ ${conclusionExpr}`,
            supporting: [orFact, candidateFact],
            conclusionAst,
            explanation: `Since "${orFact.expression}" holds and "${candidateFact.expression}" eliminates the left disjunct, "${conclusionExpr}" must be true.`,
          });
        } else if (areComplementary(candidateFact.ast, orFact.ast.right)) {
          const conclusionAst = orFact.ast.left;
          const conclusionExpr = formatAst(conclusionAst);
          passCandidates.push({
            ruleId: 'DISJUNCTIVE_SYLLOGISM',
            ruleName: 'Disjunctive Syllogism',
            operation: `${orFact.expression}, ${candidateFact.expression} ⊢ ${conclusionExpr}`,
            supporting: [orFact, candidateFact],
            conclusionAst,
            explanation: `Since "${orFact.expression}" holds and "${candidateFact.expression}" eliminates the right disjunct, "${conclusionExpr}" must be true.`,
          });
        }
      }
    }

    // Apply candidate derivations for this pass
    for (const cand of passCandidates) {
      const conclKey = canonicalKey(cand.conclusionAst);
      const conclExpr = formatAst(cand.conclusionAst);
      const signature = `${cand.ruleId}::${cand.supporting.map((s) => s.id).join('+')}->${conclKey}`;

      if (factMap.has(conclKey)) {
        // Duplicate prevention: do not add duplicate facts
        if (!skippedRuleSignature.has(signature)) {
          skippedRuleSignature.add(signature);
          skippedDuplicates.push({
            expression: conclExpr,
            ruleName: cand.ruleName,
            supportingPremises: cand.supporting.map((s) => s.expression),
            reason: `"${conclExpr}" is already present in the knowledge base; duplicate addition prevented.`,
          });
        }
        continue;
      }

      // Check if newly derived fact contradicts any existing fact in KB
      const conflictingFacts = [];
      for (const existing of factList) {
        if (areComplementary(cand.conclusionAst, existing.ast)) {
          conflictingFacts.push(existing);
        }
      }

      const stepNumber = steps.length + 1;
      derivedCounter++;
      const newFact = {
        id: `D${derivedCounter}`,
        key: conclKey,
        expression: conclExpr,
        raw: conclExpr,
        type: classifyAst(cand.conclusionAst),
        ast: cand.conclusionAst,
        origin: 'derived',
        stepNumber,
        derivedByRule: cand.ruleName,
        parentIds: cand.supporting.map((s) => s.id),
        isContradictory: conflictingFacts.length > 0,
      };

      factMap.set(conclKey, newFact);
      factList.push(newFact);
      derivedConclusions.push(newFact);
      derivedInThisPass = true;

      for (const conflict of conflictingFacts) {
        conflict.isContradictory = true;
        const pairKey = `${conflict.expression}::${conclExpr}`;
        if (!contradictionKeys.has(pairKey)) {
          contradictionKeys.add(pairKey);
          contradictionKeys.add(`${conclExpr}::${conflict.expression}`);
          const msg = `Contradiction detected: "${conflict.expression}" conflicts with derived "${conclExpr}".`;
          contradictions.push({
            factA: conflict.expression,
            factB: conclExpr,
            source: 'derived',
            stepNumber,
            message: msg,
          });
          warnings.push({
            index: -1,
            code: 'CONTRADICTION_DETECTED',
            message: msg,
          });
        }
      }

      steps.push({
        stepNumber,
        ruleId: cand.ruleId,
        ruleName: cand.ruleName,
        operation: cand.operation,
        supportingPremises: cand.supporting.map((s) => ({
          id: s.id,
          expression: s.expression,
          origin: s.origin,
        })),
        derivedConclusion: {
          id: newFact.id,
          expression: newFact.expression,
        },
        explanation: cand.explanation,
        triggersContradiction: conflictingFacts.length > 0,
        conflictsWith: conflictingFacts.map((c) => c.expression),
      });
    }

    // Stop forward chaining if a contradiction was detected in this pass (avoid explosion)
    // or if no new facts were derived (fixpoint reached).
    if (contradictions.length > 0) {
      break;
    }

    if (!derivedInThisPass) {
      break;
    }

    if (iterations >= maxIterations) {
      maxIterationsHit = true;
      warnings.push({
        index: -1,
        code: 'MAX_ITERATIONS_REACHED',
        message: `Safety limit of ${maxIterations} iterations reached; inference halted to prevent infinite looping.`,
      });
      break;
    }
  }

  // Analyze missing premises / diagnostics when no steps were derived
  const diagnostics = [];
  const implications = factList.filter((f) => f.ast.type === 'IMPLIES');
  const disjunctions = factList.filter((f) => f.ast.type === 'OR');

  if (steps.length === 0) {
    if (skippedDuplicates.length > 0) {
      diagnostics.push(
        `All derivable conclusions (${skippedDuplicates.map((d) => d.expression).join(', ')}) were already present in the premises. Duplicate entries prevented.`
      );
    } else if (implications.length === 0 && disjunctions.length === 0) {
      diagnostics.push(
        'No applicable inference rule found. The knowledge base contains no applicable rules.'
      );
    } else {
      const missingParts = implications.map((imp) => {
        const antExpr = formatAst(imp.ast.left);
        return `Insufficient premises. The antecedent ${antExpr} is not available.`;
      });
      if (implications.length === 1 && factList.length === 1) {
        diagnostics.push(missingParts[0]);
      } else {
        diagnostics.push('No applicable inference rule found.');
        missingParts.forEach((m) => diagnostics.push(m));
      }
    }
  } else if (contradictions.length === 0) {
    diagnostics.push(
      `Forward chaining reached completion in ${steps.length} step${steps.length === 1 ? '' : 's'} with ${derivedConclusions.length} newly derived conclusion${derivedConclusions.length === 1 ? '' : 's'}.`
    );
  }

  if (skippedDuplicates.length > 0 && steps.length > 0) {
    diagnostics.push(
      `Prevented ${skippedDuplicates.length} duplicate conclusion${skippedDuplicates.length === 1 ? '' : 's'}.`
    );
  }

  // Determine overall execution status
  let status = 'completed';
  let statusMessage = '';

  if (contradictions.length > 0) {
    status = 'contradiction';
    statusMessage = contradictions.map((c) => c.message).join(' ');
  } else if (steps.length > 0) {
    status = 'completed';
    statusMessage = `Reasoning completed: derived ${derivedConclusions.map((d) => d.expression).join(', ')}.`;
  } else if (skippedDuplicates.length > 0) {
    status = 'already_known';
    statusMessage = diagnostics[0];
  } else {
    status = 'no_inference';
    statusMessage = diagnostics.join(' ');
  }

  const rulesApplied = Array.from(new Set(steps.map((s) => s.ruleName)));
  const finalConclusions = derivedConclusions.map((d) => d.expression);

  const endTime = typeof performance !== 'undefined' ? performance.now() : Date.now();

  return {
    status,
    valid: true,
    reachedCompletion: !maxIterationsHit && contradictions.length === 0,
    errors: [],
    warnings,
    contradictions,
    originalPremises,
    derivedConclusions,
    finalConclusions,
    knowledgeBase: factList,
    steps,
    rulesApplied,
    duplicatesPrevented: skippedDuplicates.length,
    skippedDuplicates,
    iterations,
    maxIterationsHit,
    statusMessage,
    diagnostics,
    executionTimeMs: Number((endTime - startTime).toFixed(3)),
  };
}
