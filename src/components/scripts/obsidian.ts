// Mirrors how Obsidian's graph view turns its "Display" and "Forces" settings into simulation
// and render values, so settings copied from `.obsidian/graph.json` behave the same here.

export interface GraphDisplayOptions {
  /** Draw arrowheads showing which way each link points. */
  arrows: boolean;
  /** Zoom level (as log2) at which labels are fully visible; they fade out over the octave below. Obsidian's slider runs from -3 to 3. */
  textFadeThreshold: number;
  /** Node size multiplier. Obsidian's slider runs from 0.1 to 5. */
  nodeSize: number;
  /** Link thickness multiplier. Obsidian's slider runs from 0.1 to 5. */
  linkThickness: number;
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

/** World-space radius of a node with `weight` links. */
export function nodeRadius(weight: number, nodeSize: number): number {
  return nodeSize * Math.max(8, Math.min(3 * Math.sqrt(weight + 1), 30));
}

/** Nodes and labels are scaled by this so they grow and shrink more slowly than the zoom. */
export function nodeScale(zoom: number): number {
  return Math.sqrt(1 / zoom);
}

export function textAlpha(zoom: number, textFadeThreshold: number): number {
  return clamp(Math.log2(zoom) + 1 - textFadeThreshold, 0, 1);
}
