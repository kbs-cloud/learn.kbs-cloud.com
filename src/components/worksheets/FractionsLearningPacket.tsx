import { useState } from 'react';
import { Printer } from 'lucide-react';
import { getPathwayStep, type MiniPathway } from '../../data/miniPathways';
import { FractionCheckInAnswerKey, FractionCheckInSheet } from '../practice/FractionCheckIn';
import { KitchenFractionAnswerKey } from './KitchenFractions';
import { PathwayWorksheet } from './PathwayWorksheet';
import { PrintableSheetHeader } from './PrintableSheetHeader';

export function FractionsLearningPacket({ pathway }: { pathway: MiniPathway }) {
  const [includeAnswerKey, setIncludeAnswerKey] = useState(true);

  return (
    <>
      <div className="no-print flex flex-wrap items-center gap-3">
        <button type="button" className="learn-primary" onClick={() => window.print()}>
          <Printer size={16} aria-hidden="true" /> Print learning packet
        </button>
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-700">
          <input
            type="checkbox"
            checked={includeAnswerKey}
            onChange={event => setIncludeAnswerKey(event.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-slate-900"
          />
          Include answer key when printing
        </label>
      </div>
      <div className="print-only hidden">
        <section className="space-y-4">
          <PrintableSheetHeader title={pathway.title} subtitle="Learning packet" />
          <p>{pathway.goal}</p>
          <h3 className="text-lg font-bold">Learning checklist</h3>
          <ul className="space-y-3">
            {pathway.steps.map((step) => {
              const { id, title } = getPathwayStep(step);
              return (
                <li key={id} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-1 size-4 shrink-0 border border-slate-700" />
                  <div>
                    <p><strong>{title}</strong> · {step.minutes}</p>
                    <p>{step.kind === 'book' ? 'Read the bakery story below, or read the book in KBS Learn.' : step.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <section className="space-y-2 border-t border-slate-400 pt-4">
            <h3 className="text-lg font-bold">Read aloud · Two orders, one amount</h3>
            <p>
              Lia and Milo baked two flatbreads of the same size. Lia cut hers into two equal pieces and set
              one piece by the window. Milo cut his into four equal pieces and set two by the window. They lined
              up the pieces and found that both orders covered the same amount of bread.
            </p>
            <p>
              The bottom number tells how many equal pieces make a whole flatbread. The top number tells how many
              pieces they set out. Lia set out 1/2 and Milo set out 2/4. These fractions name the same amount, so
              they are equivalent. If Lia had cut her flatbread into eight equal pieces, how many would fill her order?
            </p>
          </section>
        </section>
        {pathway.steps.filter((step) => step.kind === 'worksheet').map((step) => (
          <div key={step.worksheet} className="print-page-break">
            <PathwayWorksheet id={step.worksheet} pathway={pathway.title} />
          </div>
        ))}
        <div className="print-page-break"><FractionCheckInSheet pathway={pathway.title} /></div>
        {includeAnswerKey && (
          <>
            <section className="print-page-break space-y-4">
              <PrintableSheetHeader title="Answer key" subtitle={pathway.title} />
              <p><strong>Read aloud.</strong> Four eighths cover the same amount as one half.</p>
              <p><strong>Fraction strips.</strong> 1/2 = 2/4 = 4/8, and 1/3 = 2/6.</p>
              <KitchenFractionAnswerKey />
            </section>
            <div className="print-page-break"><FractionCheckInAnswerKey pathway={pathway.title} /></div>
          </>
        )}
      </div>
    </>
  );
}
