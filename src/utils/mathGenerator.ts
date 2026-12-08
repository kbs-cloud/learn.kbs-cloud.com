import type { PhaseId } from '../types/curriculum';

export function mathWorksheetActivityId(phase: PhaseId, topicId?: string): string {
  return topicId ? `worksheet-math-${phase}-${topicId}` : `worksheet-math-${phase}`;
}

export interface MathProblem {
  id: string;
  prompt: string;
  answer: string;
  visualCount?: number;
  visualIcon?: 'star' | 'apple' | 'circle';
}

type MathPracticeTopic = {
  id: string;
  label: string;
  variants: readonly [number, ...number[]];
};

// Each topic uses the same problem variants as the mixed worksheet for its grade range.
export const mathPracticeTopics: Record<PhaseId, readonly MathPracticeTopic[]> = {
  1: [],
  2: [
    { id: 'addition', label: 'Addition', variants: [0] },
    { id: 'subtraction', label: 'Subtraction', variants: [1] },
  ],
  3: [
    { id: 'addition', label: 'Addition', variants: [0, 2] },
    { id: 'subtraction', label: 'Subtraction', variants: [1] },
  ],
  4: [
    { id: 'multiplication', label: 'Multiplication', variants: [0] },
    { id: 'division', label: 'Division', variants: [1] },
  ],
  5: [
    { id: 'multiplication', label: 'Multiplication', variants: [0] },
    { id: 'order-of-operations', label: 'Order of Operations', variants: [2] },
    { id: 'fractions', label: 'Fractions', variants: [3] },
  ],
};

const VISUAL_ICONS: readonly ('star' | 'apple' | 'circle')[] = [
  'star',
  'apple',
  'circle',
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pluralizeIcon(
  icon: 'star' | 'apple' | 'circle',
  count: number,
): string {
  if (count === 1) return icon;
  return `${icon}s`;
}

function createPhase1Problem(index: number): MathProblem {
  const icon = VISUAL_ICONS[index % VISUAL_ICONS.length];
  const count = randInt(1, 10);
  return {
    id: `p1-${index}-${count}-${icon}`,
    prompt: `Count the ${pluralizeIcon(icon, count)}:`,
    answer: String(count),
    visualCount: count,
    visualIcon: icon,
  };
}

function createPhase2Problem(index: number, variant = index % 2): MathProblem {
  const isAddition = variant === 0;
  if (isAddition) {
    const a = randInt(1, 9);
    const b = randInt(1, 10 - a);
    return {
      id: `p2-${index}`,
      prompt: `${a} + ${b} = ___`,
      answer: String(a + b),
    };
  }
  const a = randInt(2, 10);
  const b = randInt(1, a - 1);
  return {
    id: `p2-${index}`,
    prompt: `${a} - ${b} = ___`,
    answer: String(a - b),
  };
}

function createPhase3Problem(index: number, variant = index % 3): MathProblem {
  if (variant === 0) {
    const a = randInt(4, 15);
    const b = randInt(2, 20 - a);
    return {
      id: `p3-${index}`,
      prompt: `${a} + ${b} = ___`,
      answer: String(a + b),
    };
  }
  if (variant === 1) {
    const a = randInt(10, 20);
    const b = randInt(2, a - 1);
    return {
      id: `p3-${index}`,
      prompt: `${a} - ${b} = ___`,
      answer: String(a - b),
    };
  }
  const sum = randInt(9, 20);
  const a = randInt(2, sum - 2);
  return {
    id: `p3-${index}`,
    prompt: `${a} + ___ = ${sum}`,
    answer: String(sum - a),
  };
}

function createPhase4Problem(index: number, variant = index % 2): MathProblem {
  const a = randInt(2, 12);
  const b = randInt(2, 12);
  if (variant === 0) {
    return {
      id: `p4-${index}`,
      prompt: `${a} × ${b} = ___`,
      answer: String(a * b),
    };
  }
  const product = a * b;
  return {
    id: `p4-${index}`,
    prompt: `${product} ÷ ${a} = ___`,
    answer: String(b),
  };
}

function createPhase5Problem(index: number, variant = index % 4): MathProblem {
  if (variant === 0) {
    const a = randInt(12, 48);
    const b = randInt(11, 25);
    return {
      id: `p5-${index}`,
      prompt: `${a} × ${b} = ___`,
      answer: String(a * b),
    };
  }
  if (variant === 1) {
    const a = randInt(250, 899);
    const b = randInt(120, a - 50);
    if (Math.random() < 0.5) {
      return {
        id: `p5-${index}`,
        prompt: `${a} + ${b} = ___`,
        answer: String(a + b),
      };
    }
    return {
      id: `p5-${index}`,
      prompt: `${a} - ${b} = ___`,
      answer: String(a - b),
    };
  }
  if (variant === 2) {
    const a = randInt(3, 12);
    const b = randInt(2, 9);
    const c = randInt(2, 7);
    if (Math.random() < 0.5) {
      return {
        id: `p5-${index}`,
        prompt: `(${a} + ${b}) × ${c} = ___`,
        answer: String((a + b) * c),
      };
    }
    const d = randInt(4, 15);
    return {
      id: `p5-${index}`,
      prompt: `${a} × ${c} + ${d} = ___`,
      answer: String(a * c + d),
    };
  }
  const fractions: readonly { num: number; den: number }[] = [
    { num: 1, den: 2 },
    { num: 1, den: 3 },
    { num: 1, den: 4 },
    { num: 3, den: 4 },
    { num: 2, den: 5 },
  ];
  const frac = fractions[randInt(0, fractions.length - 1)];
  const multiplier = randInt(3, 12);
  const whole = frac.den * multiplier;
  return {
    id: `p5-${index}`,
    prompt: `${frac.num}/${frac.den} of ${whole} = ___`,
    answer: String(frac.num * multiplier),
  };
}

export function generateMathProblems(
  phase: PhaseId,
  count: number,
  focus?: string,
): MathProblem[] {
  const problems: MathProblem[] = [];
  const seen = new Set<string>();

  const generators: Record<PhaseId, (i: number, variant?: number) => MathProblem> = {
    1: createPhase1Problem,
    2: createPhase2Problem,
    3: createPhase3Problem,
    4: createPhase4Problem,
    5: createPhase5Problem,
  };

  const generate = generators[phase];
  const variants = mathPracticeTopics[phase].find(({ id }) => id === focus)?.variants;

  for (let i = 0; i < count; i++) {
    const variant = variants?.[i % variants.length];
    let problem = generate(i, variant);
    // Avoid duplicate equations on the same sheet when possible (Phase 1 has only 10 counts)
    if (phase !== 1) {
      let attempts = 0;
      while (seen.has(problem.prompt) && attempts < 10) {
        problem = generate(i, variant);
        attempts++;
      }
      seen.add(problem.prompt);
    }
    problems.push(problem);
  }

  return problems;
}
