import { createEffect, For } from "solid-js";
import type { SiteCircuit } from "../../scripts/site";
import { SITE } from "../circuits";
import { type Language, pathIn } from "../language/language";
import { wordsOf } from "../language/words";

/**
 * One circuit, as a card: its picture over its name, a link to its page (ADR 0016). Nothing on
 * hover: a touch screen has none, so the description is on the circuit's page.
 */
function CircuitCard(props: { circuit: SiteCircuit; language: Language }) {
  return (
    <li>
      <a
        href={pathIn(props.language, `/circuits/${props.circuit.circuit}`)}
        data-circuit={props.circuit.circuit}
        class="group flex h-full w-full flex-col gap-2 rounded-panel border border-line/40 bg-surface p-2 transition-[border-color,scale] duration-(--duration-quick) ease-(--ease-swift) hover:border-led-amber focus-visible:border-led-amber focus-visible:outline-none active:scale-[0.98] active:border-led-amber"
      >
        <div
          class="flex h-32 w-full items-center justify-center overflow-hidden rounded-panel bg-canvas p-2 [&>svg]:h-full [&>svg]:w-full"
          // A picture from thumbnails/, inlined when the site was bundled, never anything a
          // reader typed (ADR 0010).
          innerHTML={props.circuit.picture}
        />
        <p class="line-clamp-2 px-1 text-sm font-bold text-ink">
          {props.circuit.name[props.language]}
        </p>
      </a>
    </li>
  );
}

/**
 * The home page (ADR 0016): a heading, a line, and a card for each circuit in `circuits.json`,
 * in its order.
 */
export function Home(props: { language: Language; circuits?: readonly SiteCircuit[] }) {
  const words = () => wordsOf(props.language).home;
  const circuits = () => props.circuits ?? SITE.circuits;
  createEffect(
    () => wordsOf(props.language).site,
    (site) => {
      document.title = site;
    },
  );

  return (
    <div class="mx-auto flex max-w-6xl flex-col gap-gutter p-gutter">
      <header class="flex flex-col gap-1 px-1">
        <h1 class="text-title font-extrabold tracking-tight text-ink">{words().title}</h1>
        <p class="text-label text-ink-muted">{words().lead}</p>
      </header>

      <ul class="grid grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] content-start gap-3 p-1">
        <For each={circuits()}>
          {(circuit) => <CircuitCard circuit={circuit} language={props.language} />}
        </For>
      </ul>
    </div>
  );
}
