// Stage 1b: map the laid-out graph onto the canvas through a radial lens, so the whole graph stays
// inside the canvas and nodes grow near the lens centre and shrink towards the rim, like M. C.
// Escher's "Circle Limit" prints.
//
// Points are mapped along the ray from the lens centre: a point's distance from the centre, as a
// fraction x of the distance B from the centre to the canvas edge in that direction, moves to
// f(x) * B. Because f(x) < 1 the rim is never crossed, and each node is scaled by how much the
// map stretches space where it sits: sqrt(radial stretch f'(x) * tangential stretch f(x)/x).
//
// - "focus" (desktop): a Sarkar-Brown fisheye, f(x) = (m x) / ((m - 1) x + 1) for x in 0..1. It
//   follows the mouse; the layout is fitted to the canvas, so the rim stays put while the area
//   under the pointer is magnified m times. With m below 1 the same map runs in reverse: space is
//   drawn in towards the centre, which pulls the graph towards a mouse approaching from outside.
//   Nodes grow by the inverse of the centre contraction, easing back to normal size at the far rim.
// - "scroll" (touch): f(x) = tanh(m x) for any x, around the canvas centre. The layout is bigger
//   than the canvas and is dragged underneath the lens; the whole plane squeezes into the canvas,
//   and nodes far from the centre shrink until they vanish, like the Apple Watch app grid.

export type LensMode = "focus" | "scroll";

export interface Lens {
  mode: LensMode;
  /** Canvas size in CSS pixels. */
  width: number;
  height: number;
  /** Space kept clear inside the canvas edge, in CSS pixels. */
  margin: number;
  /** Lens centre in CSS pixels. */
  cx: number;
  cy: number;
  /**
   * Magnification at the centre. At least 1 for "scroll"; "focus" also takes values down to 0.05,
   * which contract the graph towards the centre instead.
   */
  magnification: number;
}

export interface Projected {
  x: number;
  y: number;
  /** How much a node at this point is scaled. */
  scale: number;
}

/** Keeps a lens centre inside the canvas margin, where the map is defined. */
export function clampCentre(lens: Lens, x: number, y: number): [number, number] {
  const m = Math.min(lens.margin, lens.width / 2, lens.height / 2);
  return [Math.min(Math.max(x, m), lens.width - m), Math.min(Math.max(y, m), lens.height - m)];
}

/** Distance from the lens centre to the canvas margin along the unit direction (dx, dy). */
export function boundaryDistance(lens: Lens, dx: number, dy: number): number {
  const m = Math.min(lens.margin, lens.width / 2, lens.height / 2);
  let t = Infinity;
  if (dx > 1e-9) t = Math.min(t, (lens.width - m - lens.cx) / dx);
  else if (dx < -1e-9) t = Math.min(t, (lens.cx - m) / -dx);
  if (dy > 1e-9) t = Math.min(t, (lens.height - m - lens.cy) / dy);
  else if (dy < -1e-9) t = Math.min(t, (lens.cy - m) / -dy);
  return Math.max(t, 1e-6);
}

function magnificationOf(lens: Lens) {
  return Math.max(lens.mode === "focus" ? 0.05 : 1, lens.magnification);
}

/** Maps layout point (ux, uy), in canvas pixels, to the screen. Writes into and returns `out`. */
export function project(
  lens: Lens,
  ux: number,
  uy: number,
  out: Projected = { x: 0, y: 0, scale: 1 },
): Projected {
  const m = magnificationOf(lens);
  const dx = ux - lens.cx;
  const dy = uy - lens.cy;
  const r = Math.hypot(dx, dy);
  if (r < 1e-9) {
    out.x = lens.cx;
    out.y = lens.cy;
    out.scale = m < 1 ? 1 / m : m;
    return out;
  }
  const nx = dx / r;
  const ny = dy / r;
  const b = boundaryDistance(lens, nx, ny);
  let x = r / b;
  let f: number;
  let fPrime: number;
  if (lens.mode === "focus") {
    x = Math.min(x, 1);
    const denom = (m - 1) * x + 1;
    f = (m * x) / denom;
    fPrime = m / (denom * denom);
  } else {
    f = Math.tanh(m * x);
    fPrime = m * (1 - f * f);
  }
  out.x = lens.cx + nx * f * b;
  out.y = lens.cy + ny * f * b;
  // Contracting space gathers nodes around the pointer. Grow from 1/m at the centre to 1 at the
  // far rim, so the outside-pointer effect never shrinks nodes.
  out.scale = m < 1 ? Math.pow(m, x - 1) : Math.sqrt(fPrime * (f / x));
  return out;
}

/** Inverse of `project`: the layout point shown at screen point (sx, sy). */
export function unproject(lens: Lens, sx: number, sy: number): [number, number] {
  const m = magnificationOf(lens);
  const dx = sx - lens.cx;
  const dy = sy - lens.cy;
  const r = Math.hypot(dx, dy);
  if (r < 1e-9) return [lens.cx, lens.cy];
  const nx = dx / r;
  const ny = dy / r;
  const b = boundaryDistance(lens, nx, ny);
  let x: number;
  if (lens.mode === "focus") {
    const f = Math.min(r / b, 1);
    x = f / (m - (m - 1) * f);
  } else {
    const f = Math.min(r / b, 1 - 1e-9);
    x = Math.atanh(f) / m;
  }
  return [lens.cx + nx * x * b, lens.cy + ny * x * b];
}

/**
 * How much of a node is left once the lens has shrunk it to `lensScale` times its size in the plain
 * layout. Nodes are fully shown down to `hideScale`, fade out below it, and are gone at two thirds
 * of it. A `hideScale` of 0 never hides anything.
 */
export function visibility(lensScale: number, hideScale: number): number {
  if (!(hideScale > 0)) return 1;
  const lo = (2 / 3) * hideScale;
  const t = Math.min(1, Math.max(0, (lensScale - lo) / (hideScale - lo)));
  return t * t * (3 - 2 * t);
}

/** Distance from point (x, y) to the rectangle (left, top, right, bottom); 0 inside it. */
export function distanceOutside(
  x: number,
  y: number,
  left: number,
  top: number,
  right: number,
  bottom: number,
): number {
  const dx = Math.max(left - x, 0, x - right);
  const dy = Math.max(top - y, 0, y - bottom);
  return Math.hypot(dx, dy);
}

/**
 * How strongly the lens works for a pointer `distance` pixels outside the canvas: nothing at
 * `reach` pixels away, rising in a straight line to full strength at the canvas edge and inside.
 */
export function lensStrength(distance: number, reach: number): number {
  if (distance <= 0) return 1;
  if (!(reach > 0)) return 0;
  return Math.max(0, 1 - distance / reach);
}

/**
 * Opacity of a label `distance` pixels from the lens centre: full within `radius`, fading out to
 * nothing at 1.5 times `radius`. A `radius` of 0 shows every label.
 */
export function labelRange(distance: number, radius: number): number {
  if (!(radius > 0)) return 1;
  const t = Math.min(1, Math.max(0, (distance - radius) / (0.5 * radius)));
  return 1 - t * t * (3 - 2 * t);
}
