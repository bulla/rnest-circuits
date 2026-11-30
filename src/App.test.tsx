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
  // Made once, outside the JSX: a prop written `appearance={createTheme()}` is a getter, and
  // every read of it would make another theme.
  const appearance = createTheme();
  dispose = render(() => <App appearance={appearance} history={memoryHistory(path)} />, root);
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

describe("a circuit's page (ADR 0011)", () => {
  const first = SITE.circuits[0];
  if (!first) throw new Error("circuits.json lists no circuit");
  const page = (root: HTMLElement) => root.querySelector("iframe")?.getAttribute("src");

  it("frames its page, in the path's language and the reader's theme, at the site's orientation", () => {
    expect(page(open(`/circuits/${first.circuit}`))).toBe(
      `/pages/${first.circuit}.${SITE.orientation}.dark.en.html`,
    );
    dispose?.();
    localStorage.setItem("rnest-theme", "light");
    expect(page(open(`/fr/circuits/${first.circuit}`))).toBe(
      `/pages/${first.circuit}.${SITE.orientation}.light.fr.html`,
    );
  });

  it("names the frame and the tab after the circuit", () => {
    const root = open(`/fr/circuits/${first.circuit}`);
    expect(root.querySelector("iframe")?.getAttribute("title")).toContain(first.name.fr);
    expect(document.title).toBe(`${first.name.fr} · Rnest`);
  });

  it("loads the other theme's page when the theme switches", () => {
    const root = open(`/circuits/${first.circuit}`);
    root.querySelector<HTMLButtonElement>("header button")?.click();
    flush();
    expect(page(root)).toBe(`/pages/${first.circuit}.${SITE.orientation}.light.en.html`);
  });

  it("has the way back to the circuits in the bar, in its language", () => {
    expect(hrefs(open(`/fr/circuits/${first.circuit}`), "[data-back]")).toEqual(["/fr"]);
  });

  it("offers itself in the other language", () => {
    expect(hrefs(open(`/circuits/${first.circuit}`), "[data-language]")).toEqual([
      `/fr/circuits/${first.circuit}`,
    ]);
  });

  it("is no page for a circuit circuits.json does not list", () => {
    const root = open("/circuits/no-such-circuit");
    expect(root.querySelector("iframe")).toBeNull();
    expect(root.textContent).toContain(WORDS.en.missing.title);
  });
});
