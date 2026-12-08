import { MATH_LESSON_PRACTICE, type CheckedProblem } from '../../data/mathLessonPractice';
import type { MathLesson } from '../../data/mathLessons';
import { MathLessonVisual } from '../practice/MathLessonVisual';
import { PrintableSheetHeader } from './PrintableSheetHeader';

function WritingLines({ count }: { count: number }) {
  return (
    <div aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="h-9 border-b border-slate-400" />
      ))}
    </div>
  );
}

export function MathLessonPracticePrint({ lesson, startOnNewPage }: { lesson: MathLesson; startOnNewPage: boolean }) {
  const practice = MATH_LESSON_PRACTICE[lesson.id];
  const problems: readonly CheckedProblem[] = practice.problems;
  const answers = [
    ...problems.map((problem) => ({
      prompt: problem.prompt,
      choice: problem.kind === 'choice' ? problem.options[problem.answer] : undefined,
      solution: problem.solution,
      alternateSolution: problem.alternateSolution,
    })),
    {
      prompt: lesson.tryIt.question,
      choice: undefined,
      solution: lesson.tryIt.answer,
      alternateSolution: practice.reflectionAlternateSolution,
    },
  ];

  return (
    <div className="print-only hidden bg-white text-black">
      <section aria-label="Student practice sheet" className={startOnNewPage ? 'print-page-break' : undefined}>
        <PrintableSheetHeader title={`${lesson.title} practice`} subtitle="Use any method. Show your thinking with numbers, words, or a drawing." />
        <ol className="list-decimal space-y-5 pl-6 marker:font-bold">
          {problems.map((problem) => (
            <li key={problem.prompt} className="print-avoid-break space-y-2 pl-1">
              <p className="font-semibold">{problem.prompt}</p>
              {problem.visual && <MathLessonVisual visual={problem.visual} />}
              {problem.kind === 'choice' ? (
                <ol className="list-[upper-alpha] space-y-1 pl-6">
                  {problem.options.map((option) => <li key={option}>{option}</li>)}
                </ol>
              ) : (
                <WritingLines count={2} />
              )}
            </li>
          ))}
          <li className="print-avoid-break space-y-2 pl-1">
            <p className="text-sm font-semibold">Explain your thinking</p>
            <p className="font-semibold">{lesson.tryIt.question}</p>
            <WritingLines count={4} />
          </li>
        </ol>
      </section>
      <section className="print-page-break" aria-label="Practice answer key">
        <div className="mb-6 border-b-2 border-slate-800 pb-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">KBS Learn · Math Lessons</p>
          <h2 className="text-2xl font-bold">{lesson.title} answer key</h2>
          <p className="mt-1 text-sm">These are two ways to solve each problem. Other sound approaches work too.</p>
        </div>
        <ol className="list-decimal space-y-5 pl-6 marker:font-bold">
          {answers.map(({ prompt, choice, solution, alternateSolution }) => (
            <li key={prompt} className="print-avoid-break space-y-2 pl-1">
              <p className="font-semibold">{prompt}</p>
              {choice && <p><strong>Correct choice:</strong> {choice}</p>}
              <p><strong>One way.</strong> {solution}</p>
              <p><strong>Another way.</strong> {alternateSolution}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
