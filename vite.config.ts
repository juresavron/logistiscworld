import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { siteEditions } from "./src/domain/editions";

export default defineConfig(({ mode }) => ({
  plugins: [
    tailwindcss(),
    // The Node build is only for direct handler smoke checks. Deployment uses Workers.
    ...(mode === "node-smoke" ? [] : [cloudflare({ viteEnvironment: { name: "ssr" } })]),
    tanstackStart(),
    react(),
  ],
  server: { port: 4173, allowedHosts: ["terminal.local", ...siteEditions.flatMap(edition => [...edition.hostnames])] },
  ssr: mode === "node-smoke" ? { external: ["cloudflare:workers"] } : undefined,
  build: mode === "node-smoke" ? { rollupOptions: { external: ["cloudflare:workers"] } } : undefined,
}));
