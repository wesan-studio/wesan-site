/* Weekly work per product, as scripts/activity.ts wrote it. Pure: the page and the tests both read
   it from here. */

import data from '../content/activity.json';

export interface ProductActivity {
  slug: string;
  name: string;
  /** Day of the first commit, YYYY-MM-DD. */
  start: string;
  /** Commits per week, oldest first, one value for each of `weeks`. */
  weekly: number[];
}

export interface Activity {
  /** The Monday each week starts on, YYYY-MM-DD, oldest first. */
  weeks: string[];
  products: ProductActivity[];
}

export const ACTIVITY: Activity = data;

const DAY = 86_400_000;
const utc = (day: string) => Date.parse(`${day}T00:00:00Z`);
const iso = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/** The Monday of the week a day falls in. */
export function mondayOf(day: string): string {
  const ms = utc(day);
  return iso(ms - ((new Date(ms).getUTCDay() + 6) % 7) * DAY);
}

/** The last `count` whole weeks before the one `today` is in, oldest first. */
export function wholeWeeks(today: string, count: number): string[] {
  const current = utc(mondayOf(today));
  return Array.from({ length: count }, (_, i) => iso(current - (count - i) * 7 * DAY));
}

/** Commits per week, for the days given; a day outside the weeks counts nowhere. */
export function bucket(days: string[], weeks: string[]): number[] {
  const at = new Map(weeks.map((w, i) => [w, i]));
  const out = new Array<number>(weeks.length).fill(0);
  for (const day of days) {
    const i = at.get(mondayOf(day));
    if (i !== undefined) out[i] += 1;
  }
  return out;
}
