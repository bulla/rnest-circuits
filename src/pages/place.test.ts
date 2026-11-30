import { afterEach, describe, expect, it } from "bun:test";
import { forget, recall, remember, scrollFor, shareOf } from "./place";

afterEach(forget);

describe("the place kept in a circuit's page (ADR 0011)", () => {
  it("is a share of the way down, which lands as far down a page of another height", () => {
    const share = shareOf(1412, 3535, 712);
    expect(share).toBeCloseTo(0.5, 3);
    expect(scrollFor(share, 3777, 712)).toBe(1533);
  });

  it("is the top for a page shorter than its window", () => {
    expect(shareOf(0, 500, 712)).toBe(0);
    expect(scrollFor(0.5, 500, 712)).toBe(0);
  });

  it("is kept for the circuit it was in, and no other", () => {
    remember("rgb-buttons", 0.4);
    expect(recall("rgb-buttons")).toBe(0.4);
    expect(recall("rgb-buttons-second-board")).toBeUndefined();
  });

  it("is forgotten once the reader leaves the circuits' pages", () => {
    remember("rgb-buttons", 0.4);
    forget();
    expect(recall("rgb-buttons")).toBeUndefined();
  });
});
