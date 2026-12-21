// Labels are rasterised once into a single texture atlas, so every label is one textured quad and
// all of them draw in one call. The text is white; the shader tints it with the theme colour.

import type { LabelRect } from "./scene";

export interface ShelfPacking {
  x: number[];
  y: number[];
  width: number;
  height: number;
}

/**
 * Packs boxes into rows ("shelves") no wider than `maxWidth`, tallest first so rows waste little
 * height. Returns each box's top-left corner in the input order, and the packed size.
 */
export function packShelves(widths: number[], heights: number[], maxWidth: number): ShelfPacking {
  const order = widths.map((_w, i) => i).sort((a, b) => (heights[b] ?? 0) - (heights[a] ?? 0));
  const x = new Array<number>(widths.length).fill(0);
  const y = new Array<number>(widths.length).fill(0);
  let cursorX = 0;
  let shelfY = 0;
  let shelfHeight = 0;
  let width = 0;
  for (const i of order) {
    const w = widths[i] ?? 0;
    const h = heights[i] ?? 0;
    if (cursorX > 0 && cursorX + w > maxWidth) {
      shelfY += shelfHeight;
      cursorX = 0;
      shelfHeight = 0;
    }
    x[i] = cursorX;
    y[i] = shelfY;
    cursorX += w;
    shelfHeight = Math.max(shelfHeight, h);
    width = Math.max(width, cursorX);
  }
  return { x, y, width, height: shelfY + shelfHeight };
}

export interface LabelAtlas {
  canvas: HTMLCanvasElement;
  /** One rect per input text, in the same order. */
  rects: LabelRect[];
  /** Atlas pixels per world unit at label scale 1. */
  scale: number;
}

// Empty space around each label so mipmapped sampling never bleeds in a neighbour.
const PAD = 4;

/**
 * Rasterises `texts` at `fontPx` CSS pixels into one canvas no bigger than `maxSize` square. Text is
 * drawn at device resolution times `maxScale` (the most a label is ever enlarged), up to 4x, so it
 * stays sharp when magnified, and at less when that would not fit.
 */
export function buildLabelAtlas(
  texts: string[],
  fontPx: number,
  family: string,
  dpr: number,
  maxSize: number,
  maxScale = 2,
): LabelAtlas {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable for graph labels");

  let scale = Math.min(4, Math.max(1, maxScale) * Math.max(dpr, 1));
  for (;;) {
    const px = fontPx * scale;
    ctx.font = `${px}px ${family}`;
    const metrics = ctx.measureText("Mg");
    const ascent = metrics.fontBoundingBoxAscent || px * 0.8;
    const descent = metrics.fontBoundingBoxDescent || px * 0.25;
    const textHeight = Math.ceil(ascent + descent);
    const textWidths = texts.map((t) => Math.ceil(ctx.measureText(t).width));
    const packing = packShelves(
      textWidths.map((w) => w + 2 * PAD),
      textWidths.map(() => textHeight + 2 * PAD),
      maxSize,
    );

    if ((packing.width > maxSize || packing.height > maxSize) && scale > 0.25) {
      scale *= 0.75;
      continue;
    }

    // Resizing a canvas resets its context state, so set the font again afterwards.
    canvas.width = Math.max(1, Math.min(maxSize, packing.width));
    canvas.height = Math.max(1, Math.min(maxSize, packing.height));
    ctx.font = `${px}px ${family}`;
    ctx.fillStyle = "#fff";
    ctx.textBaseline = "alphabetic";
    const rects: LabelRect[] = texts.map((text, i) => {
      const x = (packing.x[i] ?? 0) + PAD;
      const y = (packing.y[i] ?? 0) + PAD;
      const w = textWidths[i] ?? 0;
      ctx.fillText(text, x, y + ascent);
      return {
        u0: x / canvas.width,
        v0: y / canvas.height,
        u1: (x + w) / canvas.width,
        v1: (y + textHeight) / canvas.height,
        w: w / scale,
        h: textHeight / scale,
      };
    });
    return { canvas, rects, scale };
  }
}
