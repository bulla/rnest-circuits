import { type Site, site } from "../scripts/site" with { type: "macro" };

/**
 * The circuits the site shows, in `circuits.json`'s order, worked out when the site is bundled
 * (ADR 0005): their addresses, names and pictures, and the one orientation of their pages.
 */
export const SITE: Site = site();
