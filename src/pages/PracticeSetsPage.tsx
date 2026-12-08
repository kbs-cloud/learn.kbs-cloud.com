import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { FlashcardPractice } from '../components/practice/FlashcardPractice';
import { QuickQuizStudio } from '../components/practice/QuickQuizStudio';
import { WordScrambleLab } from '../components/practice/WordScrambleLab';
import { RelatedActivities } from '../components/RelatedActivities';
import { FLASHCARD_DECKS } from '../data/flashcards';
import { PHASES, PHASE_MAP } from '../data/phases';
import { QUIZ_PACKS } from '../data/quizPacks';
import { SPELLING_PACKS } from '../data/spellingPacks';
import { getAssignedPracticeSets } from '../profiles/storage';
import {
  MAX_PRACTICE_WORDS,
  PRACTICE_SET_TITLE_LENGTH,
  PRACTICE_WORD,
  toSpellingPack,
  usePracticeSets,
  type PracticeSet,
} from '../profiles/practiceSets';
import type { PhaseId } from '../types/curriculum';
import { activityReturn } from '../utils/activityReturn';

const inputClass = 'mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm';
const mainButton = 'rounded-lg bg-teal-800 px-4 py-2 text-sm font-bold text-white hover:bg-teal-900';

function practiceSetPath(id: string) {
  return `/practice-sets?set=${encodeURIComponent(id)}`;
}

function PracticeSetEditor({
  current,
  onSave,
  onCancel,
}: {
  current: PracticeSet | null;
  onSave: (set: PracticeSet, startPractice: boolean) => void;
  onCancel: () => void;
}) {
  const [title, setTitle] = useState(current?.title ?? '');
  const [phase, setPhase] = useState<PhaseId>(current?.phase ?? 2);
  const [wordList, setWordList] = useState(current?.words.join('\n') ?? '');
  const [error, setError] = useState('');
  const titleInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    titleInput.current?.focus();
  }, []);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const words = [...new Set(wordList.trim().toLowerCase().split(/[\s,;]+/).filter(Boolean))];
    if (!title.trim()) {
      setError('Enter a name for the practice set.');
      return;
    }
    if (!words.length || words.length > MAX_PRACTICE_WORDS || words.some((word) => !PRACTICE_WORD.test(word))) {
      setError(`Enter 1–${MAX_PRACTICE_WORDS} words of 2–16 letters each. Use A–Z.`);
      return;
    }
    try {
      const startPractice = (event.nativeEvent as SubmitEvent).submitter?.getAttribute('value') === 'practice';
      onSave({ id: current?.id ?? crypto.randomUUID(), title: title.trim(), phase, words }, startPractice);
    } catch {
      setError('Could not save the practice set on this device.');
    }
  }

  return (
    <form className="learn-card max-w-xl space-y-4" onSubmit={save}>
      <h2 className="font-display text-xl font-bold">{current ? 'Edit practice set' : 'New practice set'}</h2>
      <label className="block text-sm font-semibold">
        Set name
        <input ref={titleInput} className={inputClass} value={title} onChange={(event) => setTitle(event.target.value)}
          maxLength={PRACTICE_SET_TITLE_LENGTH} required />
      </label>
      <label className="block text-sm font-semibold">
        Grade range
        <select className={inputClass} value={phase} onChange={(event) => setPhase(Number(event.target.value) as PhaseId)}>
          {PHASES.map((entry) => <option key={entry.id} value={entry.id}>{entry.gradeRange}</option>)}
        </select>
      </label>
      <div>
        <label className="block text-sm font-semibold" htmlFor="practice-set-words">Words</label>
        <textarea id="practice-set-words" className={inputClass} rows={6} value={wordList} onChange={(event) => setWordList(event.target.value)}
          aria-describedby="practice-word-help" maxLength={600} required />
      </div>
      <p id="practice-word-help" className="text-sm text-slate-700">Use spaces, commas, or separate lines. Add up to {MAX_PRACTICE_WORDS} words, each 2–16 letters from A–Z.</p>
      {error && <p role="alert" className="text-sm font-semibold text-rose-800">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <button type="submit" className="learn-primary">Save practice set</button>
        <button type="submit" value="practice" className={mainButton}>Save and practice</button>
        <button type="button" className="learn-primary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

function PracticeSetLibrary() {
  const navigate = useNavigate();
  const { sets, saveSet, writable, learner } = usePracticeSets();
  const [editing, setEditing] = useState<PracticeSet | null | undefined>();
  const [message, setMessage] = useState('');
  const newSetButton = useRef<HTMLButtonElement>(null);
  const editButton = useRef<HTMLButtonElement | null>(null);
  const saveStatus = useRef<HTMLParagraphElement>(null);
  const afterEditing = useRef<'saved' | 'cancelled' | null>(null);
  const assigned = getAssignedPracticeSets(learner).filter(({ id }) => !sets.some((set) => set.id === id));

  useEffect(() => {
    if (editing !== undefined) return;
    if (afterEditing.current === 'saved') saveStatus.current?.focus();
    if (afterEditing.current === 'cancelled') (editButton.current ?? newSetButton.current)?.focus();
    afterEditing.current = null;
  }, [editing]);
  return (
    <section className="space-y-5">
      <Link to="/activities" className="text-sm font-semibold text-teal-800 underline">Activity Finder</Link>
      <h1 className="font-display text-3xl font-bold">Practice Sets</h1>
      {writable && <p className="text-slate-700">
        New word lists are saved on this device.
        {learner?.role === 'owner' && ' Add a list to a custom pathway to make it available to people who can open that learner.'}
      </p>}
      {!learner && <p>Select a <Link to="/profiles" className="font-semibold text-teal-800 underline">learner profile</Link> to save your word lists.</p>}
      {writable && editing === undefined && (
        <button ref={newSetButton} className={mainButton} type="button" onClick={() => {
          editButton.current = null;
          setMessage('');
          setEditing(null);
        }}>New practice set</button>
      )}
      {writable && editing !== undefined && (
        <PracticeSetEditor key={editing?.id ?? 'new'} current={editing}
          onSave={(set, startPractice) => {
            saveSet(set);
            if (startPractice) {
              navigate(practiceSetPath(set.id));
              return;
            }
            afterEditing.current = 'saved';
            setEditing(undefined);
            setMessage(`Saved ${set.title}.`);
          }}
          onCancel={() => {
            afterEditing.current = 'cancelled';
            setEditing(undefined);
          }} />
      )}
      {message && <p ref={saveStatus} role="status" tabIndex={-1} className="text-sm font-semibold text-teal-800">{message}</p>}
      {learner && editing === undefined && !sets.length && !assigned.length && (
        <p className="text-sm text-slate-700">No spelling lists for {learner.name} yet. <Link to="/activities?skill=Spelling"
          className="font-semibold text-teal-800 underline">Browse spelling activities</Link>.</p>
      )}
      {sets.length + assigned.length > 0 && <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {[...sets, ...assigned].map((set) => {
          const local = sets.includes(set);
          return (
            <li className="learn-card space-y-3" key={set.id}>
              <div>
                <h2 className="break-words text-lg font-bold">{set.title}</h2>
                <p className="text-sm text-slate-700">{PHASE_MAP[set.phase].gradeRange} · {set.words.length} {set.words.length === 1 ? 'word' : 'words'}</p>
                <p className="text-sm text-slate-600">{local ? 'Saved on this device' : 'From a pathway'}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link to={practiceSetPath(set.id)} className={mainButton}
                  aria-label={`Practice spelling with ${set.title}`}>Practice spelling</Link>
                {writable && local && <button type="button" className="learn-primary" aria-label={`Edit ${set.title}`}
                  onClick={(event) => {
                    editButton.current = event.currentTarget;
                    setMessage('');
                    setEditing(set);
                  }}>Edit</button>}
              </div>
            </li>
          );
        })}
      </ul>}
    </section>
  );
}

export function PracticeSetsPage() {
  const [params] = useSearchParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [quizHeadingToFocus, setQuizHeadingToFocus] = useState('');
  const { sets, learner } = usePracticeSets();
  const savedId = params.get('set');
  const deckId = params.get('deck');
  const spellingId = params.get('spelling');
  const quizId = params.get('quiz');

  if (!savedId && !deckId && !spellingId && !quizId) return <PracticeSetLibrary key={learner?.id} />;

  const linkedPlan = learner?.pathways?.find((pathway) => pathway.id === state?.customPathwayId);
  const savedSet = linkedPlan?.practiceSets?.find(({ id }) => id === savedId) ??
    sets.find(({ id }) => id === savedId) ?? getAssignedPracticeSets(learner).find(({ id }) => id === savedId);
  const spelling = savedSet ? toSpellingPack(savedSet) : SPELLING_PACKS.find(({ id }) => id === spellingId);
  const deck = FLASHCARD_DECKS.find(({ id }) => id === deckId);
  const quiz = QUIZ_PACKS.find(({ id }) => id === quizId);
  const title = spelling?.title ?? deck?.title ?? quiz?.title;
  const quizPickerPhase = PHASES.find(({ id }) => id === state?.quizPickerPhase)?.id;

  function selectQuiz(packId: string, pickerPhase: PhaseId | 'all') {
    const nextParams = new URLSearchParams(params);
    nextParams.set('quiz', packId);
    setQuizHeadingToFocus(packId);
    navigate({ search: nextParams.toString() }, { state: { ...state, quizPickerPhase: pickerPhase } });
  }

  return (
    <section className="space-y-4">
      {!activityReturn(state, learner) && (
        <Link to={savedId ? '/practice-sets' : '/activities'} className="text-sm font-semibold text-teal-800 underline">
          {savedId ? 'Back to practice sets' : 'Back to Activity Finder'}
        </Link>
      )}
      <h1 className={title ? 'sr-only' : 'font-display text-3xl font-bold'}>{title ?? 'Practice set unavailable'}</h1>
      {!title && savedId && <p>Choose the learner whose word list you want to use.</p>}
      {spelling && <WordScrambleLab key={`${learner?.id}:${spelling.id}:${spelling.words.map(({ word }) => word).join('-')}`}
        focusedPack={spelling} />}
      {deck && <FlashcardPractice key={`${learner?.id}:${deck.id}`} focusedDeck={deck} />}
      {quiz && <QuickQuizStudio key={`${learner?.id}:${quiz.id}`} focusedPack={quiz} initialPhase={quizPickerPhase}
        focusQuestion={quizHeadingToFocus === quiz.id} onSelectQuiz={selectQuiz} />}
      {spelling && <RelatedActivities phase={spelling.phase} activityId={`spelling-${spelling.id}`} />}
      {deck && <RelatedActivities phase={deck.phase} activityId={`flashcard-${deck.id}`} />}
      {quiz && <RelatedActivities phase={quiz.phase} activityId={`quiz-${quiz.id}`} />}
    </section>
  );
}
