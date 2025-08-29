import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import compression from 'compression';
import serveStatic from 'serve-static';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProduction = process.env.NODE_ENV === 'production';
const port = process.env.PORT || 3000;
const base = process.env.BASE || '/';

// Create http server
const app = express();

// Add compression middleware
app.use(compression());

// Add Vite or respective production middlewares
let vite;
if (!isProduction) {
  const { createServer } = await import('vite');
  console.log(`Server is dev vite`);
  vite = await createServer({
    server: { middlewareMode: true },
    appType: 'custom',
    base
  });
  app.use(vite.middlewares);
} else {
  app.use(base, serveStatic(path.resolve(__dirname, 'dist/client'), {
    index: false
  }));
}

// Serve HTML
app.use('*', async (req, res) => {
  try {
    let url = req.originalUrl.replace(base, '');
    // Ensure URL starts with slash for React Router compatibility
    if (!url.startsWith('/')) {
      url = '/' + url;
    }

    let template;
    let render;
    if (!isProduction) {
      // Always read fresh template in development
      template = await fs.promises.readFile(
        path.resolve(__dirname, 'index.html'),
        'utf-8'
      );
      template = await vite.transformIndexHtml(url, template);
      render = (await vite.ssrLoadModule('/src/entry-server.tsx')).render;
    } else {
      template = await fs.promises.readFile(
        path.resolve(__dirname, 'dist/client/index.html'),
        'utf-8'
      );
      render = (await import('./dist/server/entry-server.js')).render;
    }

    const rendered = await render(url, {});
    const html = template
      .replace(`<!--app-head-->`, rendered.head || '')
      .replace(`<!--app-html-->`, rendered.html || '');

    res.status(200).set({ 'Content-Type': 'text/html' }).send(html);
  } catch (e) {
    if (!isProduction) {
      vite?.ssrFixStacktrace(e);
    }
    console.log(e.stack);
    res.status(500).end(e.stack);
  }
});

// Start http server
app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`);
});