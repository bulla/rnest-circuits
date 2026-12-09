import { useSearchParams } from "@solidjs/router";
import { createEffect, For, Show } from "solid-js";
import type { SiteCircuit } from "../../scripts/site";
import { SITE } from "../circuits";
import { type Language, pathIn } from "../language/language";
import { sayBoard, wordsOf } from "../language/words";
import { Icon } from "../ui/Icon";
import { nameMatches } from "./search";

/**
 * One circuit, as a card: its picture over its name, and the board it starts from in small type
 * under the name (ADR 0024), a link to its page (ADR 0016). Nothing on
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
        <div class="flex flex-col gap-0.5 px-1">
          <p class="line-clamp-2 text-sm font-bold text-ink">
            {props.circuit.name[props.language]}
          </p>
          <p data-board class="truncate text-caption text-ink-muted">
            {sayBoard(props.language, props.circuit.board)}
          </p>
        </div>
      </a>
    </li>
  );
}

/**
 * The search box (ADR 0023): the words typed, kept in the address as `?q=`, the entry replaced
 * rather than added, so that back from a circuit's page finds the same cards.
 */
function SearchBox(props: {
  value: string;
  onInput: (value: string) => void;
  label: string;
  hint: string;
}) {
  return (
    <label class="flex w-full items-center gap-2 rounded-field border border-line/40 bg-surface px-3 text-ink-muted transition-[border-color] duration-(--duration-quick) ease-(--ease-swift) focus-within:border-led-amber sm:max-w-sm">
      <Icon name="search" class="shrink-0 text-body" />
      <input
        type="search"
        value={props.value}
        onInput={(event) => props.onInput(event.currentTarget.value)}
        aria-label={props.label}
        placeholder={props.hint}
        autocomplete="off"
        spellcheck={false}
        data-search
        class="h-10 min-w-0 flex-1 bg-transparent text-body text-ink placeholder:text-ink-muted focus:outline-none"
      />
    </label>
  );
}

/**
 * The home page (ADR 0016): a heading, a line, the search box (ADR 0023), and a card for each
 * circuit in `circuits.json` whose name, in the page's language, holds the words typed, in its
 * order.
 */
export function Home(props: { language: Language; circuits?: readonly SiteCircuit[] }) {
  const words = () => wordsOf(props.language).home;
  const [params, setParams] = useSearchParams<{ q: string }>();
  const search = () => (typeof params.q === "string" ? params.q : "");
  const circuits = () =>
    (props.circuits ?? SITE.circuits).filter((circuit) =>
      nameMatches(circuit.name[props.language], search()),
    );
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

      <div class="px-1">
        <SearchBox
          value={search()}
          onInput={(value) =>
            setParams({ q: value === "" ? undefined : value }, { replace: true, scroll: false })
          }
          label={words().search}
          hint={words().searchHint}
        />
      </div>

      <ul class="grid grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] content-start gap-3 p-1">
        <For each={circuits()}>
          {(circuit) => <CircuitCard circuit={circuit} language={props.language} />}
        </For>
      </ul>

      <p role="status" class="px-1 text-label text-ink-muted">
        <Show when={circuits().length === 0}>{words().noMatch}</Show>
      </p>
    </div>
  );
}
