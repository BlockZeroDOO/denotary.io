import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";
import svgr from "vite-plugin-svgr";
import paths from "vite-tsconfig-paths";
import pluginRewriteAll from 'vite-plugin-rewrite-all';
import * as path from "path";

export default defineConfig(({ ssrBuild }) => ({
  plugins: [
    react(),
    paths(),
    svgr(),
    pluginRewriteAll(),
  ],
  define: {
    __SSR__: ssrBuild,
  },
  envPrefix: [
    "REACT",
    "API",
    "PORT",
    "PUBLIC",
    "USER"
  ],
  ssr: {
    // Tell Vite the entry point in dev mode for SSR.
    noExternal: [
      'react-router-dom', 
      '@reduxjs/toolkit', 
      'react-redux',
      // Ensure Redux dependencies are properly bundled for SSR
      'redux',
      'redux-thunk'
    ],
    target: 'node'
  },
  build: {
    minify: 'terser', // Enable minification for production builds
    rollupOptions: ssrBuild ? {
      input: 'src/entry-server.tsx',
      output: {
        format: 'es',
        // Ensure proper module export for SSR
        exports: 'named'
      }
    } : {
      input: 'index.html'
    }
  },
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
      overlay: false,
      // Set clientPort to 443 for HTTPS reverse proxy scenarios
      clientPort: 443
    },
    allowedHosts: true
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
      '@constants': path.resolve(__dirname, 'src/constants'),
    }
  }
}));
