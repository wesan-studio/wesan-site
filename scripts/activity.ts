/* Writes content/activity.json: commits per week for each product, from its repositories. The server
   has none of them, so this runs on the machine that does, before a release:

     bun run activity

   Counted: commits on the remote's long-lived branches, without merges and bots. */

import { writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { bucket, wholeWeeks, type Activity } from '../lib/activity';

const DEV = process.env.DEV_ROOT ?? join(homedir(), 'Developer');
const WEEKS = 26;
const BRANCHES = ['main', 'master', 'develop', 'dev', 'beta'];

interface Source {
  slug: string;
  name: string;
  repos: string[];
  /** A fork: what its upstream remote also has is not this product's work. */
  fork?: boolean;
}

/* The game server is left out: BidBunch, Okey and Backgammon all run on it, so its work has no one row. */
const SOURCES: Source[] = [
  { slug: 'meltir', name: 'Meltir', repos: ['meltir/meltir-desktop', 'meltir/meltir-mobile', 'meltir/meltir-api'] },
  { slug: 'levios-ai', name: 'Levios AI', repos: ['wesan/products/levios/levios-ai', 'wesan/products/levios/levios'] },
  { slug: 'wesanjs', name: 'wesanjs', repos: ['wesan/products/wesanjs/wesanjs'], fork: true },
  { slug: 'dante', name: 'Dante', repos: ['wesan/products/dante'] },
  { slug: 'empire-inc', name: 'Empire Inc.', repos: ['wesan/games/empire-inc/empireinc-app'] },
  { slug: 'block-forge', name: 'Block Forge', repos: ['wesan/games/block-forge'] },
  { slug: 'bidbunch', name: 'BidBunch', repos: ['wesan/games/bidbunch/mobile', 'wesan/games/bidbunch/content'] },
  { slug: 'okey-101-arena', name: 'Okey 101 Arena', repos: ['wesan/games/okey'] },
  { slug: 'backgammon-arena', name: 'Backgammon Arena', repos: ['wesan/games/tavla'] },
];

interface Commit { time: string; day: string; author: string; subject: string }

function git(repo: string, args: string[]): string {
  const run = Bun.spawnSync(['git', '-C', join(DEV, repo), ...args]);
  if (run.exitCode !== 0) throw new Error(`git ${args[0]} in ${repo}: ${run.stderr.toString().trim()}`);
  return run.stdout.toString();
}

function commits(repo: string, refs: string[]): Commit[] {
  const out = git(repo, ['log', ...refs, '--no-merges', '--format=%at%x1f%as%x1f%an%x1f%s']);
  return out.split('\n').filter(Boolean).map((line) => {
    const [time, day, author, subject] = line.split('\x1f');
    return { time, day, author, subject };
  });
}

const branchesOf = (repo: string) => {
  const all = git(repo, ['for-each-ref', 'refs/remotes/origin', '--format=%(refname:lstrip=3)']).split('\n');
  return BRANCHES.filter((b) => all.includes(b)).map((b) => `origin/${b}`);
};

/* The fork's history was rewritten, so its upstream commits have new hashes: they are known by their
   author time and subject instead, and by the five-digit pull request number upstream puts in a subject. */
const key = (c: Commit) => `${c.time} ${c.subject}`;
const UPSTREAM_PR = /\(#1\d{4}\)/;

function ownCommits(source: Source, repo: string): Commit[] {
  const human = commits(repo, branchesOf(repo)).filter((c) => !c.author.endsWith('[bot]'));
  if (!source.fork) return human;
  const upstream = new Set(commits(repo, ['--remotes=upstream']).map(key));
  if (upstream.size === 0) throw new Error(`${repo} is a fork without an upstream remote; its work cannot be told apart`);
  return human.filter((c) => !upstream.has(key(c)) && !UPSTREAM_PR.test(c.subject));
}

const weeks = wholeWeeks(new Date().toISOString().slice(0, 10), WEEKS);

const activity: Activity = {
  weeks,
  products: SOURCES.map((source) => {
    const days = source.repos.flatMap((repo) => ownCommits(source, repo)).map((c) => c.day).sort();
    if (days.length === 0) throw new Error(`no commits for ${source.slug}`);
    return { slug: source.slug, name: source.name, start: days[0], weekly: bucket(days, weeks) };
  }),
};

writeFileSync(join(import.meta.dir, '../content/activity.json'), `${JSON.stringify(activity)}\n`);
for (const p of activity.products) console.log(p.slug.padEnd(18), p.start, p.weekly.reduce((a, b) => a + b, 0), p.weekly.join(' '));
