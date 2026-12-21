import { defineConfig } from "vite";

export default defineConfig({
  root: "src",
  base: "./",
  build: {
    rollupOptions: {
      input: [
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
