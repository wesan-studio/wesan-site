import Link from 'next/link';
import { Icon } from '../_components/icons';
import { PageHead, Section, Terms } from '../_components/page-head';
import { SatinMark } from '../_components/satin-mark';
import { ACTIVITY } from '@/lib/activity';
import { getContent } from '@/lib/content';
import { getPortfolio } from '@/lib/portfolio';
import { label } from '@/lib/text';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/about', 'About', 'Wesan is a one-person software company in London, building Meltir, Levios AI, Dante and mobile games for a long horizon.');

interface AboutContent {
  head: { title: string; sub: string };
  founder: {
    name: string;
    lead: string;
    paragraphs: string[];
    social: { icon: 'github' | 'linkedin' | 'instagram' | 'mail'; label: string; href: string }[];
  };
  story: { head: { title: string }; timeline: [string, string][] };
  governance: { head: { title: string }; cards: [string, string][] };
  numbers: { title: string };
  careers: { title: string; body: string; cta: string };
}

export default async function AboutPage() {
  const c = ((await getContent()).pages.about as unknown) as AboutContent;
  const last = c.story.timeline.length - 1;
  // Counted from the portfolio and the weekly work data, so the numbers move with the site.
  const portfolio = await getPortfolio();
  const live = portfolio.filter((p) => p.status === 'live').length;
  const commits = ACTIVITY.products.reduce((n, p) => n + p.weekly.reduce((a, b) => a + b, 0), 0);
  const figures: [string, string][] = [
    ['1', 'Person'],
    [String(live), 'Products live'],
    [String(portfolio.length - live), 'In development or on the way'],
    [commits.toLocaleString('en-GB'), `Commits in ${ACTIVITY.weeks.length} weeks`],
  ];

  return (
    <>
      <PageHead title={c.head.title} lede={c.head.sub} figure={<SatinMark />} />

      <Section title={c.founder.name}>
        <div className="two">
          <p className="pull">{c.founder.lead}</p>
          <div className="prose">
            {c.founder.paragraphs.map((p, i) => <p key={i} dangerouslySetInnerHTML={{ __html: p }} />)}
            <div className="ph-actions">
              {c.founder.social.map((s) => {
                const inner = <><Icon name={s.icon} size={14} /> {label(s.label)}</>;
                return s.href.startsWith('/')
                  ? <Link key={s.label} href={s.href} className="btn">{inner}</Link>
                  : <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="btn">{inner}</a>;
              })}
            </div>
          </div>
        </div>
      </Section>

      <Section title={c.story.head.title} band>
        <ol className="steps">
          {c.story.timeline.map(([when, what], i) => (
            <li key={what} data-done={i < last || undefined}>
              <i aria-hidden="true" />
              <b>{when === '-' ? 'Next' : label(when.replace(' · ', ', '))}</b>
              <span>{what}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={c.governance.head.title}>
        <Terms items={c.governance.cards.map(([h, b]) => [label(h), b] as const)} />
      </Section>

      <Section title={c.numbers.title} band>
        <dl className="figures">
          {figures.map(([value, what]) => <div key={what}><dd>{value}</dd><dt>{what}</dt></div>)}
        </dl>
      </Section>

      <Section title={c.careers.title} lede={c.careers.body} id="careers">
        <Link href="/contact?topic=general#write" className="btn solid">{c.careers.cta}</Link>
      </Section>
    </>
  );
}
