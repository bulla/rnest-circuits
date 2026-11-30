import { transform } from "@solidjs/compiler";
import type { BunPlugin } from "bun";

/**
 * Solid 2's JSX, compiled by its own compiler (ADR 0003). Every `.tsx` file goes through
 * `transform()`, and what comes back is still TypeScript, so Bun is told to read it as TSX.
 *
 * `dev` turns on the compiler's development output: names for the reactive graph, which the
 * production runtime ignores. The development server and the tests take it; the build does not.
 */
export function solid(options: { dev?: boolean } = {}): BunPlugin {
  return {
    name: "solid",
    setup(build) {
      build.onLoad({ filter: /\.tsx$/ }, async ({ path }) => {
        const { code } = transform(await Bun.file(path).text(), {
          filename: path,
          generate: "dom",
          dev: options.dev ?? false,
        });
        return { contents: code, loader: "tsx" };
      });
    },
  };
}

/** What `bunfig.toml` loads for the development server, which takes a plugin as a module. */
export default solid({ dev: true });
