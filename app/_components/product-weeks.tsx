import type { CSSProperties } from 'react';
import { ACTIVITY } from '@/lib/activity';

const fmt = new Intl.NumberFormat('en-GB');
const date = (day: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${day}T00:00:00Z`).toLocaleDateString('en-GB', { timeZone: 'UTC', ...options });

/** One product's half year, a slanted bar a week, in its own colour. */
export function ProductWeeks({ slug }: { slug: string }) {
  const product = ACTIVITY.products.find((p) => p.slug === slug);
  if (!product) return null;
  // From the first week with work in it: a young product is not drawn as months of nothing.
  const first = Math.max(0, product.weekly.findIndex((n) => n > 0));
  const weeks = ACTIVITY.weeks.slice(first);
  const weekly = product.weekly.slice(first);
  const total = weekly.reduce((a, b) => a + b, 0);
  const max = Math.max(1, ...weekly);
  return (
    <div className="weeks is-single">
      <p className="weeks-value">
        <b>{fmt.format(total)}</b> commits in {weeks.length} weeks, work started in {date(product.start, { month: 'long', year: 'numeric' })}
      </p>
      <div className="weeks-plot" role="img" aria-label={`${product.name}: ${fmt.format(total)} commits in ${weeks.length} weeks, the busiest week ${fmt.format(max)}`}>
        <div className="weeks-bars" aria-hidden="true">
          {weekly.map((n, i) => <span key={weeks[i]} className="week"><i style={{ '--h': n / max } as CSSProperties} /></span>)}
        </div>
        <p className="weeks-axis" aria-hidden="true">
          <span>{date(weeks[0], { day: 'numeric', month: 'long' })}</span>
          <span>{date(weeks[weeks.length - 1], { day: 'numeric', month: 'long' })}</span>
        </p>
      </div>
    </div>
  );
}
