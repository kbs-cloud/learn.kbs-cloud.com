import { useState, useMemo } from 'react';
import { usePageTitle } from '../../hooks/usePageTitle';
import { Printer, RefreshCw, Clock, CheckSquare } from 'lucide-react';
import { PrintableSheetHeader } from './PrintableSheetHeader';
import type { PhaseId } from '../../types/curriculum';
import { PHASE_MAP } from '../../data/phases';

type TimeLevel = '1-2' | '3' | '4' | '5';
type TimeMode = 'read' | 'draw';

interface ClockProblem {
  id: number;
  hour: number;
  minute: number;
  elapsedMinutes?: number;
}

function formatTime(hour: number, minute: number): string {
  return `${hour}:${String(minute).padStart(2, '0')}`;
}

function addMinutes(
  hour: number,
  minute: number,
  delta: number,
): { hour: number; minute: number } {
  const total = ((hour % 12) * 60 + minute + delta) % (12 * 60);
  const newHour = Math.floor(total / 60) || 12;
  const newMinute = total % 60;
  return { hour: newHour, minute: newMinute };
}

function createSeededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function generateClockProblems(level: TimeLevel, seed: number): ClockProblem[] {
  const rand = createSeededRandom(seed * 97 + level.charCodeAt(0) * 31);
  const problems: ClockProblem[] = [];
  const usedKeys = new Set<string>();
  const quarterMinutes = [0, 15, 30, 45];
  const elapsedChoices = [15, 20, 25, 30, 35, 40, 45];

  let attempts = 0;
  while (problems.length < 9 && attempts < 100) {
    attempts++;
    const hour = Math.floor(rand() * 12) + 1;
    let minute = 0;

    if (level === '1-2') {
      minute = 0;
    } else if (level === '3') {
      minute = quarterMinutes[Math.floor(rand() * quarterMinutes.length)];
    } else if (level === '4') {
      minute = Math.floor(rand() * 12) * 5;
    } else {
      minute = Math.floor(rand() * 60);
    }

    const key = `${hour}:${minute}`;
    if (usedKeys.has(key)) continue;
    usedKeys.add(key);

    const elapsedMinutes =
      level === '5'
        ? elapsedChoices[Math.floor(rand() * elapsedChoices.length)]
        : undefined;

    problems.push({
      id: problems.length + 1,
      hour,
      minute,
      elapsedMinutes,
    });
  }

  return problems;
}

function AnalogClockSvg({
  hour,
  minute,
  showHands,
  size = 140,
}: {
  hour: number;
  minute: number;
  showHands: boolean;
  size?: number;
}) {
  const cx = 70;
  const cy = 70;

  const minuteAngleRad = ((minute * 6 - 90) * Math.PI) / 180;
  const hourAngleRad =
    ((((hour % 12) + minute / 60) * 30 - 90) * Math.PI) / 180;

  const hourLen = 28;
  const minuteLen = 44;

  const hourX = cx + hourLen * Math.cos(hourAngleRad);
  const hourY = cy + hourLen * Math.sin(hourAngleRad);
  const minuteX = cx + minuteLen * Math.cos(minuteAngleRad);
  const minuteY = cy + minuteLen * Math.sin(minuteAngleRad);

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      className="mx-auto"
      aria-label={
        showHands
          ? `Analog clock showing ${formatTime(hour, minute)}`
          : 'Blank analog clock'
      }
    >
      {/* Outer dial */}
      <circle
        cx={cx}
        cy={cy}
        r={62}
        fill="white"
        stroke="#1e293b"
        strokeWidth={2.5}
      />

      {/* 60 minute tick marks */}
      {Array.from({ length: 60 }).map((_, i) => {
        const angle = ((i * 6 - 90) * Math.PI) / 180;
        const isFiveMin = i % 5 === 0;
        const innerR = isFiveMin ? 53 : 56;
        const outerR = 59;
        return (
          <line
            key={i}
            x1={cx + innerR * Math.cos(angle)}
            y1={cy + innerR * Math.sin(angle)}
            x2={cx + outerR * Math.cos(angle)}
            y2={cy + outerR * Math.sin(angle)}
            stroke={isFiveMin ? '#0f172a' : '#64748b'}
            strokeWidth={isFiveMin ? 2 : 0.9}
            strokeLinecap="round"
          />
        );
      })}

      {/* 12 clock numbers */}
      {Array.from({ length: 12 }).map((_, idx) => {
        const n = idx + 1;
        const angle = ((n * 30 - 90) * Math.PI) / 180;
        const r = 44;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        return (
          <text
            key={n}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="central"
            fill="#0f172a"
            fontSize="11.5"
            fontWeight="700"
          >
            {n}
          </text>
        );
      })}

      {/* Clock hands */}
      {showHands && (
        <>
          <line
            x1={cx}
            y1={cy}
            x2={hourX}
            y2={hourY}
            stroke="#0f172a"
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          <line
            x1={cx}
            y1={cy}
            x2={minuteX}
            y2={minuteY}
            stroke="#334155"
            strokeWidth={2.5}
            strokeLinecap="round"
          />
        </>
      )}

      {/* Center dot */}
      <circle cx={cx} cy={cy} r={3.5} fill="#0f172a" />
    </svg>
  );
}

export function TellingTimeWorksheet({
  initialPhase,
}: {
  initialPhase?: PhaseId;
}) {
  const defaultLevel: TimeLevel =
    initialPhase === 5
      ? '5'
      : initialPhase === 4
        ? '4'
        : initialPhase === 3
          ? '3'
          : '1-2';

  const [level, setLevel] = useState<TimeLevel>(defaultLevel);
  const [mode, setMode] = useState<TimeMode>('read');
  const [seed, setSeed] = useState<number>(1);
  const [includeAnswerKey, setIncludeAnswerKey] = useState<boolean>(true);

  const problems = useMemo(
    () => generateClockProblems(level, seed),
    [level, seed],
  );

  const levelDescriptions: Record<TimeLevel, string> = {
    '1-2': 'Pre-K & Kindergarten · On the Hour',
    '3': `${PHASE_MAP[3].gradeRange} · Half-Hour & Quarter-Hour`,
    '4': `${PHASE_MAP[4].gradeRange} · 5-Minute Intervals`,
    '5': `${PHASE_MAP[5].gradeRange} · 1-Minute Intervals & Elapsed Time`,
  };

  const sheetTitle =
    mode === 'read'
      ? 'Telling Time: Read the Clocks'
      : 'Telling Time: Draw the Clock Hands';
  usePageTitle(sheetTitle);

  const sheetSubtitle = `${levelDescriptions[level]} • ${
    mode === 'read'
      ? 'Write the digital time below each clock.'
      : 'Draw the hour and minute hands to match each digital time.'
  }`;

  return (
    <div className="space-y-6">
      {/* Interactive Controls */}
      <div className="no-print rounded-2xl border border-slate-200 bg-[#FDFBF7] p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-slate-700">Level:</span>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: '1-2', label: 'Pre-K & Kindergarten' },
                  { id: '3', label: PHASE_MAP[3].gradeRange },
                  { id: '4', label: PHASE_MAP[4].gradeRange },
                  { id: '5', label: PHASE_MAP[5].gradeRange },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={level === opt.id}
                  onClick={() => setLevel(opt.id)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                    level === opt.id
                      ? 'bg-rose-800 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-semibold text-slate-700">Mode:</span>
            {(
              [
                { id: 'read', label: 'Read Clock' },
                { id: 'draw', label: 'Draw Hands' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={mode === opt.id}
                onClick={() => setMode(opt.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                  mode === opt.id
                    ? 'bg-[#2A9D8F] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Clock className="h-3.5 w-3.5" />
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-3">
          <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              checked={includeAnswerKey}
              onChange={(e) => setIncludeAnswerKey(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 accent-[#2A9D8F]"
            />
            <CheckSquare className="h-4 w-4 text-slate-500" />
            Include answer key when printing
          </label>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSeed((s) => s + 1)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <RefreshCw className="h-4 w-4" />
              New Sheet
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              <Printer className="h-4 w-4" />
              Print Worksheet
            </button>
          </div>
        </div>
      </div>

      {/* Printable Worksheet */}
      <div className="print-clean-card rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 print:border-0 print:p-0 print:shadow-none">
        <PrintableSheetHeader title={sheetTitle} subtitle={sheetSubtitle} />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 print:grid-cols-3">
          {problems.map((problem) => (
            <div
              key={problem.id}
              className="print-avoid-break flex flex-col items-center rounded-xl border border-slate-300 bg-white p-4"
            >
              <div className="mb-1 self-start text-xs font-bold text-slate-500">
                #{problem.id}
              </div>

              <AnalogClockSvg
                hour={problem.hour}
                minute={problem.minute}
                showHands={mode === 'read'}
              />

              {mode === 'read' ? (
                <div className="mt-3 flex items-center gap-1 text-lg font-bold text-slate-800">
                  <span className="inline-block h-7 w-10 rounded border-2 border-slate-400" />
                  <span>:</span>
                  <span className="inline-block h-7 w-10 rounded border-2 border-slate-400" />
                </div>
              ) : (
                <div className="mt-3 rounded-lg border-2 border-slate-700 px-4 py-1 text-xl font-extrabold tracking-wide text-slate-900">
                  {formatTime(problem.hour, problem.minute)}
                </div>
              )}

              {problem.elapsedMinutes !== undefined && (
                <div className="mt-2.5 w-full border-t border-dashed border-slate-300 pt-2 text-center text-xs font-medium text-slate-700">
                  What time will it be in {problem.elapsedMinutes} min?
                  <div className="mt-1 font-bold text-slate-800">
                    _____ : _____
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Page 2: Answer Key */}
        {includeAnswerKey && (
          <div className="hidden print-only print-page-break">
            <PrintableSheetHeader
              title={`${sheetTitle} — Answer Key`}
              subtitle={levelDescriptions[level]}
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 print:grid-cols-3">
              {problems.map((problem) => {
                const elapsed =
                  problem.elapsedMinutes !== undefined
                    ? addMinutes(
                        problem.hour,
                        problem.minute,
                        problem.elapsedMinutes,
                      )
                    : null;

                return (
                  <div
                    key={problem.id}
                    className="print-avoid-break flex flex-col items-center rounded-xl border border-slate-300 bg-slate-50/40 p-3"
                  >
                    <div className="mb-1 self-start text-xs font-bold text-slate-500">
                      #{problem.id}
                    </div>

                    {mode === 'draw' && (
                      <AnalogClockSvg
                        hour={problem.hour}
                        minute={problem.minute}
                        showHands
                        size={105}
                      />
                    )}

                    <div className="mt-1 text-lg font-extrabold text-slate-900">
                      {formatTime(problem.hour, problem.minute)}
                    </div>

                    {elapsed && problem.elapsedMinutes !== undefined && (
                      <div className="mt-1 text-xs font-semibold text-slate-700">
                        +{problem.elapsedMinutes} min →{' '}
                        <span className="font-bold text-slate-900">
                          {formatTime(elapsed.hour, elapsed.minute)}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
