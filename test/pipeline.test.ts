import { describe, expect, it } from "vitest";
import { mixRgb, parseRgb, type RGB } from "../src/components/scripts/color";
import { packShelves } from "../src/components/scripts/labels";
import {
  buildGraphModel,
  centreForce,
  focusGroups,
  groupedLinkStrengths,
  partitionedForce,
  pulledLinkDistance,
  type ContentDetails,
  type GraphLink,
  type GraphNode,
} from "../src/components/scripts/layout";
import {
  clampCentre,
  distanceOutside,
  labelRange,
  lensStrength,
  project,
  unproject,
  visibility,
  type Lens,
} from "../src/components/scripts/lens";
import {
  ARROW_STRIDE,
  BASE_BLEND_PX,
  FIELD_STRIDE,
  InstanceBuffer,
  LABEL_STRIDE,
  LINE_STRIDE,
  NODE_STRIDE,
  SHAPE_DISC,
  applyHover,
  buildScene,
  hitTest,
  labelScale,
  layoutNodeScale,
  projectNodes,
  pullWeights,
  type RenderLink,
  type RenderNode,
  type SceneInput,
  type SceneOptions,
} from "../src/components/scripts/scene";

const black: RGB = [0, 0, 0];
const white: RGB = [1, 1, 1];
const red: RGB = [1, 0, 0];
const blue: RGB = [0, 0, 1];
const palette = {
  gray: [0.4, 0.4, 0.4] as RGB,
  lightgray: [0.8, 0.8, 0.8] as RGB,
  light: white,
  dark: black,
};

function content(entries: Record<string, ContentDetails>) {
  return new Map(Object.entries(entries));
}

describe("colours", () => {
  it("parses computed CSS colours", () => {
    expect(parseRgb("rgb(255, 0, 51)")).toEqual([1, 0, 0.2]);
    expect(parseRgb("rgba(0, 255, 0, 0.5)")).toEqual([0, 1, 0]);
    expect(parseRgb("rgb(255 255 255)")).toEqual([1, 1, 1]);
    expect(parseRgb("#f00")).toEqual([1, 0, 0]);
    expect(parseRgb("#336699")).toEqual([0.2, 0.4, 0.6]);
    expect(parseRgb("not a colour", blue)).toEqual(blue);
  });

  it("mixes colours linearly", () => {
    expect(mixRgb(black, [1, 0.5, 1], 0.5)).toEqual([0.5, 0.25, 0.5]);
  });
});

describe("buildGraphModel", () => {
  const data = content({
    a: { title: "A", links: ["b", "c", "missing"], tags: ["t"] },
    b: { title: "B", links: ["a"] },
    c: { title: "C", links: ["d"] },
    d: { title: "D" },
  });

  it("keeps the whole graph at depth -1, with tags and external links", () => {
    const model = buildGraphModel({
      data,
      externalLinks: { d: [{ url: "https://example.com", text: "Example" }] },
      slug: "a",
      depth: -1,
      showTags: true,
      removeTags: [],
      nodeSize: 1,
    });
    const ids = model.nodes.map((n) => n.id).sort();
    expect(ids).toEqual(["a", "b", "c", "d", "https://example.com", "tags/t"]);
    const tag = model.nodes.find((n) => n.id === "tags/t")!;
    expect(tag.tag).toBe(true);
    expect(tag.text).toBe("#t");
    const ext = model.nodes.find((n) => n.external)!;
    expect(ext.text).toBe("Example");
    // a -> b, b -> a, a -> c, a -> tag, c -> d, d -> external
    expect(model.links).toHaveLength(6);
    expect(model.linkKeys.has("b\na")).toBe(true);
  });

  it("limits nodes to the link depth around the current page", () => {
    const model = buildGraphModel({
      data,
      externalLinks: {},
      slug: "b",
      depth: 1,
      showTags: false,
      removeTags: [],
      nodeSize: 1,
    });
    expect(model.nodes.map((n) => n.id).sort()).toEqual(["a", "b"]);
    expect(model.links).toHaveLength(2);
  });

  it("sizes nodes by every link they have, including ones out of view", () => {
    const model = buildGraphModel({
      data,
      externalLinks: {},
      slug: "b",
      depth: 1,
      showTags: true,
      removeTags: [],
      nodeSize: 1,
    });
    const a = model.nodes.find((n) => n.id === "a")!;
    const b = model.nodes.find((n) => n.id === "b")!;
    expect(a.radius).toBeGreaterThan(b.radius);
  });

  it("leaves out tag nodes and their links, and resizes nodes, when tags are hidden", () => {
    const input = {
      data,
      externalLinks: {},
      slug: "a",
      depth: -1,
      removeTags: [],
      nodeSize: 1,
    };
    const withTags = buildGraphModel({ ...input, showTags: true });
    const withoutTags = buildGraphModel({ ...input, showTags: false });
    expect(withoutTags.nodes.some((n) => n.tag)).toBe(false);
    expect(withoutTags.nodes.map((n) => n.id).sort()).toEqual(["a", "b", "c", "d"]);
    expect(withoutTags.links).toHaveLength(withTags.links.length - 1);
    expect(withoutTags.linkKeys.has("a\ntags/t")).toBe(false);
    const radius = (model: typeof withTags) => model.nodes.find((n) => n.id === "a")!.radius;
    expect(radius(withoutTags)).toBeLessThan(radius(withTags));
  });
});

function renderNode(id: string, x: number, y: number, color: RGB, radius = 10): RenderNode {
  return {
    sim: { id, x, y, radius },
    // Already projected: tests place nodes directly in screen pixels at scale 1.
    screen: { x, y, scale: 1, visibility: 1, labelRange: 1 },
    shape: SHAPE_DISC,
    fill: color,
    stroke: color,
    strokeFactor: 0,
    color,
    label: { u0: 0, v0: 0, u1: 0.5, v1: 0.1, w: 40, h: 12 },
    active: false,
  };
}

function setup(options: Partial<SceneOptions> = {}): SceneInput {
  const a = renderNode("a", 0, 0, red);
  const b = renderNode("b", 100, 0, blue, 20);
  const c = renderNode("c", 0, 100, red);
  const links: RenderLink[] = [
    { source: a, target: b, drawLine: true, active: false },
    { source: b, target: a, drawLine: false, active: false },
    { source: b, target: c, drawLine: true, active: false },
  ];
  return {
    nodes: [a, b, c],
    links,
    hoveredId: null,
    options: {
      organic: true,
      organicBlend: 1,
      organicGlow: 0.25,
      linkThickness: 1,
      arrows: false,
      textFadeThreshold: 0,
      focusOnHover: true,
      ...options,
    },
    palette,
  };
}

describe("buildScene", () => {
  it("puts nodes and drawn links into the membrane field when organic", () => {
    const scene = buildScene(setup());
    expect(scene.membrane).not.toBeNull();
    expect(scene.field.count).toBe(3 + 2);
    expect(scene.lines.count).toBe(0);
    expect(scene.nodes.count).toBe(3);
    expect(scene.labels.count).toBe(3);

    const f = scene.field.data;
    // First edge record starts after the three nodes: a -> b, coloured by its end nodes.
    const o = 3 * FIELD_STRIDE;
    expect(f[o]).toBe(1);
    expect(Array.from(f.subarray(o + 1, o + 5))).toEqual([0, 0, 100, 0]);
    expect(Array.from(f.subarray(o + 7, o + 10))).toEqual(red);
    expect(Array.from(f.subarray(o + 10, o + 13))).toEqual(blue);
    expect(Array.from(f.subarray(o + 13, o + 16))).toEqual(palette.lightgray.map(Math.fround));
    expect(Array.from(f.subarray(o + 16, o + 18))).toEqual([1, 1]);
  });

  it("keeps effect sizes fixed in pixels however big the lens makes nodes", () => {
    const small = setup();
    const big = setup();
    for (const n of big.nodes) n.screen.scale = 3;
    const a = buildScene(small);
    const b = buildScene(big);
    expect(b.membrane).toEqual(a.membrane);
    expect(a.membrane!.blend).toBe(BASE_BLEND_PX);
    // Nodes themselves do grow.
    expect(b.nodes.data[2]).toBe(3 * a.nodes.data[2]!);
  });

  it("draws plain lines, highlighted ones last, when not organic", () => {
    const input = setup({ organic: false });
    applyHover(input.nodes, input.links, "c");
    input.hoveredId = "c";
    const scene = buildScene(input);
    expect(scene.membrane).toBeNull();
    expect(scene.field.count).toBe(0);
    expect(scene.lines.count).toBe(2);
    const l = scene.lines.data;
    // a -> b is dimmed and first; b -> c is highlighted and last.
    expect(l[7]).toBeCloseTo(0.2);
    expect(Array.from(l.subarray(LINE_STRIDE, LINE_STRIDE + 4))).toEqual([100, 0, 0, 100]);
    expect(l[LINE_STRIDE + 7]).toBe(1);
    expect(scene.lineHalfWidth).toBe(0.5);
  });

  it("adds an arrow per link, tipped on the target's edge", () => {
    const scene = buildScene(setup({ arrows: true }));
    expect(scene.arrows.count).toBe(3);
    const d = scene.arrows.data;
    // a -> b: tip is b's radius (plus a pixel) short of b's centre, pointing along +x.
    expect(d[0]).toBeCloseTo(100 - 20 - 1);
    expect(d[1]).toBeCloseTo(0);
    expect(d[2]).toBeCloseTo(1);
    expect(d[3]).toBeCloseTo(0);
    expect(scene.arrows.count * ARROW_STRIDE).toBeLessThanOrEqual(d.length);
  });

  it("dims unrelated nodes and labels only the hovered node and its links", () => {
    const input = setup();
    applyHover(input.nodes, input.links, "a");
    input.hoveredId = "a";
    const scene = buildScene(input);
    const n = scene.nodes.data;
    // a and its neighbour b stay opaque; c is dimmed.
    expect(
      [n[11], n[NODE_STRIDE + 11], n[2 * NODE_STRIDE + 11]].map((v) => +v!.toFixed(2)),
    ).toEqual([1, 1, 0.2]);
    // Only b and a have labels, with the hovered label drawn last at full opacity.
    expect(scene.labels.count).toBe(2);
    expect(scene.labels.data[LABEL_STRIDE + 8]).toBe(1);
    const lastLabel = (scene.labels.count - 1) * LABEL_STRIDE;
    expect(scene.labels.data[lastLabel + 8]).toBe(1);
    // Centred under a.
    expect(scene.labels.data[lastLabel]).toBeCloseTo(-20);
  });

  it("always shows connected labels at full opacity, even when lens and node fading would hide them", () => {
    const input = setup({ focusOnHover: false, textFadeThreshold: 3 });
    for (const n of input.nodes) {
      n.screen.scale = 0.1;
      n.screen.visibility = 0;
      n.screen.labelRange = 0;
    }
    applyHover(input.nodes, input.links, "a");
    input.hoveredId = "a";
    const scene = buildScene(input);
    expect(scene.labels.count).toBe(2);
    expect(Array.from(scene.labels.view()).filter((_v, i) => i % LABEL_STRIDE === 8)).toEqual([
      1, 1,
    ]);
    // Connected labels remain at a readable size as well as fully opaque.
    expect(scene.labels.data[3]).toBe(12);
  });

  it("fades labels on shrunken nodes and drops nodes that have vanished", () => {
    const input = setup();
    input.nodes[0]!.screen.scale = 0.4;
    input.nodes[2]!.screen.visibility = 0;
    const scene = buildScene(input);
    // c is gone from every pass; a keeps its node but loses its label.
    expect(scene.nodes.count).toBe(2);
    expect(scene.labels.count).toBe(1);
    // Nodes a and b, and the a -> b link; b -> c fades out along its length.
    expect(scene.field.count).toBe(2 + 2);
    const last = 3 * FIELD_STRIDE;
    expect(Array.from(scene.field.data.subarray(last + 16, last + 18))).toEqual([1, 0]);
  });

  it("reuses the scene's buffers between frames", () => {
    const input = setup();
    const scene = buildScene(input);
    const field = scene.field;
    buildScene(input, scene);
    expect(scene.field).toBe(field);
    expect(scene.field.count).toBe(5);
  });
});

describe("hover and hit testing", () => {
  it("marks the hovered node, its links and its neighbours active", () => {
    const { nodes, links } = setup();
    applyHover(nodes, links, "b");
    expect(nodes.map((n) => n.active)).toEqual([true, true, true]);
    applyHover(nodes, links, "c");
    expect(nodes.map((n) => n.active)).toEqual([false, true, true]);
    expect(links.map((l) => l.active)).toEqual([false, false, true]);
    applyHover(nodes, links, null);
    expect(nodes.some((n) => n.active)).toBe(false);
  });

  it("finds the closest visible node on screen, with a few pixels of slack", () => {
    const a = renderNode("a", 0, 0, red);
    const b = renderNode("b", 15, 0, red);
    expect(hitTest([a, b], 2, 0)?.sim.id).toBe("a");
    expect(hitTest([a, b], 12, 0)?.sim.id).toBe("b");
    expect(hitTest([a, b], 0, 13)?.sim.id).toBe("a");
    expect(hitTest([a, b], 0, 15)).toBeNull();
    // Bigger on screen means a bigger target.
    a.screen.scale = 2;
    expect(hitTest([a, b], 0, 23)?.sim.id).toBe("a");
    // Vanishing nodes can't be hit.
    a.screen.visibility = 0.2;
    expect(hitTest([a, b], 0, 0)).toBeNull();
  });
});

describe("lens", () => {
  const W = 400;
  const H = 300;
  const lens = (mode: Lens["mode"], cx = W / 2, cy = H / 2): Lens => ({
    mode,
    width: W,
    height: H,
    margin: 10,
    cx,
    cy,
    magnification: 2.5,
  });

  for (const mode of ["focus", "scroll"] as const) {
    it(`${mode}: keeps every point inside the canvas and round-trips`, () => {
      const l = lens(mode, 120, 90);
      const far = mode === "focus" ? 1 : 50;
      for (let i = 0; i < 400; i++) {
        const ux = 10 + ((i * 37) % 380) * far;
        const uy = 10 + ((i * 53) % 280) * far;
        const p = project(l, ux, uy);
        expect(p.x).toBeGreaterThanOrEqual(10 - 1e-6);
        expect(p.x).toBeLessThanOrEqual(W - 10 + 1e-6);
        expect(p.y).toBeGreaterThanOrEqual(10 - 1e-6);
        expect(p.y).toBeLessThanOrEqual(H - 10 + 1e-6);
      }
      // Inverting is only needed under the pointer, inside the canvas. Far out in scroll mode,
      // tanh rounds to 1 and positions can't be recovered (nor do they need to be).
      for (let i = 0; i < 400; i++) {
        const ux = 10 + ((i * 37) % 380);
        const uy = 10 + ((i * 53) % 280);
        const p = project(l, ux, uy);
        const [bx, by] = unproject(l, p.x, p.y);
        expect(bx).toBeCloseTo(ux, 3);
        expect(by).toBeCloseTo(uy, 3);
      }
    });

    it(`${mode}: magnifies the centre and shrinks towards the rim`, () => {
      const l = lens(mode);
      expect(project(l, W / 2, H / 2).scale).toBeCloseTo(2.5);
      let previous = Infinity;
      for (let x = W / 2 + 1; x < W - 10; x += 10) {
        const s = project(l, x, H / 2).scale;
        expect(s).toBeLessThan(previous);
        previous = s;
      }
    });
  }

  it("focus: leaves the canvas rim where it is", () => {
    const l = lens("focus", 100, 100);
    const p = project(l, W - 10, 50);
    expect(p.x).toBeCloseTo(W - 10);
    expect(project(l, 100, 100)).toEqual({ x: 100, y: 100, scale: 2.5 });
  });

  it("scroll: shrinks far-away nodes until they vanish", () => {
    const l = lens("scroll");
    const far = project(l, W / 2 + 2000, H / 2);
    expect(far.scale).toBeLessThan(0.01);
    expect(visibility(far.scale, 0.75)).toBe(0);
    expect(visibility(project(l, W / 2, H / 2).scale, 0.75)).toBe(1);
  });

  it("focus: hides nodes the lens squeezes against the rim, and only once it is strong", () => {
    const strong = { ...lens("focus"), magnification: 5 };
    // Rim scale is 1 / sqrt(m): 0.45 at m = 5, under two thirds of 0.75.
    expect(visibility(project(strong, W - 10, H / 2).scale, 0.75)).toBe(0);
    expect(visibility(project(strong, W / 2 + 20, H / 2).scale, 0.75)).toBe(1);
    const off = { ...strong, magnification: 1 };
    expect(visibility(project(off, W - 10, H / 2).scale, 0.75)).toBe(1);
    expect(visibility(0.01, 0)).toBe(1);
  });

  it("focus: below 1, draws everything towards the centre and grows nodes nearest the mouse", () => {
    const l = { ...lens("focus", 10, H / 2), magnification: 0.6 };
    const scales: number[] = [];
    for (const ux of [60, 150, 300]) {
      const p = project(l, ux, H / 2);
      expect(p.x).toBeLessThan(ux);
      expect(p.x).toBeGreaterThan(10);
      expect(p.scale).toBeGreaterThan(1);
      scales.push(p.scale);
      const [bx] = unproject(l, p.x, p.y);
      expect(bx).toBeCloseTo(ux, 6);
    }
    expect(scales[0]!).toBeGreaterThan(scales[1]!);
    expect(scales[1]!).toBeGreaterThan(scales[2]!);
    expect(project(l, 10, H / 2).scale).toBeCloseTo(1 / 0.6);
    // The rim stays where it is, with no growth at the opposite edge.
    expect(project(l, W - 10, H / 2).x).toBeCloseTo(W - 10);
    expect(project(l, W - 10, H / 2).scale).toBeCloseTo(1);
  });

  it("works the focus lens from `reach` pixels outside the canvas, linearly", () => {
    expect(distanceOutside(50, 50, 0, 0, 100, 100)).toBe(0);
    expect(distanceOutside(130, 140, 0, 0, 100, 100)).toBe(50);
    expect(lensStrength(0, 50)).toBe(1);
    expect(lensStrength(10, 50)).toBeCloseTo(0.8);
    expect(lensStrength(25, 50)).toBeCloseTo(0.5);
    expect(lensStrength(50, 50)).toBe(0);
    expect(lensStrength(80, 50)).toBe(0);
    expect(lensStrength(1, 0)).toBe(0);
  });

  it("fades labels out away from the lens centre", () => {
    expect(labelRange(100, 160)).toBe(1);
    expect(labelRange(200, 160)).toBeGreaterThan(0);
    expect(labelRange(200, 160)).toBeLessThan(1);
    expect(labelRange(240, 160)).toBe(0);
    expect(labelRange(1e6, 0)).toBe(1);
  });

  it("keeps a moving focus inside the margin", () => {
    expect(clampCentre(lens("focus"), -5, 500)).toEqual([10, H - 10]);
  });

  it("projects nodes through the fit and the lens", () => {
    const n = renderNode("a", 5, -5, red);
    projectNodes([n], { k: 1, x: W / 2 - 5, y: H / 2 + 5 }, lens("focus"));
    expect(n.screen).toEqual({ x: W / 2, y: H / 2, scale: 2.5, visibility: 1, labelRange: 1 });
  });

  it("limits labels to a range around the lens centre as the lens strengthens", () => {
    const near = renderNode("near", W / 2 + 20, H / 2, red);
    const far = renderNode("far", W - 20, H / 2, red);
    const fit = { k: 1, x: 0, y: 0 };
    const effect = { hideScale: 0, labelRadius: 50, labelStrength: 1 };
    projectNodes([near, far], fit, lens("focus"), effect);
    expect(near.screen.labelRange).toBe(1);
    expect(far.screen.labelRange).toBe(0);
    projectNodes([near, far], fit, lens("focus"), { ...effect, labelStrength: 0.25 });
    expect(far.screen.labelRange).toBeCloseTo(0.75);
  });

  it("draws nodes smaller when a big layout is squeezed to fit, but not as much smaller", () => {
    const n = renderNode("a", 50, -50, red);
    projectNodes([n], { k: 0.25, x: W / 2 - 12.5, y: H / 2 + 12.5 }, lens("focus"));
    expect(n.screen.x).toBeCloseTo(W / 2);
    expect(n.screen.scale).toBeCloseTo(2.5 * 0.5);
    expect(layoutNodeScale(100)).toBeCloseTo(Math.SQRT2);
  });
});

describe("link pull", () => {
  it("grows smoothly as the lens nears a node, and is gone past the radius", () => {
    const n = renderNode("n", 0, 0, red); // radius 10 on screen
    const at = (x: number) => pullWeights([n], x, 0, 100).get(n.sim.id) ?? 0;
    expect(at(0)).toBe(1);
    expect(at(10)).toBe(1); // on its edge
    expect(at(60)).toBeCloseTo(0.5);
    expect(at(110)).toBe(0);
    let previous = 1;
    for (let x = 10; x <= 110; x += 5) {
      expect(at(x)).toBeLessThanOrEqual(previous);
      previous = at(x);
    }
    expect(pullWeights([n], 0, 0, 0).size).toBe(0);
  });

  it("shortens physical rest lengths when either endpoint is near the lens", () => {
    expect(pulledLinkDistance(250, 0, 1, 0)).toBe(250);
    expect(pulledLinkDistance(250, 0.5, 1, 0)).toBe(125);
    expect(pulledLinkDistance(250, 0.5, 0, 1)).toBe(125);
    expect(pulledLinkDistance(250, 0.5, 0.5, 0)).toBe(187.5);
    expect(pulledLinkDistance(250, 0.9, 1, 0)).toBeCloseTo(25);
    expect(pulledLinkDistance(250, 0.5, 0, 0)).toBe(250);
  });

  it("grows linked nodes as their shorter physical links bring them closer to the lens", () => {
    const linked = renderNode("linked", 400, 150, red);
    const l: Lens = {
      mode: "focus",
      width: 400,
      height: 300,
      margin: 10,
      cx: 200,
      cy: 150,
      magnification: 5,
    };
    const fit = { k: 1, x: 0, y: 0 };
    projectNodes([linked], fit, l);
    const originalScale = linked.screen.scale;

    linked.sim.x = 200 + pulledLinkDistance(200, 0.5, 1, 0);
    projectNodes([linked], fit, l);
    expect(linked.sim.x).toBe(300);
    expect(linked.screen.x).toBeLessThan(400);
    expect(linked.screen.scale).toBeGreaterThan(originalScale);
  });
});

describe("hover isolation", () => {
  function node(id: string): GraphNode {
    return { id, text: id, tags: [], external: false, tag: false, radius: 10, x: 0, y: 0 };
  }
  const [h, n1, n2, r1, r2] = ["h", "n1", "n2", "r1", "r2"].map(node) as GraphNode[];
  const nodes = [h!, n1!, n2!, r1!, r2!];
  const link = (source: GraphNode, target: GraphNode): GraphLink => ({ source, target });
  // h links to n1 and n2; n1 also links to r1 (a link out of the neighbourhood); r1 links to r2.
  const links = [link(h!, n1!), link(h!, n2!), link(n1!, r1!), link(r1!, r2!)];
  const focus = new Set(["h", "n1", "n2"]);

  it("splits the hovered neighbourhood from the rest, or keeps one group", () => {
    expect(focusGroups(nodes, focus).map((g) => g.map((n) => n.id))).toEqual([
      ["h", "n1", "n2"],
      ["r1", "r2"],
    ]);
    expect(focusGroups(nodes, new Set())).toEqual([nodes]);
    expect(focusGroups([h!, n1!], new Set(["h", "n1"]))).toEqual([[h, n1]]);
  });

  it("matches d3's degree-based link strength when nothing is hovered", () => {
    // Degrees: h 2, n1 2, n2 1, r1 2, r2 1.
    expect(groupedLinkStrengths(links, new Set(), 1)).toEqual([1 / 2, 1, 1 / 2, 1]);
    expect(groupedLinkStrengths(links, new Set(), 0.5)).toEqual([1 / 4, 1 / 2, 1 / 4, 1 / 2]);
  });

  it("drops springs between the groups, and counts degrees within each group", () => {
    // n1-r1 crosses the groups. Without it n1 and r1 each have one link left, so h-n1 and r1-r2
    // get the full strength of their least-connected end.
    expect(groupedLinkStrengths(links, focus, 1)).toEqual([1, 1, 0, 1]);
  });

  it("pulls the hovered group towards the mouse and the rest towards the origin", () => {
    const at = (id: string, x: number, y: number): GraphNode => ({
      ...node(id),
      x,
      y,
      vx: 0,
      vy: 0,
    });
    const f = at("f", 10, 20);
    const r = at("r", 10, 20);
    const force = centreForce(0.5);
    force.initialize!([f, r], Math.random);

    // Nothing hovered: like d3's forceX(0) and forceY(0), vx += (0 - x) * strength * alpha.
    force(1);
    expect([f.vx, f.vy]).toEqual([-5, -10]);
    expect([r.vx, r.vy]).toEqual([-5, -10]);

    f.vx = f.vy = r.vx = r.vy = 0;
    force.setFocus(new Set(["f"]), [110, -80]);
    force(0.5);
    expect([f.vx, f.vy]).toEqual([25, -25]);
    expect([r.vx, r.vy]).toEqual([-2.5, -5]);

    // No usable centre, or no hovered group, goes back to the origin.
    for (const [ids, point] of [
      [new Set(["f"]), null],
      [new Set(["f"]), [Number.NaN, 0]],
      [new Set<string>(), [110, -80]],
    ] as [Set<string>, [number, number] | null][]) {
      f.vx = f.vy = 0;
      force.setFocus(ids, point);
      force(1);
      expect([f.vx, f.vy]).toEqual([-5, -10]);
    }
  });

  it("runs a pairwise force separately inside each group", () => {
    const calls: string[][] = [];
    const force = partitionedForce(() => {
      let mine: GraphNode[] = [];
      const part = () => calls.push(mine.map((n) => n.id));
      part.initialize = (group: GraphNode[]) => {
        mine = group;
      };
      return part;
    });
    force.initialize!(nodes, Math.random);
    force(1);
    expect(calls).toEqual([["h", "n1", "n2", "r1", "r2"]]);

    calls.length = 0;
    force.setGroups(focusGroups(nodes, focus));
    force(1);
    expect(calls).toEqual([
      ["h", "n1", "n2"],
      ["r1", "r2"],
    ]);

    calls.length = 0;
    force.setGroups(null);
    force(1);
    expect(calls).toEqual([["h", "n1", "n2", "r1", "r2"]]);
  });
});

describe("labels", () => {
  it("grow more slowly than their nodes once magnified", () => {
    expect(labelScale(0.5)).toBe(0.5);
    expect(labelScale(4)).toBe(2);
  });

  it("stay inside the canvas", () => {
    const corner = renderNode("corner", 5, 295, red);
    const input: SceneInput = {
      ...setup(),
      nodes: [corner],
      links: [],
      bounds: { width: 400, height: 300, padding: 4 },
    };
    const scene = buildScene(input);
    const d = scene.labels.view();
    expect(scene.labels.count).toBe(1);
    expect(d[0]).toBe(4);
    expect(d[1]! + d[3]!).toBeLessThanOrEqual(296);
    expect(d[1]!).toBeLessThan(295);
  });
});

describe("InstanceBuffer", () => {
  it("grows and keeps existing records", () => {
    const buf = new InstanceBuffer(2, 1);
    for (let i = 0; i < 10; i++) {
      const o = buf.alloc();
      buf.data[o] = i;
      buf.data[o + 1] = -i;
    }
    expect(buf.count).toBe(10);
    expect(Array.from(buf.view())).toEqual(Array.from({ length: 10 }, (_, i) => [i, -i]).flat());
    buf.reset();
    expect(buf.view().length).toBe(0);
  });
});

describe("packShelves", () => {
  it("packs boxes into rows without overlap or overflow", () => {
    const widths = [50, 30, 80, 20, 60, 70];
    const heights = [10, 12, 10, 8, 12, 10];
    const p = packShelves(widths, heights, 100);
    expect(p.width).toBeLessThanOrEqual(100);
    for (let i = 0; i < widths.length; i++) {
      expect(p.x[i]! + widths[i]!).toBeLessThanOrEqual(100);
      expect(p.y[i]! + heights[i]!).toBeLessThanOrEqual(p.height);
      for (let j = i + 1; j < widths.length; j++) {
        const overlap =
          p.x[i]! < p.x[j]! + widths[j]! &&
          p.x[j]! < p.x[i]! + widths[i]! &&
          p.y[i]! < p.y[j]! + heights[j]! &&
          p.y[j]! < p.y[i]! + heights[i]!;
        expect(overlap).toBe(false);
      }
    }
  });
});
