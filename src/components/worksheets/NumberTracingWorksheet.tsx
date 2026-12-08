import { useState } from 'react';
import { Printer, Eye, EyeOff } from 'lucide-react';
import { PrintableSheetHeader } from './PrintableSheetHeader';
import type { PhaseId } from '../../types/curriculum';
import { PHASE_MAP } from '../../data/phases';

type RangeMode = '0-9' | '10-20' | 'single';

const NUMBER_WORDS: Record<number, string> = {
  0: 'zero',
  1: 'one',
  2: 'two',
  3: 'three',
  4: 'four',
  5: 'five',
  6: 'six',
  7: 'seven',
  8: 'eight',
  9: 'nine',
  10: 'ten',
  11: 'eleven',
  12: 'twelve',
  13: 'thirteen',
  14: 'fourteen',
  15: 'fifteen',
  16: 'sixteen',
  17: 'seventeen',
  18: 'eighteen',
  19: 'nineteen',
  20: 'twenty',
};

function TenFrameHelper({
  count,
  large = false,
}: {
  count: number;
  large?: boolean;
}) {
  const showDoubleFrame = count > 10;
  const frames = showDoubleFrame ? [0, 1] : [0];
  const cellSize = large ? 28 : 14;
  const gap = large ? 4 : 2;
  const frameGap = large ? 12 : 6;
  const frameWidth = 5 * cellSize;
  const frameHeight = 2 * cellSize;
  const totalWidth =
    frames.length * frameWidth + (frames.length - 1) * frameGap + 4;
  const totalHeight = frameHeight + 4;

  return (
    <svg
      width={totalWidth}
      height={totalHeight}
      viewBox={`0 0 ${totalWidth} ${totalHeight}`}
      className="shrink-0"
      aria-label={`Ten-frame showing ${count}`}
    >
      {frames.map((frameIdx) => {
        const offsetX = 2 + frameIdx * (frameWidth + frameGap);
        return (
          <g key={frameIdx}>
            <rect
              x={offsetX}
              y={2}
              width={frameWidth}
              height={frameHeight}
              fill="white"
              stroke="#334155"
              strokeWidth={large ? 2 : 1.25}
              rx={2}
            />
            {Array.from({ length: 10 }).map((_, cellIdx) => {
              const col = cellIdx % 5;
              const row = Math.floor(cellIdx / 5);
              const cx = offsetX + col * cellSize + cellSize / 2;
              const cy = 2 + row * cellSize + cellSize / 2;
              const absoluteIndex = frameIdx * 10 + cellIdx;
              const isFilled = absoluteIndex < count;

              return (
                <g key={cellIdx}>
                  {col > 0 && (
                    <line
                      x1={offsetX + col * cellSize}
                      y1={2}
                      x2={offsetX + col * cellSize}
                      y2={2 + frameHeight}
                      stroke="#94a3b8"
                      strokeWidth={large ? 1 : 0.75}
                    />
                  )}
                  {row > 0 && (
                    <line
                      x1={offsetX}
                      y1={2 + row * cellSize}
                      x2={offsetX + frameWidth}
                      y2={2 + row * cellSize}
                      stroke="#94a3b8"
                      strokeWidth={large ? 1 : 0.75}
                    />
                  )}
                  {isFilled && (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={cellSize / 2 - gap}
                      fill="#1e293b"
                    />
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

function TracingRow({
  num,
  traceCount = 5,
  compact = false,
  showHelper = true,
}: {
  num: number;
  traceCount?: number;
  compact?: boolean;
  showHelper?: boolean;
}) {
  const word = NUMBER_WORDS[num] ?? String(num);

  return (
    <div
      className={`print-avoid-break rounded-xl border border-slate-200 bg-white ${
        compact ? 'p-3' : 'p-4'
      }`}
    >
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-2">
          <span className="text-base font-bold text-slate-800">{num}</span>
          <span className="text-sm font-medium capitalize text-slate-600">
            {word}
          </span>
        </div>
        {showHelper && <TenFrameHelper count={num} />}
      </div>

      <div
        className={`relative w-full select-none ${compact ? 'h-14' : 'h-16'}`}
      >
        <div className="absolute inset-x-0 top-1 border-t-2 border-slate-700" />
        <div className="absolute inset-x-0 top-1/2 -translate-y-px border-t border-dashed border-sky-500" />
        <div className="absolute inset-x-0 bottom-1 border-b-2 border-slate-700" />

        <div
          className={`relative flex h-full items-center justify-between px-3 font-sans font-semibold ${
            compact ? 'text-xl sm:text-3xl print:text-3xl' : 'text-2xl sm:text-4xl print:text-4xl'
          }`}
        >
          <span className="text-slate-800">{num}</span>
          {Array.from({ length: traceCount }).map((_, idx) => (
            <span key={idx} className="text-slate-300">
              {num}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function NumberTracingWorksheet({
  initialPhase,
}: {
  initialPhase?: PhaseId;
}) {
  const defaultRange: RangeMode =
    initialPhase && initialPhase >= 2 ? '10-20' : '0-9';

  const [rangeMode, setRangeMode] = useState<RangeMode>(defaultRange);
  const [singleNumber, setSingleNumber] = useState<number>(7);
  const [showHelpers, setShowHelpers] = useState<boolean>(true);

  const phaseInfo = initialPhase ? PHASE_MAP[initialPhase] : undefined;

  const numbersToShow =
    rangeMode === '0-9'
      ? Array.from({ length: 10 }, (_, i) => i)
      : rangeMode === '10-20'
        ? Array.from({ length: 11 }, (_, i) => i + 10)
        : [singleNumber];

  const sheetTitle =
    rangeMode === '0-9'
      ? 'Number Tracing: 0 to 9'
      : rangeMode === '10-20'
        ? 'Number Tracing: 10 to 20'
        : `Number Tracing: ${singleNumber} (${NUMBER_WORDS[singleNumber]})`;

  const sheetSubtitle = phaseInfo
    ? `${phaseInfo.shortName} (${phaseInfo.gradeRange}) • Trace the gray numbers, then write your own on the lines.`
    : 'Trace the gray numbers carefully, then practice writing your own.';

  return (
    <div className="space-y-6">
      {/* Interactive Controls */}
      <div className="no-print rounded-2xl border border-slate-200 bg-[#FDFBF7] p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-slate-700">Range:</span>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: '0-9', label: '0–9' },
                  { id: '10-20', label: '10–20' },
                  { id: 'single', label: 'Single Number' },
                ] as const
              ).map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={rangeMode === option.id}
                  onClick={() => setRangeMode(option.id)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                    rangeMode === option.id
                      ? 'bg-[#E85D4A] text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>

            {rangeMode === 'single' && (
              <div className="flex items-center gap-2">
                <label
                  htmlFor="single-number-select"
                  className="text-sm font-semibold text-slate-700"
                >
                  Number:
                </label>
                <select
                  id="single-number-select"
                  value={singleNumber}
                  onChange={(e) => setSingleNumber(Number(e.target.value))}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-800"
                >
                  {Array.from({ length: 21 }, (_, n) => (
                    <option key={n} value={n}>
                      {n} — {NUMBER_WORDS[n]}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              aria-pressed={showHelpers}
              onClick={() => setShowHelpers((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-semibold transition ${
                showHelpers
                  ? 'border-[#2A9D8F] bg-[#2A9D8F]/10 text-[#2A9D8F]'
                  : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {showHelpers ? (
                <Eye className="h-4 w-4" />
              ) : (
                <EyeOff className="h-4 w-4" />
              )}
              Ten-Frame Helpers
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

        {rangeMode === 'single' ? (
          <div className="space-y-4">
            {showHelpers && (
              <div className="print-avoid-break flex flex-wrap items-center justify-between gap-4 rounded-xl border-2 border-slate-700 bg-slate-50/50 p-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Count &amp; Color
                  </p>
                  <div className="mt-1 flex items-baseline gap-3">
                    <span className="text-5xl font-extrabold text-slate-900">
                      {singleNumber}
                    </span>
                    <span className="text-2xl font-semibold capitalize text-slate-700">
                      {NUMBER_WORDS[singleNumber]}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-600">
                    Count the dots in the ten-frame to see {singleNumber}.
                  </p>
                </div>
                <TenFrameHelper count={singleNumber} large />
              </div>
            )}

            <div className="space-y-3">
              {Array.from({ length: 5 }).map((_, rowIdx) => (
                <TracingRow
                  key={rowIdx}
                  num={singleNumber}
                  traceCount={5}
                  showHelper={false}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 print:grid-cols-2">
            {numbersToShow.map((num) => (
              <TracingRow
                key={num}
                num={num}
                traceCount={5}
                compact
                showHelper={showHelpers}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
