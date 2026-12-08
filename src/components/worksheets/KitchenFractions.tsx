import type { ReactNode } from 'react';

const DENOMINATORS = [1, 2, 3, 4, 6, 8];

export function FractionBar({ parts, shaded = 0, labelParts = false }: {
  parts: number;
  shaded?: number;
  labelParts?: boolean;
}) {
  const partName = parts === 1 ? '1 whole' : `1/${parts}`;
  const labels = labelParts ? `, each labeled ${partName}` : '';
  const marks = shaded ? `, ${shaded} marked` : '';
  return (
    <div
      role="img"
      aria-label={`${parts} equal ${parts === 1 ? 'part' : 'parts'}${labels}${marks}`}
      className="grid h-9 divide-x divide-slate-700 border border-slate-700"
      style={{ gridTemplateColumns: `repeat(${parts}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: parts }, (_, index) => (
        <span key={index} aria-hidden="true" className="flex items-center justify-center text-sm">
          {labelParts && partName}
          {index < shaded && <span className="text-xl">×</span>}
        </span>
      ))}
    </div>
  );
}

function AnswerLine() {
  return <span aria-hidden="true" className="inline-block w-16 border-b border-slate-600" />;
}

type Problem = { prompt: ReactNode; answer: string };

const PRACTICE: Problem[] = [
  {
    prompt: <>Each × marks one serving of cornbread. What fraction of the tray is marked? <AnswerLine />
      <div className="mt-2"><FractionBar parts={4} shaded={3} /></div></>,
    answer: '3/4. Three of the four equal parts are marked.',
  },
  {
    prompt: <>Shade 2/6 of this tray of rolls. How many equal parts did you shade? <AnswerLine />
      <div className="mt-2"><FractionBar parts={6} /></div></>,
    answer: 'Shade 2 of the 6 equal parts. The numerator tells how many parts to mark.',
  },
  {
    prompt: <>Both trays are the same size. Write the fraction marked on each one. <AnswerLine /> and <AnswerLine />
      <div className="mt-2 space-y-2"><FractionBar parts={2} shaded={1} /><FractionBar parts={4} shaded={2} /></div>
      <p className="mt-2">Which tray has more marked, or are the amounts equal? <AnswerLine /></p></>,
    answer: '1/2 and 2/4. They are equal. Both marked sections reach the halfway point.',
  },
];

const CHALLENGE: Problem[] = [
  {
    prompt: <>An order calls for 1/2 of a tray of bread. The tray has 8 equal pieces. How many pieces fill the order? <AnswerLine /></>,
    answer: '4 pieces. 4/8 covers the same length as 1/2.',
  },
  {
    prompt: <>A cook uses 1/3 of a block of dough. Another cook uses 2/6 of an equal-sized block. Did they use the same amount? Show it with the strips or draw a model.</>,
    answer: 'Yes. One third lines up with two sixths when the strips are the same length.',
  },
  {
    prompt: <>Someone says 1/4 and 1/8 are equal because both have a 1 on top. Explain which piece is larger when both trays are the same size.</>,
    answer: '1/4 is larger. Dividing an equal-sized whole into 4 instead of 8 makes each piece bigger.',
  },
];

function KitchenAnswers({ problems }: { problems: Problem[] }) {
  return (
    <ol className="list-decimal space-y-2 pl-6">
      {problems.map(({ answer }) => <li key={answer}>{answer}</li>)}
    </ol>
  );
}

export function KitchenFractionAnswerKey() {
  return (
    <div className="space-y-5">
      <section className="space-y-2">
        <h3 className="font-bold">Name the Kitchen Fractions</h3>
        <KitchenAnswers problems={PRACTICE} />
      </section>
      <section className="space-y-2">
        <h3 className="font-bold">Fill the Recipe Orders</h3>
        <KitchenAnswers problems={CHALLENGE} />
      </section>
    </div>
  );
}

export function FractionStrips() {
  return (
    <>
      <div className="print-avoid-break space-y-2">
        <p><strong>Read a fraction.</strong> The denominator (bottom number) counts all the equal parts in one whole. The numerator (top number) counts the parts we are talking about.</p>
        <FractionBar parts={4} shaded={3} />
        <p><strong>3/4</strong> means three of the four equal parts are marked.</p>
      </div>
      <p>Imagine that each strip is a tray of bread. All trays are the same length. Cut out each full strip along its outside border, or leave the strips on the page and line them up with a straight edge.</p>
      <div className="space-y-3">
        {DENOMINATORS.map((parts) => <FractionBar key={parts} parts={parts} labelParts />)}
      </div>
      <p>Start at the left edge. Find where one half ends. Now count how many quarters and how many eighths end at that same spot.</p>
      <p>Look for one third. How many sixths cover the same length?</p>
      <details className="no-print rounded-lg border border-slate-200 p-3">
        <summary className="cursor-pointer font-semibold">Check the strip matches</summary>
        <p className="mt-2">1/2 = 2/4 = 4/8. One third and two sixths also cover the same length.</p>
      </details>
    </>
  );
}

function KitchenProblems({ problems, writeExplanation = false }: { problems: Problem[]; writeExplanation?: boolean }) {
  return (
    <>
      <p>Use your fraction strips to help. Compare only trays or pieces from equal-sized wholes.</p>
      <ol className="list-decimal space-y-4 pl-6">
        {problems.map(({ prompt, answer }) => (
          <li key={answer} className="print-avoid-break">
            {prompt}
            {writeExplanation && <div aria-hidden="true" className="h-10 border-b border-slate-600" />}
          </li>
        ))}
      </ol>
      <details className="no-print rounded-lg border border-slate-200 p-3">
        <summary className="cursor-pointer font-semibold">Check answers</summary>
        <div className="mt-2"><KitchenAnswers problems={problems} /></div>
      </details>
    </>
  );
}

export function KitchenFractionPractice() {
  return <KitchenProblems problems={PRACTICE} />;
}

export function KitchenFractionChallenge() {
  return <KitchenProblems problems={CHALLENGE} writeExplanation />;
}
