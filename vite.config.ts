import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { createHash } from 'node:crypto';

export default defineConfig({
  plugins: [react(), tailwindcss(), {
    name: 'offline-learning',
    apply: 'build',
    enforce: 'post',
    generateBundle(_options, bundle) {
      const assets = Object.keys(bundle).filter(file => !file.endsWith('.map')).sort();
      const hash = createHash('sha256');
      for (const file of assets) {
        const entry = bundle[file];
        hash.update(file).update(entry.type === 'chunk' ? entry.code : entry.source);
      }
      const version = 'kbs-learn-shell-' + hash.digest('hex').slice(0,16);
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: `
const version = ${JSON.stringify(version)};
const files = ${JSON.stringify(assets.map(file => '/' + file))};
self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(files.map(file => new Request(file, { cache: 'reload' })))));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('kbs-learn-shell-') && key !== version)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.startsWith('/api/')) return;
  const file = event.request.mode === 'navigate' ? '/index.html' : url.pathname;
  if (!files.includes(file)) return;
  event.respondWith(caches.open(version).then(cache => cache.match(file)).then(hit => hit || fetch(event.request)));
});
` });
    },
  }],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:9042',
        changeOrigin: true,
      },
    },
  },
});
