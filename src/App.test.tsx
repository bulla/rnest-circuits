import { afterEach, describe, expect, it } from "bun:test";
import { memoryHistory } from "@solidjs/router";
import { render } from "@solidjs/web";
import { flush } from "solid-js";
import { App } from "./App";
import { SITE } from "./circuits";
import { WORDS } from "./language/words";
import { createTheme } from "./ui/theme";

let dispose: (() => void) | undefined;

afterEach(() => {
  dispose?.();
  dispose = undefined;
  document.body.innerHTML = "";
  document.documentElement.lang = "en";
  localStorage.clear();
});

/** The site at a path, as a reader opening that address would find it. */
function open(path: string): HTMLElement {
  const root = document.createElement("div");
  document.body.append(root);
  dispose = render(() => <App appearance={createTheme()} history={memoryHistory(path)} />, root);
  flush();
  return root;
}

const hrefs = (root: HTMLElement, selector: string) =>
  [...root.querySelectorAll(selector)].map((element) => element.getAttribute("href"));

describe("the home page (ADR 0016)", () => {
  it("shows every circuit in circuits.json, in its order, by its English name", () => {
    const root = open("/");
    const cards = [...root.querySelectorAll("[data-circuit]")];
    expect(cards.map((card) => card.getAttribute("data-circuit"))).toEqual(
      SITE.circuits.map((circuit) => circuit.circuit),
    );
    expect(cards.map((card) => card.querySelector("p")?.textContent)).toEqual(
      SITE.circuits.map((circuit) => circuit.name.en),
    );
    expect(hrefs(root, "[data-circuit]")).toEqual(
      SITE.circuits.map((circuit) => `/circuits/${circuit.circuit}`),
    );
  });

  it("draws each card's picture, inlined so the theme colours it (ADR 0010)", () => {
    const root = open("/");
    for (const card of root.querySelectorAll("[data-circuit]")) {
      const picture = card.querySelector("svg");
      expect(picture?.getAttribute("aria-hidden")).toBe("true");
      expect(picture?.innerHTML).toContain("var(--color-board)");
    }
  });

  it("writes no tooltip, title or otherwise (ADR 0016)", () => {
    const root = open("/");
    expect(root.querySelectorAll("[title]").length).toBe(0);
  });

  it("is French under /fr, every link with it, and says so to the document (ADR 0008)", () => {
    const root = open("/fr");
    expect(document.documentElement.lang).toBe("fr");
    expect(root.textContent).toContain(WORDS.fr.home.lead);
    expect(root.textContent).not.toContain(WORDS.en.home.lead);
    expect(
      [...root.querySelectorAll("[data-circuit]")].map(
        (card) => card.querySelector("p")?.textContent,
      ),
    ).toEqual(SITE.circuits.map((circuit) => circuit.name.fr));
    expect(hrefs(root, "[data-circuit]").every((href) => href?.startsWith("/fr/circuits/"))).toBe(
      true,
    );
  });
});

describe("the bar", () => {
  it("goes home in the path's language", () => {
    expect(hrefs(open("/"), "header a")[0]).toBe("/");
    dispose?.();
    expect(hrefs(open("/fr"), "header a")[0]).toBe("/fr");
  });

  it("offers the same page in the other language", () => {
    expect(hrefs(open("/"), "[data-language]")).toEqual(["/fr"]);
    dispose?.();
    expect(hrefs(open("/fr"), "[data-language]")).toEqual(["/"]);
  });

  it("switches the theme on a click", () => {
    const root = open("/");
    root.querySelector<HTMLButtonElement>("header button")?.click();
    flush();
    expect(document.documentElement.dataset.theme).toBe("light");
  });

  it("has no way back on the home page", () => {
    expect(open("/").querySelector("[data-back]")).toBeNull();
  });
});

describe("an address that is no page", () => {
  it("says so, in its language, with the way home", () => {
    const root = open("/fr/nowhere");
    expect(root.textContent).toContain(WORDS.fr.missing.title);
    expect(hrefs(root, "main a")).toEqual(["/fr"]);
  });
});
