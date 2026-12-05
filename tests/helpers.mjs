// Shared setup for the end-to-end tests: serve the built site with `vite preview` and drive Chrome.
import { preview } from 'vite';
import puppeteer from 'puppeteer-core';

const CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';

export async function startSite() {
  const server = await preview({ preview: { port: 4399, strictPort: true, host: '127.0.0.1' }, logLevel: 'silent' });
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--no-sandbox'] });
  const base = 'http://127.0.0.1:4399/';
  return {
    base,
    browser,
    async page(width = 1440) {
      const p = await browser.newPage();
      await p.setViewport({ width, height: width > 800 ? 900 : 844, isMobile: width < 800, hasTouch: width < 800 });
      p.errors = [];
      p.on('pageerror', e => p.errors.push(e.message));
      p.on('console', m => {
        if (m.type() === 'error' && !/ERR_FAILED|404|real-output/.test(m.text())) p.errors.push(m.text());
      });
      // skip the page transition and start each test with a clean device
      await p.evaluateOnNewDocument(() => {
        try {
          if (sessionStorage.getItem('t_init')) return;
          localStorage.clear();
          sessionStorage.setItem('t_init', '1');
          sessionStorage.setItem('fl_seen', '1');
          localStorage.setItem('fl3_prefs', JSON.stringify({ comfort: true }));
        } catch (e) {}
      });
      return p;
    },
    async close() {
      await browser.close();
      await new Promise(r => server.httpServer.close(r));
    }
  };
}

export const wait = ms => new Promise(r => setTimeout(r, ms));
export async function open(p, url) {
  await p.goto(url, { waitUntil: 'networkidle0' });
  await wait(500);
}
