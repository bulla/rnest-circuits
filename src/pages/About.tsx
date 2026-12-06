import { createEffect, For, Show } from "solid-js";
import type { Language } from "../language/language";
import { CREDIT_IDS, type CreditId, wordsOf } from "../language/words";
import { Icon } from "../ui/Icon";
import ernest from "./ernest.webp";

/**
 * Where each credit's source and licence are (ADR 0022). Addresses, the same in every language,
 * so they are kept here rather than in the words. The same credits are in `ATTRIBUTION.md`.
 */
export const CREDIT_LINKS: Record<CreditId, { source: string; licence?: string }> = {
  drawing: {
    source: "https://datasheets.raspberrypi.com/picow/pico-2-w-datasheet.pdf",
    licence: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  ernest: { source: "https://www.youtube.com/watch?v=bQ1nR-mf-qI" },
  ratsnest: {
    source: "https://github.com/bulla/ratsnest",
    licence: "https://github.com/bulla/ratsnest/blob/develop/LICENSE",
  },
  nunito: {
    source: "https://github.com/googlefonts/nunito",
    licence: "https://openfontlicense.org/",
  },
  icons: {
    source: "https://phosphoricons.com",
    licence: "https://github.com/phosphor-icons/homepage/blob/master/LICENSE",
  },
  cards: {
    source: "https://scratchpi.bulla.io",
    licence: "https://github.com/bulla/rnest-circuits/blob/develop/LICENSE",
  },
};

function OutLink(props: { href: string; label: string }) {
  return (
    <a
      href={props.href}
      rel="noopener"
      target="_blank"
      class="inline-flex items-center gap-1 rounded-field font-bold text-accent hover:underline"
    >
      <span>{props.label}</span>
      <Icon name="external" class="size-3.5 shrink-0" />
    </a>
  );
}

/**
 * The About page (ADR 0022): Ernest, large, his story from ratsnest's README, and the credits, a
 * card for each, its source and its licence linked.
 */
export function About(props: { language: Language }) {
  const words = () => wordsOf(props.language).about;
  createEffect(
    () => `${words().title} · ${wordsOf(props.language).site}`,
    (title) => {
      document.title = title;
    },
  );

  return (
    <div class="mx-auto flex max-w-3xl flex-col gap-8 p-gutter pb-12">
      <section class="flex flex-col items-center gap-5 pt-4 text-center">
        <h1 class="sr-only">{words().title}</h1>
        <img
          src={ernest}
          alt={words().picture}
          width="260"
          height="408"
          class="h-auto w-[min(260px,70vw)] rounded-panel"
        />
        <p data-story="" class="max-w-xl text-body text-ink-muted italic">
          {words().story}
        </p>
      </section>

      <section
        aria-labelledby="credits"
        data-credits=""
        class="flex flex-col gap-4 rounded-panel border border-line/40 bg-surface p-4 shadow-panel sm:p-5"
      >
        <header class="flex flex-col gap-1">
          <h2 id="credits" class="text-title font-extrabold tracking-tight text-ink">
            {words().creditsTitle}
          </h2>
          <p class="text-label text-ink-muted">{words().creditsLead}</p>
        </header>

        <ul class="grid gap-3 sm:grid-cols-2">
          <For each={CREDIT_IDS}>
            {(id) => (
              <li
                data-credit={id}
                class="flex flex-col gap-2 rounded-control border border-line/30 bg-canvas p-3"
              >
                <h3 class="text-label font-extrabold text-ink">{words().credits[id].title}</h3>
                <p class="flex-1 text-label text-ink-muted">{words().credits[id].text}</p>
                <p class="flex flex-wrap gap-x-4 gap-y-1 text-label">
                  <OutLink href={CREDIT_LINKS[id].source} label={words().source} />
                  <Show when={CREDIT_LINKS[id].licence}>
                    {(licence) => <OutLink href={licence()} label={words().licence} />}
                  </Show>
                </p>
              </li>
            )}
          </For>
        </ul>

        <p data-trademarks="" class="text-caption text-ink-muted">
          {words().trademarks}
        </p>
      </section>
    </div>
  );
}
