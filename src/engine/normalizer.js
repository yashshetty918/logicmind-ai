/**
 * AST Normalizer, Formatter, and Structural Equivalence Helpers
 */

const PRECEDENCE = {
  IMPLIES: 1,
  OR: 2,
  AND: 3,
  NOT: 4,
  ATOM: 5,
};

/**
 * Format an AST back into clean canonical human-readable logic notation.
 * @param {object} ast
 * @param {number} parentPrecedence
 * @returns {string}
 */
export function formatAst(ast, parentPrecedence = 0) {
  if (!ast) return '';

  const prec = PRECEDENCE[ast.type] || 0;
  let result = '';

  switch (ast.type) {
    case 'ATOM':
      return ast.name;
    case 'NOT': {
      const inner = formatAst(ast.operand, PRECEDENCE.NOT);
      result = ast.operand.type === 'ATOM' ? `NOT ${inner}` : `NOT (${inner})`;
      break;
    }
    case 'AND': {
      const left = formatAst(ast.left, PRECEDENCE.AND);
      const right = formatAst(ast.right, PRECEDENCE.AND);
      result = `${left} AND ${right}`;
      break;
    }
    case 'OR': {
      const left = formatAst(ast.left, PRECEDENCE.OR);
      const right = formatAst(ast.right, PRECEDENCE.OR);
      result = `${left} OR ${right}`;
      break;
    }
    case 'IMPLIES': {
      const left = formatAst(ast.left, PRECEDENCE.IMPLIES + 1);
      const right = formatAst(ast.right, PRECEDENCE.IMPLIES + 1);
      result = `${left} -> ${right}`;
      break;
    }
    default:
      return '';
  }

  if (prec < parentPrecedence && ast.type !== 'NOT') {
    return `(${result})`;
  }
  return result;
}

/**
 * Flatten associative commutative binary nodes (AND / OR) for canonical comparison.
 * @param {object} ast
 * @param {'AND'|'OR'} opType
 * @returns {Array<object>}
 */
function flattenAssoc(ast, opType) {
  if (ast.type !== opType) return [ast];
  return [...flattenAssoc(ast.left, opType), ...flattenAssoc(ast.right, opType)];
}

/**
 * Compute a deterministic canonical structural key for duplicate detection and matching.
 * Treats commutative AND/OR operand ordering as equivalent (e.g., P AND Q === Q AND P).
 * @param {object} ast
 * @returns {string}
 */
export function canonicalKey(ast) {
  if (!ast) return '';

  switch (ast.type) {
    case 'ATOM':
      return `ATOM(${ast.name})`;
    case 'NOT':
      return `NOT(${canonicalKey(ast.operand)})`;
    case 'AND': {
      const parts = flattenAssoc(ast, 'AND').map(canonicalKey).sort();
      return `AND(${parts.join(',')})`;
    }
    case 'OR': {
      const parts = flattenAssoc(ast, 'OR').map(canonicalKey).sort();
      return `OR(${parts.join(',')})`;
    }
    case 'IMPLIES':
      return `IMPLIES(${canonicalKey(ast.left)},${canonicalKey(ast.right)})`;
    default:
      return '';
  }
}

/**
 * Return the logical negation of an AST node.
 * Negating (NOT X) simplifies to X; negating X wraps in NOT(X).
 * @param {object} ast
 * @returns {object}
 */
export function negateAst(ast) {
  if (ast.type === 'NOT') {
    return ast.operand;
  }
  return { type: 'NOT', operand: ast };
}

/**
 * Check if two ASTs are structurally equivalent under canonicalization.
 * @param {object} a
 * @param {object} b
 * @returns {boolean}
 */
export function areEquivalent(a, b) {
  return canonicalKey(a) === canonicalKey(b);
}

/**
 * Check if two ASTs are logical complements (e.g., P and NOT P, or NOT(NOT P) and NOT P).
 * @param {object} a
 * @param {object} b
 * @returns {boolean}
 */
export function areComplementary(a, b) {
  return (
    canonicalKey(negateAst(a)) === canonicalKey(b) ||
    canonicalKey(a) === canonicalKey(negateAst(b))
  );
}

/**
 * Extract all atomic proposition names present in an AST.
 * @param {object} ast
 * @returns {string[]}
 */
export function extractAtoms(ast) {
  const atoms = new Set();
  function walk(node) {
    if (!node) return;
    if (node.type === 'ATOM') {
      atoms.add(node.name);
    } else if (node.type === 'NOT') {
      walk(node.operand);
    } else {
      walk(node.left);
      walk(node.right);
    }
  }
  walk(ast);
  return Array.from(atoms);
}

/**
 * Classify a parsed AST for UI badges.
 * @param {object} ast
 * @returns {'Implication'|'Negation'|'Conjunction'|'Disjunction'|'Proposition'}
 */
export function classifyAst(ast) {
  switch (ast?.type) {
    case 'IMPLIES':
      return 'Implication';
    case 'NOT':
      return 'Negation';
    case 'AND':
      return 'Conjunction';
    case 'OR':
      return 'Disjunction';
    default:
      return 'Proposition';
  }
}
