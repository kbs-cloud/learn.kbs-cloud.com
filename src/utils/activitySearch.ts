import type { PhaseId } from '../types/curriculum';

const gradePhases: Partial<Record<string, PhaseId>> = {
  1: 3, first: 3, 2: 3, second: 3, 3: 4, third: 4,
  4: 4, fourth: 4, 5: 5, fifth: 5, 6: 5, sixth: 5,
};
const gradePhrase = /\b(?:(?<early>pre[\s-]?k(?:indergarten)?|preschool|kindergarten)|grades?\s+(?<start>[1-6])(?:st|nd|rd|th)?(?:(?:\s*[-–]\s*|\s+(?:to|through)\s+)(?<end>[1-6])(?:st|nd|rd|th)?)?|(?<ordinal>[1-6](?:st|nd|rd|th)?|first|second|third|fourth|fifth|sixth)[\s-]+grad(?:e|ers?))\b/i;
const connectingWords = new Set(['for', 'a', 'an', 'the']);
const printablePhrase = /\bprintable(?:\s+only)?\b/gi;

export function parseActivitySearch(query: string) {
  const text = query.trim().toLowerCase();
  const match = gradePhrase.exec(text);
  const { early, start, end, ordinal } = match?.groups ?? {};
  const grade = start ?? ordinal?.replace(/^([1-6])(?:st|nd|rd|th)$/, '$1') ?? '';
  const hintedPhase = early ? (early === 'kindergarten' ? 2 : 1) : gradePhases[grade];
  const phase = end && gradePhases[end] !== hintedPhase ? undefined : hintedPhase;
  const withoutGrade = match && phase
    ? query.replace(gradePhrase, ' ').trim().split(/\s+/).filter(word => !connectingWords.has(word.toLowerCase())).join(' ')
    : query.trim();
  const tokens = withoutGrade.toLowerCase().replace(printablePhrase, ' ').replace(/\b(?:times|multiplication)[\s-]+tables?\b/g, 'multiplication')
    .split(/\s+/).filter(Boolean);
  return {
    phase, withoutGrade, tokens,
    printable: Boolean(text.match(printablePhrase)),
    withoutPrintable: query.replace(printablePhrase, ' ').trim().replace(/\s+/g, ' '),
  };
}
