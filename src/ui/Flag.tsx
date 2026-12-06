import { createUniqueId } from "solid-js";
import type { Language } from "../language/language";

/**
 * The flag that marks a language in the bar (ADR 0020): the tricolour for French, the Union Jack
 * for English. Drawn here rather than copied as an icon, since a flag is in its own colours and
 * an icon is in `currentColor` (ADR 0012); every colour is a token, the same in both themes.
 *
 * Both are shown in the same 3:2 box: the tricolour is 3:2, and the Union Jack, 2:1, loses a
 * little of each end. Decoration: the name beside it, or the button's, says the language.
 */
export function Flag(props: { language: Language; class?: string }) {
  return (
    <svg
      width="1.5em"
      height="1em"
      preserveAspectRatio="xMidYMid slice"
      viewBox={props.language === "fr" ? "0 0 3 2" : "0 0 60 30"}
      aria-hidden="true"
      data-flag={props.language}
      class={`shrink-0 rounded-[0.1875rem] ring-1 ring-line/50 ${props.class ?? ""}`}
    >
      {props.language === "fr" ? <Tricolour /> : <UnionJack />}
    </svg>
  );
}

function Tricolour() {
  return (
    <>
      <rect width="1" height="2" fill="var(--color-flag-fr-blue)" />
      <rect x="1" width="1" height="2" fill="var(--color-flag-white)" />
      <rect x="2" width="1" height="2" fill="var(--color-flag-fr-red)" />
    </>
  );
}

/**
 * The Union Jack on its 60 by 30 grid. The red saltire is offset, St Patrick's counterchange, by
 * clipping it to the four triangles it lies in; the clip's id is this flag's own, since the bar
 * and its menu can draw the flag more than once.
 */
function UnionJack() {
  const clip = createUniqueId();
  return (
    <>
      <clipPath id={clip}>
        <path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z" />
      </clipPath>
      <rect width="60" height="30" fill="var(--color-flag-uk-blue)" />
      <path d="M0,0L60,30M60,0L0,30" stroke="var(--color-flag-white)" stroke-width="6" />
      <path
        d="M0,0L60,30M60,0L0,30"
        clip-path={`url(#${clip})`}
        stroke="var(--color-flag-uk-red)"
        stroke-width="4"
      />
      <path d="M30,0v30M0,15h60" stroke="var(--color-flag-white)" stroke-width="10" />
      <path d="M30,0v30M0,15h60" stroke="var(--color-flag-uk-red)" stroke-width="6" />
    </>
  );
}
