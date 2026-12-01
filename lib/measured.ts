/* Measurements shown on the home page. A figure without a file behind it does not go in. */

/** Dante: covered questions matched to the right topic, held-out set. dante docs/ai/AI_SISTEM_BUGUN.md. */
export const RETRIEVAL = {
  total: 35,
  runs: [
    { label: 'Vector search alone', hit: 18 },
    { label: 'Model picks the topic first', hit: 35 },
  ],
};

/** Meltir: memory to listen for the wake word, Electron 33. meltir-desktop docs/tasks/2026-10-24.md. */
export const WAKE_WORD = [
  { label: 'Speech model writing down every sound', value: 930, text: 'about 930 MB' },
  { label: 'Keyword spotter', value: 52, text: '52 MB' },
];

/** Levios: an 8 second reel on the worker image. levios docs/video-studio-plan.md, WES-361. */
export const REEL = [
  { label: 'Full render', value: 21, text: '21 s' },
  { label: 'Preview render', value: 10, text: '10 s' },
];

/** BidBunch: p95 of a bid at 2,000 simulated players. game-server docs/plans/2026-10-capacity-hardening.md. */
export const BIDS = [
  { label: 'First run', ms: 12_000, text: '12 s' },
  { label: 'Smaller connection pool', ms: 2100, text: '2.1 s' },
  { label: 'Workers on their own pool', ms: 11, text: '11 ms' },
];

/** Where a value sits on a log scale from `min` to `max`, 0 to 1. */
export const logPosition = (value: number, min: number, max: number) => Math.log(value / min) / Math.log(max / min);
