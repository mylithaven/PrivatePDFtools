import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

function collectDistAssets(dir: string, root: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectDistAssets(full, root));
      continue;
    }
    const rel = path.relative(root, full).split(path.sep).join('/');
    if (rel === 'sw.js' || rel === '_headers' || rel.endsWith('.map') || rel.startsWith('tesseract/')) continue;
    if (/\.(html|js|mjs|css|json|svg|png|ico|woff2?)$/i.test(rel)) {
      results.push(`/${rel}`);
    }
  }
  return results;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Injects exact built app shell, lazy chunks, and worker URLs into dist/sw.js.
      {
        name: 'generate-sw-precache',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const swPath = path.join(distDir, 'sw.js');
          if (!fs.existsSync(distDir) || !fs.existsSync(swPath)) {
            return;
          }
          const urls = Array.from(new Set(['/', ...collectDistAssets(distDir, distDir)])).sort();
          const hash = crypto
            .createHash('sha256')
            .update(urls.join('\n'))
            .digest('hex')
            .slice(0, 10);
          let swContent = fs.readFileSync(swPath, 'utf8');
          swContent = swContent.replace(
            /const CACHE_NAME = '[^']*';/,
            `const CACHE_NAME = 'private-toolkit-${hash}';`
          );
          swContent = swContent.replace(
            /const PRECACHE_URLS = \[[\s\S]*?\];/,
            `const PRECACHE_URLS = ${JSON.stringify(urls, null, 2)};`
          );
          fs.writeFileSync(swPath, swContent, 'utf8');
        },
      },
      // In dev mode, replace /sw.js with a self-unregistering cleanup worker so any
      // previously registered SW stops serving stale cache-first Vite modules.
      {
        name: 'dev-sw-cleanup',
        apply: 'serve',
        configureServer(server) {
          server.middlewares.use('/sw.js', (_req, res) => {
            res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
            res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
            res.end(`
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('private-toolkit-')).map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) => Promise.all(clients.map((c) => c.navigate(c.url).catch(() => undefined))))
  );
});
`);
          });
        },
      },
    ],
    // Pre-bundle React and all lazy-loaded dependencies at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: [
        'react',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'react-dom',
        'react-dom/client',
        'lucide-react',
        'pdf-lib',
        'pdfjs-dist',
        'jszip',
        'tesseract.js',
      ],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
