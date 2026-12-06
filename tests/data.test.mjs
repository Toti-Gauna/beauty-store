// Fast checks with no browser: the catalog, the knowledge base and the claims the site is allowed to make.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { CATALOG, storeUrl } from '../src/data/catalog.js';
import { evaluate } from '../src/dc/ragcore.js';

test('catalog: ten products with unique ids, real prices and images that exist', () => {
  assert.equal(CATALOG.length, 10);
  assert.equal(new Set(CATALOG.map(p => p.id)).size, 10);
  for (const p of CATALOG) {
    assert.ok(p.price > 0 && (!p.was || p.was > p.price), p.id + ' price');
    for (const f of [p.img, p.altImg, p.spin, ...p.front, ...p.alts])
      assert.ok(existsSync('public/' + f), f + ' exists');
    assert.match(storeUrl(p), /^https:\/\/facelove-cosmetics\.com\/(products|search)/);
  }
});

test('claims: no unverified or copied claims in product data or templates', () => {
  const files = readdirSync('src/dc')
    .map(f => 'src/dc/' + f)
    .concat(['src/data/catalog.js']);
  for (const f of files) {
    const s = readFileSync(f, 'utf8');
    assert.ok(!/smudge-proof/i.test(s), f + ' says smudge-proof');
    assert.ok(!/\b\d[\d,]{2,} reviews\b/.test(s), f + ' copies a review count');
    assert.ok(!/Cyber Monday · up to/.test(s), f + ' shows an expired promo');
  }
});

test('knowledge base: core questions retrieve the right document, traps are refused', () => {
  const e = evaluate();
  assert.equal(e.hit, 1, 'core hit@3');
  assert.equal(e.trapOk, 1, 'every out-of-scope trap is refused');
  // the paraphrase set is meant to show the limits of keyword search; it must not get worse
  assert.ok(e.hardHit >= 0.25, 'paraphrase hit@3 ' + e.hardHit);
});

test('shades match the official store (checked 2026-12-06)', () => {
  const by = Object.fromEntries(CATALOG.map(p => [p.id, p]));
  assert.deepEqual(
    by.everlove.shades.map(s => s[0]),
    ['Intense Black', 'Balm Brown', 'Royal Blue', 'Mulberry', 'Christmas Wine · Limited']
  );
  // the colour-changing stick has no shade selector on the real product page
  assert.equal(by['foundation-stick'].shades.length, 1);
});
