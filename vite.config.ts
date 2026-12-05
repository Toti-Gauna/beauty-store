import { defineConfig, type Plugin } from 'vite';
import { resolve } from 'node:path';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { CATALOG, storeUrl } from './src/data/catalog.js';

const pages = Object.fromEntries(
  readdirSync(__dirname)
    .filter((f: string) => f.endsWith('.html'))
    .map((f: string) => [f.replace('.html', ''), resolve(__dirname, f)])
);
const SITE = (process.env.SITE_URL || 'https://toti-gauna.github.io/beauty-store/').replace(/\/?$/, '/');

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/**
 * One static page per product (product-<id>.html), so every product has a link that opens it,
 * its own title and description, a preview image for chats and social, and structured data.
 * The page is the built product.html with its head rewritten; the app reads the id from the body.
 * In dev the same URLs are rewritten to product.html?p=<id>.
 */
function productPages(): Plugin {
  return {
    name: 'product-pages',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const m = req.url && req.url.match(/^\/product-([\w-]+)\.html/);
        if (m) req.url = '/product.html?p=' + m[1];
        next();
      });
    },
    closeBundle() {
      const out = resolve(__dirname, 'dist');
      let shell: string;
      try {
        shell = readFileSync(resolve(out, 'product.html'), 'utf8');
      } catch {
        return;
      }
      for (const p of CATALOG as any[]) {
        const title = `${p.name} · facelove concept`;
        const url = `${SITE}product-${p.id}.html`;
        const img = SITE + p.img;
        const ld = {
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: p.name,
          description: p.copy,
          image: img,
          brand: { '@type': 'Brand', name: 'Facelove' },
          url: storeUrl(p)
        };
        const head = [
          `<title>${esc(title)}</title>`,
          `<link rel="preload" as="image" href="${p.spin}" fetchpriority="high">`,
          `<meta name="description" content="${esc(p.copy)}">`,
          `<link rel="canonical" href="${esc(storeUrl(p))}">`,
          `<meta property="og:type" content="product">`,
          `<meta property="og:title" content="${esc(title)}">`,
          `<meta property="og:description" content="${esc(p.copy)}">`,
          `<meta property="og:image" content="${esc(img)}">`,
          `<meta property="og:url" content="${esc(url)}">`,
          `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`
        ].join('\n');
        const html = shell
          .replace(/<title>[\s\S]*?<\/title>/, '')
          .replace(/<meta name="description"[^>]*>/, '')
          .replace(/<meta property="og:[^"]+"[^>]*>\n?/g, '')
          .replace('</head>', head + '\n</head>')
          .replace('<body class="theme-light">', `<body class="theme-light" data-product="${p.id}">`)
          .replace(`data-props='{}'`, `data-props='{"product":"${p.id}"}'`);
        writeFileSync(resolve(out, `product-${p.id}.html`), html);
      }
    }
  };
}

export default defineConfig({
  base: './',
  plugins: [productPages()],
  build: { rollupOptions: { input: pages }, assetsInlineLimit: 0, chunkSizeWarningLimit: 900 },
  server: { host: true }
});
