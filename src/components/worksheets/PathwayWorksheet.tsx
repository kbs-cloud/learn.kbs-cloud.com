import type { ReactNode } from 'react';
import { PATHWAY_WORKSHEETS, type PathwayWorksheetId } from '../../data/miniPathways';
import { FractionStrips, KitchenFractionChallenge, KitchenFractionPractice } from './KitchenFractions';
import { PrintableSheetHeader } from './PrintableSheetHeader';

const CVC_WORDS = ['hat', 'wet', 'big', 'log', 'sun'];

function WritingSpace({ children }: { children: ReactNode }) {
  return (
    <div className="print-avoid-break space-y-2">
      {children}
      <div aria-hidden="true" className="h-7 border-b border-slate-400" />
      <div aria-hidden="true" className="h-7 border-b border-slate-400" />
    </div>
  );
}

function SoundBoxes() {
  return (
    <>
      <p>Say the word. Tap once for each sound. Write the letter for each sound in its own box. Slide your finger under the boxes and read the whole word.</p>
      <p>Try <strong>cat</strong> first. Tap /k/, /a/ as in apple, and /t/. Write <strong>c</strong>, <strong>a</strong>, and <strong>t</strong>.</p>
      <ol aria-label="Sound box practice" className="space-y-3">
        {CVC_WORDS.map((word, index) => (
          <li key={word} className="print-avoid-break flex items-center gap-4">
            <span className="w-6 text-right font-semibold">{index + 1}.</span>
            <span aria-hidden="true" className="grid grid-cols-3 gap-2">
              {Array.from({ length: 3 }, (_, box) => (
                <span key={box} className="size-12 rounded border border-slate-600" />
              ))}
            </span>
          </li>
        ))}
      </ol>
      <p className="border-t border-slate-300 pt-3 text-sm">
        <strong>Words to say in order:</strong> {CVC_WORDS.join(', ')}. Ask a partner to say each word, or read it and then cover the list.
      </p>
      <p><strong>Try a change:</strong> Read <strong>hat</strong>. Change the first sound to /m/. Say the new word and write it here. <span aria-hidden="true" className="inline-block w-20 border-b border-slate-400" /></p>
    </>
  );
}

function TextEvidence() {
  return (
    <>
      <p>Open <em>How Clouds Make Rain</em> to pages 3 and 4. Reread the words and look at the pictures. Answer by writing, drawing, or telling a partner.</p>
      <WritingSpace>
        <h3 className="font-bold">1. What happens when water vapor cools?</h3>
        <p>When water vapor cools, it…</p>
      </WritingSpace>
      <WritingSpace>
        <h3 className="font-bold">2. What detail supports your answer?</h3>
        <p>I found a clue on page… The words or picture show…</p>
      </WritingSpace>
      <WritingSpace>
        <h3 className="font-bold">3. How does your clue help explain what a cloud is made of?</h3>
        <p>My clue helps because…</p>
      </WritingSpace>
      <details className="no-print rounded-lg border border-slate-200 p-3">
        <summary className="cursor-pointer font-semibold">Example answer</summary>
        <p className="mt-2">Cooled water vapor condenses into tiny liquid droplets. Page 4 says that millions of tiny droplets gather to form a cloud.</p>
      </details>
    </>
  );
}

function WaterDropObservation() {
  return (
    <>
      <p><strong>You need:</strong> two matching clear cups (plastic is fine), room-temperature water, ice cubes, and a towel.</p>
      <ol className="list-decimal space-y-1 pl-5">
        <li>Put ice in one cup. Add water to both cups up to the same height. Dry the outside of both cups.</li>
        <li>Predict where you’ll see more drops: on the outside of the cold cup, on the other cup, or about the same on both.</li>
        <li>Wait five minutes. Look at the outside of each cup. Draw or write what you see, even if you see no drops.</li>
      </ol>
      <WritingSpace><h3 className="font-bold">My prediction</h3></WritingSpace>
      <div className="grid gap-3 sm:grid-cols-2 print:grid-cols-2">
        <WritingSpace><h3 className="font-bold">Outside the cold cup</h3></WritingSpace>
        <WritingSpace><h3 className="font-bold">Outside the other cup</h3></WritingSpace>
      </div>
      <WritingSpace>
        <h3 className="font-bold">What might explain what you saw?</h3>
        <p>Use one detail from <em>How Clouds Make Rain</em> to explain where any drops could have come from.</p>
      </WritingSpace>
      <details className="no-print rounded-lg border border-slate-200 p-3">
        <summary className="cursor-pointer font-semibold">What you may see</summary>
        <p className="mt-2">You may see more drops on the cold cup. Water vapor in the air can cool and condense into liquid drops on the outside, just as water vapor cools and forms droplets in the book. If you see no drops yet, try waiting five more minutes.</p>
      </details>
    </>
  );
}

const WORKSHEETS = {
  'cvc-sound-boxes': SoundBoxes,
  'rain-text-evidence': TextEvidence,
  'water-drop-observation': WaterDropObservation,
  'fraction-strips': FractionStrips,
  'kitchen-fraction-practice': KitchenFractionPractice,
  'kitchen-fraction-challenge': KitchenFractionChallenge,
};

export function PathwayWorksheet({ id, pathway }: { id: PathwayWorksheetId; pathway: string }) {
  const Sheet = WORKSHEETS[id];
  return (
    <article className="print-clean-card rounded-2xl border border-slate-200 bg-white p-4 sm:p-8 print:border-0 print:p-0">
      <PrintableSheetHeader title={PATHWAY_WORKSHEETS[id]} subtitle={pathway} />
      <div className="space-y-4 text-slate-800">
        <Sheet />
      </div>
    </article>
  );
}
