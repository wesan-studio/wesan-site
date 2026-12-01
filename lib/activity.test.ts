import { expect, test } from 'bun:test';
import { ACTIVITY, bucket, mondayOf, wholeWeeks } from './activity';

test('mondayOf goes back to the Monday, across a month and a year', () => {
  expect(mondayOf('2026-11-30')).toBe('2026-11-30');
  expect(mondayOf('2026-12-06')).toBe('2026-11-30');
  expect(mondayOf('2027-01-01')).toBe('2026-12-28');
});

test('wholeWeeks leaves out the week in progress', () => {
  expect(wholeWeeks('2026-12-01', 2)).toEqual(['2026-11-16', '2026-11-23']);
});

test('bucket counts by week and drops days outside', () => {
  const weeks = ['2026-11-16', '2026-11-23'];
  expect(bucket(['2026-11-15', '2026-11-16', '2026-11-22', '2026-11-29', '2026-11-30'], weeks)).toEqual([2, 1]);
});

test('the written data is whole: one value a week for every product, and somewhere to start', () => {
  expect(ACTIVITY.products.length).toBeGreaterThan(0);
  for (const p of ACTIVITY.products) {
    expect(p.weekly.length).toBe(ACTIVITY.weeks.length);
    expect(p.start).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  }
});
