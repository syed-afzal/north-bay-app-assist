import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  envDir: "./env",
  resolve: {
    alias: {
      "@app": path.resolve(process.cwd(), "src"),
    },
  },
  server: {
    port: 3000,
  },
});
