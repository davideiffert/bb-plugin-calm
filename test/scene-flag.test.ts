import { describe, expect, it } from "vitest";
import { SceneFlag } from "../src/scene-flag";

describe("SceneFlag", () => {
  it("stays on until the last open strip closes", () => {
    const flag = new SceneFlag();
    const a = {};
    const b = {};
    expect(flag.set(a, true)).toBe(true);
    expect(flag.set(b, true)).toBe(true);
    expect(flag.set(a, false)).toBe(true);
    expect(flag.set(b, false)).toBe(false);
  });

  it("treats a repeated close as a no-op", () => {
    const flag = new SceneFlag();
    const a = {};
    const b = {};
    flag.set(a, true);
    flag.set(b, true);
    expect(flag.set(a, false)).toBe(true);
    expect(flag.set(a, false)).toBe(true);
    expect(flag.set(b, false)).toBe(false);
    expect(flag.set(b, false)).toBe(false);
  });
});
