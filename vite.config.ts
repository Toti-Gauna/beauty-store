import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import { readdirSync } from 'node:fs';

const pages = Object.fromEntries(readdirSync(__dirname).filter((f: string) => f.endsWith('.html')).map((f: string) => [f.replace('.html', ''), resolve(__dirname, f)]));

export default defineConfig({
  base: './',
  build: { rollupOptions: { input: pages }, assetsInlineLimit: 0, chunkSizeWarningLimit: 900 },
  server: { host: true }
});
