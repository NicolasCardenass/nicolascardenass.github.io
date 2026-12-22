import { describe, expect, it } from "vitest";
import { feederProjects, projects } from "./projects";
import { colorToken } from "./tokens";

describe("colorToken", () => {
  it("reads both themes of a color", () => {
    expect(colorToken("ground")).toEqual({ light: "#e3e7e6", dark: "#0e2a33" });
  });

  it("falls back to the ink for a project without a color of its own", () => {
    expect(colorToken("accent-brand-new-project")).toEqual(colorToken("ink"));
  });

  it("gives every feeder of the busbar its own color", () => {
    const accents = feederProjects(projects).map(({ slug }) => colorToken(`accent-${slug}`).light);
    expect(new Set([...accents, colorToken("ink").light]).size).toBe(accents.length + 1);
  });
});
