import { plugin } from "bun";
import { JSDOM } from "jsdom";
import { solid } from "./solid-plugin";

/**
 * Loaded before every test (`bunfig.toml`): Solid's compiler for `.tsx` files, and a jsdom
 * window standing in for the browser's. Bun gives a test no DOM of its own.
 *
 * The tests run with `--conditions browser` (`bun run test`), or Solid hands them its server
 * build and the first render fails (ADR 0002).
 */
plugin(solid({ dev: true }));

const dom = new JSDOM("<!doctype html><html><head></head><body></body></html>", {
  url: "http://localhost/",
  pretendToBeVisual: true,
});

const window = dom.window as unknown as Record<string, unknown>;
const global = globalThis as Record<string, unknown>;
for (const key of Object.getOwnPropertyNames(window)) {
  if (key in global) continue;
  global[key] = window[key];
}
global.window = dom.window;
global.document = dom.window.document;
global.navigator = dom.window.navigator;
