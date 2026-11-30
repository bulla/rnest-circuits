import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  expectedPages,
  expectedRatsnest,
  MANIFEST,
  manifestText,
  PAGE_LANGUAGES,
  PAGE_THEMES,
  PAGES,
  pageName,
  pagesOnDisk,
  ROOT,
  readManifest,
  sha1Of,
  staleness,
} from "./manifest";

/**
 * `bun run pages` (ADR 0006): makes the pages of every circuit in `circuits.json` that are
 * missing or stale, with the installed ratsnest, writes what made them into each entry's
 * `generated`, and removes every page no entry asks for. A circuit whose pages are fresh is left
 * alone, so a run after one circuit changed makes four pages.
 *
 * It refuses to run with any ratsnest but the one `ratsnest.json` names, since a page is only as
 * fresh as the ratsnest that made it.
 */

const executable = Bun.which("rnest") ?? Bun.which("ratsnest");
if (!executable) {
  console.error("ratsnest is not installed: see https://github.com/bulla/ratsnest#get-started");
  process.exit(1);
}

const expected = expectedRatsnest();
const installed = Bun.spawnSync([executable, "--version"]).stdout.toString().trim();
if (installed !== expected) {
  console.error(
    `ratsnest.json expects ratsnest ${expected}, and ${installed} is installed. ` +
      `Run \`rnest update\` to move the project, or install ${expected}.`,
  );
  process.exit(1);
}

const manifest = readManifest();
mkdirSync(PAGES, { recursive: true });

let made = 0;
for (const entry of manifest.circuits) {
  const reasons = staleness(entry, manifest.orientation, expected);
  if (reasons.length === 0) continue;
  console.log(`${entry.circuit}: ${reasons.join("; ")}`);

  const runs = PAGE_THEMES.flatMap((theme) =>
    PAGE_LANGUAGES.map(async (language) => {
      const out = join(PAGES, pageName(entry.circuit, manifest.orientation, theme, language));
      const run = Bun.spawn(
        [
          executable,
          "generate",
          `circuits/${entry.circuit}.ts`,
          "--orientation",
          String(manifest.orientation),
          "--theme",
          theme,
          "--language",
          language,
          "--out",
          out,
        ],
        { cwd: ROOT, stdout: "pipe", stderr: "pipe" },
      );
      if ((await run.exited) !== 0) {
        throw new Error(`${out}: ${await new Response(run.stderr).text()}`);
      }
    }),
  );
  await Promise.all(runs);

  entry.generated = { sha1: sha1Of(entry.circuit), ratsnest: expected };
  made += runs.length;
}

const wanted = expectedPages(manifest);
const removed = pagesOnDisk().filter((name) => !wanted.has(name));
for (const name of removed) rmSync(join(PAGES, name));

writeFileSync(MANIFEST, manifestText(manifest));

console.log(
  `${made} page${made === 1 ? "" : "s"} made, ${removed.length} removed` +
    (removed.length > 0 ? `: ${removed.join(", ")}` : "") +
    `. ${wanted.size} pages for ${manifest.circuits.length} circuits.`,
);
