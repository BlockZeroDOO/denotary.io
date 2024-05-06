import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";
import paths from "vite-tsconfig-paths";
import pluginRewriteAll from 'vite-plugin-rewrite-all';
import basicSsl from '@vitejs/plugin-basic-ssl'
import * as path from "path";

export default defineConfig({
  plugins: [
    react(),
    paths(),
    svgr(),
    pluginRewriteAll(),
    // basicSsl()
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
    },
  },
  resolve: {
    alias: {
      '@icons': path.resolve(__dirname, 'src/assets/icons'),
      '@img': path.resolve(__dirname, 'src/assets/img'),
      '@api': path.resolve(__dirname, 'src/api'),
      '@components': path.resolve(__dirname, 'src/components'),
      '@hooks': path.resolve(__dirname, 'src/hooks'),
      '@library': path.resolve(__dirname, 'src/library'),
      '@store': path.resolve(__dirname, 'src/store'),
      '@utils': path.resolve(__dirname, 'src/utils'),
      '@widgets': path.resolve(__dirname, 'src/widgets'),
    }
  }
});
