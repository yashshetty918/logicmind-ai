/**
 * Propositional Logic Tokenizer & Recursive Descent Parser
 * Supports:
 * - Atomic propositions: P, Q, RAIN, road_wet (alphanumeric/underscore starting with a letter)
 * - Negation: NOT P, !P, ~P, ¬P
 * - Conjunction: P AND Q, &&, ^, ∧
 * - Disjunction: P OR Q, ||, ∨
 * - Implication: P -> Q, =>, →
 * - Grouping parentheses: (P AND Q) -> R
 */

const UNSUPPORTED_WORDS = new Set(['XOR', 'NAND', 'NOR', 'XNOR', 'IFF', 'IMPLIES']);

/**
 * Tokenize a propositional logic expression string.
 * @param {string} input
 * @returns {{ ok: true, tokens: Array } | { ok: false, code: string, error: string, position: number }}
 */
export function tokenize(input) {
  if (typeof input !== 'string') {
    return {
      ok: false,
      code: 'INVALID_TYPE',
      error: 'Premise must be a text string.',
      position: 0,
    };
  }

  const trimmed = input.trim();
  if (!trimmed) {
    return {
      ok: false,
      code: 'EMPTY_PREMISE',
      error: 'Premise cannot be empty.',
      position: 0,
    };
  }

  const tokens = [];
  let i = 0;

  while (i < input.length) {
    const ch = input[i];

    // Skip whitespace
    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    // Parentheses
    if (ch === '(') {
      tokens.push({ type: 'LPAREN', value: '(', pos: i });
      i++;
      continue;
    }
    if (ch === ')') {
      tokens.push({ type: 'RPAREN', value: ')', pos: i });
      i++;
      continue;
    }

    // Check biconditional / invalid multi-char operators early
    if (input.startsWith('<->', i) || input.startsWith('<=>', i)) {
      return {
        ok: false,
        code: 'UNSUPPORTED_OPERATOR',
        error: `Unsupported biconditional operator '${input.slice(i, i + 3)}'. Supported operators are -> (implication), NOT, AND, OR.`,
        position: i,
      };
    }

    // Implication: ->, =>, →
    if (input.startsWith('->', i) || input.startsWith('=>', i)) {
      tokens.push({ type: 'IMPLIES', value: '->', pos: i });
      i += 2;
      continue;
    }
    if (ch === '→') {
      tokens.push({ type: 'IMPLIES', value: '->', pos: i });
      i++;
      continue;
    }

    // Negation symbols: !, ~, ¬
    if (ch === '!' || ch === '~' || ch === '¬') {
      tokens.push({ type: 'NOT', value: 'NOT', pos: i });
      i++;
      continue;
    }

    // Conjunction symbols: &&, ^, ∧
    if (input.startsWith('&&', i)) {
      tokens.push({ type: 'AND', value: 'AND', pos: i });
      i += 2;
      continue;
    }
    if (ch === '^' || ch === '∧') {
      tokens.push({ type: 'AND', value: 'AND', pos: i });
      i++;
      continue;
    }

    // Disjunction symbols: ||, ∨
    if (input.startsWith('||', i)) {
      tokens.push({ type: 'OR', value: 'OR', pos: i });
      i += 2;
      continue;
    }
    if (ch === '∨') {
      tokens.push({ type: 'OR', value: 'OR', pos: i });
      i++;
      continue;
    }

    // Reject single &, |, =, -, >, <, +, *, /, etc. with clear operator guidance
    if (ch === '&' || ch === '|' || ch === '=' || ch === '-' || ch === '>' || ch === '<' || ch === '+' || ch === '*' || ch === '/') {
      return {
        ok: false,
        code: 'INVALID_OPERATOR',
        error: `Invalid logical operator '${ch}' at position ${i + 1}. Use -> for implication, NOT, AND, or OR.`,
        position: i,
      };
    }

    // Identifiers and keyword operators (NOT, AND, OR)
    if (/[A-Za-z]/.test(ch)) {
      const start = i;
      while (i < input.length && /[A-Za-z0-9_]/.test(input[i])) {
        i++;
      }
      const word = input.slice(start, i);
      const upper = word.toUpperCase();

      if (upper === 'NOT') {
        tokens.push({ type: 'NOT', value: 'NOT', pos: start });
      } else if (upper === 'AND') {
        tokens.push({ type: 'AND', value: 'AND', pos: start });
      } else if (upper === 'OR') {
        tokens.push({ type: 'OR', value: 'OR', pos: start });
      } else if (UNSUPPORTED_WORDS.has(upper)) {
        return {
          ok: false,
          code: 'UNSUPPORTED_OPERATOR',
          error: `Unsupported operator '${word}' at position ${start + 1}. Supported operators are -> (implication), NOT, AND, OR.`,
          position: start,
        };
      } else {
        tokens.push({ type: 'ATOM', value: word, pos: start });
      }
      continue;
    }

    // Numbers or invalid punctuation
    return {
      ok: false,
      code: 'INVALID_CHARACTER',
      error: `Unexpected character '${ch}' at position ${i + 1}. Propositions must start with a letter (e.g., P, Q, RAIN).`,
      position: i,
    };
  }

  return { ok: true, tokens };
}

/**
 * Parse a propositional logic expression into an AST.
 * Precedence (highest to lowest): () > NOT > AND > OR > ->
 * @param {string} input
 * @returns {{ ok: true, ast: object, raw: string } | { ok: false, code: string, error: string, position: number }}
 */
export function parseExpression(input) {
  const tokResult = tokenize(input);
  if (!tokResult.ok) {
    return tokResult;
  }

  const tokens = tokResult.tokens;
  let cursor = 0;

  const peek = () => tokens[cursor] || null;
  const consume = () => tokens[cursor++];

  function parseImplication() {
    const left = parseOr();
    if (!left.ok) return left;

    const next = peek();
    if (next && next.type === 'IMPLIES') {
      const op = consume();
      const right = parseOr();
      if (!right.ok) {
        return {
          ok: false,
          code: 'INCOMPLETE_EXPRESSION',
          error: `Incomplete expression: expected proposition after '${op.value}'.`,
          position: op.pos,
        };
      }

      // Disallow unparenthesized chained implications like P -> Q -> R
      if (peek() && peek().type === 'IMPLIES') {
        const chained = peek();
        return {
          ok: false,
          code: 'AMBIGUOUS_IMPLICATION',
          error: "Ambiguous chained implication '->'. Use parentheses to group nested implications, e.g., P -> (Q -> R).",
          position: chained.pos,
        };
      }

      return {
        ok: true,
        ast: { type: 'IMPLIES', left: left.ast, right: right.ast },
      };
    }

    return left;
  }

  function parseOr() {
    let left = parseAnd();
    if (!left.ok) return left;

    while (peek() && peek().type === 'OR') {
      const op = consume();
      const right = parseAnd();
      if (!right.ok) {
        return {
          ok: false,
          code: 'INCOMPLETE_EXPRESSION',
          error: `Incomplete expression: expected proposition after '${op.value}'.`,
          position: op.pos,
        };
      }
      left = {
        ok: true,
        ast: { type: 'OR', left: left.ast, right: right.ast },
      };
    }

    return left;
  }

  function parseAnd() {
    let left = parseNot();
    if (!left.ok) return left;

    while (peek() && peek().type === 'AND') {
      const op = consume();
      const right = parseNot();
      if (!right.ok) {
        return {
          ok: false,
          code: 'INCOMPLETE_EXPRESSION',
          error: `Incomplete expression: expected proposition after '${op.value}'.`,
          position: op.pos,
        };
      }
      left = {
        ok: true,
        ast: { type: 'AND', left: left.ast, right: right.ast },
      };
    }

    return left;
  }

  function parseNot() {
    const next = peek();
    if (next && next.type === 'NOT') {
      const op = consume();
      const operand = parseNot();
      if (!operand.ok) {
        return {
          ok: false,
          code: 'INCOMPLETE_EXPRESSION',
          error: `Incomplete expression: expected proposition after '${op.value}'.`,
          position: op.pos,
        };
      }
      return {
        ok: true,
        ast: { type: 'NOT', operand: operand.ast },
      };
    }

    return parsePrimary();
  }

  function parsePrimary() {
    const next = peek();
    if (!next) {
      return {
        ok: false,
        code: 'INCOMPLETE_EXPRESSION',
        error: 'Incomplete logical expression: unexpected end of input.',
        position: input.length,
      };
    }

    if (next.type === 'ATOM') {
      consume();
      return {
        ok: true,
        ast: { type: 'ATOM', name: next.value },
      };
    }

    if (next.type === 'LPAREN') {
      const openTok = consume();
      if (peek() && peek().type === 'RPAREN') {
        return {
          ok: false,
          code: 'EMPTY_PARENTHESES',
          error: 'Empty parentheses "()" are not valid.',
          position: openTok.pos,
        };
      }
      const inner = parseImplication();
      if (!inner.ok) return inner;

      const close = peek();
      if (!close || close.type !== 'RPAREN') {
        return {
          ok: false,
          code: 'UNCLOSED_PARENTHESIS',
          error: "Missing closing parenthesis ')'.",
          position: openTok.pos,
        };
      }
      consume();
      return inner;
    }

    if (next.type === 'RPAREN') {
      return {
        ok: false,
        code: 'UNEXPECTED_PAREN',
        error: "Unexpected closing parenthesis ')' without matching '('.",
        position: next.pos,
      };
    }

    return {
      ok: false,
      code: 'MISSING_OPERAND',
      error: `Missing left-hand proposition before '${next.value}'.`,
      position: next.pos,
    };
  }

  const parsed = parseImplication();
  if (!parsed.ok) {
    return parsed;
  }

  if (cursor < tokens.length) {
    const extra = tokens[cursor];
    if (extra.type === 'RPAREN') {
      return {
        ok: false,
        code: 'UNEXPECTED_PAREN',
        error: "Unexpected closing parenthesis ')' without matching '('.",
        position: extra.pos,
      };
    }
    return {
      ok: false,
      code: 'UNEXPECTED_TOKEN',
      error: `Unexpected token '${extra.value}' at position ${extra.pos + 1}. Check missing operator (->, AND, OR).`,
      position: extra.pos,
    };
  }

  return {
    ok: true,
    ast: parsed.ast,
    raw: input.trim(),
  };
}
