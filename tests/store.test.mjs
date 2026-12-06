// End-to-end checks on the built site (run `npm run build` first). Chrome path: CHROME_PATH.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { startSite, open, wait } from './helpers.mjs';
import { CATALOG } from '../src/data/catalog.js';

let site;
before(async () => {
  site = await startSite();
});
after(async () => {
  await site?.close();
});

test('every product has its own page, title and heading', async () => {
  const p = await site.page();
  for (const prod of CATALOG) {
    await open(p, site.base + 'product-' + prod.id + '.html');
    assert.equal(await p.title(), prod.name + ' · facelove concept');
    assert.equal(await p.$eval('.gl-buy h1', e => e.textContent.trim()), prod.name);
  }
  await open(p, site.base + 'product.html?p=dream-primer');
  assert.equal(await p.$eval('.gl-buy h1', e => e.textContent.trim()), 'Dream Skin Primer');
  const html = readFileSync('dist/product-everlove.html', 'utf8');
  assert.match(html, /"@type":"Product"/);
  assert.match(html, /<link rel="canonical" href="https:\/\/facelove-cosmetics\.com\/products\//);
  assert.deepEqual(p.errors, []);
});

test('an empty bag never reaches the checkout', async () => {
  const p = await site.page();
  await open(p, site.base + 'checkout.html');
  assert.match(p.url(), /cart\.html$/);
  assert.equal(await p.$('.gl-cart-r'), null, 'no order summary for an empty bag');
});

test('purchase: three products, routine discount, code, three steps, confirmation', async () => {
  const p = await site.page();
  await open(p, site.base + 'index.html');
  const adds = await p.$$('.gl-best-g .gl-add');
  for (const i of [0, 1, 3]) {
    await adds[i].click();
    await wait(250);
  }
  await open(p, site.base + 'cart.html');
  const total = () => p.$eval('.gl-sum-t .price', e => e.textContent.trim());
  assert.equal(await total(), '$78.30', 'Everlove + Foundation Stick + Shine & Define, minus 10%');
  await p.click('.gl-codeq');
  await wait(200);
  await p.type('#cpn', 'concept10');
  await p.click('.gl-code .btn');
  await wait(300);
  assert.equal(await total(), '$70.47');
  await p.click('.gl-sum .gl-cta');
  await p.waitForSelector('#em', { timeout: 5000 });
  await p.type('#em', 'ana@example.com');
  await p.type('#fn', 'Ana');
  await p.type('#ad', '12 Rose St');
  await p.type('#cy', 'Austin');
  await p.type('#zp', '78701');
  await p.click('.gl-form .gl-cta.block');
  await wait(300);
  await p.click('.gl-form .gl-cta.grow');
  await wait(300);
  await p.click('.gl-form .gl-terms');
  await wait(100);
  await p.click('.gl-form .gl-cta.grow');
  await wait(600);
  assert.match(await p.$eval('body', e => e.innerText), /FL-\d{4}/);
  assert.deepEqual(p.errors, []);
});

test('ops panel: grouped navigation, drops module and grounded answers in the command bar', async () => {
  const p = await site.page();
  await open(p, site.base + 'ops.html');
  assert.equal(await p.$$eval('.a-ng', e => e.length), 5);
  await p.evaluate(() =>
    [...document.querySelectorAll('.a-nav button')].find(b => b.textContent.includes('Drops')).click()
  );
  await wait(400);
  assert.ok(await p.$('.ai-drops'));
  await p.click('.a-k');
  await wait(200);
  await p.type('.a-pal input', 'how long do returns take?');
  await wait(300);
  assert.ok(await p.$('.a-pal-ans:not(.no)'), 'answer from the knowledge base');
  await p.evaluate(() => {
    const i = document.querySelector('.a-pal input');
    i.value = '';
    i.dispatchEvent(new Event('input', { bubbles: true }));
  });
  await p.type('.a-pal input', 'price of a yacht in monaco?');
  await wait(300);
  assert.ok(await p.$('.a-pal-ans.no'), 'honest refusal');
  assert.deepEqual(p.errors, []);
});

test('accessibility: no critical or serious axe violations on the main pages', async () => {
  const axe = readFileSync('node_modules/axe-core/axe.min.js', 'utf8');
  const p = await site.page();
  const bad = [];
  for (const page of ['index', 'shop', 'product-everlove', 'cart', 'gifts', 'account', 'help', 'club', 'ops']) {
    await open(p, site.base + page + '.html');
    await p.evaluate(axe);
    const v = await p.evaluate(async () =>
      (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] } })).violations
        .filter(x => x.impact === 'critical' || x.impact === 'serious')
        .map(x => x.id + ' x' + x.nodes.length)
    );
    if (v.length) bad.push(page + ': ' + v.join(', '));
  }
  assert.deepEqual(bad, []);
});

// Every panel must open above the fixed header: its Close button is the element on top at its own centre.
async function closeOnTop(p, label) {
  await p.waitForSelector(`[role=dialog][aria-label="${label}"]`, { visible: true });
  await wait(500);
  return p.evaluate(label => {
    const d = document.querySelector(`[role=dialog][aria-label="${label}"]`);
    const b = d.querySelector('.sheet-h button, .search-in button');
    const r = b.getBoundingClientRect();
    const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return { ok: !!hit && (hit === b || b.contains(hit)), on: hit ? hit.className.toString() : 'nothing' };
  }, label);
}

test('panels open above the header on a phone', async () => {
  const p = await site.page(390);
  const panels = [
    ['.gl-hr .gl-menu', 'Menu'],
    ['.gl-hr .srch', 'Search'],
    ['.gl-hd .bagb', 'Your bag']
  ];
  for (const [btn, label] of panels) {
    await open(p, site.base + 'index.html');
    await p.click(btn);
    const r = await closeOnTop(p, label);
    assert.ok(r.ok, `${label}: Close is covered by "${r.on}"`);
  }
  assert.deepEqual(p.errors, []);
});

test('quick view and compare open above the header on desktop', async () => {
  const p = await site.page(1440);
  await open(p, site.base + 'shop.html');
  await p.evaluate(() => document.querySelector('.qv-b').click());
  let r = await closeOnTop(p, 'Quick view');
  assert.ok(r.ok, `Quick view: Close is covered by "${r.on}"`);
  await p.evaluate(() => document.querySelector('[aria-label="Quick view"] .sheet-h button').click());
  await wait(300);
  await p.evaluate(() => {
    const b = [...document.querySelectorAll('.gl-pc-tools button:first-child')];
    b[0].click();
    b[1].click();
  });
  await wait(300);
  await p.evaluate(() => document.querySelector('.gl-cmpbar .gl-cta').click());
  r = await closeOnTop(p, 'Compare products');
  assert.ok(r.ok, `Compare: Close is covered by "${r.on}"`);
});

test('Escape closes the menu, search and bag', async () => {
  const p = await site.page(390);
  for (const [btn, label] of [
    ['.gl-hr .gl-menu', 'Menu'],
    ['.gl-hr .srch', 'Search'],
    ['.gl-hd .bagb', 'Your bag']
  ]) {
    await open(p, site.base + 'index.html');
    await p.click(btn);
    await p.waitForSelector(`[role=dialog][aria-label="${label}"]`, { visible: true });
    await p.keyboard.press('Escape');
    await wait(300);
    assert.equal(await p.$(`[role=dialog][aria-label="${label}"]`), null, label + ' stays open after Escape');
  }
});

test('Escape closes Quick view', async () => {
  const p = await site.page(390);
  await open(p, site.base + 'shop.html');
  await p.evaluate(() => document.querySelector('.qv-b').click());
  await p.waitForSelector('[role=dialog][aria-label="Quick view"]', { visible: true });
  await p.keyboard.press('Escape');
  await wait(300);
  assert.equal(await p.$('[role=dialog][aria-label="Quick view"]'), null);
});

test('home stays short on a phone: first price within 1.5 screens, at most 7 screens', async () => {
  const p = await site.page(390);
  await open(p, site.base + 'index.html');
  const r = await p.evaluate(() => {
    const price = [...document.querySelectorAll('b, span, s, strong')].find(
      e => /^\$\d/.test(e.textContent.trim()) && e.getClientRects().length
    );
    return { price: price.getBoundingClientRect().top + scrollY, h: document.documentElement.scrollHeight };
  });
  assert.ok(r.price <= 1266, 'first price at ' + r.price);
  assert.ok(r.h <= 5908, 'home is ' + r.h + ' px tall');
});
