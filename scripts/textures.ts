/* Grades the photographic textures (assets/textures/*.jpg) the way the Instagram set does: grayscale,
   an exposure and contrast per texture, a blur, a vignette. Writes a dark plate and a light "paper" plate
   per texture to public/textures as AVIF and WebP. Grain is not baked in: it is a CSS layer, and noise in
   the file would cost more than the picture. Run: bun run textures */
import sharp from 'sharp';
import { mkdir, stat } from 'node:fs/promises';

const SRC = 'assets/textures';
const OUT = 'public/textures';
const W = 1600;
const H = 1000;

/* Contours, dunes and silk are not graded here: their pictures come from their live engines
   (scripts/posters.ts), so the still and the live ground are the same drawing. */

/* Exposure in stops, from the Instagram compositions, a little lower where text runs over fine lines;
   blur is a Gaussian sigma at 1600 wide. */
const GRADE: Record<string, { exposure: number; blur: number; position?: string }> = {
  smoke: { exposure: 0, blur: 3 },
  ink: { exposure: -0.54, blur: 4 },
  'clouds-moon': { exposure: -0.7, blur: 2, position: 'north' },
  water: { exposure: -0.9, blur: 6 },
  metal: { exposure: -1.1, blur: 2 },
};
const CONTRAST = 1.18;

const vignette = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><radialGradient id="v" cx="50%" cy="50%" r="72%">` +
    `<stop offset="50%" stop-color="#fff"/><stop offset="100%" stop-color="#3a3a3a"/></radialGradient></defs>` +
    `<rect width="100%" height="100%" fill="url(#v)"/></svg>`,
);

async function grade(name: string, exposure: number, blur: number, position = 'centre'): Promise<Buffer> {
  const gain = 2 ** exposure * CONTRAST;
  const graded = await sharp(`${SRC}/${name}.jpg`)
    .grayscale()
    .resize(W, H, { fit: 'cover', position })
    .linear(gain, 128 * (1 - CONTRAST))
    .blur(blur)
    .toBuffer();
  return sharp(graded).composite([{ input: vignette, blend: 'multiply' }]).grayscale().toBuffer();
}

/* The paper plate: the same picture as a faint print on #f3f1eb, so the light theme keeps the composition. */
function paper(dark: Buffer) {
  const k = -0.2;
  return sharp(dark).toColourspace('srgb').linear([k, k, k], [243, 241, 235]);
}

async function write(img: sharp.Sharp, base: string) {
  await img.clone().avif({ quality: 50, effort: 6 }).toFile(`${base}.avif`);
  await img.clone().webp({ quality: 58, effort: 6 }).toFile(`${base}.webp`);
  const [a, w] = await Promise.all([stat(`${base}.avif`), stat(`${base}.webp`)]);
  console.log(base, `avif ${(a.size / 1024).toFixed(1)}KB`, `webp ${(w.size / 1024).toFixed(1)}KB`);
}

await mkdir(OUT, { recursive: true });
for (const [name, { exposure, blur, position }] of Object.entries(GRADE)) {
  const dark = await grade(name, exposure, blur, position);
  await write(sharp(dark), `${OUT}/${name}`);
  await write(paper(dark), `${OUT}/${name}-paper`);
}
