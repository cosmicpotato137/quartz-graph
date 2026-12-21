import { describe, expect, it } from "vitest";
import Graph, { mergeGraphConfig, type D3Config } from "../src/components/Graph";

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
