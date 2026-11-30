import { cpSync, existsSync, rmSync } from "node:fs";
import tailwind from "bun-plugin-tailwind";
import { solid } from "./solid-plugin";

/**
 * The site, built into `dist/` (ADR 0002): `index.html` and everything it links, bundled and
 * minified, with Solid's production build. Then the pages ratsnest made (ADR 0006), copied as
 * they are, since each is a document of its own.
 *
 * Every asset is under `/assets/`, named by its hash, and linked from the root, so that a page
 * opened at `/fr/circuits/rgb-buttons` finds its script, and Netlify can cache them for a year
 * (ADR 0014).
 */
const DIST = "dist";

rmSync(DIST, { recursive: true, force: true });

const result = await Bun.build({
  entrypoints: ["./index.html"],
  outdir: DIST,
  publicPath: "/",
  minify: true,
  sourcemap: "linked",
  target: "browser",
  conditions: ["browser", "production"],
  define: { "process.env.NODE_ENV": '"production"' },
  naming: {
    entry: "[dir]/[name].[ext]",
    chunk: "assets/[name]-[hash].[ext]",
    asset: "assets/[name]-[hash].[ext]",
  },
  plugins: [tailwind, solid()],
});

if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}

if (existsSync("pages")) cpSync("pages", `${DIST}/pages`, { recursive: true });

for (const output of result.outputs) {
  console.log(`${output.path.slice(process.cwd().length + 1)}  ${output.size} B`);
}
