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
    expect(nodeRadius(0, 1)).toBe(8);
    expect(nodeRadius(15, 1)).toBe(12);
    expect(nodeRadius(1000, 1)).toBe(30);
    expect(nodeRadius(15, 2)).toBe(24);
  });

  it("fades labels in over the octave of zoom below the threshold", () => {
    expect(textAlpha(1, 0)).toBe(1);
    expect(textAlpha(0.5, 0)).toBe(0);
    expect(textAlpha(Math.SQRT1_2, 0)).toBeCloseTo(0.5);
    expect(textAlpha(0.25, -2)).toBe(1);
    expect(textAlpha(4, 3)).toBe(0);
  });
});
