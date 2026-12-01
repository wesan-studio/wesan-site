import type { CSSProperties, ReactNode } from 'react';
import { SmoothTab } from './smooth-tab';
import { BIDS, REEL, RETRIEVAL, WAKE_WORD, logPosition } from '@/lib/measured';

const vars = (v: Record<string, number>) => v as CSSProperties;
const LOG_MIN = 1;
const LOG_MAX = 100_000;

function Row({ label, text, children }: { label: string; text: string; children: ReactNode }) {
  return (
    <div className="m-row">
      <p><span>{label}</span><b>{text}</b></p>
      <div className="m-draw" aria-hidden="true">{children}</div>
    </div>
  );
}

const Bar = ({ len }: { len: number }) => <i className="m-bar" style={vars({ '--len': len })} />;

function Case({ title, text, note, children }: { title: string; text: string; note: string; children: ReactNode }) {
  return (
    <div className="m-case">
      <div className="m-copy">
        <h3>{title}</h3>
        <p>{text}</p>
        <p className="m-note">{note}</p>
      </div>
      <div className="m-figure">{children}</div>
    </div>
  );
}

const share = (rows: { value: number }[]) => Math.max(...rows.map((r) => r.value));

/** One measurement per product, each with a file behind it (lib/measured.ts). */
export function Measured() {
  return (
    <SmoothTab
      label="Measurements"
      items={[
        {
          id: 'bidbunch',
          title: 'BidBunch',
          content: (
            <Case
              title="Bids stay fast with 2,000 players"
              text="Background workers got their own database connections, so a rush of bids no longer stops a round from closing."
              note="95th percentile of a bid, 2,000 simulated players, run locally under production limits. Log scale."
            >
              {BIDS.map((r) => <Row key={r.label} label={r.label} text={r.text}><Bar len={logPosition(r.ms, LOG_MIN, LOG_MAX)} /></Row>)}
            </Case>
          ),
        },
        {
          id: 'dante',
          title: 'Dante',
          content: (
            <Case
              title="The coach finds the right topic"
              text="A model picks the topics a question is about, and the passages come from those topics only."
              note="Covered questions matched to the right topic, held-out set in real user language."
            >
              {RETRIEVAL.runs.map((r) => (
                <Row key={r.label} label={r.label} text={`${r.hit} of ${RETRIEVAL.total}`}>
                  <span className="m-cells">{Array.from({ length: RETRIEVAL.total }, (_, i) => <i key={i} data-hit={i < r.hit || undefined} />)}</span>
                </Row>
              ))}
            </Case>
          ),
        },
        {
          id: 'meltir',
          title: 'Meltir',
          content: (
            <Case
              title="Waiting for its name takes less memory"
              text="The assistant waits with a keyword spotter instead of a model that writes down every sound."
              note="Memory held while waiting for the wake word."
            >
              {WAKE_WORD.map((r) => <Row key={r.label} label={r.label} text={r.text}><Bar len={r.value / share(WAKE_WORD)} /></Row>)}
            </Case>
          ),
        },
        {
          id: 'levios-ai',
          title: 'Levios AI',
          content: (
            <Case
              title="A reel preview in half the time"
              text="A draft render at 12 frames a second runs beside the full one, so a shop sees the cut sooner."
              note="Time to make an 8 second reel on the render worker."
            >
              {REEL.map((r) => <Row key={r.label} label={r.label} text={r.text}><Bar len={r.value / share(REEL)} /></Row>)}
            </Case>
          ),
        },
      ]}
    />
  );
}
