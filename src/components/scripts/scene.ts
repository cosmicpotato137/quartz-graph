// Stage 1b: each frame, turn node positions and the view into flat instance buffers, one per
// render pass. Everything here is plain data, so the WebGL renderer only uploads and draws.

import { mixRgb, type RGB } from "./color";
import { nodeScale, textAlpha } from "./obsidian";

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

// Record layouts, which the renderer's vertex attributes mirror.
/** type, p0 (2), p1 (2), radii (2), colour at p0 (3), colour at p1 (3), link tone (3). */
export const FIELD_STRIDE = 16;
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

/** Where a label sits in the text atlas, and its size in world units at label scale 1. */
export interface LabelRect {
  u0: number;
  v0: number;
  u1: number;
  v1: number;
  w: number;
  h: number;
}

export interface PositionedNode {
  id: string;
  x?: number;
  y?: number;
  radius: number;
}

export interface RenderNode {
  sim: PositionedNode;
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

export interface View {
  /** d3-zoom transform: screen = world * k + (x, y), in CSS pixels. */
  k: number;
  x: number;
  y: number;
}

export interface Scene {
  view: View;
  membrane: { blend: number; edgeWidth: number; glow: number } | null;
  /** Half the width of plain lines, in world units. */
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

export interface SceneInput {
  nodes: RenderNode[];
  links: RenderLink[];
  hoveredId: string | null;
  view: View;
  options: SceneOptions;
  palette: ScenePalette;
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

/** The node under world point (wx, wy) at zoom `k`, or null. Nodes get a few pixels of slack. */
export function hitTest<T extends PositionedNode>(
  nodes: T[],
  wx: number,
  wy: number,
  k: number,
): T | null {
  const scaleK = nodeScale(k);
  let closest: T | null = null;
  let closestDist = Infinity;
  for (const n of nodes) {
    const dist = Math.hypot(wx - (n.x ?? 0), wy - (n.y ?? 0));
    if (dist < n.radius * scaleK + 4 / k && dist < closestDist) {
      closest = n;
      closestDist = dist;
    }
  }
  return closest;
}

function put3(d: Float32Array, o: number, c: RGB) {
  d[o] = c[0];
  d[o + 1] = c[1];
  d[o + 2] = c[2];
}

export function buildScene(input: SceneInput, scene: Scene = createScene()): Scene {
  const { nodes, links, hoveredId, view, options: opts, palette } = input;
  const k = view.k;
  const scaleK = nodeScale(k);
  const hovering = hoveredId !== null;

  scene.view.k = k;
  scene.view.x = view.x;
  scene.view.y = view.y;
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
      // Scaled like the nodes, so the blobs keep their shape relative to them at any zoom.
      blend: 5 * opts.organicBlend * scaleK,
      // Half the plain line width, so links look as thick on screen as they would as lines.
      edgeWidth: Math.max(opts.linkThickness, 0.5) / (2 * k),
      glow: opts.organicGlow,
    };
    scene.lineHalfWidth = 0;

    for (const n of nodes) {
      const o = scene.field.alloc();
      const d = scene.field.data;
      const x = n.sim.x ?? 0;
      const y = n.sim.y ?? 0;
      const r = n.sim.radius * scaleK;
      const c = shade(n);
      d[o] = 0;
      d[o + 1] = x;
      d[o + 2] = y;
      d[o + 3] = x;
      d[o + 4] = y;
      d[o + 5] = r;
      d[o + 6] = r;
      put3(d, o + 7, c);
      put3(d, o + 10, c);
      put3(d, o + 13, c);
    }
    for (const link of links) {
      if (!link.drawLine) continue;
      const s = link.source;
      const t = link.target;
      let tone = link.active ? palette.gray : palette.lightgray;
      if (hovering && !link.active) tone = mixRgb(tone, palette.light, 0.8);
      const o = scene.field.alloc();
      const d = scene.field.data;
      d[o] = 1;
      d[o + 1] = s.sim.x ?? 0;
      d[o + 2] = s.sim.y ?? 0;
      d[o + 3] = t.sim.x ?? 0;
      d[o + 4] = t.sim.y ?? 0;
      // Where a link flares into its nodes.
      d[o + 5] = s.sim.radius * scaleK * 0.55;
      d[o + 6] = t.sim.radius * scaleK * 0.55;
      put3(d, o + 7, shade(s));
      put3(d, o + 10, shade(t));
      put3(d, o + 13, tone);
    }
  } else {
    scene.membrane = null;
    // Dividing by the zoom keeps lines the same width on screen at any zoom level.
    scene.lineHalfWidth = opts.linkThickness / (2 * k);
    if (opts.linkThickness > 0) {
      // Two passes so highlighted links are drawn on top.
      for (let pass = 0; pass < 2; pass++) {
        const highlighted = pass === 1;
        const color = highlighted ? palette.gray : palette.lightgray;
        const alpha = hovering && !highlighted ? 0.2 : 1;
        for (const link of links) {
          if (link.active !== highlighted || !link.drawLine) continue;
          const o = scene.lines.alloc();
          const d = scene.lines.data;
          d[o] = link.source.sim.x ?? 0;
          d[o + 1] = link.source.sim.y ?? 0;
          d[o + 2] = link.target.sim.x ?? 0;
          d[o + 3] = link.target.sim.y ?? 0;
          put3(d, o + 4, color);
          d[o + 7] = alpha;
        }
      }
    }
  }

  if (opts.arrows) {
    const lineWidth = opts.linkThickness / k;
    const size = (2 * Math.sqrt(opts.linkThickness)) / k;
    for (let pass = 0; pass < 2; pass++) {
      const highlighted = pass === 1;
      const alpha = hovering && !highlighted ? 0.2 : 1;
      for (const link of links) {
        if (link.active !== highlighted) continue;
        const s = link.source.sim;
        const t = link.target.sim;
        const dx = (t.x ?? 0) - (s.x ?? 0);
        const dy = (t.y ?? 0) - (s.y ?? 0);
        const dist = Math.hypot(dx, dy);
        if (!(dist > lineWidth)) continue;
        // Obsidian's arrowhead, with its tip on the target's edge.
        const ux = dx / dist;
        const uy = dy / dist;
        const tipOffset = t.radius * scaleK + 1 / k;
        const o = scene.arrows.alloc();
        const d = scene.arrows.data;
        d[o] = (t.x ?? 0) - ux * tipOffset;
        d[o + 1] = (t.y ?? 0) - uy * tipOffset;
        d[o + 2] = ux;
        d[o + 3] = uy;
        d[o + 4] = size;
        put3(d, o + 5, palette.gray);
        d[o + 8] = alpha;
      }
    }
  }

  for (const n of nodes) {
    const r = n.sim.radius * scaleK;
    const o = scene.nodes.alloc();
    const d = scene.nodes.data;
    d[o] = n.sim.x ?? 0;
    d[o + 1] = n.sim.y ?? 0;
    d[o + 2] = r;
    d[o + 3] = n.shape;
    put3(d, o + 4, n.fill);
    put3(d, o + 7, n.stroke);
    d[o + 10] = r * n.strokeFactor;
    d[o + 11] = nodeDimmed(n) ? 0.2 : 1;
  }

  const labelAlpha = textAlpha(k, opts.textFadeThreshold);
  let hoveredNode: RenderNode | null = null;
  for (const n of nodes) {
    if (n.sim.id === hoveredId) {
      hoveredNode = n;
      continue;
    }
    const alpha = labelAlpha * (nodeDimmed(n) ? 0.2 : 1);
    if (alpha > 0.001) pushLabel(scene, n, scaleK, scaleK, alpha);
  }
  // The hovered label goes last, on top, and stays readable however far the graph is zoomed out.
  if (hoveredNode) pushLabel(scene, hoveredNode, scaleK, Math.max(scaleK, 1 / k), 1);

  return scene;
}

function pushLabel(scene: Scene, n: RenderNode, scaleK: number, scale: number, alpha: number) {
  const rect = n.label;
  if (!rect || rect.w <= 0) return;
  const w = rect.w * scale;
  const h = rect.h * scale;
  const o = scene.labels.alloc();
  const d = scene.labels.data;
  // Centred under the node.
  d[o] = (n.sim.x ?? 0) - w / 2;
  d[o + 1] = (n.sim.y ?? 0) + (n.sim.radius + 5) * scaleK;
  d[o + 2] = w;
  d[o + 3] = h;
  d[o + 4] = rect.u0;
  d[o + 5] = rect.v0;
  d[o + 6] = rect.u1;
  d[o + 7] = rect.v1;
  d[o + 8] = alpha;
}
