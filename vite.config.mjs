import { defineConfig } from "vite";

import { inputs, pageLayout } from "./pages.mjs";
export default defineConfig({
  plugins: [pageLayout],
  root: "src",
  base: "./",
  build: {
    rollupOptions: {
      input: [
        ...inputs,
        "src/index.html",
        "src/ready-plaster.html",
        "src/tile-fix-111.html",
        "src/references.html",
      ],
    },
    outDir: "../dist",
    emptyOutDir: true,
  },
});
