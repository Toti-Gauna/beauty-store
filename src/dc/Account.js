/* Imported from the design canvas artboard Account.dc.html. */
/* eslint-disable */
import { DCLogic, define } from '../runtime/dc';
import { CATALOG, BY_ID, storeUrl } from '../data/catalog.js';
import tpl from './Account.html?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    const B = '';
    this.P = Object.fromEntries(CATALOG.map(p => [p.id, [p.name, p.price, B + p.img, p.cat, p.shades[0][0]]]));
    const ls = (k, d) => {
      try {
        const v = JSON.parse(localStorage.getItem(k) || 'null');
        return v == null ? d : v;
      } catch (e) {
        return d;
      }
    };
    let open = '';
    try {
      open = localStorage.getItem('fl3_open') || '';
      if (open === 'favs') localStorage.removeItem('fl3_open');
    } catch (e) {}
    const prefs = ls('fl3_prefs', {}),
      last = ls('fl3_lastorder', null),
      club = ls('fl3_club', {});
    this.state = {
      tab: open === 'favs' ? 'favs' : props.tab || 'orders',
      step: 2,
      comfort: !!prefs.comfort,
      news: true,
      rem: true,
      sms: false,
      favs: ls('fl3_favs', []),
      last,
      pts: typeof club.pts === 'number' ? club.pts : 640,
      every: { everlove: 90, 'foundation-stick': 90, ironboost: 60 },
      gift: ['everlove', 'shine-define'],
      wrap: 0,
      to: '',
      note: '',
      open: false,
      shared: false,
      toasts: []
    };
  }
  componentDidMount() {
    this.onPrefs = e => this.setState({ comfort: !!e.detail.comfort });
    window.addEventListener('fl:prefs', this.onPrefs);
    this.onFavs = () => {
      try {
        this.setState({ favs: JSON.parse(localStorage.getItem('fl3_favs') || '[]') });
      } catch (e) {}
    };
    window.addEventListener('fl:favs', this.onFavs);
    this.tm = setInterval(
      () => this.setState(s => (s.tab === 'orders' && s.step < 3 ? { step: s.step + 1 } : null)),
      5000
    );
  }
  componentWillUnmount() {
    window.removeEventListener('fl:prefs', this.onPrefs);
    window.removeEventListener('fl:favs', this.onFavs);
    clearInterval(this.tm);
  }
  add(id, shade) {
    const p = this.P[id];
    let cart = [];
    try {
      cart = JSON.parse(localStorage.getItem('fl3_cart') || '[]');
    } catch (e) {}
    shade = shade || p[4];
    const l = cart.find(c => c.id === id && c.shade === shade);
    if (l) l.q++;
    else cart.push({ id, shade, q: 1 });
    try {
      localStorage.setItem('fl3_cart', JSON.stringify(cart));
    } catch (e) {}
    window.dispatchEvent(new CustomEvent('fl:cart', { detail: { count: cart.reduce((a, c) => a + c.q, 0) } }));
    const k = Date.now() + Math.random();
    this.setState(s => ({
      toasts: s.toasts.concat([{ k, img: p[2], title: 'Back in your bag', sub: p[0] + ' · ' + shade }])
    }));
    setTimeout(() => this.setState(s => ({ toasts: s.toasts.filter(t => t.k !== k) })), 2400);
  }
  renderVals() {
    const s = this.state,
      money = v => '$' + (Math.round(Number(v) * 100) % 100 ? Number(v).toFixed(2) : String(Math.round(Number(v))));
    const names = ['Order placed', 'Packed', 'Shipped', 'Out for delivery', 'Delivered'],
      when = ['Dec 2 · 10:14', 'Dec 2 · 17:40', 'Dec 3 · 09:05', 'Dec 4 · 08:30', 'Dec 4 · est.'];
    const bx = (t, a, b, c, d) =>
        Math.pow(1 - t, 3) * a + 3 * Math.pow(1 - t, 2) * t * b + 3 * (1 - t) * t * t * c + t * t * t * d,
      k = s.step / 4;
    const lines =
      s.last && Array.isArray(s.last.lines) && s.last.lines.length ? s.last.lines.filter(l => this.P[l.id]) : [];
    const tier = s.pts >= 2500 ? 'Plum' : s.pts >= 1000 ? 'Lilac' : 'Pearl';
    const T = [
      ['orders', 'Orders & tracking'],
      ['rebuy', 'Rebuy'],
      ['favs', 'Favorites'],
      ['gift', 'Gift studio'],
      ['settings', 'Preferences']
    ];
    const W = [
      ['Lilac', '#cdb4ee', '#5b2a5e'],
      ['Rose', '#e7b7c4', '#fbf7f5'],
      ['Champagne', '#c9a7ff', '#5b2a5e'],
      ['Plum', '#5b2a5e', '#c9a7ff']
    ];
    const gtot = s.gift.reduce((a, id) => a + this.P[id][1], 0);
    const hasOrder = lines.length > 0 && !!s.last;
    // rebuy reminders only exist for what was really ordered on this device
    const RB = hasOrder ? lines.map(l => [l.id, 0]) : [];
    const setPref = k => () => {
      const v = !s[k];
      this.setState({ [k]: v });
      if (k === 'comfort') {
        let p = {};
        try {
          p = JSON.parse(localStorage.getItem('fl3_prefs') || '{}');
        } catch (e) {}
        p.comfort = v;
        try {
          localStorage.setItem('fl3_prefs', JSON.stringify(p));
        } catch (e) {}
        window.dispatchEvent(new CustomEvent('fl:prefs', { detail: p }));
      }
    };
    return {
      rootCls: s.comfort ? 'comfort' : '',
      tier,
      pts: s.pts.toLocaleString('en-US'),
      toNext:
        tier === 'Plum'
          ? 'Top tier'
          : (tier === 'Pearl' ? 1000 : 2500) - s.pts + ' pts to ' + (tier === 'Pearl' ? 'Lilac' : 'Plum') + ' · demo',
      hasOrder,
      noOrder: !hasOrder,
      hello: hasOrder ? 'Welcome' : 'Your',
      helloEm: hasOrder ? 'back' : 'account',
      openFinder: () => window.dispatchEvent(new CustomEvent('fl:finder')),
      stats: [
        hasOrder ? ['Orders', '1', 'Placed on this device', 'orders'] : ['Orders', '0', 'No orders yet', 'orders'],
        ['Lovepoints', s.pts.toLocaleString('en-US'), tier + ' member · concept', null],
        ['Favorites', String(s.favs.length), 'Saved on this device', 'favs'],
        hasOrder
          ? ['Next rebuy', (s.every[lines[0].id] || 90) + ' days', this.P[lines[0].id][0], 'rebuy']
          : ['Next rebuy', '—', 'After your first order', 'rebuy']
      ].map(c => ({
        k: c[0],
        v: c[1],
        d: c[2],
        go: () => {
          if (c[3]) this.setState({ tab: c[3] });
        }
      })),
      tabs: T.map((t, i) => ({
        n: '0' + (i + 1),
        name: t[1],
        cls: 'acc-b' + (s.tab === t[0] ? ' on' : ''),
        cur: s.tab === t[0] ? 'page' : 'false',
        hasCnt: t[0] === 'favs' && s.favs.length > 0,
        cnt: String(s.favs.length),
        go: () => this.setState({ tab: t[0] })
      })),
      tOrders: s.tab === 'orders',
      tRebuy: s.tab === 'rebuy',
      tFavs: s.tab === 'favs',
      tGift: s.tab === 'gift',
      tSettings: s.tab === 'settings',
      orderNo: s.last ? s.last.no + ' · concept' : '',
      stName: names[Math.min(4, s.step)],
      stTag: 'tag ' + (s.step >= 4 ? 'ok' : 'new'),
      dotX: Math.round(bx(k, 140, 300, 520, 700)),
      dotY: Math.round(bx(k, 270, 100, 330, 110)),
      tl: names.map((n, i) => ({
        name: n,
        sub:
          i === 0
            ? s.last
              ? 'Concept order, nothing charged'
              : 'Demo order'
            : i === 2
              ? 'Carrier scan received'
              : i === 4
                ? 'Free shipping'
                : '',
        when: i <= s.step ? when[i].replace(' est.', '') : 'Expected',
        cls: i < s.step ? 'done' : i === s.step ? (s.step === 4 ? 'done' : 'cur') : '',
        mark: i < s.step || s.step === 4 ? '✓' : String(i + 1)
      })),
      advance: () => this.setState({ step: Math.min(4, s.step + 1) }),
      atEnd: s.step >= 4,
      resetTrk: () => this.setState({ step: 0 }),
      orderTotal: money(lines.reduce((a, l) => a + this.P[l.id][1] * l.q, 0)),
      orderLines: lines.map(l => ({
        img: this.P[l.id][2],
        name: this.P[l.id][0],
        shade: l.shade || this.P[l.id][4],
        q: String(l.q),
        again: () => this.add(l.id, l.shade)
      })),
      noRebuy: RB.length === 0,
      rebuy: RB.map(r => {
        const p = this.P[r[0]],
          ev = s.every[r[0]],
          left = ev - r[1],
          pct = Math.min(1, r[1] / ev);
        return {
          name: p[0],
          img: p[2],
          shade: p[4],
          ago: r[1] ? r[1] + ' days ago' : 'in your last order',
          price: money(p[1]),
          due: left > 0 ? 'Reminder in ' + left + ' days' : 'Due now',
          tagCls: 'tag ' + (left <= 7 ? 'warn' : 'line'),
          seg: [0, 1, 2, 3, 4, 5].map(i => (i < Math.round(pct * 6) ? 'on' : '')),
          every: [60, 90, 120].map(d => ({
            d: String(d),
            cls: 'chip' + (ev === d ? ' on' : ''),
            pick: () => this.setState(st => ({ every: Object.assign({}, st.every, { [r[0]]: d }) }))
          })),
          again: () => this.add(r[0])
        };
      }),
      noFavs: s.favs.length === 0,
      favs: s.favs
        .filter(id => this.P[id])
        .map(id => ({
          name: this.P[id][0],
          img: this.P[id][2],
          cat: this.P[id][3],
          price: '$' + this.P[id][1],
          add: () => this.add(id),
          href: 'product-' + id + '.html',
          view: () => {
            try {
              localStorage.setItem('fl3_pdp', id);
            } catch (e) {}
          },
          rm: () => {
            const f = s.favs.filter(x => x !== id);
            try {
              localStorage.setItem('fl3_favs', JSON.stringify(f));
            } catch (e) {}
            this.setState({ favs: f });
            window.dispatchEvent(new CustomEvent('fl:favs'));
          }
        })),
      gp: Object.keys(this.P)
        .filter(id => this.P[id][3] !== 'Bundles')
        .map(id => {
          const on = s.gift.indexOf(id) > -1;
          return {
            name: this.P[id][0].split(' ')[0],
            img: this.P[id][2],
            cls: 'gpk' + (on ? ' on' : ''),
            sel: on ? 'true' : 'false',
            pick: () =>
              this.setState(st => {
                const g = st.gift.slice();
                const i = g.indexOf(id);
                if (i > -1) g.splice(i, 1);
                else if (g.length < 3) g.push(id);
                return { gift: g, shared: false };
              })
          };
        }),
      giftImgs: s.gift.map(id => this.P[id][2]),
      wrapHex: W[s.wrap][1],
      ribHex: W[s.wrap][2],
      wraps: W.map((w, i) => ({
        name: w[0],
        hex: w[1],
        cls: 'chip' + (s.wrap === i ? ' on' : ''),
        pick: () => this.setState({ wrap: i })
      })),
      boxCls: 'gbox' + (s.open ? ' open' : ''),
      peek: () => this.setState({ open: !s.open }),
      peekLbl: s.open ? 'Close the lid' : 'Peek inside',
      to: s.to,
      setTo: e => this.setState({ to: e.target.value }),
      setNote: e => this.setState({ note: e.target.value }),
      giftTotal: money(gtot),
      wrapLbl: s.shared ? 'Wrapped ✓' : 'Wrap the gift',
      wrapIt: () => this.setState({ open: false, shared: true }),
      shared: s.shared,
      toName: s.to || 'her',
      prefsList: [
        ['comfort', 'Comfort mode', 'Larger text and no motion across the store'],
        ['news', 'Newsletter', 'Tips for mature skin and early sales'],
        ['rem', 'Rebuy reminders', 'A note when a product is about to run out'],
        ['sms', 'Text messages', 'Shipping updates by SMS']
      ].map(p => ({
        t: p[1],
        d: p[2],
        on: s[p[0]] ? 'true' : 'false',
        mark: s[p[0]] ? '✓' : '',
        cls: 'chk' + (s[p[0]] ? ' on' : ''),
        toggle: setPref(p[0])
      })),
      toasts: s.toasts
    };
  }
}

export default define('Account', tpl, Component, { tab: 'orders' });
