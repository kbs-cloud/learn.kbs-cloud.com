import { ArrowRight } from 'lucide-react';
import { useId, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { MATH_LESSON_PRACTICE, type CheckedProblem, type Hints } from '../../data/mathLessonPractice';
import type { MathLesson } from '../../data/mathLessons';
import { MathLessonVisual } from './MathLessonVisual';

type Feedback = 'correct' | 'retry' | 'format' | 'empty';

function checkNumber(value: string, expected: string, fraction: boolean): Feedback {
  const input = value.trim().replaceAll('−', '-').replaceAll('⁄', '/').replaceAll('∕', '/');
  if (!fraction) {
    if (!/^[+-]?\d+$/.test(input)) return 'format';
    return BigInt(input) === BigInt(expected) ? 'correct' : 'retry';
  }
  const parts = /^([+-]?\d+)\s*\/\s*([+-]?\d+)$/.exec(input);
  if (!parts || BigInt(parts[2]) === 0n) return 'format';
  const [top, bottom] = expected.split('/').map(BigInt);
  return BigInt(parts[1]) * bottom === top * BigInt(parts[2]) ? 'correct' : 'retry';
}

function Help({ hints, solution }: { hints: Hints; solution: string }) {
  return (
    <div className="space-y-2">
      {hints.map(({ method, text }) => (
        <details key={method} className="rounded-lg border border-teal-200 bg-teal-50/50 px-3 py-2">
          <summary className="cursor-pointer font-semibold text-teal-900">Hint · {method}</summary>
          <p className="mt-2">{text}</p>
        </details>
      ))}
      <details className="rounded-lg border border-slate-200 px-3 py-2">
        <summary className="cursor-pointer font-semibold text-slate-800">Show one solution</summary>
        <p className="mt-2">{solution}</p>
      </details>
    </div>
  );
}

function CheckableProblem({ problem }: { problem: CheckedProblem }) {
  const id = useId();
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<Feedback>();
  const fraction = problem.kind === 'number' && problem.format === 'fraction';
  const messages = {
    correct: 'That’s correct.',
    retry: 'Try again. You can use either hint or check with another method.',
    format: fraction ? 'Enter a fraction with a nonzero bottom number, such as 1/3.' : 'Enter a whole number.',
    empty: problem.kind === 'choice' ? 'Choose an answer first.' : 'Enter an answer first.',
  };

  function updateAnswer(value: string) {
    setAnswer(value);
    setFeedback(undefined);
  }

  function checkAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!answer.trim()) {
      setFeedback('empty');
      return;
    }
    setFeedback(problem.kind === 'number'
      ? checkNumber(answer, problem.answer, fraction)
      : answer === String(problem.answer) ? 'correct' : 'retry');
  }

  return (
    <div className="space-y-3">
      <form onSubmit={checkAnswer} className="space-y-3">
        <fieldset className="min-w-0 space-y-3">
          <legend id={`${id}-prompt`} className="mb-2 font-semibold">{problem.prompt}</legend>
          {problem.visual && <MathLessonVisual visual={problem.visual} />}
          {problem.kind === 'choice' ? (
            <div className="space-y-2">
              {problem.options.map((option, index) => (
                <label key={option} className="flex items-start gap-2 rounded-lg border border-slate-200 px-3 py-2">
                  <input type="radio" name={id} value={index} checked={answer === String(index)}
                    onChange={(event) => updateAnswer(event.target.value)} className="mt-1 accent-teal-800" />
                  {option}
                </label>
              ))}
            </div>
          ) : (
            <label className="grid max-w-xs gap-1 text-sm font-semibold">
              {fraction ? 'Your fraction' : 'Your answer'}
              <input type="text" inputMode={fraction ? 'text' : 'numeric'} maxLength={30} autoComplete="off"
                value={answer} onChange={(event) => updateAnswer(event.target.value)}
                aria-describedby={`${id}-prompt`} aria-invalid={feedback === 'format' || undefined}
                className="min-w-0 rounded-lg border border-slate-400 px-3 py-2 text-base font-normal" />
            </label>
          )}
        </fieldset>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <button type="submit" className="learn-primary">Check answer</button>
          <p role="status" className="text-sm font-semibold">{feedback && messages[feedback]}</p>
        </div>
      </form>
      <Help hints={problem.hints} solution={problem.solution} />
    </div>
  );
}

export function MathLessonPractice({ lesson, viewLink }: { lesson: MathLesson; viewLink: ReactNode }) {
  const { problems, reflectionHints } = MATH_LESSON_PRACTICE[lesson.id];

  return (
    <section id="lesson-practice" tabIndex={-1} aria-labelledby="practice-heading"
      className="no-print max-w-3xl scroll-mt-25 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h2 id="practice-heading" className="font-display text-2xl font-bold">Practice</h2>
          <p className="text-slate-700">Use any method you like. If you get stuck, choose a hint to try.</p>
        </div>
        {viewLink}
      </div>
      <ol className="list-decimal space-y-4 pl-6 marker:font-bold marker:text-teal-800">
        {problems.map((problem) => (
          <li key={problem.prompt} className="learn-card"><CheckableProblem problem={problem} /></li>
        ))}
        <li className="learn-card space-y-3">
          <p className="text-sm font-semibold text-teal-800">Explain your thinking</p>
          <p>{lesson.tryIt.question}</p>
          <Help hints={reflectionHints} solution={lesson.tryIt.answer} />
        </li>
      </ol>
      <ul aria-label="More practice" className="flex flex-wrap gap-2">
        {lesson.practice.map(({ label, href }) => (
          <li key={href}><Link to={href} className="learn-primary">{label}<ArrowRight size={16} aria-hidden="true" /></Link></li>
        ))}
      </ul>
    </section>
  );
}
