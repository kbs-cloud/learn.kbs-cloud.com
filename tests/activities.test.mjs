import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseActivitySearch } from '../src/utils/activitySearch.ts';
import { generateWordSearch } from '../src/utils/wordSearchGenerator.ts';

test('activity search identifies the grade, multiplication topic, and editable print request', () => {
  const search = parseActivitySearch('Printable times tables for a fourth grader');
  assert.equal(search.phase, 4);
  assert.equal(search.printable, true);
  assert.deepEqual(search.tokens, ['multiplication']);
  assert.equal(search.withoutPrintable, 'times tables for a fourth grader');

  const withoutPrint = parseActivitySearch(search.withoutPrintable);
  assert.equal(withoutPrint.printable, false);
  assert.equal(withoutPrint.phase, 4);
  assert.deepEqual(withoutPrint.tokens, ['multiplication']);
  assert.equal(withoutPrint.withoutGrade, 'times tables');
});

test('a word search reports an oversized word once and fits it after increasing the grid', () => {
  const options = {
    words: ['astronomy', 'ASTRONOMY', 'sun'],
    allowDiagonal: true,
    allowBackward: true,
    seed: 101,
  };
  const small = generateWordSearch({ ...options, size: 8 });
  assert.deepEqual(small.unplacedWords, ['ASTRONOMY']);
  assert.deepEqual(small.placedWords.map(({ word }) => word), ['SUN']);

  const larger = generateWordSearch({ ...options, size: 10 });
  assert.deepEqual(larger.unplacedWords, []);
  assert.deepEqual(larger.placedWords.map(({ word }) => word), ['ASTRONOMY', 'SUN']);
});
