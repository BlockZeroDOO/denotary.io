import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";
import paths from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [
    react(),
    paths(),
    svgr()
  ],
  envPrefix: [
    "REACT",
    "API",
    "PORT",
    "PUBLIC",
    "USER"
  ],
  preview: {
    host: process.env.HOST ?? '0.0.0.0',
    port: +(process.env.PORT ?? 3000),
    proxy: {
      '/api': process.env.REACT_APP_API_HOST ?? 'http://localhost:14701'
    }
  },
  server: {
    host: process.env.HOST ?? '0.0.0.0',
    port: +(process.env.PORT ?? 3000),
    proxy: {
      '/api': process.env.REACT_APP_API_HOST ?? 'http://localhost:14701'
    },
    hmr: {
      overlay: false
    }
  }
});
