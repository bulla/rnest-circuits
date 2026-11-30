import { createEffect } from "solid-js";
import { type Language, pathIn } from "../language/language";
import { wordsOf } from "../language/words";

/** An address that is no page of the site's: a circuit that was renamed, or a typo. */
export function Missing(props: { language: Language }) {
  const words = () => wordsOf(props.language);
  createEffect(
    () => `${words().missing.title} · ${words().site}`,
    (title) => {
      document.title = title;
    },
  );
  return (
    <div class="mx-auto flex max-w-6xl flex-col gap-1 p-gutter">
      <h1 class="px-1 text-title font-extrabold tracking-tight text-ink">
        {words().missing.title}
      </h1>
      <p class="px-1 text-label text-ink-muted">
        {words().missing.lead}{" "}
        <a href={pathIn(props.language, "/")} class="font-bold text-accent">
          {words().home.title}
        </a>
      </p>
    </div>
  );
}
