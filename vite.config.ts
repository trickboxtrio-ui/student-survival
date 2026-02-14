import { defineConfig } from "vite";

export default defineConfig(({ mode }) => {
  // DEV-ONLY server import (never runs on Netlify)
  if (mode === "development") {
    import("./server").catch(() => {
      // server is optional in dev, ignore if missing
    });
  }

  return {
    base: "/",
    build: {
      outDir: "dist/spa",
      emptyOutDir: true,
    },
    server: {
      port: 5173,
    },
  };
});
