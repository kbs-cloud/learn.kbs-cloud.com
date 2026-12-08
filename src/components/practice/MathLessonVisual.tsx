import type { LessonVisual } from '../../data/mathLessons';
import { FractionBar } from '../worksheets/KitchenFractions';

export function MathLessonVisual({ visual }: { visual: LessonVisual }) {
  if (visual.kind === 'fractions') {
    return (
      <div className="space-y-2">
        {visual.bars.map(({ label, parts, shaded }) => (
          <div key={label}>
            <p className="mb-1 text-sm font-semibold">{label}</p>
            <FractionBar parts={parts} shaded={shaded} />
          </div>
        ))}
      </div>
    );
  }
  if (visual.kind === 'line') {
    const { ticks, marked } = visual;
    return (
      <div role="img"
        aria-label={`Number line from ${ticks[0]} to ${ticks[ticks.length - 1]}. Marked points: ${marked.map((index) => ticks[index]).join(', ')}.`}
        className="relative rounded-lg border border-slate-200 bg-slate-50 px-1 pt-3 pb-2 text-sm tabular-nums print:bg-white">
        <div className="relative">
          <span aria-hidden="true" className="absolute top-[7px] border-t-2 border-slate-600"
            style={{ left: `${50 / ticks.length}%`, right: `${50 / ticks.length}%` }} />
          <div aria-hidden="true" className="relative grid text-center"
            style={{ gridTemplateColumns: `repeat(${ticks.length}, minmax(0, 1fr))` }}>
            {ticks.map((tick, index) => (
              <div key={tick} className="flex flex-col items-center gap-1">
                <span className={`size-3.5 rounded-full border-2 border-slate-600 ${marked.includes(index) ? 'bg-slate-800' : 'bg-white'}`} />
                <span className={marked.includes(index) ? 'font-bold' : ''}>{tick}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }
  return (
    <figure role={visual.description ? 'img' : undefined} aria-label={visual.description}
      aria-hidden={visual.description ? undefined : true}
      className="space-y-1 overflow-x-auto rounded-lg border border-slate-200 bg-slate-50 p-3 print:bg-white">
      {visual.rows.map((row, index) => (
        <p key={index} className="whitespace-pre font-mono text-sm leading-relaxed text-slate-900 sm:text-base">{row}</p>
      ))}
    </figure>
  );
}
