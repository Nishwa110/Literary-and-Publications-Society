import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Netlify: build plain static HTML pages (no server needed).
// Without STATIC=1 the config behaves as before (Lovable).
const isStatic = process.env["STATIC"] === "1";

export default defineConfig({
  ...(isStatic ? { nitro: false as const } : {}),
  tanstackStart: {
    server: { entry: "server" },
    ...(isStatic
      ? {
          prerender: { enabled: true, crawlLinks: true, autoSubfolderIndex: true },
          pages: ["/", "/domains", "/events", "/publications", "/contact", "/recruitment"].map(
            (path) => ({ path }),
          ),
        }
      : {}),
  },
});
