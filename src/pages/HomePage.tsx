import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react';
import { Link, useNavigate, useNavigationType, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, GraduationCap, LogIn, Printer, Search, UsersRound } from 'lucide-react';
import { PHASES } from '../data/phases';
import { useAccount } from '../profiles/account';
import { device } from '../profiles/storage';

const MyNextActivity = lazy(() => import('../components/pathways/MyNextActivity')
  .then(module => ({ default: module.MyNextActivity })));

const startingPoints = [
  { to: '/?start=home', mode: 'home', icon: BookOpen, title: 'Find materials for my child', description: 'Choose a grade range and a subject.', color: 'bg-rose-100 text-rose-800' },
  { to: '/?start=tutor', mode: 'tutor', icon: GraduationCap, title: 'Help a student catch up', description: 'Find practice at the level they need.', color: 'bg-teal-100 text-teal-800' },
  { to: '/activities?print=1', icon: Printer, title: 'Find something to print', description: 'Browse printable worksheets, books, and puzzles.', color: 'bg-amber-100 text-amber-800' },
  { to: '/activities', icon: Search, title: 'Browse all activities', description: 'Search the full collection and filter as you go.', color: 'bg-blue-100 text-blue-800' },
] as const;

const subjects = [
  { name: 'Reading', skill: 'Reading' },
  { name: 'Math', skill: 'Math & Logic' },
  { name: 'Science', skill: 'Nature & Science' },
  { name: 'Social studies', skill: 'Social Studies' },
  { name: 'Spelling', skill: 'Spelling' },
  { name: 'Vocabulary', skill: 'Vocabulary' },
];

const field = 'mt-1 block w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-base font-medium';

function StartingPointForm({ tutoring }: { tutoring: boolean }) {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const heading = useRef<HTMLHeadingElement>(null);
  const phase = PHASES.find(({ id }) => String(id) === params.get('phase'))?.id ?? '';
  const savedSkill = params.get('skill');
  const skill = savedSkill === 'Reading Comprehension' ? 'Reading' : subjects.find(subject => subject.skill === savedSkill)?.skill ?? '';

  useEffect(() => { heading.current?.focus(); }, [tutoring]);

  function updateChoice(name: 'phase' | 'skill', value: string) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next, { replace: true, preventScrollReset: true });
  }

  return (
    <section className="rounded-2xl border border-teal-200 bg-teal-50 p-4 sm:p-6" aria-labelledby="start-heading">
      <h2 id="start-heading" ref={heading} tabIndex={-1} className="scroll-mt-24 font-display text-xl font-bold text-slate-900">
        {tutoring ? 'Find a starting point for your student' : 'Find materials for your child'}
      </h2>
      {tutoring && (
        <p className="mt-1 text-sm text-slate-700">Choose the level they’re ready to practice. You can also look at earlier grades.</p>
      )}
      <form className="mt-4 grid items-end gap-3 sm:grid-cols-[1fr_1fr_auto]" onSubmit={event => {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        const filters = new URLSearchParams();
        for (const name of ['phase', 'skill']) {
          const value = fields.get(name);
          if (typeof value === 'string' && value) filters.set(name, value);
        }
        navigate({ pathname: '/activities', search: filters.toString() });
      }}>
        <label className="text-sm font-semibold text-slate-800">
          {tutoring ? 'Practice level' : 'Grade range'}
          <select name="phase" className={field} value={phase} onChange={event => updateChoice('phase', event.target.value)}>
            <option value="">Any grade</option>
            {PHASES.map(({ id, gradeRange }) => <option key={id} value={id}>{gradeRange}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold text-slate-800">
          Subject
          <select name="skill" className={field} value={skill} onChange={event => updateChoice('skill', event.target.value)}>
            <option value="">Any subject</option>
            {subjects.map(({ name, skill }) => <option key={skill} value={skill}>{name}</option>)}
          </select>
        </label>
        <button type="submit" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-teal-800 px-4 py-2.5 font-bold text-white hover:bg-teal-900">
          Show activities <ArrowRight size={17} aria-hidden="true" />
        </button>
      </form>
    </section>
  );
}

export function HomePage() {
  const [params] = useSearchParams();
  const start = params.get('start');
  const mode = start === 'home' || start === 'tutor' ? start : undefined;
  const previousMode = useRef<typeof mode>(mode);
  const guidedLinks = useRef<Partial<Record<'home' | 'tutor', HTMLAnchorElement | null>>>({});
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    const closedMode = previousMode.current;
    previousMode.current = mode;
    if (navigationType === 'POP' && closedMode && !mode) {
      guidedLinks.current[closedMode]?.focus();
    }
  }, [mode, navigationType]);

  const { key, data, active } = useAccount();
  const signedIn = key !== device;
  const activePathway = data?.profiles.find(profile => profile.id === active)?.activePathwayId;
  return (
    <div className="space-y-5">
      {activePathway && (
        <Suspense fallback={<p role="status" className="learn-card text-sm text-slate-600">Loading next activity…</p>}>
          <MyNextActivity />
        </Suspense>
      )}
      <section aria-labelledby="welcome-heading" className="rounded-3xl border border-amber-200 bg-linear-to-br from-amber-50 via-white to-teal-50 p-4 sm:p-8 lg:p-10">
        <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
          <div className="max-w-2xl">
            <h1 id="welcome-heading" className="font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
              What would you like to do?
            </h1>
            <p className="mt-2 text-sm text-slate-700 sm:text-base">Free learning materials for Pre-K through Grade 6.{!signedIn && ' No account needed.'}</p>
          </div>
          {signedIn ? (
            <Link to="/profiles" className="learn-primary min-h-11"><UsersRound size={17} aria-hidden="true" /> Learner profiles</Link>
          ) : (
            <a href="/api/auth/login" className="learn-primary min-h-11"><LogIn size={17} aria-hidden="true" /> Sign in with KBS Cloud</a>
          )}
        </div>

        <ul className="mt-4 grid gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-4">
          {startingPoints.map(({ to, icon: Icon, title, description, color, ...choice }) => {
            const choiceMode = 'mode' in choice ? choice.mode : undefined;
            const current = choiceMode && mode === choiceMode;
            const welcomeParams = new URLSearchParams(params);
            if (choiceMode) welcomeParams.set('start', choiceMode);
            return (
              <li key={to}>
                <Link to={choiceMode ? { pathname: '/', search: welcomeParams.toString() } : to}
                  ref={choiceMode ? link => { guidedLinks.current[choiceMode] = link; } : undefined}
                  aria-current={current ? 'true' : undefined}
                  className={['group flex h-full min-h-16 items-center gap-3 rounded-2xl border bg-white px-3 py-2.5 text-slate-900 shadow-sm hover:border-teal-700 sm:min-h-19 sm:p-4',
                    current ? 'border-teal-700 ring-1 ring-teal-700' : 'border-slate-200'].join(' ')}>
                  <span className={'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ' + color}>
                    <Icon size={21} aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display font-bold sm:text-lg">{title}</span>
                    <span className="mt-0.5 hidden text-sm text-slate-600 sm:block">{description}</span>
                  </span>
                  <ArrowRight size={18} aria-hidden="true" className="shrink-0 text-slate-500 group-hover:text-teal-800" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      {mode && <StartingPointForm tutoring={mode === 'tutor'} />}
    </div>
  );
}

export default HomePage;
