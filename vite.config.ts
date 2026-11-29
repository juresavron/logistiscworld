import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => ({
  resolve: { alias: { "@logisticsworld/i18n": new URL("./src/i18n", import.meta.url).pathname } },
  plugins: [
    tailwindcss(),
    // The Node build is only for direct handler smoke checks. Deployment uses Workers.
    ...(mode === "node-smoke" ? [] : [cloudflare({ viteEnvironment: { name: "ssr" } })]),
    tanstackStart(),
    react({ jsxImportSource: "@logisticsworld/i18n" }),
  ],
  server: { port: 4173, allowedHosts: ["terminal.local"] },
  ssr: mode === "node-smoke" ? { external: ["cloudflare:workers"] } : undefined,
  build: mode === "node-smoke" ? { rollupOptions: { external: ["cloudflare:workers"] } } : undefined,
}));
