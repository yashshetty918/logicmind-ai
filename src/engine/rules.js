/**
 * Inference Rules & Sample Problems (Clean Mini-Project Edition)
 */

export const INFERENCE_RULES = [
  {
    id: 'MODUS_PONENS',
    name: 'Modus Ponens',
    formula: 'P -> Q,  P  ⊢  Q',
    explanation:
      'If P implies Q and P is true, then Q can be logically derived.',
    example: {
      title: 'Weather & Wet Road',
      premises: ['RAIN -> ROAD_WET', 'RAIN'],
      conclusion: 'ROAD_WET',
      note: 'Since RAIN is true and RAIN -> ROAD_WET holds, ROAD_WET is derived.',
    },
  },
  {
    id: 'MODUS_TOLLENS',
    name: 'Modus Tollens',
    formula: 'P -> Q,  NOT Q  ⊢  NOT P',
    explanation:
      'If P implies Q and Q is false (NOT Q), then P must also be false (NOT P).',
    example: {
      title: 'Exam & Certificate',
      premises: ['PASS_EXAM -> CERTIFICATE', 'NOT CERTIFICATE'],
      conclusion: 'NOT PASS_EXAM',
      note: 'Since the student did not get a CERTIFICATE, PASS_EXAM is false.',
    },
  },
  {
    id: 'FORWARD_CHAINING',
    name: 'Multi-Step Forward Chaining',
    formula: 'P -> Q,  Q -> R,  P  ⊢  Q, R',
    explanation:
      'Newly derived conclusions (Q) become active facts in the knowledge base to trigger further rules (R).',
    example: {
      title: 'Sequential Rule Chain',
      premises: ['P -> Q', 'Q -> R', 'P'],
      conclusion: 'Q, R',
      note: 'Step 1 derives Q; Step 2 uses Q with Q -> R to derive R.',
    },
  },
  {
    id: 'COMPOUND_LOGIC',
    name: 'AND / OR Supporting Rules',
    formula: 'P AND Q ⊢ P, Q   |   P OR Q, NOT P ⊢ Q',
    explanation:
      'Extracts individual facts from AND premises and resolves OR choices when one side is negated.',
    example: {
      title: 'System Access Check',
      premises: ['USER AND TOKEN', 'TOKEN -> ACCESS'],
      conclusion: 'USER, TOKEN, ACCESS',
      note: 'USER AND TOKEN simplifies to TOKEN, allowing Modus Ponens to derive ACCESS.',
    },
  },
];

export const SAMPLE_PROBLEMS = [
  {
    id: 'rain-modus-ponens',
    title: 'Modus Ponens (RAIN -> ROAD_WET, RAIN)',
    premises: ['RAIN -> ROAD_WET', 'RAIN'],
  },
  {
    id: 'exam-modus-tollens',
    title: 'Modus Tollens (PASS -> CERT, NOT CERT)',
    premises: ['PASS -> CERT', 'NOT CERT'],
  },
  {
    id: 'multi-step-chain',
    title: 'Multi-Step Chain (P -> Q, Q -> R, P)',
    premises: ['P -> Q', 'Q -> R', 'P'],
  },
  {
    id: 'contradiction-demo',
    title: 'Contradiction Check (P -> Q, NOT Q, P)',
    premises: ['P -> Q', 'NOT Q', 'P'],
  },
];
