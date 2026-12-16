import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  if (!env.VITE_SITE_URL) process.env.VITE_SITE_URL = "https://bili.onrender.com";
  return {
    plugins: [react()],
    server: {
      // Ishlab chiqishda API so'rovlari Django'ga (8000-port) boradi
      proxy: { "/api": "http://127.0.0.1:8000", "/django-admin": "http://127.0.0.1:8000" },
    },
    build: { outDir: "dist", chunkSizeWarningLimit: 900 },
  };
});
