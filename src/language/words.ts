import type { Language } from "./language";

/**
 * Every word the site writes, in each language (ADR 0008), in typed tables rather than an i18n
 * library. A word missing from one language does not compile.
 *
 * French writes a thin space, U+2009, where its typography wants a narrow no-break space before
 * `:`, `;`, `?` and `!`: Nunito has no U+202F (ADR 0013), and `font.test.ts` fails on it.
 */
export interface Words {
  /** The site's name, in its bar and its tab. */
  site: string;
  /** The language's own name for itself, in the language menu (ADR 0020). */
  name: string;
  bar: {
    /** What the bar's links are, to a screen reader. */
    label: string;
    /** The mark's link home. */
    home: string;
    /** The link to the circuits, on every page (ADR 0019). */
    circuits: string;
    /** The language menu's button, by the language in force (ADR 0020). */
    language: string;
    /** The theme switch, by the theme in force and what a click gives (ADR 0021). */
    darkNow: string;
    lightNow: string;
  };
  home: {
    title: string;
    lead: string;
  };
  circuit: {
    /** The frame's name, to a screen reader. */
    frame: (name: string) => string;
  };
  missing: {
    title: string;
    lead: string;
  };
}

const en: Words = {
  site: "Rnest",
  name: "English",
  bar: {
    label: "Rnest",
    home: "Rnest, all the circuits",
    circuits: "Circuits",
    language: "Language: English",
    darkNow: "Dark theme, switch to light",
    lightNow: "Light theme, switch to dark",
  },
  home: {
    title: "Circuits",
    lead: "Pick a circuit to build on a breadboard, step by step.",
  },
  circuit: {
    frame: (name) => `How to build ${name}`,
  },
  missing: {
    title: "No circuit here",
    lead: "This address is not one of the circuits.",
  },
};

const fr: Words = {
  site: "Rnest",
  name: "Français",
  bar: {
    label: "Rnest",
    home: "Rnest, tous les circuits",
    circuits: "Circuits",
    language: "Langue : français",
    darkNow: "Thème sombre, passer au clair",
    lightNow: "Thème clair, passer au sombre",
  },
  home: {
    title: "Circuits",
    lead: "Choisissez un circuit à monter sur une plaque d’essai, étape par étape.",
  },
  circuit: {
    frame: (name) => `Comment monter ${name}`,
  },
  missing: {
    title: "Aucun circuit ici",
    lead: "Cette adresse n’est pas celle d’un circuit.",
  },
};

export const WORDS: Record<Language, Words> = { en, fr };

export function wordsOf(language: Language): Words {
  return WORDS[language];
}
