import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import vue from "@vitejs/plugin-vue";
import path from "node:path";

export default defineConfig({
  plugins: [react(), vue()],
  base: "/static/frontend/",
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "../src"),
      "next/link": path.resolve(__dirname, "./src/next/link.tsx"),
      "next/image": path.resolve(__dirname, "./src/next/image.tsx"),
      "next/navigation": path.resolve(__dirname, "./src/next/navigation.ts")
    }
  },
  publicDir: path.resolve(__dirname, "../public"),
  build: {
    outDir: path.resolve(__dirname, "../static/frontend"),
    emptyOutDir: true,
    manifest: true,
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html")
      }
    }
  },
  server: {
    port: 4173
  }
});
