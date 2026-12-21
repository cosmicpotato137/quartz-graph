// Stage 1a: turn the content index into the graph model, and set up the physics that lays it out.

import { simplifySlug } from "@quartz-community/utils";
import { nodeRadius } from "./obsidian";

export interface ContentDetails {
  title?: string;
  links?: string[];
  tags?: string[];
}

export interface ExternalLink {
  url: string;
  text?: string;
}

/** A node as d3-force sees it: d3 fills in x, y, vx and vy, and fx/fy pin it while hovered or dragged. */
export interface GraphNode {
  id: string;
  text: string;
  tags: string[];
  external: boolean;
  tag: boolean;
  /** World-space radius at zoom 1, from the number of links. */
  radius: number;
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
  fx?: number | null;
  fy?: number | null;
}

export interface GraphLink {
  source: GraphNode;
  target: GraphNode;
}

export interface GraphModel {
  nodes: GraphNode[];
  links: GraphLink[];
  /** "source\ntarget" for every link, including ones outside the visible neighbourhood. */
  linkKeys: Set<string>;
}

export interface GraphModelInput {
  /** Content index keyed by simplified slug. */
  data: Map<string, ContentDetails>;
  /** External links per page, keyed by the page's slug. */
  externalLinks: Record<string, ExternalLink[] | undefined>;
  /** Simplified slug of the current page. */
  slug: string;
  /** Link depth around `slug` to include, or -1 for every node. */
  depth: number;
  showTags: boolean;
  removeTags: string[];
  nodeSize: number;
}

export function buildGraphModel(input: GraphModelInput): GraphModel {
  const { data, externalLinks, slug, depth, showTags, removeTags, nodeSize } = input;
  const links: { source: string; target: string }[] = [];
  const linkKeys = new Set<string>();
  const allTags: string[] = [];
  const validLinks = new Set(data.keys());

  function addLink(source: string, target: string) {
    const key = source + "\n" + target;
    if (source === target || linkKeys.has(key)) return;
    linkKeys.add(key);
    links.push({ source, target });
  }

  data.forEach((details, source) => {
    for (const out of details.links ?? []) {
      const dest = simplifySlug(out);
      if (validLinks.has(dest)) addLink(source, dest);
    }
    if (showTags) {
      for (const tag of details.tags ?? []) {
        if (removeTags.includes(tag)) continue;
        const tagSlug = simplifySlug("tags/" + tag);
        if (!allTags.includes(tagSlug)) allTags.push(tagSlug);
        addLink(source, tagSlug);
      }
    }
  });

  // External links are keyed by their URL, which can never clash with a slug.
  const externalTitles = new Map<string, string>();
  for (const key in externalLinks) {
    const source = simplifySlug(key);
    if (!validLinks.has(source)) continue;
    for (const ext of externalLinks[key] ?? []) {
      if (!ext || typeof ext.url !== "string") continue;
      if (!externalTitles.has(ext.url)) externalTitles.set(ext.url, ext.text || ext.url);
      addLink(source, ext.url);
    }
  }

  // Like Obsidian, node size reflects every link a note has, not just those in view.
  const weights = new Map<string, number>();
  for (const l of links) {
    weights.set(l.source, (weights.get(l.source) ?? 0) + 1);
    weights.set(l.target, (weights.get(l.target) ?? 0) + 1);
  }

  const neighbourhood = new Set<string>();
  if (depth >= 0) {
    let queue = [slug];
    const seen = new Set([slug]);
    for (let d = 0; d <= depth && queue.length > 0; d++) {
      const next: string[] = [];
      for (const cur of queue) {
        neighbourhood.add(cur);
        for (const l of links) {
          if (l.source === cur && !seen.has(l.target)) {
            seen.add(l.target);
            next.push(l.target);
          }
          if (l.target === cur && !seen.has(l.source)) {
            seen.add(l.source);
            next.push(l.source);
          }
        }
      }
      queue = next;
    }
  } else {
    validLinks.forEach((id) => neighbourhood.add(id));
    allTags.forEach((id) => neighbourhood.add(id));
    externalTitles.forEach((_text, url) => neighbourhood.add(url));
  }

  // Positions are left unset so d3 lays the nodes out in a spiral around the centre.
  const nodes: GraphNode[] = [];
  const nodeMap = new Map<string, GraphNode>();
  neighbourhood.forEach((id) => {
    const external = externalTitles.has(id);
    const tag = !external && id.startsWith("tags/");
    const text = external
      ? (externalTitles.get(id) ?? id)
      : tag
        ? "#" + id.substring(5)
        : data.get(id)?.title || id;
    const node: GraphNode = {
      id,
      text,
      tags: tag || external ? [] : (data.get(id)?.tags ?? []),
      external,
      tag,
      radius: nodeRadius(weights.get(id) ?? 0, nodeSize),
    };
    nodes.push(node);
    nodeMap.set(id, node);
  });

  const graphLinks: GraphLink[] = [];
  for (const l of links) {
    const source = nodeMap.get(l.source);
    const target = nodeMap.get(l.target);
    if (source && target) graphLinks.push({ source, target });
  }

  return { nodes, links: graphLinks, linkKeys };
}

export interface SimulationForces {
  centreStrength: number;
  chargeStrength: number;
  linkStrength: number;
  linkDistance: number;
}

/** Shortens a link's rest length around the pointer without bypassing the other physics forces. */
export function pulledLinkDistance(
  baseDistance: number,
  pull: number,
  sourceWeight: number,
  targetWeight: number,
): number {
  return baseDistance * (1 - pull * Math.max(sourceWeight, targetWeight));
}

/**
 * Pushes unrelated nodes away from the nearest node in the hovered neighbourhood. Using only the
 * nearest focus node keeps a high-degree hover from producing an unbounded pile-up of forces.
 */
export function repelFromFocus(
  nodes: GraphNode[],
  focusIds: Set<string>,
  strength: number,
  reach: number,
  alpha: number,
): void {
  if (focusIds.size === 0 || !(strength > 0) || !(reach > 0)) return;
  const focus = nodes.filter((node) => focusIds.has(node.id));
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i]!;
    if (focusIds.has(node.id)) continue;
    const x = node.x ?? 0;
    const y = node.y ?? 0;
    let nearest: GraphNode | undefined;
    let nearestDistance = Infinity;
    let dx = 0;
    let dy = 0;
    for (const f of focus) {
      const fx = x - (f.x ?? 0);
      const fy = y - (f.y ?? 0);
      const distance = Math.hypot(fx, fy);
      if (distance < nearestDistance) {
        nearest = f;
        nearestDistance = distance;
        dx = fx;
        dy = fy;
      }
    }
    if (!nearest || nearestDistance >= reach) continue;
    if (nearestDistance < 1e-6) {
      // Deterministically separate coincident nodes without introducing random movement.
      dx = Math.cos(i + 1);
      dy = Math.sin(i + 1);
      nearestDistance = 1;
    }
    const force = strength * alpha * (1 - Math.min(nearestDistance / reach, 1));
    node.vx = (node.vx ?? 0) + (dx / nearestDistance) * force;
    node.vy = (node.vy ?? 0) + (dy / nearestDistance) * force;
  }
}

/**
 * Same forces as Obsidian's graph worker: x/y pull towards the centre, many-body repulsion between
 * every node, link springs scaled from d3's degree-based default, and collision.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function createSimulation(d3: any, model: GraphModel, forces: SimulationForces) {
  const linkSpring = d3.forceLink(model.links).distance(forces.linkDistance);
  const defaultLinkStrength = linkSpring.strength();
  linkSpring.strength((l: GraphLink, i: number, all: GraphLink[]) => {
    return forces.linkStrength * defaultLinkStrength(l, i, all);
  });

  return d3
    .forceSimulation(model.nodes)
    .force("charge", d3.forceManyBody().strength(forces.chargeStrength).distanceMin(30))
    .force("x", d3.forceX(0).strength(forces.centreStrength))
    .force("y", d3.forceY(0).strength(forces.centreStrength))
    .force("link", linkSpring)
    .force("collide", d3.forceCollide((d: GraphNode) => Math.max(60, d.radius)).strength(0.5));
}
