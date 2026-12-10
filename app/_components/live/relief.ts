/*
 * Light and shade for a live ground's height field, so the engine carries the picture itself instead of a
 * photograph under it. Each grid point gets a brightness from its height and from a light low in the upper
 * left: the side of a ridge facing the light lifts, the far side sinks, the way the set's contour photograph
 * reads. The result is one pixel per grid point; drawn scaled up with smoothing it becomes a soft relief, at
 * the cost of the grid (about 9,000 points at 1440 x 900), not of the screen.
 *
 * Shared by the engines (relief on the canvas) and scripts/posters.ts (the same frame as a still file).
 */

export interface ReliefLook {
  /** Ink alpha where the ground is flat and at mid height. */
  base: number;
  /** How much height adds: the tops of hills are lighter. */
  height: number;
  /** How much the light adds or takes away on a slope. */
  light: number;
  /** Slope that counts as fully lit, in field units per px. */
  slope: number;
}

/* The light comes from the upper left, a little above the horizon. */
const LX = -0.62;
const LY = -0.78;

/**
 * Write the ink alpha (0 to 255) of every grid point into out[j * cols + i]. field holds heights of about
 * -1 to 1 on a grid of cell px.
 */
export function shadeField(field: Float32Array, cols: number, rows: number, cell: number, look: ReliefLook, out: Uint8ClampedArray) {
  const k = 1 / (2 * cell * look.slope);
  for (let j = 0; j < rows; j++) {
    const up = (j > 0 ? j - 1 : j) * cols;
    const down = (j < rows - 1 ? j + 1 : j) * cols;
    const row = j * cols;
    for (let i = 0; i < cols; i++) {
      const left = i > 0 ? i - 1 : i;
      const right = i < cols - 1 ? i + 1 : i;
      const gx = (field[row + right] - field[row + left]) * k;
      const gy = (field[down + i] - field[up + i]) * k;
      // A slope rising towards the light faces it.
      const lit = Math.max(-1, Math.min(1, -(gx * LX + gy * LY)));
      const a = look.base + look.height * field[row + i] + look.light * lit;
      out[row + i] = a <= 0 ? 0 : a >= 1 ? 255 : a * 255;
    }
  }
}

/** "rgb(243, 241, 235)" to its three channels. */
export function channels(color: string): [number, number, number] {
  const m = color.match(/[\d.]+/g);
  return m && m.length >= 3 ? [+m[0], +m[1], +m[2]] : [243, 241, 235];
}

/**
 * The relief on a 2D canvas: the alpha grid tinted with the ink, put on a small canvas, drawn over the
 * whole area with smoothing. Grid point (i, j) sits at (i * cell, j * cell).
 */
export function createReliefPainter() {
  const small = document.createElement('canvas');
  const sctx = small.getContext('2d');
  let image: ImageData | null = null;
  let alpha = new Uint8ClampedArray(0);

  return (ctx: CanvasRenderingContext2D, field: Float32Array, cols: number, rows: number, cell: number, look: ReliefLook, ink: [number, number, number]) => {
    if (!sctx) return;
    if (!image || image.width !== cols || image.height !== rows) {
      small.width = cols;
      small.height = rows;
      image = sctx.createImageData(cols, rows);
      alpha = new Uint8ClampedArray(cols * rows);
    }
    shadeField(field, cols, rows, cell, look, alpha);
    const px = image.data;
    for (let n = 0, p = 0; n < alpha.length; n++, p += 4) {
      px[p] = ink[0];
      px[p + 1] = ink[1];
      px[p + 2] = ink[2];
      px[p + 3] = alpha[n];
    }
    sctx.putImageData(image, 0, 0);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(small, -cell / 2, -cell / 2, cols * cell, rows * cell);
    ctx.restore();
  };
}
