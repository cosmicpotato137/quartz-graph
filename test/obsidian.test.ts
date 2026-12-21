import { describe, expect, it } from "vitest";
import {
  nodeRadius,
  repelStrength,
  sliderToStrength,
  textAlpha,
} from "../src/components/scripts/obsidian";

describe("Obsidian force mapping", () => {
  it("maps the centre and link sliders exponentially from 0 to 1", () => {
    expect(sliderToStrength(0)).toBe(0);
    expect(sliderToStrength(1)).toBeCloseTo(1);
    // Obsidian's default centre force slider position.
    expect(sliderToStrength(0.518713248970312)).toBeCloseTo(0.1);
    expect(sliderToStrength(0.25)).toBeLessThan(sliderToStrength(0.75));
  });

  it("clamps slider positions outside 0 to 1", () => {
    expect(sliderToStrength(-1)).toBe(0);
    expect(sliderToStrength(2)).toBeCloseTo(1);
  });

  it("cubes the repel force, with a floor of 1", () => {
    expect(repelStrength(10)).toBe(-1000);
    expect(repelStrength(20)).toBe(-8000);
    expect(repelStrength(0.5)).toBe(-1);
    expect(repelStrength(0)).toBe(-1);
  });
});

describe("Obsidian display mapping", () => {
  it("sizes nodes by link count between 8 and 30", () => {
    expect(nodeRadius(0, 1)).toBe(6);
    expect(nodeRadius(1, 1)).toBe(9);
    expect(nodeRadius(4, 1)).toBe(12);
    expect(nodeRadius(16, 1)).toBe(18);
    expect(nodeRadius(1000, 1)).toBe(40);
    expect(nodeRadius(16, 2)).toBe(36);
    // Every extra link makes a node bigger until the cap.
    for (let w = 0; w < 100; w++) expect(nodeRadius(w + 1, 1)).toBeGreaterThan(nodeRadius(w, 1));
  });

  it("fades labels in over the octave of zoom below the threshold", () => {
    expect(textAlpha(1, 0)).toBe(1);
    expect(textAlpha(0.5, 0)).toBe(0);
    expect(textAlpha(Math.SQRT1_2, 0)).toBeCloseTo(0.5);
    expect(textAlpha(0.25, -2)).toBe(1);
    expect(textAlpha(4, 3)).toBe(0);
  });
});
