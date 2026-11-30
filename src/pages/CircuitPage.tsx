import { createEffect, Show } from "solid-js";
import type { SiteCircuit } from "../../scripts/site";
import { SITE } from "../circuits";
import type { Language } from "../language/language";
import { wordsOf } from "../language/words";
import type { Theme } from "../ui/theme";
import { Missing } from "./Missing";
import { recall, remember, scrollFor, shareOf } from "./place";

/** A circuit's page in `pages/`, by ratsnest's own name for it (ADR 0006). */
export function pagePath(circuit: string, theme: Theme, language: Language): string {
  return `/pages/${circuit}.${SITE.orientation}.${theme}.${language}.html`;
}

/**
 * A circuit's page (ADR 0011): the page ratsnest made for it, in the path's language and the
 * reader's theme, in a frame that fills the window under the bar and scrolls on its own.
 */
export function CircuitPage(props: { circuit: string; language: Language; theme: () => Theme }) {
  const found = () => SITE.circuits.find((circuit) => circuit.circuit === props.circuit);
  // Keyed, so that another circuit at the same route is a new frame, its place its own.
  return (
    <Show when={found()} keyed fallback={<Missing language={props.language} />}>
      {(circuit: SiteCircuit) => (
        <Frame circuit={circuit} language={props.language} theme={props.theme} />
      )}
    </Show>
  );
}

function Frame(props: { circuit: SiteCircuit; language: Language; theme: () => Theme }) {
  let frame: HTMLIFrameElement | undefined;
  const name = () => props.circuit.name[props.language];

  createEffect(
    () => `${name()} · ${wordsOf(props.language).site}`,
    (title) => {
      document.title = title;
    },
  );

  // The page the theme picks, set here rather than bound, so that the place kept from the page
  // before is what the next one opens at.
  createEffect(
    () => pagePath(props.circuit.circuit, props.theme(), props.language),
    (path) => {
      if (frame && frame.getAttribute("src") !== path) frame.setAttribute("src", path);
    },
  );

  // Once a page is in: scroll to where the reader was, then keep up with them. The page is on
  // the site's own origin, which is what lets the frame read and set its scroll.
  const loaded = () => {
    const page = frame?.contentWindow;
    const document = frame?.contentDocument;
    if (!page || !document) return;
    const height = () => document.documentElement.scrollHeight;
    const share = recall(props.circuit.circuit);
    if (share !== undefined) page.scrollTo(0, scrollFor(share, height(), page.innerHeight));
    page.addEventListener(
      "scroll",
      () => remember(props.circuit.circuit, shareOf(page.scrollY, height(), page.innerHeight)),
      { passive: true },
    );
  };

  return (
    <iframe
      ref={frame}
      title={wordsOf(props.language).circuit.frame(name())}
      onLoad={loaded}
      data-page={props.circuit.circuit}
      class="block h-full w-full border-0 bg-canvas"
    />
  );
}
