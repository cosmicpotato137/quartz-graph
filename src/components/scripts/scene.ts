// Stage 1c: each frame, turn the lens-projected nodes into flat instance buffers, one per render
// pass. Everything here is plain data in screen pixels, so the WebGL renderer only uploads and
// draws. Effect sizes (membrane smoothing, glow, link width, arrows) are fixed in pixels, so they
// look the same wherever the lens makes nodes bigger or smaller.

import { mixRgb, type RGB } from "./color";
import { labelRange, project, visibility, type Lens } from "./lens";
import { textAlpha } from "./obsidian";

/** A growable Float32Array of fixed-size instance records. */
export class InstanceBuffer {
  data: Float32Array;
  count = 0;

  constructor(
    readonly stride: number,
    initialCapacity = 64,
  ) {
    this.data = new Float32Array(stride * initialCapacity);
  }

  reset() {
    this.count = 0;
  }

  /** Reserves one record and returns its offset. Read `data` after calling: it may be replaced. */
  alloc(): number {
    const offset = this.count * this.stride;
    if (offset + this.stride > this.data.length) {
      const grown = new Float32Array(this.data.length * 2);
      grown.set(this.data);
      this.data = grown;
    }
    this.count++;
    return offset;
  }

  view(): Float32Array {
    return this.data.subarray(0, this.count * this.stride);
  }
}

// Record layouts, which the renderer's vertex attributes mirror. All positions are CSS pixels.
/** type, p0 (2), p1 (2), radii (2), colour at p0 (3), colour at p1 (3), link tone (3), visibility at p0 and p1 (2). */
export const FIELD_STRIDE = 18;
/** p0 (2), p1 (2), rgba (4). */
export const LINE_STRIDE = 8;
/** tip (2), unit direction (2), size, rgba (4). */
export const ARROW_STRIDE = 9;
/** centre (2), radius, shape, fill (3), stroke (3), stroke width, alpha. */
export const NODE_STRIDE = 12;
/** top-left (2), size (2), uv rect (4), alpha. */
export const LABEL_STRIDE = 9;

export const SHAPE_DISC = 0;
export const SHAPE_DIAMOND = 1;

/** Anything this faint or fainter is left out of the frame. */
const HIDDEN = 0.001;

/** Membrane smoothing distance at organicBlend 1, in CSS pixels. */
export const BASE_BLEND_PX = 5;

/** Where a label sits in the text atlas, and its size in CSS pixels at scale 1. */
export interface LabelRect {
  u0: number;
  v0: number;
  u1: number;
  v1: number;
  w: number;
  h: number;
}

/** A laid-out node: world position from the physics, and its radius at scale 1. */
export interface PositionedNode {
  id: string;
  x?: number;
  y?: number;
  /** Set while the node is pinned, e.g. held by the pointer. */
  fx?: number | null;
  radius: number;
}

/** Where the lens put a node this frame. */
export interface ScreenPosition {
  x: number;
  y: number;
  /** Lens scale at the node: its radius and label are multiplied by this. */
  scale: number;
  /** 1 when fully shown, falling to 0 as the node shrinks away near the rim. */
  visibility: number;
  /** Label opacity from the node's distance to the lens centre: 1 nearby, 0 out of range. */
  labelRange: number;
}

export interface RenderNode {
  sim: PositionedNode;
  screen: ScreenPosition;
  shape: number;
  fill: RGB;
  stroke: RGB;
  /** Stroke width as a fraction of the radius; 0 for a solid node. */
  strokeFactor: number;
  /** The node's colour in the organic membrane. */
  color: RGB;
  label: LabelRect | null;
  /** True for the hovered node and its neighbours. */
  active: boolean;
  /** Display-only offset from the physics position, in world units (see `pullNeighbours`). */
  shift?: { x: number; y: number };
}

export interface RenderLink {
  source: RenderNode;
  target: RenderNode;
  /** False for the second link of a pair that point at each other; it only gets an arrow. */
  drawLine: boolean;
  active: boolean;
}

export interface SceneOptions {
  /** Draw links as the organic membrane rather than lines. */
  organic: boolean;
  organicBlend: number;
  organicGlow: number;
  linkThickness: number;
  arrows: boolean;
  textFadeThreshold: number;
  focusOnHover: boolean;
}

export interface ScenePalette {
  gray: RGB;
  lightgray: RGB;
  light: RGB;
  dark: RGB;
}

/** Maps world coordinates into the layout space the lens works in: u = world * k + (x, y). */
export interface Fit {
  k: number;
  x: number;
  y: number;
}

export interface Scene {
  /** Screen transform the renderer applies; identity, since the scene is already in pixels. */
  view: { k: number; x: number; y: number };
  membrane: { blend: number; edgeWidth: number; glow: number } | null;
  /** Half the width of plain lines, in CSS pixels. */
  lineHalfWidth: number;
  labelColor: RGB;
  field: InstanceBuffer;
  lines: InstanceBuffer;
  arrows: InstanceBuffer;
  nodes: InstanceBuffer;
  labels: InstanceBuffer;
}

export function createScene(): Scene {
  return {
    view: { k: 1, x: 0, y: 0 },
    membrane: null,
    lineHalfWidth: 0,
    labelColor: [0, 0, 0],
    field: new InstanceBuffer(FIELD_STRIDE),
    lines: new InstanceBuffer(LINE_STRIDE),
    arrows: new InstanceBuffer(ARROW_STRIDE),
    nodes: new InstanceBuffer(NODE_STRIDE),
    labels: new InstanceBuffer(LABEL_STRIDE),
  };
}

/**
 * How big nodes are drawn for a layout scaled by `k` to fit the canvas. Like Obsidian, nodes shrink
 * more slowly than the layout, so a big graph squeezed into a small canvas stays readable without
 * its nodes piling on top of one another.
 */
export function layoutNodeScale(k: number): number {
  return Math.sqrt(Math.min(k, 2));
}

/** How the lens hides nodes and labels; see `visibility` and `labelRange` in lens.ts. */
export interface LensEffect {
  /** Nodes shrunk below this fraction of their plain size fade out. 0 never hides them. */
  hideScale: number;
  /** Labels fade out beyond this many pixels from the lens centre. 0 shows them all. */
  labelRadius: number;
  /** 0..1: how much the label range applies (it follows the lens strength). */
  labelStrength: number;
}

export const NO_LENS_EFFECT: LensEffect = { hideScale: 0, labelRadius: 0, labelStrength: 0 };

/** Runs every node through the fit and the lens, filling in its `screen` position. */
export function projectNodes(
  nodes: RenderNode[],
  fit: Fit,
  lens: Lens,
  effect: LensEffect = NO_LENS_EFFECT,
) {
  const base = layoutNodeScale(fit.k);
  for (const n of nodes) {
    const s = n.screen;
    const wx = (n.sim.x ?? 0) + (n.shift?.x ?? 0);
    const wy = (n.sim.y ?? 0) + (n.shift?.y ?? 0);
    project(lens, wx * fit.k + fit.x, wy * fit.k + fit.y, s);
    s.visibility = visibility(s.scale, effect.hideScale);
    s.scale *= base;
    const range = labelRange(Math.hypot(s.x - lens.cx, s.y - lens.cy), effect.labelRadius);
    s.labelRange = 1 + (range - 1) * effect.labelStrength;
  }
}

/**
 * Labels grow with their node up to its plain size, then more slowly (with the square root), so
 * text under a strong lens stays readable instead of filling the canvas.
 */
export function labelScale(scale: number): number {
  return scale <= 1 ? scale : Math.sqrt(scale);
}

/**
 * How strongly each node near screen point (x, y) pulls its links in: 1 with the point on the
 * node, easing smoothly down to 0 at `radius` pixels beyond its edge. Reads `screen`, so project
 * the nodes first. Returns `out`, holding only the nodes that pull.
 */
export function pullWeights(
  nodes: RenderNode[],
  x: number,
  y: number,
  radius: number,
  out: Map<RenderNode, number> = new Map(),
): Map<RenderNode, number> {
  out.clear();
  if (!(radius > 0)) return out;
  for (const n of nodes) {
    if (n.screen.visibility <= HIDDEN) continue;
    const gap = Math.hypot(n.screen.x - x, n.screen.y - y) - n.sim.radius * n.screen.scale;
    const t = Math.max(0, gap) / radius;
    if (t >= 1) continue;
    out.set(n, 1 - t * t * (3 - 2 * t));
  }
  return out;
}

// However many pulling nodes a neighbour has, it moves at most this fraction of the way.
const MAX_PULL = 0.9;

/**
 * Draws pulling nodes' neighbours in towards them, for display only: a neighbour moves `amount`
 * times the pulling node's weight of the way there, and a neighbour of several pulling nodes moves
 * towards all of them, at most `MAX_PULL` of the way in total. A neighbour that pulls too is held
 * back by its own weight, so the node under the lens stays put while the ones around it gather.
 * Pinned nodes stay put. Overwrites `shift` on every node; with no weights or `amount` 0 that
 * clears it.
 */
export function pullNeighbours(
  nodes: RenderNode[],
  neighbours: Map<RenderNode, RenderNode[]>,
  weights: Map<RenderNode, number>,
  amount: number,
) {
  for (const n of nodes) {
    if (n.shift) {
      n.shift.x = 0;
      n.shift.y = 0;
    } else {
      n.shift = { x: 0, y: 0 };
    }
  }
  if (!(amount > 0) || weights.size === 0) return;
  const totals = new Map<RenderNode, number>();
  for (const [focus, weight] of weights) {
    const t = amount * weight;
    if (!(t > 0)) continue;
    for (const nb of neighbours.get(focus) ?? []) {
      if (nb === focus || nb.sim.fx != null || !nb.shift) continue;
      const tn = t * (1 - (weights.get(nb) ?? 0));
      if (!(tn > 0)) continue;
      nb.shift.x += tn * ((focus.sim.x ?? 0) - (nb.sim.x ?? 0));
      nb.shift.y += tn * ((focus.sim.y ?? 0) - (nb.sim.y ?? 0));
      totals.set(nb, (totals.get(nb) ?? 0) + tn);
    }
  }
  for (const [nb, total] of totals) {
    if (total > MAX_PULL && nb.shift) {
      nb.shift.x *= MAX_PULL / total;
      nb.shift.y *= MAX_PULL / total;
    }
  }
}

/** Marks the hovered node, its links and its neighbours as active. */
export function applyHover(nodes: RenderNode[], links: RenderLink[], hoveredId: string | null) {
  const neighbours = new Set<string>();
  for (const link of links) {
    link.active =
      hoveredId !== null && (link.source.sim.id === hoveredId || link.target.sim.id === hoveredId);
    if (link.active) {
      neighbours.add(link.source.sim.id);
      neighbours.add(link.target.sim.id);
    }
  }
  if (hoveredId !== null) neighbours.add(hoveredId);
  for (const node of nodes) node.active = neighbours.has(node.sim.id);
}

/** The visible node under screen point (sx, sy), or null. Nodes get a few pixels of slack. */
export function hitTest(nodes: RenderNode[], sx: number, sy: number): RenderNode | null {
  let closest: RenderNode | null = null;
  let closestDist = Infinity;
  for (const n of nodes) {
    if (n.screen.visibility < 0.5) continue;
    const dist = Math.hypot(sx - n.screen.x, sy - n.screen.y);
    if (dist < n.sim.radius * n.screen.scale + 4 && dist < closestDist) {
      closest = n;
      closestDist = dist;
    }
  }
  return closest;
}

export interface SceneInput {
  nodes: RenderNode[];
  links: RenderLink[];
  hoveredId: string | null;
  options: SceneOptions;
  palette: ScenePalette;
  /** When set, labels are kept this far inside a canvas of this size rather than cut off. */
  bounds?: { width: number; height: number; padding: number };
}

function put3(d: Float32Array, o: number, c: RGB) {
  d[o] = c[0];
  d[o + 1] = c[1];
  d[o + 2] = c[2];
}

export function buildScene(input: SceneInput, scene: Scene = createScene()): Scene {
  const { nodes, links, hoveredId, options: opts, palette } = input;
  const hovering = hoveredId !== null;
  const radiusOf = (n: RenderNode) => n.sim.radius * n.screen.scale;

  scene.labelColor = palette.dark;
  scene.field.reset();
  scene.lines.reset();
  scene.arrows.reset();
  scene.nodes.reset();
  scene.labels.reset();

  const nodeDimmed = (n: RenderNode) => hovering && opts.focusOnHover && !n.active;

  if (opts.organic) {
    // Nodes and links merge into one membrane, so hover dimming is baked into its colours.
    const shade = (n: RenderNode) =>
      nodeDimmed(n) ? mixRgb(n.color, palette.light, 0.8) : n.color;
    scene.membrane = {
      blend: BASE_BLEND_PX * opts.organicBlend,
      edgeWidth: Math.max(opts.linkThickness, 0.5) / 2,
      glow: opts.organicGlow,
    };
    scene.lineHalfWidth = 0;

    for (const n of nodes) {
      const v = n.screen.visibility;
      if (v <= HIDDEN) continue;
      const o = scene.field.alloc();
      const d = scene.field.data;
      const r = radiusOf(n);
      const c = shade(n);
      d[o] = 0;
      d[o + 1] = n.screen.x;
      d[o + 2] = n.screen.y;
      d[o + 3] = n.screen.x;
      d[o + 4] = n.screen.y;
      d[o + 5] = r;
      d[o + 6] = r;
      put3(d, o + 7, c);
      put3(d, o + 10, c);
      put3(d, o + 13, c);
      d[o + 16] = v;
      d[o + 17] = v;
    }
    for (const link of links) {
      if (!link.drawLine) continue;
      const s = link.source;
      const t = link.target;
      if (s.screen.visibility <= HIDDEN && t.screen.visibility <= HIDDEN) continue;
      let tone = link.active ? palette.gray : palette.lightgray;
      if (hovering && !link.active) tone = mixRgb(tone, palette.light, 0.8);
      const o = scene.field.alloc();
      const d = scene.field.data;
      d[o] = 1;
      d[o + 1] = s.screen.x;
      d[o + 2] = s.screen.y;
      d[o + 3] = t.screen.x;
      d[o + 4] = t.screen.y;
      // Where a link flares into its nodes.
      d[o + 5] = radiusOf(s) * 0.55;
      d[o + 6] = radiusOf(t) * 0.55;
      put3(d, o + 7, shade(s));
      put3(d, o + 10, shade(t));
      put3(d, o + 13, tone);
      // A link fades out along its length towards a node that is shrinking away.
      d[o + 16] = s.screen.visibility;
      d[o + 17] = t.screen.visibility;
    }
  } else {
    scene.membrane = null;
    scene.lineHalfWidth = opts.linkThickness / 2;
    if (opts.linkThickness > 0) {
      // Two passes so highlighted links are drawn on top.
      for (let pass = 0; pass < 2; pass++) {
        const highlighted = pass === 1;
        const color = highlighted ? palette.gray : palette.lightgray;
        const alpha = hovering && !highlighted ? 0.2 : 1;
        for (const link of links) {
          if (link.active !== highlighted || !link.drawLine) continue;
          const v = Math.min(link.source.screen.visibility, link.target.screen.visibility);
          if (v <= HIDDEN) continue;
          const o = scene.lines.alloc();
          const d = scene.lines.data;
          d[o] = link.source.screen.x;
          d[o + 1] = link.source.screen.y;
          d[o + 2] = link.target.screen.x;
          d[o + 3] = link.target.screen.y;
          put3(d, o + 4, color);
          d[o + 7] = alpha * v;
        }
      }
    }
  }

  if (opts.arrows) {
    const size = 2 * Math.sqrt(opts.linkThickness);
    for (let pass = 0; pass < 2; pass++) {
      const highlighted = pass === 1;
      const alpha = hovering && !highlighted ? 0.2 : 1;
      for (const link of links) {
        if (link.active !== highlighted) continue;
        const s = link.source.screen;
        const t = link.target.screen;
        const v = Math.min(s.visibility, t.visibility);
        if (v <= HIDDEN) continue;
        const dx = t.x - s.x;
        const dy = t.y - s.y;
        const dist = Math.hypot(dx, dy);
        const tipOffset = radiusOf(link.target) + 1;
        if (!(dist > tipOffset + 4 * size)) continue;
        // Obsidian's arrowhead, with its tip on the target's edge.
        const ux = dx / dist;
        const uy = dy / dist;
        const o = scene.arrows.alloc();
        const d = scene.arrows.data;
        d[o] = t.x - ux * tipOffset;
        d[o + 1] = t.y - uy * tipOffset;
        d[o + 2] = ux;
        d[o + 3] = uy;
        d[o + 4] = size;
        put3(d, o + 5, palette.gray);
        d[o + 8] = alpha * v;
      }
    }
  }

  for (const n of nodes) {
    const v = n.screen.visibility;
    if (v <= HIDDEN) continue;
    const r = radiusOf(n);
    const o = scene.nodes.alloc();
    const d = scene.nodes.data;
    d[o] = n.screen.x;
    d[o + 1] = n.screen.y;
    d[o + 2] = r;
    d[o + 3] = n.shape;
    put3(d, o + 4, n.fill);
    put3(d, o + 7, n.stroke);
    d[o + 10] = r * n.strokeFactor;
    d[o + 11] = (nodeDimmed(n) ? 0.2 : 1) * v;
  }

  let hoveredNode: RenderNode | null = null;
  for (const n of nodes) {
    if (n.sim.id === hoveredId) {
      hoveredNode = n;
      continue;
    }
    // Labels fade in as the lens makes their node bigger, and out away from the lens centre.
    const alpha =
      textAlpha(n.screen.scale, opts.textFadeThreshold) *
      (nodeDimmed(n) ? 0.2 : 1) *
      n.screen.visibility *
      n.screen.labelRange;
    if (alpha > HIDDEN) pushLabel(scene, n, labelScale(n.screen.scale), alpha, input.bounds);
  }
  // The hovered label goes last, on top, and is always readable.
  if (hoveredNode && hoveredNode.screen.visibility > HIDDEN) {
    const scale = Math.max(labelScale(hoveredNode.screen.scale), 1);
    pushLabel(scene, hoveredNode, scale, 1, input.bounds);
  }

  return scene;
}

function pushLabel(
  scene: Scene,
  n: RenderNode,
  scale: number,
  alpha: number,
  bounds: SceneInput["bounds"],
) {
  const rect = n.label;
  if (!rect || rect.w <= 0) return;
  const w = rect.w * scale;
  const h = rect.h * scale;
  const r = n.sim.radius * n.screen.scale;
  // Centred under the node.
  let x = n.screen.x - w / 2;
  let y = n.screen.y + r + 5 * scale;
  if (bounds) {
    // Slide labels back inside the canvas, and put them above a node near the bottom edge.
    const pad = bounds.padding;
    x = Math.min(Math.max(x, pad), Math.max(pad, bounds.width - pad - w));
    if (y + h > bounds.height - pad) y = n.screen.y - r - 5 * scale - h;
    y = Math.max(y, pad);
  }
  const o = scene.labels.alloc();
  const d = scene.labels.data;
  d[o] = x;
  d[o + 1] = y;
  d[o + 2] = w;
  d[o + 3] = h;
  d[o + 4] = rect.u0;
  d[o + 5] = rect.v0;
  d[o + 6] = rect.u1;
  d[o + 7] = rect.v1;
  d[o + 8] = alpha;
}
