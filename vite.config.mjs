import { defineConfig } from "vite";

export default defineConfig({
  root: "src",
  base: "./",
  build: {
    rollupOptions: { input: ["src/index.html", "src/ready-plaster.html"] },
    outDir: "../dist",
    emptyOutDir: true,
  },
});
