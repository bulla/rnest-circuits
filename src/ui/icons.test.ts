import { describe, expect, it } from "bun:test";
import { ICONS, PHOSPHOR_VIEW_BOX } from "./icons";

describe("the icons (ADR 0012)", () => {
  it("are drawn on Phosphor's grid, in the colour of what holds them", () => {
    for (const icon of Object.values(ICONS)) {
      expect(icon.viewBox).toBe(PHOSPHOR_VIEW_BOX);
      expect(icon.body).toContain('fill="currentColor"');
    }
  });

  it("say where each came from", () => {
    for (const icon of Object.values(ICONS)) expect(icon.source).toMatch(/^(ph|own):[a-z-]+$/);
  });

  it("parse as SVG", () => {
    for (const icon of Object.values(ICONS)) {
      const svg = new DOMParser().parseFromString(
        `<svg xmlns="http://www.w3.org/2000/svg">${icon.body}</svg>`,
        "image/svg+xml",
      );
      expect(svg.querySelector("parsererror")).toBeNull();
    }
  });
});
