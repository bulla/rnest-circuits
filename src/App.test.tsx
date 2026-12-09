import { afterEach, describe, expect, it } from "bun:test";
import { memoryHistory } from "@solidjs/router";
import { render } from "@solidjs/web";
import { flush } from "solid-js";
import { App } from "./App";
import { SITE } from "./circuits";
import { CREDIT_IDS, type CreditId, sayBoard, WORDS } from "./language/words";
import { CREDIT_LINKS } from "./pages/About";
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
function open(path: string, history = memoryHistory(path)): HTMLElement {
  const root = document.createElement("div");
  document.body.append(root);
  // Made once, outside the JSX: a prop written `appearance={createTheme()}` is a getter, and
  // every read of it would make another theme.
  const appearance = createTheme();
  dispose = render(() => <App appearance={appearance} history={history} />, root);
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

  it("names under each card's name the board its circuit starts from (ADR 0024)", () => {
    const boards = (root: HTMLElement) =>
      [...root.querySelectorAll("[data-circuit]")].map(
        (card) => card.querySelector("[data-board]")?.textContent,
      );
    expect(boards(open("/"))).toEqual(
      SITE.circuits.map((circuit) => sayBoard("en", circuit.board)),
    );
    dispose?.();
    expect(boards(open("/fr"))).toEqual(
      SITE.circuits.map((circuit) => sayBoard("fr", circuit.board)),
    );
    // Every kind of start the circuits have, so the test fails if one stops being read.
    expect(new Set(SITE.circuits.map((circuit) => circuit.board.kind))).toEqual(
      new Set(["pico", "supply", "zero"]),
    );
  });

  it("draws each card's picture, inlined so the theme colours it (ADR 0010)", () => {
    const root = open("/");
    for (const card of root.querySelectorAll("[data-circuit]")) {
      const picture = card.querySelector("svg");
      expect(picture?.getAttribute("aria-hidden")).toBe("true");
      // A board token: the Pico's edge, or a supply's cells where a circuit has no Pico.
      expect(picture?.innerHTML).toMatch(/var\(--color-board(-[a-z]+)?\)/);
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

describe("the home page's search (ADR 0023)", () => {
  const shown = (root: HTMLElement) =>
    [...root.querySelectorAll("[data-circuit]")].map((card) => card.getAttribute("data-circuit"));
  const box = (root: HTMLElement) => root.querySelector<HTMLInputElement>("[data-search]");
  const type = (root: HTMLElement, words: string) => {
    const input = box(root);
    if (!input) throw new Error("no search box");
    input.value = words;
    input.dispatchEvent(new InputEvent("input", { bubbles: true }));
    flush();
  };
  // A word the first circuit's English name holds, so the test follows circuits.json.
  const first = SITE.circuits[0];
  const word = first?.name.en.split(/\s+/).find((part) => part.length > 2) ?? "";

  it("is named to a screen reader in the page's language, with no tooltip", () => {
    expect(box(open("/"))?.getAttribute("aria-label")).toBe(WORDS.en.home.search);
    dispose?.();
    expect(box(open("/fr"))?.getAttribute("aria-label")).toBe(WORDS.fr.home.search);
  });

  it("keeps the cards whose name holds every word typed, in circuits.json's order", () => {
    const root = open("/");
    type(root, word.toUpperCase());
    const expected = SITE.circuits
      .filter((circuit) => circuit.name.en.toLowerCase().includes(word.toLowerCase()))
      .map((circuit) => circuit.circuit);
    expect(expected.length).toBeGreaterThan(0);
    expect(expected.length).toBeLessThan(SITE.circuits.length);
    expect(shown(root)).toEqual(expected);
    type(root, "");
    expect(shown(root)).toEqual(SITE.circuits.map((circuit) => circuit.circuit));
  });

  it("says so when no name holds the words, and only then", () => {
    const root = open("/fr");
    const status = () => root.querySelector("[role=status]")?.textContent;
    expect(status()).toBe("");
    type(root, "zzzz");
    expect(shown(root)).toEqual([]);
    expect(status()).toBe(WORDS.fr.home.noMatch);
  });

  it("searches the names in the page's language", () => {
    const root = open("/fr");
    const french = first?.name.fr ?? "";
    type(root, french);
    expect(shown(root)).toContain(first?.circuit ?? "");
  });

  it("keeps the words in the address, replacing the entry, and reads them from it", () => {
    const history = memoryHistory("/");
    const root = open("/", history);
    type(root, word);
    expect(history.get()).toBe(`/?q=${encodeURIComponent(word)}`);
    type(root, "");
    expect(history.get()).toBe("/");
    dispose?.();
    const again = open(`/?q=${encodeURIComponent(word)}`);
    expect(box(again)?.value).toBe(word);
    expect(shown(again).length).toBeLessThan(SITE.circuits.length);
  });
});

describe("the bar", () => {
  it("goes home in the path's language", () => {
    expect(hrefs(open("/"), "header a")[0]).toBe("/");
    dispose?.();
    expect(hrefs(open("/fr"), "header a")[0]).toBe("/fr");
  });

  it("links to the circuits on every page, current on the home page (ADR 0019)", () => {
    const home = open("/fr");
    expect(hrefs(home, "[data-circuits]")).toEqual(["/fr"]);
    expect(home.querySelector("[data-circuits]")?.getAttribute("aria-current")).toBe("page");
    expect(home.querySelector("[data-circuits]")?.textContent).toBe(WORDS.fr.bar.circuits);
    dispose?.();
    const missing = open("/nowhere");
    expect(hrefs(missing, "[data-circuits]")).toEqual(["/"]);
    expect(missing.querySelector("[data-circuits]")?.hasAttribute("aria-current")).toBe(false);
  });

  it("shows the flag of the language in force on its menu's button (ADR 0020)", () => {
    const menu = (root: HTMLElement) => root.querySelector("[data-language-menu]");
    const english = menu(open("/"));
    expect(english?.querySelector("[data-flag]")?.getAttribute("data-flag")).toBe("en");
    expect(english?.getAttribute("aria-label")).toBe(WORDS.en.bar.language);
    dispose?.();
    expect(menu(open("/fr"))?.querySelector("[data-flag]")?.getAttribute("data-flag")).toBe("fr");
  });

  it("offers the same page in each language, Français then English, each flagged", () => {
    const root = open("/");
    expect(hrefs(root, "[data-language]")).toEqual(["/fr", "/"]);
    const choices = [...root.querySelectorAll("[data-language]")];
    expect(choices.map((choice) => choice.textContent)).toEqual(["Français", "English"]);
    expect(
      choices.map((choice) => choice.querySelector("[data-flag]")?.getAttribute("data-flag")),
    ).toEqual(["fr", "en"]);
    expect(choices.map((choice) => choice.getAttribute("aria-current"))).toEqual([null, "true"]);
  });

  it("opens the language menu on a click, and closes it on Escape and outside", () => {
    const root = open("/");
    const button = root.querySelector<HTMLButtonElement>("[data-language-menu]");
    const list = () => root.querySelector("ul:has([data-language])");
    expect(button?.getAttribute("aria-expanded")).toBe("false");
    expect(list()?.hasAttribute("hidden")).toBe(true);

    button?.click();
    flush();
    expect(button?.getAttribute("aria-expanded")).toBe("true");
    expect(list()?.hasAttribute("hidden")).toBe(false);
    expect(button?.getAttribute("aria-controls")).toBe(list()?.id ?? "");

    button?.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    flush();
    expect(button?.getAttribute("aria-expanded")).toBe("false");

    button?.click();
    flush();
    document.body.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true }));
    flush();
    expect(button?.getAttribute("aria-expanded")).toBe("false");
  });

  it("draws every Union Jack with a clip of its own", () => {
    const root = open("/");
    const clips = [...root.querySelectorAll("clipPath")].map((clip) => clip.id);
    expect(clips.length).toBe(2);
    expect(new Set(clips).size).toBe(2);
  });

  it("switches the theme on a click", () => {
    const root = open("/");
    root.querySelector<HTMLButtonElement>("[data-theme-switch]")?.click();
    flush();
    expect(document.documentElement.dataset.theme).toBe("light");
  });
});

describe("the About page (ADR 0022)", () => {
  it("is in the bar on every page, marked on its own", () => {
    const home = open("/fr");
    expect(hrefs(home, "[data-about]")).toEqual(["/fr/about"]);
    expect(home.querySelector("[data-about]")?.hasAttribute("aria-current")).toBe(false);
    dispose?.();
    const about = open("/about");
    expect(about.querySelector("[data-about]")?.getAttribute("aria-current")).toBe("page");
    expect(about.querySelector("[data-circuits]")?.hasAttribute("aria-current")).toBe(false);
  });

  it("starts with Ernest and his story, in the path's language", () => {
    const root = open("/fr/about");
    const picture = root.querySelector("main img");
    expect(picture?.getAttribute("alt")).toBe(WORDS.fr.about.picture);
    expect(root.querySelector("[data-story]")?.textContent).toBe(WORDS.fr.about.story);
    expect(document.title).toBe(`${WORDS.fr.about.title} · Rnest`);
    const order = [...root.querySelectorAll("main img, main [data-story], main [data-credits]")];
    expect(order.map((element) => element.tagName.toLowerCase())).toEqual(["img", "p", "section"]);
  });

  it("credits each thing it owes, the Pico's drawing first, each with its source", () => {
    const root = open("/about");
    const credits = [...root.querySelectorAll("[data-credit]")];
    expect(credits.map((credit) => credit.getAttribute("data-credit"))).toEqual([...CREDIT_IDS]);
    for (const credit of credits) {
      const id = credit.getAttribute("data-credit") as CreditId;
      expect(credit.textContent).toContain(WORDS.en.about.credits[id].text);
      expect(hrefs(credit as HTMLElement, "a")[0]).toBe(CREDIT_LINKS[id].source);
    }
    expect(root.querySelector("[data-credit=drawing]")?.textContent).toContain("CC BY-SA 4.0");
    expect(root.querySelector("[data-credit=ernest]")?.textContent).toContain("Maaique");
    expect(root.querySelector("[data-trademarks]")?.textContent).toBe(WORDS.en.about.trademarks);
  });

  it("is offered in each language at the same path", () => {
    expect(hrefs(open("/about"), "[data-language]")).toEqual(["/fr/about", "/about"]);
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
    root.querySelector<HTMLButtonElement>("[data-theme-switch]")?.click();
    flush();
    expect(page(root)).toBe(`/pages/${first.circuit}.${SITE.orientation}.light.en.html`);
  });

  it("has the way back to the circuits in the bar, in its language", () => {
    const root = open(`/fr/circuits/${first.circuit}`);
    expect(hrefs(root, "[data-circuits]")).toEqual(["/fr"]);
    expect(root.querySelector("[data-circuits]")?.hasAttribute("aria-current")).toBe(false);
  });

  it("offers itself in each language", () => {
    expect(hrefs(open(`/circuits/${first.circuit}`), "[data-language]")).toEqual([
      `/fr/circuits/${first.circuit}`,
      `/circuits/${first.circuit}`,
    ]);
  });

  it("is no page for a circuit circuits.json does not list", () => {
    const root = open("/circuits/no-such-circuit");
    expect(root.querySelector("iframe")).toBeNull();
    expect(root.textContent).toContain(WORDS.en.missing.title);
  });
});
