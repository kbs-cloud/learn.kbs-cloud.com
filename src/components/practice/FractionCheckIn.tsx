import { Printer } from 'lucide-react';
import { useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { FRACTION_CHECK_IN, PATHWAY_WORKSHEETS, type PathwayWorksheetId } from '../../data/miniPathways';
import { useProgress } from '../../hooks/useProgress';
import { FractionBar } from '../worksheets/KitchenFractions';
import { PrintableSheetHeader } from '../worksheets/PrintableSheetHeader';

type Question = {
  skill: string;
  prompt: string;
  model?: ReactNode;
  choices: readonly string[];
  correct: number;
  explanation: string;
  practice: PathwayWorksheetId;
};

const QUESTIONS: readonly Question[] = [
  {
    skill: 'Equal parts',
    prompt: 'Which cook cut a tray into thirds?',
    choices: [
      'Ana cut one large piece and two small pieces.',
      'Ben cut three pieces of the same size.',
      'Cam cut four pieces of the same size.',
    ],
    correct: 1,
    explanation: 'Thirds are three equal parts of one whole. Three pieces of different sizes are unequal, and four equal pieces are fourths.',
    practice: 'fraction-strips',
  },
  {
    skill: 'Naming a fraction',
    prompt: 'Each × marks one piece of cornbread. What fraction of the whole tray is marked?',
    model: <FractionBar parts={5} shaded={2} />,
    choices: ['2/3', '5/2', '2/5'],
    correct: 2,
    explanation: 'The numerator (top number) counts the 2 marked parts. The denominator (bottom number) counts all 5 equal parts, including the unmarked ones.',
    practice: 'kitchen-fraction-practice',
  },
  {
    skill: 'Comparing models',
    prompt: 'The trays are the same size. Which has more marked?',
    model: (
      <div className="grid gap-2">
        <div><p>Top tray</p><FractionBar parts={4} shaded={2} /></div>
        <div><p>Bottom tray</p><FractionBar parts={8} shaded={5} /></div>
      </div>
    ),
    choices: ['The top tray (2/4)', 'The bottom tray (5/8)', 'They have the same amount marked.'],
    correct: 1,
    explanation: 'The marks on the top tray cover half, or 4/8. The bottom tray has 5/8 marked, which is one eighth more.',
    practice: 'kitchen-fraction-challenge',
  },
];

const LETTERS = ['A', 'B', 'C'];

export function FractionCheckInSheet({ pathway }: { pathway: string }) {
  return (
    <section className="space-y-4">
      <PrintableSheetHeader title={FRACTION_CHECK_IN.title} subtitle={pathway} />
      <p>Circle one answer for each question.</p>
      <ol className="list-decimal space-y-4 pl-6">
        {QUESTIONS.map(({ skill, prompt, model, choices }) => (
          <li key={skill} className="print-avoid-break space-y-2">
            <p className="font-semibold">{prompt}</p>
            {model}
            <ol className="list-[upper-alpha] space-y-1 pl-6">
              {choices.map((choice) => <li key={choice}>{choice}</li>)}
            </ol>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function FractionCheckInAnswerKey({ pathway }: { pathway: string }) {
  return (
    <section className="space-y-4">
      <PrintableSheetHeader title="Fractions Check-In Answer Key" subtitle={pathway} />
      <ol className="list-decimal space-y-4 pl-6">
        {QUESTIONS.map(({ skill, choices, correct, explanation, practice }) => (
          <li key={skill} className="space-y-1">
            <p><strong>{LETTERS[correct]}. {choices[correct]}</strong></p>
            <p>{explanation}</p>
            <p>Extra practice · {PATHWAY_WORKSHEETS[practice]}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function FractionCheckIn({ path, pathway }: { path: string; pathway: string }) {
  const { isCompleted, markComplete } = useProgress();
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const correctCount = QUESTIONS.filter((question, index) => answers[index] === question.correct).length;

  function checkAnswers(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setChecked(true);
    markComplete(FRACTION_CHECK_IN.id);
  }

  return (
    <>
      <section className="no-print max-w-3xl space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <h1 className="font-display text-3xl font-bold">{FRACTION_CHECK_IN.title}</h1>
            <p>Choose one answer for each question, then check your answers.</p>
            {isCompleted(FRACTION_CHECK_IN.id) && <p className="text-sm font-semibold text-teal-800">Check-in completed</p>}
          </div>
          <button type="button" className="learn-primary" onClick={() => window.print()}>
            <Printer size={16} aria-hidden="true" /> Print check-in and answer key
          </button>
        </div>
        <form onSubmit={checkAnswers} className="space-y-5">
          <ol className="list-decimal space-y-4 pl-7 marker:font-bold">
            {QUESTIONS.map(({ skill, prompt, model, choices, correct, explanation, practice }, index) => {
              const right = answers[index] === correct;
              return (
                <li key={skill} className="learn-card space-y-3">
                  <fieldset className="min-w-0 space-y-3" disabled={checked}>
                    <legend className="mb-2 font-semibold">{prompt}</legend>
                    {model}
                    {choices.map((choice, choiceIndex) => (
                      <label key={choice} className="flex items-start gap-2 rounded-lg border border-slate-200 p-2">
                        <input type="radio" name={`fraction-${index}`} required className="mt-1 accent-teal-800"
                          checked={answers[index] === choiceIndex}
                          onChange={() => setAnswers((previous) => ({ ...previous, [index]: choiceIndex }))} />
                        {choice}
                      </label>
                    ))}
                  </fieldset>
                  {checked && (
                    <div className={`space-y-1 rounded-lg p-3 ${right ? 'bg-teal-50' : 'bg-amber-50'}`}>
                      <p className="font-semibold">{right ? 'Correct' : `Correct answer: ${choices[correct]}`}</p>
                      <p>{explanation}</p>
                      {!right && (
                        <p>Extra practice · <Link className="font-semibold text-teal-800 underline underline-offset-4"
                          to={`${path}/${practice}`}>{PATHWAY_WORKSHEETS[practice]}</Link></p>
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
          <p role="status" className="font-semibold">{checked ? `${correctCount} of ${QUESTIONS.length} correct` : ''}</p>
          {checked && correctCount === QUESTIONS.length && (
            <p>Try applying what you know in <Link className="font-semibold text-teal-800 underline underline-offset-4"
              to={`${path}/kitchen-fraction-challenge`}>{PATHWAY_WORKSHEETS['kitchen-fraction-challenge']}</Link>.</p>
          )}
          {checked ? (
            <button type="button" className="learn-primary" onClick={() => { setAnswers({}); setChecked(false); }}>
              Try again
            </button>
          ) : (
            <button type="submit" className="learn-primary">Check answers</button>
          )}
        </form>
      </section>
      <div className="print-only hidden">
        <FractionCheckInSheet pathway={pathway} />
        <div className="print-page-break"><FractionCheckInAnswerKey pathway={pathway} /></div>
      </div>
    </>
  );
}
