import { ArrowLeft, ArrowRight, Printer } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { MathLessonPractice } from '../components/practice/MathLessonPractice';
import { MathLessonVisual } from '../components/practice/MathLessonVisual';
import { MathLessonPracticePrint } from '../components/worksheets/MathLessonPracticePrint';
import { MATH_CHAPTERS } from '../data/mathLessons';

const LESSONS = MATH_CHAPTERS.flatMap(({ lessons }) => lessons);
const lessonPath = (id: string) => `/math-lessons/${id}`;
const textLink = 'font-semibold text-teal-800 underline decoration-teal-700/50 underline-offset-4 hover:decoration-teal-800';

export default function MathLessonsPage() {
  const { lessonId } = useParams();
  const { hash } = useLocation();
  const [params] = useSearchParams();
  const practiceOnly = params.get('view') === 'practice';
  const chapter = MATH_CHAPTERS.find(({ lessons }) => lessons.some(({ id }) => id === lessonId));
  const lesson = chapter?.lessons.find(({ id }) => id === lessonId);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (hash === '#lesson-practice') {
      const section = document.getElementById('lesson-practice');
      if (section) {
        section.focus({ preventScroll: true });
        section.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
    heading.current?.focus({ preventScroll: true });
  }, [lessonId, practiceOnly, hash]);

  if (!lesson || !chapter) {
    return (
      <div className="space-y-7">
        <div className="rounded-3xl border border-teal-200 bg-teal-50 px-5 py-6 sm:px-8">
          <h1 ref={heading} tabIndex={-1} className="font-display text-3xl font-bold sm:text-4xl">
            {lessonId ? 'Math lesson unavailable' : 'Math Lessons'}
          </h1>
          {lessonId ? (
            <p className="mt-3"><Link to="/math-lessons" className={textLink}>See all math lessons</Link></p>
          ) : (
            <p className="mt-3 max-w-2xl text-slate-700">
              Pick a topic, work through the same problem in two ways, then try a few practice problems.
              You can start with the method that makes sense to you and use the other to check your thinking.
            </p>
          )}
        </div>
        <div className="grid items-start gap-4 sm:grid-cols-2">
          {MATH_CHAPTERS.map((entry) => (
            <section key={entry.id} className="learn-card space-y-3" aria-labelledby={entry.id}>
              <h2 id={entry.id} className="font-display text-xl font-bold">{entry.title}</h2>
              <ul className="divide-y divide-slate-200">
                {entry.lessons.map((topic) => (
                  <li key={topic.id}>
                    <Link to={lessonPath(topic.id)}
                      className="flex items-center justify-between gap-3 rounded-md py-2 text-sm font-semibold text-teal-800 hover:underline">
                      {topic.title}<ArrowRight size={16} className="shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    );
  }

  const lessonIndex = LESSONS.indexOf(lesson);
  const previous = LESSONS[lessonIndex - 1];
  const next = LESSONS[lessonIndex + 1];
  return (
    <div className="print:bg-white">
      <article className={practiceOnly ? 'no-print space-y-6' : 'space-y-6 print:space-y-4 print:text-black'}>
        <div className="space-y-3">
          <Link to="/math-lessons" className={`no-print inline-flex items-center gap-2 text-sm ${textLink}`}>
            <ArrowLeft size={16} aria-hidden="true" /> All math lessons
          </Link>
          <p className="print-only hidden text-xs font-semibold uppercase tracking-wider">KBS Learn · Math Lessons</p>
          <p className="text-sm font-semibold text-teal-800 print:text-black">{chapter.title}</p>
          <h1 ref={heading} tabIndex={-1} className="font-display text-3xl font-bold sm:text-4xl">
            {practiceOnly ? `${lesson.title} practice` : lesson.title}
          </h1>
          {!practiceOnly && (
            <>
              <p className="max-w-3xl text-lg text-slate-700 print:text-base print:text-black">{lesson.summary}</p>
              <div className="no-print flex flex-wrap items-center gap-3">
                <Link to="#lesson-practice" className={`text-sm ${textLink}`}>Jump to practice</Link>
                <button type="button" className="learn-primary" onClick={() => window.print()}>
                  <Printer size={16} aria-hidden="true" /> Print full lesson packet
                </button>
              </div>
            </>
          )}
        </div>

        {!practiceOnly && <section className="space-y-4 print:space-y-3" aria-labelledby="worked-problem">
          <div className="print-avoid-break rounded-xl border border-teal-200 bg-teal-50 p-4 print:border-slate-300 print:bg-white print:p-3">
            <h2 id="worked-problem" className="text-sm font-bold text-teal-900">Worked problem</h2>
            <p className="mt-1 text-lg font-semibold">{lesson.problem}</p>
          </div>
          <div className="grid items-start gap-4 lg:grid-cols-2 print:grid-cols-2 print:gap-3">
            {lesson.methods.map(({ name, when, steps }) => (
              <section key={name}
                className="learn-card print-clean-card print-avoid-break space-y-3 print:space-y-2 print:p-3 print:text-sm">
                <h3 className="font-display text-xl font-bold print:text-base">{name}</h3>
                <p className="text-sm text-slate-600">{when}</p>
                <ol className="list-decimal space-y-4 pl-5 marker:font-semibold marker:text-teal-800 print:space-y-2">
                  {steps.map(({ text, visual }) => (
                    <li key={text} className="space-y-2 pl-1">
                      <p>{text}</p>
                      {visual && <MathLessonVisual visual={visual} />}
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
          <div className="print-avoid-break max-w-3xl border-l-4 border-teal-700 py-1 pl-4 print:border-slate-500">
            <h3 className="font-bold">How the methods connect</h3>
            <p className="mt-1 text-slate-700">{lesson.connection}</p>
          </div>
        </section>}

        <MathLessonPractice key={lesson.id} lesson={lesson} viewLink={
          <div className="no-print flex flex-wrap gap-2">
            <Link to={practiceOnly ? `${lessonPath(lesson.id)}#lesson-practice` : `${lessonPath(lesson.id)}?view=practice`}
              className="learn-primary">
              {practiceOnly ? 'Back to the full lesson' : 'Open practice page'}
            </Link>
            {practiceOnly && (
              <button type="button" className="learn-primary" onClick={() => window.print()}>
                <Printer size={16} aria-hidden="true" /> Print practice and answer key
              </button>
            )}
          </div>
        } />

        <nav className="flex flex-wrap justify-between gap-3 border-t border-slate-200 pt-4 text-sm" aria-label="Previous and next math lessons">
          {previous && (
            <Link to={lessonPath(previous.id)} className={`inline-flex items-center gap-2 ${textLink}`}>
              <ArrowLeft size={16} aria-hidden="true" /> Previous: {previous.title}
            </Link>
          )}
          {next && (
            <Link to={lessonPath(next.id)} className={`ml-auto inline-flex items-center gap-2 ${textLink}`}>
              Next: {next.title} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          )}
        </nav>
      </article>
      <MathLessonPracticePrint lesson={lesson} startOnNewPage={!practiceOnly} />
    </div>
  );
}
