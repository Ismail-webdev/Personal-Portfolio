import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import prerenderPages from "./scripts/prerenderPages.js";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss({}), prerenderPages()],
  build: {
    // The vendor file is ~150 KB gzipped (React, Framer Motion, i18next, form libraries).
    chunkSizeWarningLimit: 500,
    rollupOptions: {
      output: {
        // All libraries in one "vendor" file, your own code in another.
        // Libraries rarely change, so browsers keep the vendor file cached when you update the site.
        // (Splitting libraries into several files can break their load order, so keep them together.)
        manualChunks(id) {
          if (id.includes("node_modules")) return "vendor";
        },
      },
    },
  },
});
