import type { Board } from "../../scripts/site";
import type { Language } from "./language";

/** The credits the About page gives, in its order (ADR 0022). */
export const CREDIT_IDS = ["drawing", "ernest", "ratsnest", "nunito", "icons", "cards"] as const;
export type CreditId = (typeof CREDIT_IDS)[number];

export interface CreditWords {
  title: string;
  text: string;
}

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
    /** The link to the About page (ADR 0022). */
    about: string;
    /** The language menu's button, by the language in force (ADR 0020). */
    language: string;
    /** The theme switch, by the theme in force and what a click gives (ADR 0021). */
    darkNow: string;
    lightNow: string;
  };
  home: {
    title: string;
    lead: string;
    /** The search box's name, to a screen reader (ADR 0023). */
    search: string;
    /** What the box shows while empty. */
    searchHint: string;
    /** The line when no circuit's name holds the words typed. */
    noMatch: string;
    /** The board a circuit starts from, under its name on its card (ADR 0024). */
    board: {
      pico: string;
      zero: string;
      /** Batteries, or a Li-Po cell: every supply but 5 V, by its voltage. */
      battery: (volts: number) => string;
      /** A USB charger into a breakout board, at 5 V. */
      usb: (volts: number) => string;
    };
  };
  circuit: {
    /** The frame's name, to a screen reader. */
    frame: (name: string) => string;
  };
  missing: {
    title: string;
    lead: string;
  };
  /** The About page (ADR 0022): Ernest, his story from ratsnest's README, and the credits. */
  about: {
    title: string;
    picture: string;
    story: string;
    creditsTitle: string;
    credits: Record<CreditId, CreditWords>;
    /** The two links each credit can have. */
    source: string;
    licence: string;
    trademarks: string;
  };
}

const en: Words = {
  site: "Rnest",
  name: "English",
  bar: {
    label: "Rnest",
    home: "Rnest, all the circuits",
    circuits: "Circuits",
    about: "About",
    language: "Language: English",
    darkNow: "Dark theme, switch to light",
    lightNow: "Light theme, switch to dark",
  },
  home: {
    title: "Circuits",
    lead: "Pick a circuit to build on a breadboard, step by step.",
    search: "Search the circuits by name",
    searchHint: "Search by name",
    noMatch: "No circuit has those words in its name.",
    board: {
      pico: "Pico 2 W",
      zero: "Zero 2 W",
      battery: (volts) => `Battery supply, ${volts}\u00a0V`,
      usb: (volts) => `USB supply, ${volts}\u00a0V`,
    },
  },
  circuit: {
    frame: (name) => `How to build ${name}`,
  },
  missing: {
    title: "No circuit here",
    lead: "This address is not one of the circuits.",
  },
  about: {
    title: "About",
    picture: "Ernest, a grey rat, holding a bundle of jumper wires",
    story:
      "Having rewired just about every cable in his home, Ernest still has some juice to spare. While his neighbours rebuild their once-working power grid, Ernest definitely needs a side project... Help him focus on new challenges, and give him great, slick schematics for his next circuitry adventure.",
    creditsTitle: "Credits",
    credits: {
      drawing: {
        title: "The drawing of the Pico and the breadboard",
        text: "Every wiring page draws the Raspberry Pi Pico 2 W and the breadboard as an adaptation of the Pico 2 W pinout, Figure 2 of the Raspberry Pi Pico 2 W Datasheet, © Raspberry Pi Ltd, under CC BY-SA 4.0. The wiring pages are shared under the same licence. Changes were made: the board is redrawn from the datasheet's dimensions, with fewer labels, colours that read well, and no logo. A circuit on a Raspberry Pi Zero 2 W has its Zero drawn by ratsnest itself, from the dimensions in Raspberry Pi's mechanical drawing of the board, nothing traced or copied from it, under the same licence.",
      },
      ernest: {
        title: "Ernest's photo",
        text: "Ernest began as a photo of Baby, a pet rat, taken by Maaique: a still from her video Baby eating spaghetti, which went round the world in 2015. The spaghetti in his paws became a bundle of jumper wires. The photo is Maaique's, and is not under this site's MIT licence.",
      },
      ratsnest: {
        title: "ratsnest",
        text: "Every wiring page is made by ratsnest, from a circuit written as one declarative file. ratsnest is open source, under the MIT licence.",
      },
      nunito: {
        title: "Nunito",
        text: "The site and its wiring pages are set in Nunito, by the Nunito Project Authors, under the SIL Open Font License 1.1.",
      },
      icons: {
        title: "Phosphor Icons",
        text: "The icons in the bar are Phosphor Icons, by Phosphor Icons and contributors, under the MIT licence.",
      },
      cards: {
        title: "The cards' pictures",
        text: "The circuits' pictures on the home page are drawn after scratchpi's circuit tiles, by the same author, under the MIT licence.",
      },
    },
    source: "Source",
    licence: "Licence",
    trademarks:
      "Raspberry Pi, Raspberry Pi Pico and Raspberry Pi Zero are trademarks of Raspberry Pi Ltd. Rnest is not affiliated with, endorsed by, or sponsored by Raspberry Pi Ltd.",
  },
};

const fr: Words = {
  site: "Rnest",
  name: "Français",
  bar: {
    label: "Rnest",
    home: "Rnest, tous les circuits",
    circuits: "Circuits",
    about: "À propos",
    language: "Langue : français",
    darkNow: "Thème sombre, passer au clair",
    lightNow: "Thème clair, passer au sombre",
  },
  home: {
    title: "Circuits",
    lead: "Choisissez un circuit à monter, étape par étape.",
    search: "Chercher un circuit par son nom",
    searchHint: "Chercher par nom",
    noMatch: "Aucun circuit n’a ces mots dans son nom.",
    board: {
      pico: "Pico 2 W",
      zero: "Zero 2 W",
      battery: (volts) => `Batterie, ${String(volts).replace(".", ",")}\u00a0V`,
      usb: (volts) => `Alimentation USB, ${String(volts).replace(".", ",")}\u00a0V`,
    },
  },
  circuit: {
    frame: (name) => `Comment monter ${name}`,
  },
  missing: {
    title: "Aucun circuit ici",
    lead: "Cette adresse n’est pas celle d’un circuit.",
  },
  about: {
    title: "À propos",
    picture: "Ernest, un rat gris, tenant un faisceau de fils de connexion",
    story:
      "Après avoir recâblé à peu près tous les fils de sa maison, Ernest a encore de l’énergie à revendre. Pendant que ses voisins reconstruisent leur réseau électrique, qui marchait si bien autrefois, Ernest a vraiment besoin d’un nouveau défi... Aidez-le à se lancer, en lui fournissant un beau schéma de circuit, bien net, pour sa prochaine aventure.",
    creditsTitle: "Crédits",
    credits: {
      drawing: {
        title: "Le dessin du Pico et de la plaque d’essai",
        text: "Chaque page de câblage dessine le Raspberry Pi Pico 2 W et la plaque d’essai d’après le brochage du Pico 2 W, figure 2 de la fiche technique du Raspberry Pi Pico 2 W, © Raspberry Pi Ltd, sous licence CC BY-SA 4.0. Les pages de câblage sont partagées sous la même licence. Des modifications ont été faites : la carte est redessinée d’après les cotes de la fiche technique, avec moins d’étiquettes, des couleurs plus lisibles, et sans logo. Un circuit sur un Raspberry Pi Zero 2 W a son Zero dessiné par ratsnest lui-même, d’après les cotes du dessin mécanique de la carte publié par Raspberry Pi, sans rien en calquer ni en copier, sous la même licence.",
      },
      ernest: {
        title: "La photo d’Ernest",
        text: "Ernest est né d’une photo de Baby, un rat de compagnie, prise par Maaique : une image de sa vidéo Baby eating spaghetti, qui a fait le tour du monde en 2015. Les spaghettis entre ses pattes sont devenus un faisceau de fils de connexion. La photo appartient à Maaique, et n’est pas sous la licence MIT de ce site.",
      },
      ratsnest: {
        title: "ratsnest",
        text: "Chaque page de câblage est faite par ratsnest, à partir d’un circuit écrit en un seul fichier déclaratif. ratsnest est un logiciel libre, sous licence MIT.",
      },
      nunito: {
        title: "Nunito",
        text: "Le site et ses pages de câblage sont composés en Nunito, des Nunito Project Authors, sous licence SIL Open Font License 1.1.",
      },
      icons: {
        title: "Phosphor Icons",
        text: "Les icônes de la barre sont des Phosphor Icons, de Phosphor Icons et ses contributeurs, sous licence MIT.",
      },
      cards: {
        title: "Les images des cartes",
        text: "Les images des circuits sur la page d’accueil sont dessinées d’après les tuiles de circuits de scratchpi, du même auteur, sous licence MIT.",
      },
    },
    source: "Source",
    licence: "Licence",
    trademarks:
      "Raspberry Pi, Raspberry Pi Pico et Raspberry Pi Zero sont des marques de Raspberry Pi Ltd. Rnest n’est ni affilié à Raspberry Pi Ltd, ni approuvé ou parrainé par elle.",
  },
};

export const WORDS: Record<Language, Words> = { en, fr };

export function wordsOf(language: Language): Words {
  return WORDS[language];
}

/** The board a circuit starts from, as its card says it in a language (ADR 0024). */
export function sayBoard(language: Language, board: Board): string {
  const words = WORDS[language].home.board;
  if (board.kind !== "supply") return words[board.kind];
  return board.volts === 5 ? words.usb(board.volts) : words.battery(board.volts);
}
