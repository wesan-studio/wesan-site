import type { CSSProperties } from 'react';

/* The wesanjs page drawn as a system: four layers from what a business touches down to the ground
   it stands on, and beside them the path one photo takes through those layers to a posted post.
   Plain markup and CSS keyframes, so it renders on the server and stills under reduced motion. */

type Chip = { name: string; note?: string; next?: boolean };
type Layer = { label: string; line: string; chips: Chip[]; tone?: 'levios' };

const LAYERS: Layer[] = [
  {
    label: 'What businesses use',
    line: 'Apps and sites, each a face on the same platform.',
    chips: [
      { name: 'Levios AI', note: 'iPhone, Android' },
      { name: 'app.levios.co', note: 'Web' },
      { name: 'begahome.com', note: 'Storefront' },
      { name: 'Channels', next: true },
      { name: '3D studio', next: true },
      { name: 'Business apps', next: true },
    ],
  },
  {
    label: 'Levios',
    line: 'The product family a business signs up for.',
    tone: 'levios',
    chips: [{ name: 'Accounts' }, { name: 'Plans and credits' }, { name: 'Brand book' }, { name: 'Scene sets' }],
  },
  {
    label: 'wesanjs',
    line: 'Modules a business turns on, shared by every product above.',
    chips: [
      { name: 'Commerce', note: 'Products, orders, customers, payouts, loyalty' },
      { name: 'Content studio', note: 'Photo check, scene images, captions' },
      { name: 'Publishing', note: 'Instagram, Facebook, TikTok drafts, scheduling' },
      { name: 'Workflows', note: 'Long jobs on a worker queue' },
      { name: 'Admin panel', note: 'One shared design system' },
    ],
  },
  {
    label: 'Ground',
    line: 'One installation for many businesses.',
    chips: [{ name: 'Data kept apart per business, planned' }, { name: 'PostgreSQL' }, { name: 'Redis queue' }, { name: 'AI image and text providers' }],
  },
];

const PATH: { step: string; where: string }[] = [
  { step: 'A phone photo arrives', where: 'Levios AI' },
  { step: 'The photo is checked', where: 'Content studio' },
  { step: 'A scene is picked from the shop’s own set', where: 'Levios' },
  { step: 'Image and caption are made', where: 'Workflows, AI providers' },
  { step: 'The owner asks for changes, then approves', where: 'Levios AI' },
  { step: 'Posted now or scheduled', where: 'Publishing' },
];

const FACTS: [string, string][] = [
  ['30+', 'commerce modules'],
  ['1', 'installation for many businesses'],
  ['4', 'layers, from the app down to the data'],
  ['1', 'design system across every panel'],
];

export function WesanjsArchitecture() {
  return (
    <section className="arch" aria-labelledby="arch-title">
      <div className="arch-inner">
        <header className="arch-head">
          <h2 id="arch-title" className="h-1">How it fits together</h2>
          <p className="lead">One platform underneath, Levios on top, and every app a business uses drawn from the same modules. This is the path a single photo takes through it.</p>
        </header>

        <div className="arch-grid">
          <ol className="arch-stack">
            {LAYERS.map((layer, i) => (
              <li key={layer.label} className={`arch-layer${layer.tone ? ` is-${layer.tone}` : ''}`} style={{ '--i': i } as CSSProperties}>
                <div className="arch-layer-head">
                  <h3>{layer.label}</h3>
                  <p>{layer.line}</p>
                </div>
                <ul className="arch-chips">
                  {layer.chips.map((c) => (
                    <li key={c.name} className={c.next ? 'is-next' : undefined}>
                      <span className="arch-chip-name">{c.name}</span>
                      {c.note && <span className="arch-chip-note">{c.note}</span>}
                      {c.next && <span className="arch-chip-note">Next</span>}
                    </li>
                  ))}
                </ul>
                {i < LAYERS.length - 1 && <span className="arch-link" aria-hidden="true" />}
              </li>
            ))}
          </ol>

          <div className="arch-path">
            <h3>One photo&rsquo;s path</h3>
            <ol>
              {PATH.map((p, i) => (
                <li key={p.step} style={{ '--i': i } as CSSProperties}>
                  <span className="arch-dot" aria-hidden="true" />
                  <span className="arch-step">{p.step}</span>
                  <span className="arch-where">{p.where}</span>
                </li>
              ))}
            </ol>
            <span className="arch-progress" aria-hidden="true" />
          </div>
        </div>

        <dl className="arch-facts">
          {FACTS.map(([v, k]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
