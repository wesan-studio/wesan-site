'use client';

import { useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react';

export interface WorkRow {
  slug: string;
  name: string;
  weekly: number[];
  accent?: string;
}

const fmt = new Intl.NumberFormat('en-GB');
const day = (week: string) =>
  new Date(`${week}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);

/**
 * The weeks as a row of slanted bars, each stacked from the products worked on that week in their own
 * colours. A product in the list leaves only its own work standing; a week reads out its number.
 */
export function WorkWeeks({ weeks, rows }: { weeks: string[]; rows: WorkRow[] }) {
  const [only, setOnly] = useState<string | null>(null);
  const [cursor, setCursor] = useState<number | null>(null);

  const shown = rows.filter((r) => !only || r.slug === only);
  const totals = weeks.map((_, i) => sum(shown.map((r) => r.weekly[i])));
  const max = Math.max(1, ...totals);
  const last = weeks.length - 1;
  const value = fmt.format(cursor === null ? sum(totals) : totals[cursor]);
  const caption = cursor === null ? `commits in ${weeks.length} weeks` : `commits in the week of ${day(weeks[cursor])}`;

  const readAt = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    setCursor(Math.min(last, Math.max(0, Math.floor(((e.clientX - box.left) / box.width) * weeks.length))));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const from = cursor ?? last;
    const to: Record<string, number | null> = { ArrowLeft: Math.max(0, from - 1), ArrowRight: Math.min(last, from + 1), Home: 0, End: last, Escape: null };
    if (!(e.key in to)) return;
    e.preventDefault();
    setCursor(to[e.key]);
  };

  return (
    <div className="weeks">
      <div className="weeks-side">
        <p className="weeks-value" aria-live="polite"><b>{value}</b> {caption}</p>
        <ul className="weeks-key" aria-label="Show one product">
          {rows.map((r) => (
            <li key={r.slug}>
              <button
                type="button"
                aria-pressed={only === r.slug}
                data-off={(only !== null && only !== r.slug) || undefined}
                onClick={() => setOnly(only === r.slug ? null : r.slug)}
                style={r.accent ? ({ '--p': r.accent } as CSSProperties) : undefined}
              >
                <i aria-hidden="true" />
                {r.name}
                <span>{fmt.format(sum(r.weekly))}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div className="weeks-plot">
        <div
          className="weeks-bars"
          role="slider"
          tabIndex={0}
          aria-label="Commits per week. Use the arrow keys to read each week."
          aria-valuemin={1}
          aria-valuemax={weeks.length}
          aria-valuenow={(cursor ?? last) + 1}
          aria-valuetext={`${value} ${caption}`}
          onPointerMove={readAt}
          onPointerDown={readAt}
          onPointerLeave={() => setCursor(null)}
          onBlur={() => setCursor(null)}
          onKeyDown={onKeyDown}
        >
          {weeks.map((week, i) => (
            <span key={week} className="week" data-dim={(cursor !== null && cursor !== i) || undefined}>
              {rows.map((r) => (
                <i
                  key={r.slug}
                  style={{ '--h': only && only !== r.slug ? 0 : r.weekly[i] / max, ...(r.accent ? { '--p': r.accent } : null) } as CSSProperties}
                />
              ))}
            </span>
          ))}
        </div>
        <p className="weeks-axis" aria-hidden="true"><span>{day(weeks[0])}</span><span>{day(weeks[last])}</span></p>
      </div>
    </div>
  );
}
