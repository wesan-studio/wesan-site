import 'server-only';
import { unstable_cache } from 'next/cache';

/* A live reading of the services behind the products. Every probe may fail on its own: a monitoring
   surface that breaks when a service is down is not one. */

const TIMEOUT_MS = 4000;
export const SERVICES_REVALIDATE = 300;

const TARGETS = [
  { host: 'wesan.co', url: 'https://wesan.co' },
  { host: 'levios.co', url: 'https://levios.co' },
  { host: 'api.levios.co', url: 'https://api.levios.co/health' },
  { host: 'danteapp.co', url: 'https://danteapp.co' },
  { host: 'api.danteapp.co', url: 'https://api.danteapp.co/health' },
  { host: 'app.bidbunch.com', url: 'https://app.bidbunch.com' },
] as const;

export interface Probe {
  host: string;
  up: boolean;
  ms: number | null;
}

async function probe(target: (typeof TARGETS)[number]): Promise<Probe> {
  const started = performance.now();
  try {
    const res = await fetch(target.url, { redirect: 'follow', signal: AbortSignal.timeout(TIMEOUT_MS), cache: 'no-store' });
    await res.body?.cancel();
    return { host: target.host, up: res.ok, ms: Math.round(performance.now() - started) };
  } catch {
    return { host: target.host, up: false, ms: null };
  }
}

/* The reading is cached whole, not fetch by fetch: a cached response would answer in no time and the
   page would print that as the service's speed. */
export const readServices = unstable_cache(() => Promise.all(TARGETS.map(probe)), ['services'], {
  revalidate: SERVICES_REVALIDATE,
});
