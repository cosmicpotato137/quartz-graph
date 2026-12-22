import { describe, expect, it } from "vitest";
import Graph, {
  cssLength,
  mergeGraphConfig,
  sizeStyle,
  type D3Config,
} from "../src/components/Graph";

describe("Graph Component", () => {
  it("should create a Graph component with default options", () => {
    const component = Graph({});

    expect(component).toBeDefined();
    expect(typeof component).toBe("function");
  });

  it("should create a Graph component with custom options", () => {
    const component = Graph({
      localGraph: {
        depth: 2,
        drag: false,
        zoom: true,
      },
      globalGraph: {
        depth: -1,
        focusOnHover: true,
      },
    });

    expect(component).toBeDefined();
    expect(typeof component).toBe("function");
  });

  it("should export component with css property", () => {
    const component = Graph({});

    expect(component.css).toBeDefined();
    expect(typeof component.css).toBe("string");
  });

  it("should export component with afterDOMLoaded script", () => {
    const component = Graph({});

    expect(component.afterDOMLoaded).toBeDefined();
    expect(typeof component.afterDOMLoaded).toBe("string");
  });
});

describe("mergeGraphConfig", () => {
  const defaults: D3Config = {
    drag: true,
    zoom: true,
    depth: 1,
    scale: 1,
    fontSize: 0.6,
    removeTags: [],
    showTags: true,
    tagToggle: true,
    showExternalLinks: true,
    display: {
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
    },
    forces: { centreForce: 0.52, repelForce: 10, linkForce: 1, linkDistance: 250 },
  };

  it("keeps defaults for display and forces keys that are not overridden", () => {
    const merged = mergeGraphConfig(defaults, {
      depth: 2,
      display: { arrows: true },
      forces: { repelForce: 0 },
    });

    expect(merged.depth).toBe(2);
    expect(merged.display).toEqual({ ...defaults.display, arrows: true });
    expect(merged.forces).toEqual({ ...defaults.forces, repelForce: 0 });
  });

  it("returns the defaults when there are no overrides", () => {
    expect(mergeGraphConfig(defaults)).toEqual(defaults);
  });
});

describe("canvas size options", () => {
  it("reads numbers and bare numeric strings as pixels, and passes CSS lengths through", () => {
    expect(cssLength(400)).toBe("400px");
    expect(cssLength("320")).toBe("320px");
    expect(cssLength(" 90vw ")).toBe("90vw");
    expect(cssLength("min(80vw, 600px)")).toBe("min(80vw, 600px)");
  });

  it("ignores empty, non-positive and unsafe values", () => {
    expect(cssLength(undefined)).toBeUndefined();
    expect(cssLength("")).toBeUndefined();
    expect(cssLength(0)).toBeUndefined();
    expect(cssLength(-5)).toBeUndefined();
    expect(cssLength(Number.NaN)).toBeUndefined();
    expect(cssLength("10px; color: red")).toBeUndefined();
    expect(cssLength('1px" onload="x')).toBeUndefined();
  });

  it("builds an inline style only for the sizes that are set", () => {
    expect(sizeStyle({})).toBeUndefined();
    expect(sizeStyle({ height: 400 })).toBe("height: 400px");
    expect(sizeStyle({ width: "90vw", height: "85vh" })).toBe("width: 90vw; height: 85vh");
  });

  it("sizes the local graph box and the global graph container", () => {
    type VNode = { props: { class?: string; style?: string; children?: unknown } };
    const find = (node: unknown, cls: string): VNode | undefined => {
      if (!node || typeof node !== "object") return undefined;
      if (Array.isArray(node)) {
        for (const child of node) {
          const found = find(child, cls);
          if (found) return found;
        }
        return undefined;
      }
      const vnode = node as VNode;
      if (vnode.props?.class?.split(" ").includes(cls)) return vnode;
      return find(vnode.props?.children, cls);
    };
    const render = (opts: Parameters<typeof Graph>[0]) =>
      (Graph(opts) as unknown as (props: object) => unknown)({ displayClass: "", cfg: {} });

    const sized = render({
      localGraph: { height: 400 },
      globalGraph: { width: "90vw", height: "85vh" },
    });
    expect(find(sized, "graph-outer")!.props.style).toBe("height: 400px");
    expect(find(sized, "global-graph-container")!.props.style).toBe("width: 90vw; height: 85vh");

    const plain = render({});
    expect(find(plain, "graph-outer")!.props.style).toBeUndefined();
    expect(find(plain, "global-graph-container")!.props.style).toBeUndefined();
  });
});
