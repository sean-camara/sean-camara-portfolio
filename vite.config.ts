import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "preview-static-routes",
      configurePreviewServer({ config, middlewares }) {
        // Match the deployed trailing-slash URLs and custom 404 in Vite preview.
        const dist = resolve(config.root, config.build.outDir);
        const routes = new Set(
          readdirSync(resolve(dist, "work")).map((slug) => `/work/${slug}/`),
        );
        const notFound = readFileSync(resolve(dist, "404.html"));
        middlewares.use((request, response, next) => {
          const [path, query] = (request.url ?? "/").split("?", 2);
          const route = path.replace(/\/index\.html$/, "/");
          if (route === "/" || routes.has(route) || path === "/404.html")
            return next();
          if (path.includes(".") && !path.endsWith(".html")) return next();
          if (routes.has(`${path}/`)) {
            response.writeHead(308, {
              Location: `${path}/${query ? `?${query}` : ""}`,
            });
            return response.end();
          }
          response.writeHead(404, {
            "Content-Type": "text/html; charset=utf-8",
          });
          response.end(notFound);
        });
      },
    },
  ],
  server: {
    allowedHosts: [".trycloudflare.com"],
  },
});
