import index from "../index.html";

/**
 * The site while it is worked on (ADR 0002): Bun's own server, bundling `index.html` and what it
 * links with the plugins in `bunfig.toml`, and reloading the page when a file changes. Every
 * path is the app, which knows its routes, except the pages ratsnest made, which are files.
 */
const server = Bun.serve({
  port: Number(process.env.PORT ?? 3000),
  development: { hmr: true, console: true },
  routes: {
    "/pages/*": async (request) => {
      const name = new URL(request.url).pathname.slice("/pages/".length);
      const file = Bun.file(`pages/${name}`);
      if (name.includes("/") || !(await file.exists())) {
        return new Response("Not found", { status: 404 });
      }
      return new Response(file);
    },
    "/*": index,
  },
});

console.log(`Rnest is at ${server.url}`);
