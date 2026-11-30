import ernest from "./ernest.webp";

/**
 * The site's mark (ADR 0017): Ernest, ratsnest's mascot, from its `doc/ernest.webp`, shrunk to
 * 128 px wide and cropped to his face, round, by the stylesheet. Decoration: the link around it
 * names where it goes.
 */
export function Ernest() {
  return (
    <img
      src={ernest}
      alt=""
      width="128"
      height="201"
      class="size-8 shrink-0 rounded-full border border-line/40 object-cover object-[50%_28%]"
    />
  );
}
