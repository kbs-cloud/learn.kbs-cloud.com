import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation, useNavigationType, useSearchParams } from 'react-router-dom';
import type { ActivityResource } from '../data/activityCatalog';
import { PHASES, PHASE_MAP } from '../data/phases';
import { MINI_PATHWAY_IDS } from '../types/pathways';
import { parseActivitySearch } from '../utils/activitySearch';

const kinds: Record<ActivityResource['kind'], string> = {
  book: 'Book',
  worksheet: 'Worksheet',
  'word-search': 'Word search',
  crossword: 'Crossword',
  practice: 'Practice',
};
const kindQueries: Record<ActivityResource['kind'], string> = {
  book: 'books', worksheet: 'worksheets', 'word-search': 'word searches',
  crossword: 'crosswords', practice: 'on-screen online',
};
const pageSize = 12;
const field = 'mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm';
const subjectSkills = [
  {
    subject: 'Math & Logic', label: 'math',
    skills: ['Counting', 'Shapes', 'Addition', 'Subtraction', 'Multiplication', 'Division', 'Fractions', 'Order of Operations'],
  },
  {
    subject: 'Reading', label: 'reading',
    skills: ['Letter Recognition', 'Phonics', 'Sight Words', 'Reading Comprehension'],
  },
];

function orderBooksByReadingLevel(activities: ActivityResource[]) {
  const books = activities.flatMap(activity => activity.kind === 'book' && activity.readingLevel
    ? [{ activity, level: activity.readingLevel }]
    : []);
  books.sort((a, b) => a.level.localeCompare(b.level));

  // Keep the positions of other activity types stable.
  let nextBook = 0;
  return activities.map(activity => activity.kind === 'book' && activity.readingLevel
    ? books[nextBook++].activity
    : activity);
}

export function ActivityFinder({
  activities,
  onSelect,
  rememberFilters = false,
  initialSearch = '',
  canCreatePathway = false,
  selectedIds = [],
  selectionDisabled = false,
}: {
  activities: readonly ActivityResource[];
  onSelect?: (activity: ActivityResource) => void;
  rememberFilters?: boolean;
  initialSearch?: string;
  canCreatePathway?: boolean;
  selectedIds?: readonly string[];
  selectionDisabled?: boolean;
}) {
  const finderId = useId();
  const [urlParams, setUrlParams] = useSearchParams();
  const { key: locationKey, state } = useLocation();
  const navigationType = useNavigationType();
  const [localParams, setLocalParams] = useState(() => new URLSearchParams(initialSearch));
  const params = rememberFilters ? urlParams : localParams;
  const urlQuery = urlParams.get('q') ?? '';
  const [query, setQuery] = useState(() => params.get('q') ?? '');
  const explicitPhase = params.get('phase') ?? '';
  const searchTerms = parseActivitySearch(query);
  const phase = explicitPhase || (searchTerms.phase ? String(searchTerms.phase) : '');
  const skill = params.get('skill') ?? '';
  const kind = params.get('kind') ?? '';
  const printable = params.has('print') || searchTerms.printable;
  const [moreOpen, setMoreOpen] = useState(() => Boolean(kind || printable));
  const searchInput = useRef<HTMLInputElement>(null);
  const gradeInput = useRef<HTMLSelectElement>(null);
  const resultCount = useRef<HTMLParagraphElement>(null);
  const resultList = useRef<HTMLUListElement>(null);
  const firstNewResult = useRef<number | null>(null);
  const limit = Math.max(pageSize, Number(params.get('limit')) || pageSize);
  const hasFilters = Boolean(query || phase || skill || kind || printable);
  const moreCount = Number(Boolean(kind)) + Number(printable);
  const currentFilters = new URLSearchParams(params);
  if (query) currentFilters.set('q', query);
  else currentFilters.delete('q');
  const resultSearch = currentFilters.toString();

  useEffect(() => {
    if (rememberFilters && navigationType !== 'REPLACE') setQuery(urlQuery);
  }, [locationKey, navigationType, rememberFilters, urlQuery]);

  useEffect(() => {
    if (rememberFilters && typeof state?.focusActivityId === 'string') {
      document.getElementById(`${finderId}-link-${state.focusActivityId}`)?.focus();
    }
  }, [finderId, locationKey, rememberFilters, state]);

  useEffect(() => {
    if (firstNewResult.current === null) return;
    const row = resultList.current?.children[firstNewResult.current];
    firstNewResult.current = null;
    if (row instanceof HTMLElement) row.focus();
  }, [limit]);

  function saveFilters(updated: URLSearchParams) {
    if (rememberFilters) setUrlParams(updated, { replace: true, preventScrollReset: true });
    else setLocalParams(updated);
  }

  function setFilter(name: string, value: string) {
    const updated = new URLSearchParams(currentFilters);
    if (name !== 'limit') updated.delete('limit');
    if (name === 'phase' && searchTerms.phase) {
      if (searchTerms.withoutGrade) updated.set('q', searchTerms.withoutGrade);
      else updated.delete('q');
    }
    if (name === 'print' && searchTerms.printable) {
      if (searchTerms.withoutPrintable) updated.set('q', searchTerms.withoutPrintable);
      else updated.delete('q');
    }
    if (value) updated.set(name, value);
    else updated.delete(name);
    setQuery(updated.get('q') ?? '');
    saveFilters(updated);
  }

  function clearFilters() {
    const updated = new URLSearchParams(params);
    for (const name of ['q', 'phase', 'skill', 'kind', 'print', 'limit']) updated.delete(name);
    setQuery('');
    saveFilters(updated);
    searchInput.current?.focus();
  }

  function tryGrade(value: string) {
    setFilter('phase', value);
    gradeInput.current?.focus();
  }
  const skills = [...new Set(activities.flatMap((activity) => activity.skills))].sort((a, b) => a.localeCompare(b));
  const textMatches = activities.filter((activity) => {
    const text = [
      activity.title, kinds[activity.kind], kindQueries[activity.kind], ...activity.skills, activity.searchText,
      activity.printable ? 'printable' : '',
    ].join(' ').toLowerCase();
    return searchTerms.tokens.every(word => text.includes(word));
  });
  const matchingActivities = textMatches.filter(activity => (!kind || activity.kind === kind) && (!printable || activity.printable));
  const matches = skill ? matchingActivities.filter(activity => activity.skills.includes(skill)) : matchingActivities;
  const gradeMatches = phase ? matches.filter(activity => String(activity.phase) === phase) : matches;
  const readingByGrade = !onSelect && phase && (skill === 'Reading' || skill === 'Reading Comprehension');
  const results = readingByGrade ? orderBooksByReadingLevel(gradeMatches) : gradeMatches;
  const fractionPath = `/pathways/${MINI_PATHWAY_IDS.fractionsInTheKitchen}`;
  const showFractionPacket = !onSelect && printable && (!kind || kind === 'worksheet') &&
    (skill === 'Fractions' || searchTerms.tokens.some(token => token === 'fraction' || token === 'fractions')) &&
    results.some(activity => activity.kind === 'worksheet' && activity.href.startsWith(fractionPath + '/'));
  const recoveryMatches = results.length ? [] : textMatches.filter(activity =>
    (!phase || String(activity.phase) === phase) && (!skill || activity.skills.includes(skill)));
  const canClearSkill = !results.length && skill && matchingActivities.some(activity =>
    !phase || String(activity.phase) === phase);
  const canClearType = kind && recoveryMatches.some(activity => !printable || activity.printable);
  const canIncludeOnScreen = printable && recoveryMatches.some(activity => !kind || activity.kind === kind);
  const subject = !onSelect && phase
    ? subjectSkills.find(entry => entry.subject === skill || entry.skills.includes(skill))
    : undefined;
  const skillShortcuts = subject
    ? subject.skills.filter(topic => matchingActivities.some(activity =>
        String(activity.phase) === phase && activity.skills.includes(subject.subject) && activity.skills.includes(topic)))
    : [];
  const gradeSuggestions = phase && !results.length
    ? PHASES.filter(({ id }) => matches.some(activity => activity.phase === id))
    : [];

  return (
    <div className="space-y-4">
      <div className={onSelect ? 'grid gap-3 sm:grid-cols-2' : 'grid gap-3 sm:grid-cols-2 lg:grid-cols-3'}>
        <div className="text-sm font-semibold text-slate-800">
          <label htmlFor={`${finderId}-search`}>Search activities</label>
          <input id={`${finderId}-search`} ref={searchInput} type="search" className={field} value={query} placeholder="Title, topic, or skill"
            onChange={(event) => setFilter('q', event.target.value)} />
        </div>
        <div className="text-sm font-semibold text-slate-800">
          <label htmlFor={`${finderId}-grade`}>Grade range</label>
          <select id={`${finderId}-grade`} ref={gradeInput} className={field} value={phase}
            onChange={(event) => setFilter('phase', event.target.value)}>
            <option value="">All grades</option>
            {PHASES.map((entry) => <option value={entry.id} key={entry.id}>{entry.gradeRange} · {entry.name}</option>)}
          </select>
        </div>
        <div className="text-sm font-semibold text-slate-800">
          <label htmlFor={`${finderId}-skill`}>Skill</label>
          <select id={`${finderId}-skill`} className={field} value={skill}
            onChange={(event) => setFilter('skill', event.target.value)}>
            <option value="">All skills</option>
            {skills.map((name) => <option key={name}>{name}</option>)}
          </select>
        </div>
      </div>
      {subject && skillShortcuts.length > 0 && (
        <div role="group" aria-labelledby={`${finderId}-skill-shortcuts`} className="flex flex-wrap items-center gap-2">
          <p id={`${finderId}-skill-shortcuts`} className="text-sm font-semibold text-slate-800">Practice a {subject.label} skill</p>
          {[subject.subject, ...skillShortcuts].map(topic => (
            <button type="button" key={topic} aria-pressed={skill === topic}
              onClick={() => setFilter('skill', topic)}
              className={`rounded-full border px-3 py-1.5 text-sm font-semibold ${skill === topic
                ? 'border-teal-800 bg-teal-800 text-white'
                : 'border-slate-300 text-teal-800 hover:bg-teal-50'}`}>
              {topic === subject.subject ? `All ${subject.label}` : topic}
            </button>
          ))}
        </div>
      )}
      <details open={moreOpen} onToggle={event => setMoreOpen(event.currentTarget.open)}
        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5">
        <summary className="cursor-pointer text-sm font-semibold text-teal-900">
          More filters{moreCount > 0 && ` (${moreCount} active)`}
        </summary>
        <div className="mt-2 grid items-end gap-3 sm:grid-cols-2">
          <div className="text-sm font-semibold text-slate-800">
            <label htmlFor={`${finderId}-type`}>Activity type</label>
            <select id={`${finderId}-type`} className={field} value={kind} onChange={event => setFilter('kind', event.target.value)}>
              <option value="">All types</option>
              {Object.entries(kinds).map(([value, name]) => <option value={value} key={value}>{name}</option>)}
            </select>
          </div>
          <label className="flex items-center gap-2 py-2 text-sm font-semibold text-slate-800">
            <input type="checkbox" className="h-4 w-4" checked={printable}
              onChange={event => setFilter('print', event.target.checked ? '1' : '')} />
            Printable only
          </label>
        </div>
      </details>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <p ref={resultCount} role="status" tabIndex={-1} className="text-sm text-slate-600">
          {results.length ? `${results.length} ${results.length === 1 ? 'activity' : 'activities'} found` : 'No activities match these filters.'}
        </p>
        {hasFilters && <button type="button" onClick={clearFilters}
          className="py-2 text-sm font-semibold text-teal-800 underline underline-offset-2">Clear filters</button>}
      </div>
      {(canClearSkill || canClearType || canIncludeOnScreen) && (
        <div className="flex flex-wrap gap-2">
          {canClearSkill && <button type="button" className="learn-primary" onClick={() => {
            setFilter('skill', '');
            resultCount.current?.focus();
          }}>Try all skills</button>}
          {canClearType && <button type="button" className="learn-primary" onClick={() => {
            setFilter('kind', '');
            resultCount.current?.focus();
          }}>Try all activity types</button>}
          {canIncludeOnScreen && <button type="button" className="learn-primary" onClick={() => {
            setFilter('print', '');
            resultCount.current?.focus();
          }}>Include on-screen activities</button>}
        </div>
      )}
      {phase && !results.length && matches.length > 0 && (
        <div className="rounded-xl border border-teal-200 bg-teal-50 p-3">
          <p className="text-sm text-slate-800">Try a different grade range with the same filters.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {gradeSuggestions.map(({ id, gradeRange }) => (
              <button key={id} type="button" className="learn-primary" onClick={() => tryGrade(String(id))}>Try {gradeRange}</button>
            ))}
            {matches.some(activity => activity.phase === null) && (
              <button type="button" className="learn-primary" onClick={() => tryGrade('')}>Try all grades</button>
            )}
          </div>
        </div>
      )}
      {showFractionPacket && (
        <div className="rounded-xl border border-teal-200 bg-teal-50 p-3">
          <Link id={`${finderId}-link-fractions-packet`} to={fractionPath} state={rememberFilters ? {
            activityFinderSearch: `?${resultSearch}`,
            activityFinderFromId: 'fractions-packet',
          } : undefined}
            className="scroll-mt-24 font-bold text-teal-900 underline underline-offset-2">
            Fractions in the Kitchen packet
          </Link>
          <p className="mt-1 text-sm text-slate-700">Print the lesson, worksheets, and answer key together.</p>
        </div>
      )}
      {canCreatePathway && hasFilters && results.length > 0 && (
        <Link id={`${finderId}-link-create-pathway`} to="/pathways/custom/new"
          state={{ activityFinderSearch: `?${resultSearch}`, activityFinderFromId: 'create-pathway' }}
          className="learn-primary scroll-mt-24">
          Create a pathway from these results
        </Link>
      )}
      <ul ref={resultList} className="grid gap-2 sm:grid-cols-2">
        {results.slice(0, limit).map(activity => {
          const added = selectedIds.includes(activity.id);
          const descriptionId = `${finderId}-${activity.id}`;
          return (
            <li key={activity.id} tabIndex={-1}
              className="flex scroll-mt-24 items-start justify-between gap-3 rounded-xl border border-slate-200 p-3">
              <div className="min-w-0">
                {onSelect ? <p className="break-words font-semibold text-slate-900">{activity.title}</p> : (
                  <Link id={`${finderId}-link-${activity.id}`} to={activity.href} state={rememberFilters ? {
                    activityFinderSearch: resultSearch ? `?${resultSearch}` : '',
                    activityFinderFromId: activity.id,
                  } : undefined}
                    aria-describedby={descriptionId}
                    className="scroll-mt-24 break-words font-semibold text-teal-900 underline decoration-teal-500/50 underline-offset-2 hover:decoration-teal-700">
                    {activity.title}
                  </Link>
                )}
                <p id={descriptionId} className="text-xs text-slate-600">
                  {kinds[activity.kind]}{activity.phase && ` · ${PHASE_MAP[activity.phase].gradeRange}`}
                  {activity.readingLevel && ` · ${activity.readingLevel}`}{activity.printable ? ' · Printable' : ' · On-screen'}
                </p>
              </div>
              {onSelect && (
                <button type="button"
                  className={`learn-primary ${added ? 'cursor-default text-teal-800' : ''}`}
                  aria-label={`${added ? 'Added' : 'Add'} ${activity.title}`}
                  aria-describedby={descriptionId}
                  aria-disabled={added || undefined} disabled={selectionDisabled}
                  onClick={() => { if (!added) onSelect(activity); }}>
                  {added ? 'Added' : 'Add'}
                </button>
              )}
            </li>
          );
        })}
      </ul>
      {results.length > limit && (
        <button type="button" className="learn-primary" onClick={() => {
          firstNewResult.current = Math.floor(limit);
          setFilter('limit', String(limit + pageSize));
        }}>Show more activities</button>
      )}
    </div>
  );
}
