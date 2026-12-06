/* Imported from the design canvas artboard Header.dc.html. */
/* eslint-disable */
import { DCLogic, define } from '../runtime/dc';
import { CATALOG, BY_ID, storeUrl } from '../data/catalog.js';
import tpl from './Header.html?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    const B = '';
    this.P = CATALOG.map(p => [p.id, p.name, p.sub, p.cat, p.price, p.img, p.shades[0][0]]).map(p => ({
      id: p[0],
      name: p[1],
      sub: p[2],
      cat: p[3],
      price: p[4],
      img: B + p[5],
      shade: p[6]
    }));
    this.by = {};
    this.P.forEach(p => {
      this.by[p.id] = p;
    });
    let prefs = {};
    try {
      prefs = JSON.parse(localStorage.getItem('fl3_prefs') || '{}');
    } catch (e) {}
    this.state = {
      cart: this.read('fl3_cart', []),
      favs: this.read('fl3_favs', []),
      recent: this.read('fl3_recent', []),
      comfort: !!prefs.comfort,
      up: false,
      dn: false,
      mega: false,
      search: false,
      bag: false,
      menu: false,
      q: '',
      qi: 0,
      bump: false,
      mi: 0
    };
    this.setQ = el => {
      if (el)
        setTimeout(() => {
          try {
            el.focus();
          } catch (e) {}
        }, 40);
    };
  }
  // The shop shelf opened from the header in the last few seconds (the page that just loaded), else 'All'
  shelf() {
    if (this.shelfC) return this.shelfC;
    let c = 'All';
    try {
      const v = JSON.parse(sessionStorage.getItem('fl3_hdcat') || 'null');
      if (v && Date.now() - v.t < 15000) c = v.c;
    } catch (e) {}
    this.shelfC = c;
    return c;
  }
  read(k, d) {
    try {
      const v = JSON.parse(localStorage.getItem(k) || 'null');
      return v == null ? d : v;
    } catch (e) {
      return d;
    }
  }
  componentDidMount() {
    this.onMatch = () => this.forceUpdate();
    window.addEventListener('fl:match', this.onMatch);
    this.onCart = () => {
      this.setState({ cart: this.read('fl3_cart', []), bump: true });
      clearTimeout(this.bt);
      this.bt = setTimeout(() => this.setState({ bump: false }), 600);
    };
    this.onFav = () => this.setState({ favs: this.read('fl3_favs', []) });
    this.onOpen = e => {
      const d = e && e.detail;
      if (d === 'bag') this.setState({ bag: true, mega: false, search: false });
      if (d === 'search') this.setState({ search: true, q: '' });
    };
    // Phone category row: slides away while reading down, comes back on any scroll up.
    // The anchor is where the current scroll direction began, so small jitters never toggle it.
    this.lastY = window.scrollY;
    this.anchorY = this.lastY;
    this.onScroll = () => {
      const y = Math.max(0, window.scrollY),
        st = this.state;
      const u = y > 60;
      if (y > this.lastY !== this.anchorY < this.lastY) this.anchorY = this.lastY;
      this.lastY = y;
      let dn = st.dn;
      if (y < 80) dn = false;
      else if (y - this.anchorY > 24) dn = true;
      else if (this.anchorY - y > 24) dn = false;
      if (u !== st.up || dn !== st.dn) this.setState({ up: u, dn });
    };
    window.addEventListener('fl:cart', this.onCart);
    window.addEventListener('fl:favs', this.onFav);
    window.addEventListener('fl:open', this.onOpen);
    window.addEventListener('scroll', this.onScroll, { passive: true });
    // Escape closes whichever panel is open: menu, search, bag or the mega menu
    this.onKey = e => {
      const st = this.state;
      if (e.key === 'Escape' && (st.menu || st.search || st.bag || st.mega))
        this.setState({ mega: false, search: false, bag: false, menu: false });
    };
    window.addEventListener('keydown', this.onKey);
    this.mt = setInterval(() => {
      if (!document.hidden) this.setState(st => ({ mi: (st.mi + 1) % 4 }));
    }, 5200);
  }
  componentWillUnmount() {
    window.removeEventListener('fl:cart', this.onCart);
    window.removeEventListener('fl:favs', this.onFav);
    window.removeEventListener('fl:open', this.onOpen);
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('keydown', this.onKey);
    clearTimeout(this.bt);
    clearInterval(this.mt);
  }
  saveCart(cart) {
    try {
      localStorage.setItem('fl3_cart', JSON.stringify(cart));
    } catch (e) {}
    this.setState({ cart });
    window.dispatchEvent(new CustomEvent('fl:cart', { detail: { count: cart.reduce((a, c) => a + c.q, 0) } }));
  }
  pdp(id) {
    try {
      localStorage.setItem('fl3_pdp', id);
    } catch (e) {}
  }
  remember(t) {
    t = t.trim();
    if (!t) return;
    const r = [t].concat(this.state.recent.filter(x => x !== t)).slice(0, 5);
    try {
      localStorage.setItem('fl3_recent', JSON.stringify(r));
    } catch (e) {}
    this.setState({ recent: r });
  }
  renderVals() {
    const a = this.props.active || 'home',
      s = this.state;
    const money = v => '$' + (Math.round(Number(v) * 100) % 100 ? Number(v).toFixed(2) : String(Math.round(Number(v))));
    const count = s.cart.reduce((x, c) => x + c.q, 0);
    const lines = s.cart.filter(c => this.by[c.id]);
    const sub = lines.reduce((x, c) => x + this.by[c.id].price * c.q, 0);
    const kinds = new Set(lines.map(c => c.id)).size,
      routine = kinds >= 3;
    const disc = routine ? Math.round(sub * 10) / 100 : 0;
    const qq = s.q.trim().toLowerCase();
    const res = (
      qq
        ? this.P.filter(
            p =>
              (p.name + ' ' + p.sub + ' ' + p.cat + ' ' + p.shade).toLowerCase().indexOf(qq) >= 0 ||
              (qq.indexOf('lash') >= 0 && p.cat === 'Eyes') ||
              (qq.indexOf('mature') >= 0 && ['everlove', 'foundation-stick'].indexOf(p.id) >= 0)
          )
        : this.P.filter(p => ['everlove', 'foundation-stick', 'daily-trio'].indexOf(p.id) >= 0)
    ).slice(0, 6);
    const go = id => () => {
      this.pdp(id);
      if (qq) this.remember(s.q);
    };
    const setCat = c => () => {
      try {
        localStorage.setItem('fl3_open', 'cat:' + c);
        // remembered for a moment so the category row can mark the shelf it just opened
        sessionStorage.setItem('fl3_hdcat', JSON.stringify({ c, t: Date.now() }));
      } catch (e) {}
    };
    const shelf = this.shelf();
    const close = { mega: false, search: false, bag: false, menu: false };
    const finder = () => {
      this.setState(close);
      window.dispatchEvent(new CustomEvent('fl:finder'));
    };
    const setNeed = n => () => {
      try {
        localStorage.setItem('fl3_open', 'need:' + n);
      } catch (e) {}
    };
    const L = [
      ['Gifts & drops', 'gifts.html', 'gifts', null],
      ['Help', 'help.html', 'help', null]
    ];
    const CONCERNS = [
      ['Thinning lashes', 'Lashes', 'Mascara and serum for lashes that have changed'],
      ['Glow for mature skin', 'Glow', 'Foundation and primer that add light'],
      ['Fine lines', 'Fine lines', 'Formulas that do not settle into lines'],
      ['Fuller brows and lids', 'Definition', 'Pencil and shadow stick, no tools needed']
    ];
    const T = [
      ['Concept', ' · unofficial, nothing is charged ·', true, false],
      ['Holiday sale', ' up to 60% off', false, false],
      ['Free shipping', ' on every order', false, false],
      ['Best seller', ' Everlove Mascara · $29, was $60', false, false],
      ['New', ' Changing Foundation Stick', false, false],
      ['Club', ' Points, tiers and games · concept', false, false],
      ['Game', ' Match the Glow ·', false, true]
    ];
    const tick = T.concat(T).map(t => ({ k: t[0], v: t[1], reset: t[2], play: t[3] }));
    const col = (title, cat) => {
      const items = this.P.filter(p => p.cat === cat);
      return {
        title,
        n: String(items.length),
        empty: items.length === 0,
        all: setCat(cat),
        items: items.map(p => ({
          name: p.name,
          sub: '$' + p.price + ' · ' + p.sub,
          img: p.img,
          href: 'product-' + p.id + '.html',
          go: () => this.pdp(p.id)
        }))
      };
    };
    const MSG = [
      { t: 'Holiday sale · up to 60% off bundles and best sellers. ', shop: true },
      { t: 'Free shipping on every order.' },
      { t: 'Not sure of your shade? ', finder: true },
      { t: 'Unofficial concept by Ignacio Gauna. Nothing is charged.' }
    ];
    const msgCur = MSG[s.mi % MSG.length];
    return {
      msg: { t: msgCur.t, finder: !!msgCur.finder, shop: !!msgCur.shop },
      msgCls: 'lx-msg k' + (s.mi % 2),
      msgPrev: () => {
        clearInterval(this.mt);
        this.setState({ mi: (s.mi + MSG.length - 1) % MSG.length });
      },
      msgNext: () => {
        clearInterval(this.mt);
        this.setState({ mi: (s.mi + 1) % MSG.length });
      },
      countN: String(count),
      hasItems: count > 0,
      hasMatch: !!this.read('fl3_match', null),
      chipDots: (() => {
        const m = this.read('fl3_match', null),
          FS = ['#ecd0bd', '#d2a184', '#9a6646'],
          BG = ['#c7a47a', '#8c6649', '#4e3427', '#7c7a7e', '#1c1a1d'],
          EV = ['#18141a', '#5a3a2c', '#24357a'];
        return m
          ? [FS[m['foundation-stick']] || FS[1], BG[m.browgenius] || BG[1], EV[m.everlove] || EV[0]]
          : ['#ecd0bd', '#d2a184', '#9a6646'];
      })(),
      chipTxt: this.read('fl3_match', null) ? 'Your shades' : 'Find your shade',
      fixCls: 'hfix' + (s.up ? ' up' : '') + (s.dn ? ' dn' : ''),
      strip: [
        ['Shop all', 'shop.html', setCat('All'), a === 'shop' && shelf === 'All'],
        ['Eyes', 'shop.html', setCat('Eyes'), a === 'shop' && shelf === 'Eyes'],
        ['Face', 'shop.html', setCat('Face'), a === 'shop' && shelf === 'Face'],
        ['Bundles', 'shop.html', setCat('Bundles'), a === 'shop' && shelf === 'Bundles'],
        ['Gifts', 'gifts.html', null, a === 'gifts'],
        ['Club', 'club.html', null, a === 'club' || a === 'play']
      ].map(l => ({
        label: l[0],
        href: l[1],
        go: l[2] || (() => {}),
        cls: 'gl-rowl' + (l[3] ? ' on' : ''),
        cur: l[3] ? 'page' : undefined
      })),
      tick,
      reset: () => {
        [
          'fl3_cart',
          'fl3_favs',
          'fl3_club',
          'fl3_lastorder',
          'fl3_recent',
          'fl3_best_ninja',
          'fl3_best_match',
          'fl3_best_scratch',
          'fl3_best_lift',
          'fl3_best_drop'
        ].forEach(k => {
          try {
            localStorage.removeItem(k);
          } catch (e) {}
        });
        this.saveCart([]);
        this.setState({ favs: [], recent: [], menu: false });
        window.dispatchEvent(new CustomEvent('fl:favs'));
      },
      shopCls: (a === 'shop' || a === 'product' ? 'on' : '') + (s.mega ? ' open' : ''),
      megaP: s.mega ? 'true' : 'false',
      mega: s.mega,
      toggleMega: () => this.setState({ mega: !s.mega, search: false }),
      links: L.map(l => ({ label: l[0], href: l[1], cls: a === l[2] ? 'on' : '', go: l[3] || (() => {}) })),
      megaCols: [col('Eyes', 'Eyes'), col('Face', 'Face'), col('Bundles', 'Bundles')],
      shopAll: setCat('All'),
      concerns: CONCERNS.map(c => ({ name: c[0], sub: c[2], go: setNeed(c[1]) })),
      openFinder: () => {
        this.setState(close);
        window.dispatchEvent(new CustomEvent('fl:finder'));
      },
      hasMatch: !!this.read('fl3_match', null),
      finderTxt: this.read('fl3_match', null) ? 'Your shades' : 'Shade finder',
      openSearch: () => this.setState(Object.assign({}, close, { search: true, q: '', qi: 0 })),
      openBag: () => this.setState(Object.assign({}, close, { bag: true })),
      openMenu: () => this.setState(Object.assign({}, close, { menu: true })),
      closeAll: () => this.setState(close),
      aa: 'Aa',
      comfortP: s.comfort ? 'true' : 'false',
      comfortTxt: s.comfort ? 'on' : 'off',
      toggleComfort: () => {
        const p = Object.assign(this.read('fl3_prefs', {}), { comfort: !s.comfort });
        try {
          localStorage.setItem('fl3_prefs', JSON.stringify(p));
        } catch (e) {}
        window.dispatchEvent(new CustomEvent('fl:prefs', { detail: p }));
        this.setState({ comfort: !s.comfort });
      },
      goFavs: () => {
        try {
          localStorage.setItem('fl3_open', 'favs');
        } catch (e) {}
      },
      hasFavs: s.favs.length > 0,
      favCount: String(s.favs.length),
      bagCls: 'bagb' + (s.bump ? ' bump' : ''),
      countTxt: String(count).padStart(2, '0'),
      bagAria: 'Bag, ' + count + ' items',
      searchOn: s.search,
      q: s.q,
      noQ: !qq,
      onQ: e => this.setState({ q: e.target.value, qi: 0 }),
      qKey: e => {
        if (e.key === 'Escape') this.setState(close);
        else if (e.key === 'ArrowDown') {
          e.preventDefault();
          this.setState({ qi: Math.min(res.length - 1, s.qi + 1) });
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          this.setState({ qi: Math.max(0, s.qi - 1) });
        } else if (e.key === 'Enter' && res[s.qi]) {
          this.pdp(res[s.qi].id);
          this.remember(s.q);
        }
      },
      popular: ['mascara', 'mature skin', 'foundation', 'brows', 'bundle'].map(t => ({
        t,
        use: () => this.setState({ q: t, qi: 0 })
      })),
      hasRecent: s.recent.length > 0,
      recent: s.recent.map(t => ({ t, use: () => this.setState({ q: t, qi: 0 }) })),
      resTitle: qq ? res.length + ' results' : 'Best sellers',
      noRes: !!qq && res.length === 0,
      results: res.map((p, i) => ({
        name: p.name,
        sub: p.cat + ' · ' + p.sub,
        img: p.img,
        price: '$' + p.price,
        cls: 'sr' + (i === s.qi ? ' on' : ''),
        href: 'product-' + p.id + '.html',
        go: go(p.id)
      })),
      bagOn: s.bag,
      bagEmpty: lines.length === 0,
      bagPct: String(Math.min(100, Math.round((kinds / 3) * 100))),
      bagSeg: [0, 1, 2].map(i => ({ cls: i < kinds ? 'on' : '' })),
      routineCls: 'tag ' + (routine ? 'ok' : 'line'),
      routineTag: routine ? '✓ Routine −10% · concept' : 'Routine −10% at 3 products',
      bagMsg: routine
        ? 'Your routine is complete. 10% off is applied in this concept.'
        : lines.length
          ? 'Add ' + (3 - kinds) + ' more product' + (3 - kinds > 1 ? 's' : '') + ' for the routine discount (concept).'
          : 'Free shipping on every order, like the original store.',
      lines: lines.map((c, i) => {
        const p = this.by[c.id];
        return {
          img: p.img,
          name: p.name,
          shade: c.shade || p.shade,
          q: String(c.q),
          total: money(p.price * c.q),
          inc: () =>
            this.saveCart(s.cart.map((x, j) => (j === s.cart.indexOf(c) ? Object.assign({}, x, { q: x.q + 1 }) : x))),
          dec: () =>
            this.saveCart(
              s.cart
                .map((x, j) => (j === s.cart.indexOf(c) ? Object.assign({}, x, { q: x.q - 1 }) : x))
                .filter(x => x.q > 0)
            ),
          rm: () => this.saveCart(s.cart.filter(x => x !== c))
        };
      }),
      sub: money(sub),
      hasDisc: routine,
      disc: money(disc),
      total: money(sub - disc),
      goCheckout: () => {
        try {
          localStorage.setItem('fl3_open', 'checkout');
        } catch (e) {}
      },
      menuOn: s.menu,
      accSub: s.favs.length ? s.favs.length + ' saved · orders, points' : 'Orders, favourites, points',
      mShop: [
        ['Shop all', String(this.P.length), setCat('All')],
        ['Eyes', String(this.P.filter(p => p.cat === 'Eyes').length), setCat('Eyes')],
        ['Face', String(this.P.filter(p => p.cat === 'Face').length), setCat('Face')],
        ['Bundles', String(this.P.filter(p => p.cat === 'Bundles').length), setCat('Bundles')]
      ].map((l, i) => ({
        label: l[0],
        href: 'shop.html',
        k: l[1],
        go: l[2],
        cls: 'mm-cat' + (i === 0 && a === 'shop' ? ' on' : '')
      })),
      mNeeds: CONCERNS.map(c => ({ label: c[0], go: setNeed(c[1]) })),
      mMore: [
        ['Gifts & drops', 'gifts.html', 'New', a === 'gifts'],
        ['Facelove Club', 'club.html', 'Points', a === 'club' || a === 'play'],
        ['Build a routine', 'index.html#routine', '−10%', false],
        ['Help & advisor', 'help.html', 'FAQ', a === 'help'],
        ['Track your order', 'account.html#orders', '', false]
      ].map(l => ({ label: l[0], href: l[1], k: l[2], cls: 'mm-row' + (l[3] ? ' on' : '') })),
      bHome: a === 'home' ? 'on' : '',
      bShop: a === 'shop' || a === 'product' ? 'on' : '',
      bClub: a === 'club' || a === 'play' ? 'on' : '',
      bFinder: finder,
      bAcc: a === 'account' ? 'on' : ''
    };
  }
}

export default define('Header', tpl, Component, { active: 'home' });
