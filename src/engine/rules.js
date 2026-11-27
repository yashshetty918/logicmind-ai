/**
 * Inference Rules Catalog & Curated Sample Problems
 * Single source of truth used by both the symbolic engine and UI documentation.
 */

export const INFERENCE_RULES = [
  {
    id: 'MODUS_PONENS',
    name: 'Modus Ponens',
    latinAlias: 'Mode that affirms (Implication Elimination)',
    formula: 'P -> Q,  P  ⊢  Q',
    premisesSchema: ['P -> Q', 'P'],
    conclusionSchema: 'Q',
    shortDesc: 'If P implies Q and P is known to be true, then Q must be true.',
    explanation:
      'Modus Ponens (law of detachment) is the foundational rule of deductive reasoning. Whenever a conditional rule (antecedent -> consequent) exists in the knowledge base and its antecedent is established as true, the consequent is logically derived.',
    example: {
      title: 'Weather & Road Condition',
      premises: ['RAIN -> ROAD_WET', 'RAIN'],
      naturalLanguage: [
        'If it rains (RAIN), the road becomes wet (ROAD_WET).',
        'It is raining (RAIN).',
      ],
      conclusion: 'ROAD_WET',
      conclusionText: 'Therefore, the road is wet (ROAD_WET).',
    },
    color: 'blue',
  },
  {
    id: 'MODUS_TOLLENS',
    name: 'Modus Tollens',
    latinAlias: 'Mode that denies (Denying the Consequent)',
    formula: 'P -> Q,  NOT Q  ⊢  NOT P',
    premisesSchema: ['P -> Q', 'NOT Q'],
    conclusionSchema: 'NOT P',
    shortDesc: 'If P implies Q and Q is false (NOT Q), then P must also be false (NOT P).',
    explanation:
      'Modus Tollens uses contrapositive deduction. Because P guarantees Q, the absence of Q proves P could not have occurred. If P were true, Q would have been forced true—causing a logical contradiction.',
    example: {
      title: 'Exam & Certificate Rule',
      premises: ['PASS_EXAM -> GET_CERTIFICATE', 'NOT GET_CERTIFICATE'],
      naturalLanguage: [
        'If a student passes the exam, the student receives a certificate.',
        'The student did not receive a certificate.',
      ],
      conclusion: 'NOT PASS_EXAM',
      conclusionText: 'Therefore, the student did not pass the exam.',
    },
    color: 'violet',
  },
  {
    id: 'CONJUNCTION_ELIMINATION',
    name: 'Conjunction Elimination',
    latinAlias: 'Simplification',
    formula: 'P AND Q  ⊢  P,  Q',
    premisesSchema: ['P AND Q'],
    conclusionSchema: 'P, Q',
    shortDesc: 'If a conjunction (P AND Q) is true, each individual conjunct is independently true.',
    explanation:
      'A logical AND statement is true only when every component statement is true. Simplification extracts the individual propositions so they can independently trigger conditional rules.',
    example: {
      title: 'Authentication Check',
      premises: ['VALID_USER AND VALID_TOKEN', 'VALID_TOKEN -> ACCESS_GRANTED'],
      naturalLanguage: [
        'Both VALID_USER and VALID_TOKEN are true.',
        'If VALID_TOKEN is true, then ACCESS_GRANTED.',
      ],
      conclusion: 'VALID_USER, VALID_TOKEN, ACCESS_GRANTED',
      conclusionText: 'Simplification extracts VALID_TOKEN, enabling Modus Ponens to derive ACCESS_GRANTED.',
    },
    color: 'cyan',
  },
  {
    id: 'CONJUNCTION_INTRODUCTION',
    name: 'Conjunction Introduction',
    latinAlias: 'Adjunction (Rule-Guided)',
    formula: 'P,  Q  ⊢  P AND Q',
    premisesSchema: ['P', 'Q'],
    conclusionSchema: 'P AND Q',
    shortDesc: 'When both P and Q are true and a rule requires (P AND Q), their conjunction is formed.',
    explanation:
      'To avoid combinatorial explosion, LOGICMIND AI applies Conjunction Introduction in a goal-directed manner: only when a conditional premise requires the combined conjunction as its antecedent.',
    example: {
      title: 'Multi-Factor Launch Gate',
      premises: ['KEY_A', 'KEY_B', '(KEY_A AND KEY_B) -> SYSTEM_ARMED'],
      naturalLanguage: [
        'KEY_A is active.',
        'KEY_B is active.',
        'If both KEY_A and KEY_B are active, SYSTEM_ARMED.',
      ],
      conclusion: 'KEY_A AND KEY_B, SYSTEM_ARMED',
      conclusionText: 'Combines KEY_A and KEY_B to fire Modus Ponens and derive SYSTEM_ARMED.',
    },
    color: 'emerald',
  },
  {
    id: 'DISJUNCTIVE_SYLLOGISM',
    name: 'Disjunctive Syllogism',
    latinAlias: 'Modus Tollendo Ponens',
    formula: 'P OR Q,  NOT P  ⊢  Q',
    premisesSchema: ['P OR Q', 'NOT P'],
    conclusionSchema: 'Q',
    shortDesc: 'If either P or Q is true, and P is false, then Q must be true.',
    explanation:
      'Given an inclusive disjunction (P OR Q) and the negation of one branch, deductive elimination proves the remaining branch holds true.',
    example: {
      title: 'Network Routing Fallback',
      premises: ['PRIMARY_LINK OR BACKUP_LINK', 'NOT PRIMARY_LINK'],
      naturalLanguage: [
        'Traffic uses either PRIMARY_LINK or BACKUP_LINK.',
        'PRIMARY_LINK is down (NOT PRIMARY_LINK).',
      ],
      conclusion: 'BACKUP_LINK',
      conclusionText: 'Therefore, BACKUP_LINK is active.',
    },
    color: 'amber',
  },
  {
    id: 'DOUBLE_NEGATION',
    name: 'Double Negation Elimination',
    latinAlias: 'Negation Simplification',
    formula: 'NOT (NOT P)  ⊢  P',
    premisesSchema: ['NOT (NOT P)'],
    conclusionSchema: 'P',
    shortDesc: 'Negating a negation restores the positive proposition P.',
    explanation:
      'In classical Boolean logic, two negations cancel out. Simplifying NOT (NOT P) to P allows positive antecedents to match implication rules.',
    example: {
      title: 'Double Negation Resolution',
      premises: ['NOT (NOT P)', 'P -> Q'],
      naturalLanguage: ['It is not the case that P is false.', 'P implies Q.'],
      conclusion: 'P, Q',
      conclusionText: 'Simplifies to P, then Modus Ponens derives Q.',
    },
    color: 'rose',
  },
];

export const SAMPLE_PROBLEMS = [
  {
    id: 'rain-modus-ponens',
    title: 'Modus Ponens: Weather & Wet Road',
    category: 'Single-Step',
    description: 'Classic Modus Ponens derivation from an implication and positive fact.',
    premises: ['RAIN -> ROAD_WET', 'RAIN'],
  },
  {
    id: 'exam-modus-tollens',
    title: 'Modus Tollens: Exam Certificate',
    category: 'Single-Step',
    description: 'Deny the consequent to deduce the negated antecedent.',
    premises: ['PASS_EXAM -> RECEIVE_CERTIFICATE', 'NOT RECEIVE_CERTIFICATE'],
  },
  {
    id: 'multi-step-chain',
    title: 'Multi-Step Forward Chaining',
    category: 'Multi-Step',
    description: 'Chain derived conclusions across 3 sequential implications.',
    premises: ['P -> Q', 'Q -> R', 'R -> S', 'P'],
  },
  {
    id: 'diagnostic-triage',
    title: 'AI Fault Diagnosis (Mixed Rules)',
    category: 'Compound',
    description: 'Combines Conjunction Elimination, Modus Ponens, and Modus Tollens.',
    premises: [
      'HIGH_TEMP AND FAN_OFF',
      'HIGH_TEMP -> THERMAL_ALERT',
      'THERMAL_ALERT -> THROTTLE_CPU',
      'NORMAL_LOAD -> NOT THROTTLE_CPU',
    ],
  },
  {
    id: 'branching-rules',
    title: 'Branching Conclusions (Multi-Rule)',
    category: 'Branching',
    description: 'One premise activates multiple independent implications simultaneously.',
    premises: ['POWER_OUTAGE -> BACKUP_UPS', 'POWER_OUTAGE -> ALERT_ADMIN', 'BACKUP_UPS -> SAFE_SHUTDOWN', 'POWER_OUTAGE'],
  },
  {
    id: 'contradiction-demo',
    title: 'Contradiction Detection Demo',
    category: 'Validation',
    description: 'Demonstrates automatic conflict detection when premises lead to P and NOT P.',
    premises: ['P -> Q', 'NOT Q', 'P'],
  },
];
