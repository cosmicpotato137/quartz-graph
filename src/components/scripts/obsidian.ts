// Mirrors how Obsidian's graph view turns its "Display" and "Forces" settings into simulation
// and render values, so settings copied from `.obsidian/graph.json` behave the same here.

export interface GraphDisplayOptions {
  /** Draw arrowheads showing which way each link points. */
  arrows: boolean;
  /** Lens scale (as log2) at which labels are fully visible; they fade out over the octave below. Obsidian's slider runs from -3 to 3. */
  textFadeThreshold: number;
  /** Node size multiplier. Obsidian's slider runs from 0.1 to 5. */
  nodeSize: number;
  /** Link thickness multiplier. Obsidian's slider runs from 0.1 to 5. */
  linkThickness: number;
  /**
   * Draw nodes and links as one smooth signed-distance-field membrane, so links melt into the nodes
   * they join. Needs WebGL2; browsers without it get plain lines.
   */
  organic: boolean;
  /** How far apart shapes start melting together, as a multiple of the default. 0.2 to 4. */
  organicBlend: number;
  /** Opacity of the soft halo around the membrane, 0 to 1. */
  organicGlow: number;
  /**
   * How the graph is fitted into the canvas. `"focus"` magnifies the area under the mouse;
   * `"scroll"` keeps a lens at the centre and lets you drag the graph underneath it, with nodes
   * shrinking away towards the edges. `"auto"` uses `"scroll"` on touch screens and `"focus"`
   * otherwise.
   */
  lens: "auto" | "focus" | "scroll";
  /** How much bigger nodes are at the lens centre than in the plain layout. 1 to 16. */
  lensMagnification: number;
  /**
   * Focus lens: how far outside the graph, in pixels, the mouse starts to draw nodes towards
   * itself. The pull grows in a straight line from nothing at this distance to `lensPull` at the
   * graph's edge; once the mouse is inside, the lens magnifies instead. 0 turns the pull off.
   */
  lensReach: number;
  /**
   * Focus lens: how strongly nodes are drawn towards a mouse approaching from outside, 0 to 0.9.
   * Nodes nearest the mouse grow as space contracts. 0 leaves them still until the mouse enters.
   */
  lensPull: number;
  /**
   * How much a link near the lens shortens its rest length, as a fraction of its normal length,
   * 0 to 0.9. Hovering pins the node and amplifies this pull on its links, while unrelated nodes
   * are repelled. The force simulation balances everything against the other forces.
   */
  lensLinkPull: number;
  /**
   * How close, in pixels from a node's edge, the lens centre must come for the node to start
   * pulling its links in. The pull eases up from nothing at this distance to full on the node.
   */
  lensLinkPullRadius: number;
  /**
   * Gap in pixels between the canvas edge and the box nodes are confined to, so nodes and their
   * labels near the rim aren't cut off.
   */
  lensInset: number;
  /**
   * Nodes the lens shrinks below this fraction of their plain size fade out, and are gone at two
   * thirds of it. 0 to 1; 0 never hides nodes.
   */
  lensHideScale: number;
  /**
   * Labels are shown within this many pixels of the lens centre and fade out by 1.5 times that.
   * 0 shows every label.
   */
  lensLabelRadius: number;
  /** How gently the lens follows the mouse: 0 snaps to it, 0.95 drifts after it. */
  lensSmoothing: number;
}

export interface GraphForceOptions {
  /** Pulls every node towards the centre. Obsidian's slider runs from 0 to 1. */
  centreForce: number;
  /** Pushes all nodes and tags away from one another. Obsidian's slider runs from 0 to 20. */
  repelForce: number;
  /** Pulls linked nodes towards each other. Obsidian's slider runs from 0 to 1. */
  linkForce: number;
  /** Length links settle at when nothing else is pulling on them. Obsidian's slider runs from 30 to 500. */
  linkDistance: number;
}

export const defaultDisplayOptions: GraphDisplayOptions = {
  arrows: false,
  textFadeThreshold: 0,
  nodeSize: 1,
  linkThickness: 1,
  organic: true,
  organicBlend: 1,
  organicGlow: 0.25,
  lens: "auto",
  lensMagnification: 5,
  lensReach: 50,
  lensPull: 0.4,
  lensLinkPull: 0.5,
  lensLinkPullRadius: 100,
  lensInset: 24,
  lensHideScale: 0.9,
  lensLabelRadius: 160,
  lensSmoothing: 0.7,
};

export const defaultForceOptions: GraphForceOptions = {
  centreForce: 0.52,
  repelForce: 10,
  linkForce: 1,
  linkDistance: 250,
};

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Obsidian's centre and link force sliders are exponential: a position of 0..1 maps to a
 * strength of 0..1, with the default centre position of 0.52 giving roughly 0.1.
 */
export function sliderToStrength(position: number): number {
  const base = 0.01;
  return (Math.pow(base, 1 - clamp(position, 0, 1)) - base) / (1 - base);
}

/** Repel is cubed, so the default of 10 is a many-body strength of -1000. */
export function repelStrength(repelForce: number): number {
  return -Math.max(1, Math.pow(Math.max(0, repelForce), 3));
}

/**
 * World-space radius of a node with `weight` links. Unlike Obsidian, which keeps every node with
 * fewer than seven links the same size, this grows from the very first link, then levels off.
 */
export function nodeRadius(weight: number, nodeSize: number): number {
  return nodeSize * Math.min(6 + 3 * Math.sqrt(Math.max(0, weight)), 40);
}

/** Label opacity at a given scale: fully visible at 2^threshold, gone an octave below. */
export function textAlpha(scale: number, textFadeThreshold: number): number {
  return clamp(Math.log2(scale) + 1 - textFadeThreshold, 0, 1);
}
