import { useState, useMemo, type CSSProperties } from 'react';
import { usePageTitle } from '../../hooks/usePageTitle';
import { Printer, RefreshCw, Coins, CheckSquare } from 'lucide-react';
import { PrintableSheetHeader } from './PrintableSheetHeader';
import type { PhaseId } from '../../types/curriculum';
import { PHASE_MAP } from '../../data/phases';

type CoinLevel = '2' | '3' | '4-5';
type CoinType = 'penny' | 'nickel' | 'dime' | 'quarter';

interface CoinMeta {
  type: CoinType;
  value: number;
  label: string;
  letter: string;
  size: number;
}

const COIN_META: Record<CoinType, CoinMeta> = {
  dime: { type: 'dime', value: 10, label: '10¢', letter: 'D', size: 36 },
  penny: { type: 'penny', value: 1, label: '1¢', letter: 'P', size: 40 },
  nickel: { type: 'nickel', value: 5, label: '5¢', letter: 'N', size: 46 },
  quarter: { type: 'quarter', value: 25, label: '25¢', letter: 'Q', size: 54 },
};

interface CoinRowProblem {
  id: number;
  coins: CoinType[];
  totalCents: number;
}

interface ChangeProblem {
  id: number;
  prompt: string;
  changeCents: number;
}

function createSeededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function formatCents(cents: number, useDollarFormat: boolean): string {
  if (!useDollarFormat && cents < 100) {
    return `${cents}¢`;
  }
  return `$${(cents / 100).toFixed(2)}`;
}

function generateCoinProblems(
  level: CoinLevel,
  seed: number,
): { rows: CoinRowProblem[]; changeProblems: ChangeProblem[] } {
  const rand = createSeededRandom(seed * 131 + level.charCodeAt(0) * 19);
  const rows: CoinRowProblem[] = [];

  const coinOrder: Record<CoinType, number> = {
    quarter: 4,
    dime: 3,
    nickel: 2,
    penny: 1,
  };

  for (let i = 0; i < 8; i++) {
    let coins: CoinType[] = [];
    let total = 0;

    if (level === '2') {
      const count = 3 + Math.floor(rand() * 5); // 3 to 7 coins
      for (let c = 0; c < count; c++) {
        const coin: CoinType = rand() < 0.45 ? 'nickel' : 'penny';
        coins.push(coin);
        total += COIN_META[coin].value;
      }
      coins.sort((a, b) => coinOrder[b] - coinOrder[a]);
    } else if (level === '3') {
      const pool: CoinType[] = ['quarter', 'dime', 'nickel', 'penny'];
      const targetCount = 4 + Math.floor(rand() * 4); // 4 to 7 coins
      for (let c = 0; c < targetCount; c++) {
        const candidate = pool[Math.floor(rand() * pool.length)];
        const nextTotal = total + COIN_META[candidate].value;
        if (nextTotal < 100) {
          coins.push(candidate);
          total = nextTotal;
        } else {
          // Fall back to dime/nickel/penny to stay under $1.00
          const fallback: CoinType = total + 5 < 100 ? 'nickel' : 'penny';
          if (total + COIN_META[fallback].value < 100) {
            coins.push(fallback);
            total += COIN_META[fallback].value;
          }
        }
      }
      if (coins.length === 0) {
        coins = ['dime', 'nickel', 'penny'];
        total = 16;
      }
      coins.sort((a, b) => coinOrder[b] - coinOrder[a]);
    } else {
      // Phase 4-5: up to $2.00
      const pool: CoinType[] = ['quarter', 'dime', 'nickel', 'penny'];
      const targetTotal = 85 + Math.floor(rand() * 110); // 85¢ to 194¢
      while (total < targetTotal && coins.length < 10) {
        const remaining = targetTotal - total;
        const affordable = pool.filter((t) => COIN_META[t].value <= remaining);
        if (affordable.length === 0) break;
        const pick = affordable[Math.floor(rand() * affordable.length)];
        coins.push(pick);
        total += COIN_META[pick].value;
      }
      // Lightly shuffle for Phase 4-5 challenge
      for (let j = coins.length - 1; j > 0; j--) {
        const k = Math.floor(rand() * (j + 1));
        [coins[j], coins[k]] = [coins[k], coins[j]];
      }
    }

    rows.push({
      id: i + 1,
      coins,
      totalCents: total,
    });
  }

  const changeProblems: ChangeProblem[] = [];
  if (level === '4-5') {
    const scenarios = [
      { item: 'a notebook', price: 135, paid: 200 },
      { item: 'a pack of stickers', price: 78, paid: 100 },
      { item: 'a box of crayons', price: 145, paid: 200 },
      { item: 'an apple and juice', price: 118, paid: 200 },
      { item: 'a bookmark', price: 64, paid: 100 },
      { item: 'a toy glider', price: 162, paid: 200 },
      { item: 'a pencil set', price: 129, paid: 500 },
      { item: 'a comic book', price: 275, paid: 500 },
    ];

    const indices = scenarios.map((_, idx) => idx);
    for (let j = indices.length - 1; j > 0; j--) {
      const k = Math.floor(rand() * (j + 1));
      [indices[j], indices[k]] = [indices[k], indices[j]];
    }

    for (let p = 0; p < 3; p++) {
      const s = scenarios[indices[p]];
      changeProblems.push({
        id: p + 1,
        prompt: `You buy ${s.item} for ${formatCents(s.price, true)} and pay with ${formatCents(s.paid, true)}. How much change do you get?`,
        changeCents: s.paid - s.price,
      });
    }
  }

  return { rows, changeProblems };
}

function CoinSvg({ type }: { type: CoinType }) {
  const meta = COIN_META[type];
  const r = meta.size / 2 - 2;
  const cx = meta.size / 2;
  const cy = meta.size / 2;

  return (
    <svg
      width={meta.size}
      height={meta.size}
      viewBox={`0 0 ${meta.size} ${meta.size}`}
      className="shrink-0 print:size-[var(--print-coin-size)]"
      style={{ '--print-coin-size': `${Math.round(meta.size * 0.78)}px` } as CSSProperties}
      aria-label={`${meta.label} coin`}
    >
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="white"
        stroke="#0f172a"
        strokeWidth={2}
      />
      <circle
        cx={cx}
        cy={cy}
        r={r - 3.5}
        fill="none"
        stroke="#475569"
        strokeWidth={0.9}
        strokeDasharray={type === 'penny' ? undefined : '2 1.5'}
      />
      <text
        x={cx}
        y={cy - 2.5}
        textAnchor="middle"
        dominantBaseline="central"
        fill="#0f172a"
        fontSize={meta.size >= 46 ? '11' : '9.5'}
        fontWeight="800"
      >
        {meta.label}
      </text>
      <text
        x={cx}
        y={cy + 7.5}
        textAnchor="middle"
        dominantBaseline="central"
        fill="#475569"
        fontSize="7.5"
        fontWeight="700"
      >
        {meta.letter}
      </text>
    </svg>
  );
}

export function CountingCoinsWorksheet({
  initialPhase,
}: {
  initialPhase?: PhaseId;
}) {
  const defaultLevel: CoinLevel =
    initialPhase && initialPhase >= 4
      ? '4-5'
      : initialPhase === 3
        ? '3'
        : '2';

  const [level, setLevel] = useState<CoinLevel>(defaultLevel);
  const [seed, setSeed] = useState<number>(1);
  const [includeAnswerKey, setIncludeAnswerKey] = useState<boolean>(true);
  usePageTitle('Counting Coins');

  const { rows, changeProblems } = useMemo(
    () => generateCoinProblems(level, seed),
    [level, seed],
  );

  const levelDescriptions: Record<CoinLevel, string> = {
    '2': `${PHASE_MAP[2].gradeRange} · Pennies (1¢) & Nickels (5¢)`,
    '3': `${PHASE_MAP[3].gradeRange} · Mixed Coins Under $1.00`,
    '4-5': 'Grades 3–6 · Mixed Coins up to $2.00 & Making Change',
  };

  const useDollarFormat = level !== '2';

  return (
    <div className="space-y-6">
      {/* Interactive Controls */}
      <div className="no-print rounded-2xl border border-slate-200 bg-[#FDFBF7] p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700">
              <Coins className="h-4 w-4 text-[#E85D4A]" />
              Level:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: '2', label: PHASE_MAP[2].gradeRange },
                  { id: '3', label: PHASE_MAP[3].gradeRange },
                  { id: '4-5', label: 'Grades 3–6' },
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

          <div className="flex flex-wrap items-center gap-3">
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
        <PrintableSheetHeader
          title="Counting Coins & Money"
          subtitle={`${levelDescriptions[level]} • Count each group of coins and write the total.`}
        />

        {/* Coin Legend */}
        <div className="print-avoid-break mb-4 flex flex-wrap items-center justify-center gap-4 rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-2 text-xs font-semibold text-slate-700">
          <span>Coin Guide:</span>
          <span>P = Penny (1¢)</span>
          <span>N = Nickel (5¢)</span>
          {level !== '2' && (
            <>
              <span>D = Dime (10¢)</span>
              <span>Q = Quarter (25¢)</span>
            </>
          )}
        </div>

        {/* 8 Coin-Counting Rows */}
        <div className="space-y-2.5 print:space-y-1.5">
          {rows.map((row) => (
            <div
              key={row.id}
              className="print-avoid-break flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-300 bg-white px-4 py-2.5 print:px-3 print:py-1"
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="w-6 text-sm font-bold text-slate-500">
                  {row.id}.
                </span>
                <div className="flex flex-wrap items-center gap-2 print:gap-1.5">
                  {row.coins.map((coin, idx) => (
                    <CoinSvg key={idx} type={coin} />
                  ))}
                </div>
              </div>

              <div className="ml-auto flex items-center gap-2 text-sm font-bold text-slate-800">
                <span>Total:</span>
                {useDollarFormat ? (
                  <span className="inline-block w-20 border-b-2 border-slate-700 text-left">
                    $
                  </span>
                ) : (
                  <span className="inline-block w-20 border-b-2 border-slate-700 text-right">
                    ¢
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Make Change Word Problems (Phase 4-5) */}
        {changeProblems.length > 0 && (
          <div className="print-avoid-break mt-6 rounded-xl border-2 border-slate-700 p-4 print:mt-3 print:p-3">
            <h3 className="mb-3 text-base font-bold text-slate-900 print:mb-2">
              Make Change Word Problems
            </h3>
            <div className="space-y-3 print:space-y-2">
              {changeProblems.map((cp) => (
                <div
                  key={cp.id}
                  className="flex flex-wrap items-baseline justify-between gap-2 text-sm text-slate-800"
                >
                  <p className="font-medium">
                    <span className="mr-1.5 font-bold">{cp.id}.</span>
                    {cp.prompt}
                  </p>
                  <div className="ml-auto font-bold whitespace-nowrap">
                    Change:{' '}
                    <span className="inline-block w-20 border-b-2 border-slate-700 text-left">
                      $
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Page 2: Answer Key */}
        {includeAnswerKey && (
          <div className="hidden print-only print-page-break">
            <PrintableSheetHeader
              title="Counting Coins & Money — Answer Key"
              subtitle={levelDescriptions[level]}
            />

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 print:grid-cols-4">
              {rows.map((row) => (
                <div
                  key={row.id}
                  className="print-avoid-break rounded-xl border border-slate-300 bg-slate-50/40 p-3 text-center"
                >
                  <div className="text-xs font-bold text-slate-500">
                    #{row.id}
                  </div>
                  <div className="mt-1 text-xl font-extrabold text-slate-900">
                    {formatCents(row.totalCents, useDollarFormat)}
                  </div>
                </div>
              ))}
            </div>

            {changeProblems.length > 0 && (
              <div className="print-avoid-break mt-6 rounded-xl border border-slate-300 bg-slate-50/40 p-4">
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wider text-slate-700">
                  Make Change Answers
                </h3>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 print:grid-cols-3">
                  {changeProblems.map((cp) => (
                    <div
                      key={cp.id}
                      className="text-sm font-semibold text-slate-800"
                    >
                      #{cp.id}:{' '}
                      <span className="font-extrabold text-slate-900">
                        {formatCents(cp.changeCents, true)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
