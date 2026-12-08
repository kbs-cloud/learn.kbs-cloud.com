import type { PhaseId } from '../../types/curriculum';

const LESSONS = {
  counting: {
    title: 'Counting',
    idea: 'Counting tells how many objects are in a group. Give each object one number as you count.',
    model: ['● ● ● ●'],
    work: 'Point to each dot in turn and say 1, 2, 3, 4. The last number tells you there are 4 dots.',
  },
  addition: {
    title: 'Addition',
    idea: 'Addition puts groups together. The plus sign (+) tells you to find how many there are altogether.',
    model: ['● ● ●', '● ●'],
    work: 'Start with 3 dots. Count on two more: 4, then 5. So 3 + 2 = 5. The answer is called the sum.',
  },
  subtraction: {
    title: 'Subtraction',
    idea: 'Subtraction can tell how many are left when you take some away. The minus sign (−) shows what to take away.',
    model: ['● ● ● × ×'],
    work: 'Start with 5 dots and cross out 2. Count the 3 dots left. So 5 − 2 = 3. The answer is called the difference.',
  },
  missingAddend: {
    title: 'Finding a missing part',
    idea: 'If you know the total and one part, subtract the known part from the total to find the missing part.',
    model: ['● ● ●', '○ ○'],
    work: 'For 3 + □ = 5, draw 5 spots and fill in the 3 you know. Two spots are empty. That matches 5 − 3 = 2, so 2 fills the blank.',
  },
  multiplication: {
    title: 'Multiplication',
    idea: 'With whole numbers, multiplication counts equal groups. In 3 × 4, think of 3 groups with 4 in each group.',
    model: ['● ● ● ●', '● ● ● ●', '● ● ● ●'],
    work: 'Add 4 once for each group: 4 + 4 + 4 = 12. So 3 × 4 = 12. The answer is called the product.',
  },
  division: {
    title: 'Division',
    idea: 'Division can share a total equally. In 12 ÷ 3, you share 12 objects among 3 groups and find how many go in each group.',
    model: ['● ● ● ●', '● ● ● ●', '● ● ● ●'],
    work: 'Deal one dot to each group until all 12 are placed. Each group has 4, so 12 ÷ 3 = 4. Check it by multiplying: 3 × 4 = 12.',
  },
  fractions: {
    title: 'Finding a fraction of a number',
    idea: 'The bottom number, the denominator, tells how many equal groups to make. The top number, the numerator, tells how many of those groups to take.',
    model: ['● ● ● ●', '● ● ● ●', '○ ○ ○ ○'],
    work: 'To find 2/3 of 12, divide the 12 dots into 3 equal groups. Each group has 4. Take 2 groups and count 4 + 4 = 8.',
  },
  order: {
    title: 'Order of operations',
    idea: 'Do what is inside parentheses first. In expressions like these with no parentheses, multiply before adding.',
    model: ['(2 + 3) × 4', '2 × 3 + 4'],
    work: 'On the left, add 2 + 3 first, then multiply 5 × 4 to get 20. On the right, multiply 2 × 3 first, then add 6 + 4 to get 10.',
  },
} as const;

const BY_PHASE: Record<PhaseId, readonly (keyof typeof LESSONS)[]> = {
  1: ['counting'],
  2: ['addition', 'subtraction'],
  3: ['addition', 'subtraction', 'missingAddend'],
  4: ['multiplication', 'division'],
  5: ['multiplication', 'addition', 'subtraction', 'fractions', 'order'],
};

export function MathWorkedExamples({ phase }: { phase: PhaseId }) {
  return (
    <details className="no-print mb-5 rounded-2xl border border-teal-200 bg-teal-50/50 p-4 sm:p-5">
      <summary className="cursor-pointer font-display font-bold text-teal-900">Learn the math with worked examples</summary>
      <div className="mt-4 space-y-5">
        {BY_PHASE[phase].map((key) => {
          const { title, idea, model, work } = LESSONS[key];
          return (
            <section key={key} className="space-y-2 rounded-xl border border-teal-100 bg-white p-4">
              <h2 className="text-lg font-bold">{title}</h2>
              <p>{idea}</p>
              <div aria-hidden="true" className="flex flex-wrap gap-2">
                {model.map((group, index) => (
                  <span key={index} className="rounded-md border border-slate-400 px-2.5 py-1 font-mono font-semibold">
                    {group}
                  </span>
                ))}
              </div>
              <p>{work}</p>
            </section>
          );
        })}
      </div>
    </details>
  );
}
