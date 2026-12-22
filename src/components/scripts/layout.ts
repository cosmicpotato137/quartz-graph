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
 * The groups the physics runs in: while a node is hovered, its neighbourhood (`focusIds`, the
 * hovered node and its direct neighbours) and everything else; otherwise every node together.
 * Empty groups are dropped.
 */
export function focusGroups(nodes: GraphNode[], focusIds: Set<string>): GraphNode[][] {
  if (focusIds.size === 0) return [nodes];
  const focus: GraphNode[] = [];
  const rest: GraphNode[] = [];
  for (const node of nodes) (focusIds.has(node.id) ? focus : rest).push(node);
  return [focus, rest].filter((group) => group.length > 0);
}

/**
 * Spring strength for each link. Like d3's default, a link is weaker the more links its busier
 * end has (1 / the smaller degree), scaled by `linkStrength`. While a node is hovered, links
 * between its neighbourhood and the rest get no spring, and degrees count only the links that
 * still have one, so each group settles as if the other weren't there.
 */
export function groupedLinkStrengths(
  links: GraphLink[],
  focusIds: Set<string>,
  linkStrength: number,
): number[] {
  const active = links.map(
    (l) => focusIds.size === 0 || focusIds.has(l.source.id) === focusIds.has(l.target.id),
  );
  const degree = new Map<string, number>();
  links.forEach((l, i) => {
    if (!active[i]) return;
    degree.set(l.source.id, (degree.get(l.source.id) ?? 0) + 1);
    degree.set(l.target.id, (degree.get(l.target.id) ?? 0) + 1);
  });
  return links.map((l, i) =>
    active[i]
      ? linkStrength / Math.min(degree.get(l.source.id) ?? 1, degree.get(l.target.id) ?? 1)
      : 0,
  );
}

/** A d3 force: called each tick, and handed the simulation's nodes when it is added. */
interface Force {
  (alpha: number): void;
  initialize?: (nodes: GraphNode[], random: () => number) => void;
}

/** A pairwise d3 force that only acts between nodes in the same group. */
export interface PartitionedForce extends Force {
  setGroups(groups: GraphNode[][] | null): void;
}

/**
 * Runs a separate copy of a pairwise force (repulsion, collision) inside each group, so nodes in
 * different groups never act on each other. With no groups set, one copy covers every node.
 */
export function partitionedForce(make: () => Force): PartitionedForce {
  let all: GraphNode[] = [];
  let groups: GraphNode[][] | null = null;
  let random: () => number = Math.random;
  let parts: Force[] = [];

  function rebuild() {
    parts = (groups ?? [all])
      .filter((group) => group.length > 0)
      .map((group) => {
        const part = make();
        part.initialize?.(group, random);
        return part;
      });
  }

  const force = ((alpha: number) => {
    for (const part of parts) part(alpha);
  }) as PartitionedForce;
  force.initialize = (nodes, rand) => {
    all = nodes;
    if (rand) random = rand;
    rebuild();
  };
  force.setGroups = (next) => {
    groups = next;
    rebuild();
  };
  return force;
}

/** The pull towards the centre, which follows the mouse for the hovered group. */
export interface CentreForce extends Force {
  /**
   * While `focusIds` has any nodes, pull them towards `centre` instead of the origin. An empty
   * set, or no centre, pulls every node towards the origin again.
   */
  setFocus(focusIds: Set<string>, centre: [number, number] | null): void;
}

/**
 * Pulls each node towards its target, the same way as d3's forceX and forceY together: the
 * hovered group towards the point under the mouse, everything else towards the origin. Each node
 * is pulled on its own, so the two groups still don't act on each other.
 */
export function centreForce(strength: number): CentreForce {
  let nodes: GraphNode[] = [];
  let focusIds = new Set<string>();
  let centre: [number, number] | null = null;

  const force = ((alpha: number) => {
    const k = strength * alpha;
    for (const node of nodes) {
      const target = centre !== null && focusIds.has(node.id) ? centre : null;
      node.vx = (node.vx ?? 0) + ((target ? target[0] : 0) - (node.x ?? 0)) * k;
      node.vy = (node.vy ?? 0) + ((target ? target[1] : 0) - (node.y ?? 0)) * k;
    }
  }) as CentreForce;
  force.initialize = (all) => {
    nodes = all;
  };
  force.setFocus = (ids, point) => {
    focusIds = ids;
    centre =
      ids.size > 0 && point && Number.isFinite(point[0]) && Number.isFinite(point[1])
        ? point
        : null;
  };
  return force;
}

/**
 * Same forces as Obsidian's graph worker: x/y pull towards the centre, many-body repulsion between
 * every node, link springs scaled from d3's degree-based default, and collision.
 *
 * `simulation.isolate(focusIds)` splits the physics while a node is hovered: repulsion, collision
 * and link springs then act only within the hovered neighbourhood and only within the rest, never
 * between the two. An empty set joins everything back together.
 *
 * `simulation.focusCentre(point)` moves the centre the hovered neighbourhood is pulled towards
 * (the mouse, in world coordinates); the rest is still pulled towards the origin. The hovered
 * node itself is pinned by the caller (fx/fy), so these forces never move it: it only pushes and
 * pulls its neighbours, which settle around it.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function createSimulation(d3: any, model: GraphModel, forces: SimulationForces) {
  let strengths = groupedLinkStrengths(model.links, new Set(), forces.linkStrength);
  const linkSpring = d3
    .forceLink(model.links)
    .distance(forces.linkDistance)
    .strength((_link: GraphLink, i: number) => strengths[i]);
  const charge = partitionedForce(() =>
    d3.forceManyBody().strength(forces.chargeStrength).distanceMin(30),
  );
  const centre = centreForce(forces.centreStrength);
  let focus = new Set<string>();
  const collide = partitionedForce(() =>
    d3.forceCollide((d: GraphNode) => Math.max(60, d.radius)).strength(0.5),
  );

  const simulation = d3
    .forceSimulation(model.nodes)
    .force("charge", charge)
    .force("centre", centre)
    .force("link", linkSpring)
    .force("collide", collide);

  simulation.isolate = (focusIds: Set<string>) => {
    focus = new Set(focusIds);
    // Until the first focusCentre call, the hovered group stays pulled towards the origin.
    centre.setFocus(focus, null);
    const groups = focusIds.size > 0 ? focusGroups(model.nodes, focusIds) : null;
    charge.setGroups(groups);
    collide.setGroups(groups);
    strengths = groupedLinkStrengths(model.links, focusIds, forces.linkStrength);
    // d3 caches link strengths when they're set, so hand it the new ones.
    linkSpring.strength((_link: GraphLink, i: number) => strengths[i]);
  };
  simulation.focusCentre = (point: [number, number] | null) => {
    centre.setFocus(focus, point);
  };
  return simulation;
}
