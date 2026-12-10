/* Renders the posters of the live grounds from the engines themselves: the first frame each engine draws,
   relief and lines, so the still picture (phone, reduced motion, data saving, before the engine has drawn)
   and the live one look the same. Writes public/textures/<name>.avif|webp and <name>-paper.avif|webp at
   1600 x 1000, replacing the graded photographs for these textures. Run: bun run posters */
import sharp from 'sharp';
import { shadeField, type ReliefLook } from '../app/_components/live/relief';
import { CELL as TOPO_CELL, LINES as TOPO_LINES, RELIEF as TOPO_RELIEF, createNoise as topoNoise, terrainHeight, traceContours } from '../app/_components/live/topo';
import { FLOW_CELL, FLOW_RELIEF, createAir, traceStill, windHeight, BUCKETS } from '../app/_components/live/flow-field';

const W = 1600;
const H = 1000;
const OUT = 'public/textures';
const THEMES = [
  { suffix: '', ground: '#080a0c', ink: [243, 241, 235] as const },
  { suffix: '-paper', ground: '#f3f1eb', ink: [8, 10, 12] as const },
];

/** Collects moveTo/lineTo calls as SVG path data, standing in for a Path2D. */
function recorder() {
  const parts: string[] = [];
  const r2 = (n: number) => Math.round(n * 10) / 10;
  return {
    moveTo: (x: number, y: number) => parts.push(`M${r2(x)} ${r2(y)}`),
    lineTo: (x: number, y: number) => parts.push(`L${r2(x)} ${r2(y)}`),
    d: () => parts.join(''),
  };
}

/** The relief of a height field as a full-size RGBA layer in the ink colour. */
async function relief(field: Float32Array, cols: number, rows: number, cell: number, look: ReliefLook, ink: readonly number[]) {
  const alpha = new Uint8ClampedArray(cols * rows);
  shadeField(field, cols, rows, cell, look, alpha);
  const px = Buffer.alloc(cols * rows * 4);
  for (let n = 0; n < alpha.length; n++) px.set([ink[0], ink[1], ink[2], alpha[n]], n * 4);
  // Grid point (i, j) sits at (i * cell, j * cell): scale the grid by cell and shift by half a cell.
  const big = await sharp(px, { raw: { width: cols, height: rows, channels: 4 } })
    .resize(cols * cell, rows * cell, { kernel: 'cubic' })
    .extract({ left: Math.round(cell / 2), top: Math.round(cell / 2), width: W, height: H })
    .png()
    .toBuffer();
  return big;
}

function svg(body: string) {
  return Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${body}</svg>`);
}

async function write(name: string, ground: string, layers: Buffer[]) {
  const img = sharp({ create: { width: W, height: H, channels: 3, background: ground } }).composite(layers.map((input) => ({ input })));
  const flat = await img.png().toBuffer();
  await sharp(flat).avif({ quality: 52, effort: 6 }).toFile(`${OUT}/${name}.avif`);
  await sharp(flat).webp({ quality: 70, effort: 6 }).toFile(`${OUT}/${name}.webp`);
  console.log(`${OUT}/${name}`);
}

/* Contours: the topo engine at time 0 with the settings live-ground.tsx gives it. */
async function contours() {
  const noise = topoNoise(26);
  const cols = Math.ceil(W / TOPO_CELL) + 2;
  const rows = Math.ceil(H / TOPO_CELL) + 2;
  const field = new Float32Array(cols * rows);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) field[j * cols + i] = terrainHeight(noise, i * TOPO_CELL, j * TOPO_CELL, 0);
  const minor = recorder();
  const major = recorder();
  traceContours(field, cols, rows, 0.07, minor as unknown as Path2D, major as unknown as Path2D, null);
  for (const t of THEMES) {
    const ink = `rgb(${t.ink.join(',')})`;
    const lines = svg(
      `<g fill="none" stroke="${ink}" stroke-linecap="round"><path d="${minor.d()}" stroke-opacity="${TOPO_LINES.minor.alpha}" stroke-width="${TOPO_LINES.minor.width}"/><path d="${major.d()}" stroke-opacity="${TOPO_LINES.major.alpha}" stroke-width="${TOPO_LINES.major.width}"/></g>`,
    );
    await write(`contours${t.suffix}`, t.ground, [await relief(field, cols, rows, TOPO_CELL, TOPO_RELIEF, t.ink), lines]);
  }
}

/* Dunes and silk: the flow engine's relief and its still streamlines, with a fixed seed so the file is
   the same on every run. */
async function flow(name: string, density: number, strength: number) {
  const air = createAir(1);
  const cols = Math.ceil(W / FLOW_CELL) + 2;
  const rows = Math.ceil(H / FLOW_CELL) + 2;
  const field = new Float32Array(cols * rows);
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) field[j * cols + i] = windHeight(air, i * FLOW_CELL, j * FLOW_CELL);
  let state = 7;
  const random = () => ((state = (state * 1_664_525 + 1_013_904_223) >>> 0) / 4_294_967_296);
  const paths = BUCKETS.map(() => recorder());
  traceStill(air, { width: W, height: H }, Math.round(340 * density), paths as unknown as Path2D[], random);
  for (const t of THEMES) {
    const ink = `rgb(${t.ink.join(',')})`;
    const lines = svg(`<g fill="none" stroke="${ink}" stroke-width="1.2" opacity="${strength}">${paths.map((p, b) => `<path d="${p.d()}" stroke-opacity="${BUCKETS[b]}"/>`).join('')}</g>`);
    await write(`${name}${t.suffix}`, t.ground, [await relief(field, cols, rows, FLOW_CELL, FLOW_RELIEF, t.ink), lines]);
  }
}

await contours();
await flow('dunes', 0.8, 0.8);
await flow('silk', 0.6, 0.75);
