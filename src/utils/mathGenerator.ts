import type { PhaseId } from '../types/curriculum';

export interface MathProblem {
  id: string;
  prompt: string;
  answer: string;
  visualCount?: number;
  visualIcon?: 'star' | 'apple' | 'circle';
}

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

function createPhase2Problem(index: number): MathProblem {
  const isAddition = index % 2 === 0;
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

function createPhase3Problem(index: number): MathProblem {
  const variant = index % 3;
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

function createPhase4Problem(index: number): MathProblem {
  const a = randInt(2, 12);
  const b = randInt(2, 12);
  if (index % 2 === 0) {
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

function createPhase5Problem(index: number): MathProblem {
  const variant = index % 4;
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
): MathProblem[] {
  const problems: MathProblem[] = [];
  const seen = new Set<string>();

  const generators: Record<PhaseId, (i: number) => MathProblem> = {
    1: createPhase1Problem,
    2: createPhase2Problem,
    3: createPhase3Problem,
    4: createPhase4Problem,
    5: createPhase5Problem,
  };

  const generate = generators[phase];

  for (let i = 0; i < count; i++) {
    let problem = generate(i);
    // Avoid duplicate equations on the same sheet when possible (Phase 1 has only 10 counts)
    if (phase !== 1) {
      let attempts = 0;
      while (seen.has(problem.prompt) && attempts < 10) {
        problem = generate(i);
        attempts++;
      }
      seen.add(problem.prompt);
    }
    problems.push(problem);
  }

  return problems;
}
