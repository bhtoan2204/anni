import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { diffParts } = createRequire(import.meta.url)('../js/counter.js');

test('diffParts: 2025-12-07 to 2026-12-12 12:34:56 (UTC+7)', () => {
  const from = new Date('2025-12-07T00:00:00+07:00');
  const to = new Date('2026-12-12T12:34:56+07:00');
  assert.deepEqual(diffParts(from, to), { days: 370, hours: 12, minutes: 34, seconds: 56 });
});
test('diffParts: never negative', () => {
  const a = new Date('2026-12-25T00:00:00+07:00');
  const b = new Date('2026-12-12T00:00:00+07:00');
  assert.deepEqual(diffParts(a, b), { days: 0, hours: 0, minutes: 0, seconds: 0 });
});
test('diffParts: exactly equal is zero', () => {
  const a = new Date('2026-12-25T00:00:00+07:00');
  assert.deepEqual(diffParts(a, a), { days: 0, hours: 0, minutes: 0, seconds: 0 });
});
