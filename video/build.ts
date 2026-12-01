/* Renders the blades' films with HyperFrames: one 8 second loop per product, drawn from the product's own
   interface parts. Runs on the machine that has the product repositories (type, card art, photographs):

     bun run films [slug ...]

   Out: public/blades/<slug>.mp4 and its first frame, public/blades/<slug>.webp. */

import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';

const HERE = import.meta.dir;
const DEV = process.env.DEV_ROOT ?? join(homedir(), 'Developer');
const OUT = join(HERE, '../public/blades');
const WORK = join(tmpdir(), 'wesan-films');
const HYPERFRAMES = 'hyperframes@0.10.6';
const SECONDS = 8;

const DANTE = 'wesan/products/dante/apps/dante/assets/fonts';
const BIDBUNCH = 'wesan/games/bidbunch';
const TAVLA = 'wesan/games/tavla/assets/board';
const LEVIOS = 'wesan/products/levios/levios-ai/assets';
const ROBOTO = 'wesan/games/okey/node_modules/@expo-google-fonts/roboto-condensed';

/** Assets a scene uses, by the name it uses them under. */
const ASSETS: Record<string, Record<string, string>> = {
  bidbunch: {
    'odin.webp': `${BIDBUNCH}/content/images/asgard/odin.webp`,
    'thor.webp': `${BIDBUNCH}/content/images/asgard/thor.webp`,
    'fenrir.webp': `${BIDBUNCH}/content/images/asgard/fenrir.webp`,
    'display.ttf': `${BIDBUNCH}/mobile/node_modules/@expo-google-fonts/bricolage-grotesque/800ExtraBold/BricolageGrotesque_800ExtraBold.ttf`,
  },
  'levios-ai': {
    'photo.jpg': `${LEVIOS}/demo-shots/shot_studio.jpg`,
    'back.jpg': `${LEVIOS}/demo-shots/shot_back.jpg`,
    'macro.jpg': `${LEVIOS}/demo-shots/shot_macro.jpg`,
    'inuse.jpg': `${LEVIOS}/demo-shots/shot_inuse.jpg`,
    'scene.jpg': `${LEVIOS}/demo-scenes/ks_pazar.jpg`,
  },
  'block-forge': { 'score.ttf': 'wesan/games/block-forge/assets/fonts/ui/Shrikhand-Regular.ttf' },
  'okey-101-arena': { 'tile.ttf': `${ROBOTO}/800ExtraBold/RobotoCondensed_800ExtraBold.ttf` },
  'backgammon-arena': { 'honey.jpg': `${TAVLA}/wood-honey.jpg`, 'walnut.jpg': `${TAVLA}/wood-walnut.jpg` },
};

const FONT = ([400, 500, 600, 700, 800] as const)
  .map((weight) => {
    const name = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold' }[weight];
    return `@font-face { font-family: 'Inter'; font-weight: ${weight}; src: url('assets/Inter-${name}.ttf'); }`;
  })
  .join('\n');

/** `{{icon:name}}` becomes the design system's own icon; `{{bot:id}}` a Meltir bot, dot for dot, the dots a touch
    fuller so they survive the encoder at half size. */
async function fill(html: string): Promise<string> {
  const icons = join(DEV, 'wesan/design-system/icons/svg');
  const withIcons = html.replace(/\{\{icon:([a-z0-9-]+)\}\}/g, (_, name) => {
    const svg = readFileSync(join(icons, `${name}.svg`), 'utf8');
    return `<svg class="ico" viewBox="0 0 24 24">${svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')}</svg>`;
  });
  if (!withIcons.includes('{{bot:')) return withIcons;
  const { botDrawing } = await import(join(DEV, 'wesan/products/wesanjs/wesanjs/packages/design-system/bot-faces/src/family.ts'));
  return withIcons.replace(/\{\{bot:([a-z]+)\}\}/g, (_, id) => {
    const { points, eyes } = botDrawing(id, 'avatar');
    const dots = points.map((d: { x: number; y: number; size: number }) => `<rect x="${d.x.toFixed(1)}" y="${d.y.toFixed(1)}" width="${d.size + 2.5}" height="${d.size + 2.5}"/>`).join('');
    const look = eyes.map((e: { x: number; y: number; width: number; height: number; transform: string }) => `<rect class="eye" x="${e.x}" y="${e.y}" width="${e.width}" height="${e.height}" rx="${e.width / 2}" transform="${e.transform}"/>`).join('');
    return `<svg class="bot" viewBox="0 0 512 512"><g class="dots" fill="currentColor">${dots}</g><g class="eyes">${look}</g></svg>`;
  });
}

function run(cmd: string[], cwd?: string) {
  const p = Bun.spawnSync(cmd, { cwd, stdout: 'pipe', stderr: 'pipe', env: { ...process.env, HYPERFRAMES_NO_TELEMETRY: '1', HYPERFRAMES_SKIP_SKILLS: '1' } });
  if (p.exitCode !== 0) throw new Error(`${cmd.slice(0, 4).join(' ')}\n${p.stdout}${p.stderr}`);
}

async function film(slug: string) {
  const dir = join(WORK, slug);
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(join(dir, 'assets'), { recursive: true });
  for (const f of readdirSync(join(DEV, DANTE))) if (/^Inter-(Regular|Medium|SemiBold|Bold|ExtraBold)\.ttf$/.test(f)) cpSync(join(DEV, DANTE, f), join(dir, 'assets', f));
  cpSync(join(HERE, '../node_modules/gsap/dist/gsap.min.js'), join(dir, 'assets/gsap.min.js'));
  for (const [name, from] of Object.entries(ASSETS[slug] ?? {})) {
    const path = join(DEV, from);
    if (!existsSync(path)) throw new Error(`${slug}: missing ${path}`);
    cpSync(path, join(dir, 'assets', name));
  }
  const scene = await fill(readFileSync(join(HERE, 'scenes', `${slug}.html`), 'utf8'));
  const [, style, body, script] = scene.match(/<style>([\s\S]*?)<\/style>([\s\S]*?)<script>([\s\S]*?)<\/script>/) ?? [];
  if (!style || !body || !script) throw new Error(`${slug}: a scene is a style, its markup and a script`);
  writeFileSync(
    join(dir, 'index.html'),
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=1440, height=800"><script src="assets/gsap.min.js"></script>
<style>${FONT}${readFileSync(join(HERE, 'kit.css'), 'utf8')}${style}</style></head>
<body><div id="root" data-composition-id="main" data-start="0" data-duration="${SECONDS}" data-width="1440" data-height="800"><div id="set">${body}<div class="tap"></div></div></div>
<script>${readFileSync(join(HERE, 'kit.js'), 'utf8')}\n${script}\ntl.set({}, {}, ${SECONDS});</script></body></html>`,
  );
  const master = join(dir, 'master.mp4');
  run(['npx', '-y', HYPERFRAMES, 'render', '.', '-o', master, '--fps', '30', '--crf', '14', '--quiet'], dir);
  mkdirSync(OUT, { recursive: true });
  run(['ffmpeg', '-y', '-i', master, '-an', '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '27', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', join(OUT, `${slug}.mp4`)]);
  const first = join(dir, 'first.png');
  run(['ffmpeg', '-y', '-i', master, '-frames:v', '1', first]);
  await sharp(first).webp({ quality: 84 }).toFile(join(OUT, `${slug}.webp`));
  console.log(slug, `${Math.round(Bun.file(join(OUT, `${slug}.mp4`)).size / 1024)} KB`);
}

const asked = process.argv.slice(2);
const all = readdirSync(join(HERE, 'scenes')).map((f) => f.replace(/\.html$/, ''));
for (const slug of asked.length ? asked : all) await film(slug);
