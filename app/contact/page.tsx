import { ContactForm } from '../_components/contact-form';
import { PageHead, Section } from '../_components/page-head';
import { getContent } from '@/lib/content';
import { label } from '@/lib/text';
import { pageMeta } from '@/lib/meta';

export const metadata = pageMeta('/contact', 'Contact', 'How to reach Wesan in London: general, press, partners and security.');

export default async function ContactPage() {
  const c = (await getContent()).pages.contact;

  return (
    <>
      <PageHead title={c.head.title} lede={c.head.sub} />

      <Section>
        {/* `addr` names a form topic; addresses are never printed on the page. */}
        <ul className="ways">
          {c.channels.map((ch) => (
            <li key={ch.addr}>
              <a href={`/contact?topic=${ch.addr}#write`}><b>{label(ch.label)}</b><span>{ch.hint}</span></a>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Write to us" id="write" band>
        <ContactForm />
      </Section>

      <Section title={c.officesHead.title}>
        {c.offices.map((o) => <address key={o.label} className="lead office">{o.lines.map((l) => <span key={l}>{l}</span>)}</address>)}
      </Section>
    </>
  );
}
