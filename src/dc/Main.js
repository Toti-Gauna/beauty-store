/* Home: a store front. Hero with real products and prices, best sellers, shop by concern,
   a shade-finder entry, gifts and a short brand story. Prices and ratings come from the catalogue. */
import { DCLogic, define } from '../runtime/dc';
import { CATALOG } from '../data/catalog.js';
import tpl from './Main.html?raw';

const money = v => '$' + (Math.round(Number(v) * 100) % 100 ? Number(v).toFixed(2) : String(Math.round(Number(v))));

// the order of the best-sellers grid is part of the purchase test: keep it
const BEST = [
  'everlove',
  'foundation-stick',
  'ironboost',
  'shine-define',
  'browgenius',
  'daily-trio',
  'dream-primer',
  'autumn-edit',
  'color-foundation',
  'back-to-basics'
];
const V = ['ink', 'glow', 'paper', 'slate'];

// the mirror's ring of bulbs, as positions inside the arched frame
const BULBS = (() => {
  const out = [],
    r = 0.455,
    cx = 0.5,
    cy = 0.5,
    n = 11;
  for (let i = 0; i < n; i++) {
    const t = Math.PI - (i * Math.PI) / (n - 1);
    out.push([cx + r * Math.cos(t), cy - r * Math.sin(t)]);
  }
  [0.66, 0.82, 0.98, 1.14].forEach(y => {
    out.unshift([cx - r, y]);
    out.push([cx + r, y]);
  });
  return out.map((b, i) => ({
    st:
      'left:' +
      (b[0] * 100).toFixed(2) +
      '%;top:' +
      ((b[1] / (4 / 3)) * 100).toFixed(2) +
      '%;animation-delay:' +
      (0.9 + i * 0.07).toFixed(2) +
      's,' +
      (2.4 + (i % 5) * 0.37).toFixed(2) +
      's'
  }));
})();

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.by = {};
    CATALOG.forEach(p => {
      this.by[p.id] = p;
    });
    let prefs = {};
    try {
      prefs = JSON.parse(localStorage.getItem('fl3_prefs') || '{}');
    } catch (e) {}
    this.state = { comfort: !!prefs.comfort, toasts: [], fly: null };
  }
  componentDidMount() {
    this.onPrefs = e => this.setState({ comfort: !!e.detail.comfort });
    window.addEventListener('fl:prefs', this.onPrefs);
    if (location.hash)
      setTimeout(() => {
        try {
          const el = document.querySelector(location.hash);
          if (el) el.scrollIntoView();
        } catch (e) {}
      }, 300);
  }
  componentWillUnmount() {
    window.removeEventListener('fl:prefs', this.onPrefs);
    clearTimeout(this.ft);
  }
  pdp(id) {
    try {
      localStorage.setItem('fl3_pdp', id);
    } catch (e) {}
  }
  add(id, ev) {
    const p = this.by[id],
      shade = p.shades[0][0];
    let cart = [];
    try {
      cart = JSON.parse(localStorage.getItem('fl3_cart') || '[]');
    } catch (e) {}
    const l = cart.find(c => c.id === id && c.shade === shade);
    if (l) l.q++;
    else cart.push({ id, shade, q: 1 });
    try {
      localStorage.setItem('fl3_cart', JSON.stringify(cart));
    } catch (e) {}
    window.dispatchEvent(new CustomEvent('fl:cart', { detail: { count: cart.reduce((a, c) => a + c.q, 0) } }));
    const k = Date.now() + Math.random();
    this.setState(s => ({
      toasts: s.toasts.concat([{ k, img: p.img, title: 'Added to your bag', sub: p.name + ' · ' + shade }])
    }));
    setTimeout(() => this.setState(s => ({ toasts: s.toasts.filter(t => t.k !== k) })), 2600);
    try {
      const from = ev && ev.currentTarget ? ev.currentTarget.getBoundingClientRect() : null,
        bag = document.querySelector('.bagb');
      if (from && bag) {
        const to = bag.getBoundingClientRect();
        this.setState({ fly: { img: p.img, x: from.left + from.width / 2 - 32, y: from.top - 20, s: 1 } });
        requestAnimationFrame(() =>
          requestAnimationFrame(() =>
            this.setState({ fly: { img: p.img, x: to.left + to.width / 2 - 32, y: to.top - 10, s: 0.3 } })
          )
        );
        clearTimeout(this.ft);
        this.ft = setTimeout(() => this.setState({ fly: null }), 800);
      }
    } catch (e) {}
  }
  renderVals() {
    const s = this.state,
      by = this.by;
    const open = v => () => {
      try {
        localStorage.setItem('fl3_open', v);
      } catch (e) {}
    };
    const gRail = BEST.map((id, i) => {
      const p = by[id];
      return {
        name: p.name,
        sub: p.sub,
        img: p.img,
        price: money(p.price),
        was: p.was ? money(p.was) : '',
        hasSave: !!p.save,
        save: p.save ? 'Save ' + p.save + '%' : '',
        sws: p.shades.slice(0, 5).map(x => x[1]),
        meta:
          (p.shades.length > 1 ? p.shades.length + ' shades' : p.shades[0][0]) + (p.rating ? ' · ★ ' + p.rating : ''),
        cls: 'gl-rc v-' + V[i % 4],
        add: e => this.add(id, e),
        href: 'product-' + id + '.html',
        view: () => this.pdp(id)
      };
    });
    // the three products that used to stand in the mirror, now with what they cost
    const heroPicks = ['foundation-stick', 'everlove', 'browgenius'].map((id, i) => {
      const p = by[id];
      return {
        cls: 'hm-pk v-' + ['glow', 'ink', 'paper'][i],
        k: p.rating ? '★ ' + p.rating.toFixed(1) : p.shades.length + ' shades',
        name: p.name,
        img: p.img,
        price: money(p.price),
        was: p.was ? money(p.was) : '',
        href: 'product-' + id + '.html',
        view: () => this.pdp(id),
        add: e => this.add(id, e)
      };
    });
    // concern cards open the shop filtered by the same "need" the catalogue uses
    const concern = need => {
      const ps = CATALOG.filter(p => p.need.indexOf(need) >= 0);
      return {
        count: ps.length + ' products',
        from: money(
          Math.min.apply(
            null,
            ps.map(p => p.price)
          )
        ),
        go: open('need:' + need)
      };
    };
    return {
      gBulbs: BULBS,
      gRail,
      heroPicks,
      cc: {
        lash: concern('Lashes'),
        glow: concern('Glow'),
        brow: concern('Definition'),
        lines: concern('Fine lines')
      },
      sfTones: ['#f1d6c4', '#e6c0a4', '#cf9f7e', '#a8744f', '#6e4630'].map(c => ({ st: 'background:' + c })),
      openFinder: () => window.dispatchEvent(new CustomEvent('fl:finder')),
      shopAll: open('cat:All'),
      promises: [
        ['Made for mature skin', 'Formulas and shades chosen for lashes, lids and skin that have changed.'],
        ['Easy to use', 'Sticks, pencils and wands that work with fingertips and a steady hand.'],
        ['At every stage', 'Celebrate what makes you unique instead of turning back the clock.']
      ].map(r => ({ k: r[0], v: r[1] })),
      rootCls: s.comfort ? 'comfort' : '',
      toasts: s.toasts,
      flyOn: !!s.fly,
      flyImg: s.fly ? s.fly.img : '',
      flyX: s.fly ? Math.round(s.fly.x) : 0,
      flyY: s.fly ? Math.round(s.fly.y) : 0,
      flyS: s.fly ? s.fly.s : 1
    };
  }
}

export default define('Main', tpl, Component, { loader: true });
