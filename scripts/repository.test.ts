import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dir, "..");
const pkg = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")) as {
  packageManager: string;
  dependencies: Record<string, string>;
  devDependencies: Record<string, string>;
};
const pinnedBun = pkg.packageManager.replace(/^bun@/, "");

describe("the repository's rules", () => {
  it("pins every dependency exactly, with no range", () => {
    for (const [name, version] of Object.entries({ ...pkg.dependencies, ...pkg.devDependencies })) {
      expect(`${name}@${version}`).toMatch(/@\d+\.\d+\.\d+$/);
    }
  });

  it("runs on the Bun it pins", () => {
    expect(Bun.version).toBe(pinnedBun);
  });

  it("builds on Netlify with the same Bun (ADR 0014)", () => {
    const netlify = readFileSync(join(ROOT, "netlify.toml"), "utf8");
    expect(netlify).toContain(`BUN_VERSION = "${pinnedBun}"`);
  });

  it("moves Solid's runtime and compiler together (ADR 0003)", () => {
    // 2.0.4 and its compiler 2.0.3 were published from one commit. Moving one means reading the
    // `gitHead`s on npm and moving the others to the versions from the same commit.
    expect([
      pkg.dependencies["solid-js"],
      pkg.dependencies["@solidjs/web"],
      pkg.devDependencies["@solidjs/compiler"],
    ]).toEqual(["2.0.4", "2.0.4", "2.0.3"]);
  });
});
