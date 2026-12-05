/* Imported from the design canvas artboard Shop.dc.html. */
/* eslint-disable */
import { DCLogic, define } from '../runtime/dc';
import tpl from './Shop.html?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    const B = '';
    this.P = [
      ['everlove', 'Everlove Mascara', 'For mature lashes', 'Eyes', 29, 60, 50, 559, 'assets/img/everlove_0_front.webp', 'assets/img/everlove_0_alt.webp', [['Intense Black', '#18141a'], ['Balm Brown', '#5a3a2c'], ['Royal Blue', '#24357a']], ['Lashes'], 1],
      ['foundation-stick', 'Changing Foundation Stick', 'The stick that makes mature skin glow again', 'Face', 39, 59, 35, 4624, 'assets/img/foundation-stick_1_front.webp', 'assets/img/foundation-stick_0_alt.webp', [['Fair / Light', '#ecd0bd'], ['Natural / Medium', '#d2a184'], ['Bronze / Caramel', '#9a6646']], ['Glow', 'Fine lines'], 2],
      ['ironboost', 'IronBoost+', 'Eyelash serum', 'Eyes', 25, 35, 30, 253, 'assets/img/ironboost_0_front.webp', 'assets/img/ironboost_0_alt.webp', [['Clear', '#d9cfe6']], ['Lashes'], 3],
      ['shine-define', 'Shine & Define', 'Eye shadow stick', 'Eyes', 19, 0, 0, 142, 'assets/img/shine-define_2_front.webp', 'assets/img/shine-define_0_alt.webp', [['Mocha', '#7a5848'], ['Champagne', '#e5c9a6'], ['Dusty Rose', '#c48e93'], ['Smokey', '#4f4652'], ['Bronzed Elegance', '#a5703f']], ['Definition'], 4],
      ['browgenius', 'BrowGenius', 'Eyebrow pencil', 'Eyes', 22, 0, 0, 0, 'assets/img/browgenius_2_front.webp', 'assets/img/browgenius_0_alt.webp', [['Blonde', '#c7a47a'], ['Light Brown', '#8c6649'], ['Dark Brown', '#4e3427'], ['Ash Gray', '#7c7a7e'], ['Jet Black', '#1c1a1d']], ['Definition'], 5],
      ['color-foundation', 'Color Changing Foundation', 'Liquid foundation', 'Face', 40, 0, 0, 0, 'assets/img/color-foundation_0_front.webp', 'assets/img/color-foundation_0_alt.webp', [['One shade', '#d8ab8f']], ['Glow'], 8],
      ['dream-primer', 'Dream Skin Primer', 'Smoothing primer', 'Face', 30, 0, 0, 0, 'assets/img/dream-primer_0_front.webp', 'assets/img/dream-primer_0_alt.webp', [['Universal', '#f1dfe6']], ['Fine lines', 'Glow'], 7],
      ['daily-trio', 'Daily Routine Trio', 'Three everyday essentials', 'Bundles', 55, 79, 30, 0, 'assets/img/daily-trio_0_front.webp', 'assets/img/daily-trio_0_alt.webp', [['Shades at checkout', '#cdb4ee']], ['Routine'], 6],
      ['back-to-basics', 'Back to Basics Bundle', 'The core routine in a single bundle', 'Bundles', 75, 100, 25, 0, 'assets/img/back-to-basics_0_front.webp', 'assets/img/back-to-basics_0_alt.webp', [['Shades at checkout', '#cdb4ee']], ['Routine'], 10],
      ['autumn-edit', 'Autumn Edit Bundle', 'A seasonal edit of favorites', 'Bundles', 78, 120, 35, 0, 'assets/img/autumn-edit_0_front.webp', 'assets/img/autumn-edit_0_alt.webp', [['Shades at checkout', '#cdb4ee']], ['Routine'], 9]
    ].map((p, i) => ({ id: p[0], name: p[1], sub: p[2], cat: p[3], price: p[4], was: p[5], save: p[6], rev: p[7], img: B + p[8], alt: B + p[9], shades: p[10], need: p[11], rank: p[12], added: i }));
    this.by = {}; this.P.forEach(p => { this.by[p.id] = p; });
    const ls = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
    let open = ''; try { open = localStorage.getItem('fl3_open') || ''; localStorage.removeItem('fl3_open'); } catch (e) {}
    const view = open === 'checkout' ? 'checkout' : (props.view || 'catalog');
    const prefs = ls('fl3_prefs', {});
    this.state = { view, step: 0, cat: open.indexOf('cat:') === 0 ? open.slice(4) : 'All', needs: open.indexOf('need:') === 0 ? [open.slice(5)] : [], inStock: false, sale: false, pmin: '', pmax: '', q: '', sort: 'featured', cart: ls('fl3_cart', []), favs: ls('fl3_favs', []), cmp: [], cmpModal: false, qv: null, qvSh: 0, code: '', codeOk: false, codeMsg: '', comfort: !!prefs.comfort, toasts: [],
      f: { email: '', first: '', last: '', country: 'United States', addr: '', city: '', zip: '' }, err: {}, pay: 0, terms: false, orderNo: '', gift: false, giftMsg: '' };
  }
  componentDidMount() {
    this.onCart = () => { try { this.setState({ cart: JSON.parse(localStorage.getItem('fl3_cart') || '[]') }); } catch (e) {} };
    this.onPrefs = e => this.setState({ comfort: !!e.detail.comfort });
    this.onFavs = () => { try { this.setState({ favs: JSON.parse(localStorage.getItem('fl3_favs') || '[]') }); } catch (e) {} };
    window.addEventListener('fl:cart', this.onCart); window.addEventListener('fl:prefs', this.onPrefs); window.addEventListener('fl:favs', this.onFavs);
  }
  componentWillUnmount() { window.removeEventListener('fl:cart', this.onCart); window.removeEventListener('fl:prefs', this.onPrefs); window.removeEventListener('fl:favs', this.onFavs); }
  saveCart(cart) { try { localStorage.setItem('fl3_cart', JSON.stringify(cart)); } catch (e) {} this.setState({ cart }); window.dispatchEvent(new CustomEvent('fl:cart', { detail: { count: cart.reduce((a, c) => a + c.q, 0) } })); }
  add(id, shade) { const p = this.by[id]; shade = shade || p.shades[0][0]; const cart = this.state.cart.map(c => Object.assign({}, c)); const l = cart.find(c => c.id === id && c.shade === shade); if (l) l.q++; else cart.push({ id, shade, q: 1 }); this.saveCart(cart); const k = Date.now() + Math.random(); this.setState(s => ({ toasts: s.toasts.concat([{ k, img: p.img, title: 'Added to your bag', sub: p.name + ' · ' + shade }]) })); setTimeout(() => this.setState(s => ({ toasts: s.toasts.filter(t => t.k !== k) })), 2400); }
  fav(id) { const f = this.state.favs.indexOf(id) >= 0 ? this.state.favs.filter(x => x !== id) : this.state.favs.concat([id]); try { localStorage.setItem('fl3_favs', JSON.stringify(f)); } catch (e) {} this.setState({ favs: f }); window.dispatchEvent(new CustomEvent('fl:favs')); }
  pdp(id) { try { localStorage.setItem('fl3_pdp', id); } catch (e) {} }
  go(view, step) { this.setState({ view, step: step || 0 }); try { window.scrollTo(0, 0); } catch (e) {} }
  renderVals() {
    const s = this.state, money = (v => '$' + (Math.round(Number(v) * 100) % 100 ? Number(v).toFixed(2) : String(Math.round(Number(v))))), fmt = n => n.toLocaleString('en-US');
    const favOf = id => s.favs.indexOf(id) >= 0;
    const CATS = [['All', 'All products'], ['Eyes', 'Eyes'], ['Face', 'Face'], ['Bundles', 'Bundles']];
    const inCat = p => s.cat === 'All' || p.cat === s.cat || (s.cat === 'Saved' && favOf(p.id));
    const q = s.q.trim().toLowerCase(), mn = parseFloat(s.pmin), mx = parseFloat(s.pmax);
    let items = this.P.filter(p => inCat(p) && (!s.needs.length || s.needs.some(n => p.need.indexOf(n) >= 0)) && (!s.sale || p.save) && (isNaN(mn) || p.price >= mn) && (isNaN(mx) || p.price <= mx) && (!q || (p.name + ' ' + p.sub + ' ' + p.shades.map(x => x[0]).join(' ')).toLowerCase().indexOf(q) >= 0));
    const SORTS = [['featured', 'Featured', 'Featured: the order of the original store.', (a, b) => a.rank - b.rank], ['relevant', 'Most relevant', 'Most relevant to your filters.', (a, b) => a.rank - b.rank], ['best', 'Best selling', 'Best selling, by review count in this concept.', (a, b) => b.rev - a.rev], ['az', 'Alphabetically, A-Z', 'Alphabetically, A to Z.', (a, b) => a.name.localeCompare(b.name)], ['za', 'Alphabetically, Z-A', 'Alphabetically, Z to A.', (a, b) => b.name.localeCompare(a.name)], ['lo', 'Price, low to high', 'Lowest price first.', (a, b) => a.price - b.price], ['hi', 'Price, high to low', 'Highest price first.', (a, b) => b.price - a.price], ['old', 'Date, old to new', 'Oldest first.', (a, b) => a.added - b.added], ['new', 'Date, new to old', 'Newest first.', (a, b) => b.added - a.added]];
    const so = SORTS.find(x => x[0] === s.sort) || SORTS[0]; items = items.slice().sort(so[3]);
    const NEEDS = ['Lashes', 'Definition', 'Glow', 'Fine lines', 'Routine'];
    const lines = s.cart.filter(c => this.by[c.id]);
    const countN = lines.reduce((a, c) => a + c.q, 0), sub = lines.reduce((a, c) => a + this.by[c.id].price * c.q, 0);
    const kinds = new Set(lines.map(c => c.id)).size, routine = kinds >= 3;
    const rdisc = routine ? Math.round(sub * 10) / 100 : 0, cdisc = s.codeOk ? Math.round((sub - rdisc) * 10) / 100 : 0, total = sub - rdisc - cdisc;
    const qvP = s.qv ? this.by[s.qv] : null;
    const card = p => { const on = favOf(p.id), c = s.cmp.indexOf(p.id) >= 0; return { name: p.name, sub: p.sub, cat: p.cat, img: p.img, alt: p.alt, price: money(p.price), was: p.was ? money(p.was) : '', stars: p.rev ? '★★★★★' : '', rev: p.rev ? fmt(p.rev) + ' reviews' : '', hasRev: !!p.rev, revN: p.rev ? fmt(p.rev) : '', tag: p.save ? 'Save ' + p.save + '%' : p.id === 'foundation-stick' ? 'New' : '', hasTag: !!p.save || p.id === 'foundation-stick', tagCls: 'lx-tag' + (p.save ? ' save' : ''),
      sws: p.shades.slice(0, 5).map(x => x[1]), swTxt: p.shades.length > 1 ? p.shades.length + ' shades' : p.shades[0][0], cls: 'gl-pc hasalt v-' + ['paper', 'mist', 'glow', 'ink'][(p.added + Math.floor(p.added / 3)) % 4], n: String(p.added + 1).padStart(2, '0'), favCls: 'fav' + (on ? ' on' : ''), favAria: on ? 'Remove from favorites' : 'Save to favorites',
      cmpCls: 'cmp' + (c ? ' on' : ''), cmpP: c ? 'true' : 'false', cmpMark: c ? '✓' : '',
      cmp: () => this.setState(st => ({ cmp: c ? st.cmp.filter(x => x !== p.id) : st.cmp.concat([p.id]).slice(-3) })), qv: () => this.setState({ qv: p.id, qvSh: 0 }),
      add: () => this.add(p.id), fav: () => this.fav(p.id), view: () => this.pdp(p.id) }; };
    const chips = [].concat(s.cat !== 'All' ? [{ t: 'Collection: ' + s.cat, rm: () => this.setState({ cat: 'All' }) }] : [], s.needs.map(n => ({ t: 'Concern: ' + n, rm: () => this.setState(st => ({ needs: st.needs.filter(x => x !== n) })) })), s.sale ? [{ t: 'On sale', rm: () => this.setState({ sale: false }) }] : [], s.inStock ? [{ t: 'In stock', rm: () => this.setState({ inStock: false }) }] : [], (s.pmin || s.pmax) ? [{ t: 'Price: $' + (s.pmin || 0) + '–' + (s.pmax || '∞'), rm: () => this.setState({ pmin: '', pmax: '' }) }] : [], q ? [{ t: '“' + s.q + '”', rm: () => this.setState({ q: '' }) }] : []);
    const setF = k => e => this.setState(st => ({ f: Object.assign({}, st.f, { [k]: e.target.value }), err: Object.assign({}, st.err, { [k]: false }) }));
    const PAYS = [['Card', 'Visa, Mastercard, American Express, Discover', 'CARD'], ['PayPal', 'Pay with your PayPal account', 'WALLET'], ['Apple Pay', 'On Apple devices', 'WALLET'], ['Google Pay', 'On Android and Chrome', 'WALLET'], ['Shop Pay', 'Shopify accelerated checkout', 'WALLET']];
    const lineOf = c => { const p = this.by[c.id], idx = s.cart.indexOf(c); return { img: p.img, name: p.name, sub: p.cat + ' · $' + p.price + ' each', shade: c.shade || p.shades[0][0], shades: p.shades.map(x => x[0]), multi: p.shades.length > 1, single: p.shades.length <= 1, q: String(c.q), total: money(p.price * c.q),
      setShade: e => this.saveCart(s.cart.map((x, j) => (j === idx ? Object.assign({}, x, { shade: e.target.value }) : x))),
      inc: () => this.saveCart(s.cart.map((x, j) => (j === idx ? Object.assign({}, x, { q: x.q + 1 }) : x))),
      dec: () => this.saveCart(s.cart.map((x, j) => (j === idx ? Object.assign({}, x, { q: x.q - 1 }) : x)).filter(x => x.q > 0)),
      rm: () => this.saveCart(s.cart.filter((x, j) => j !== idx)) }; };
    const valid0 = () => { const e = { email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.f.email.trim()), first: !s.f.first.trim(), addr: !s.f.addr.trim() }; this.setState({ err: e }); return !e.email && !e.first && !e.addr; };
    const cm = s.cmp.map(id => this.by[id]);
    return {
      rootCls: s.comfort ? 'comfort' : '', hdActive: s.view === 'catalog' ? 'shop' : 'cart',
      isCatalog: s.view === 'catalog', isCart: s.view === 'cart', isCheckout: s.view === 'checkout', isDone: s.view === 'done',
      catTitle: s.cat === 'All' ? 'All products' : s.cat === 'Saved' ? 'Your favorites' : s.cat, catEyebrow: s.cat === 'Saved' ? 'Saved on this device' : 'Collection',
      catLead: s.cat === 'Bundles' ? 'Ready-made routines that save up to 35% against the single products.' : s.cat === 'Saved' ? 'The products you marked with the heart.' : 'Makeup made for mature skin, lashes and eyes. Free shipping on every order.',
      catCells: CATS.concat([['Saved', 'Favorites']]).map((c, i) => { const ps = this.P.filter(p => c[0] === 'All' || p.cat === c[0] || (c[0] === 'Saved' && favOf(p.id))); const from = ps.length ? Math.min.apply(null, ps.map(p => p.price)) : 0; return { n: '0' + (i + 1), name: c[1], sub: c[0] === 'Lips' ? 'On the original store' : c[0] === 'Saved' ? s.favs.length + ' saved' : ps.length + ' products · from $' + from, cls: 'gl-seg-b' + (s.cat === c[0] ? ' on' : ''), sel: s.cat === c[0] ? 'true' : 'false', count: c[0] === 'Saved' ? String(s.favs.length) : String(ps.length), pick: () => this.setState({ cat: c[0] }) }; }),
      needs: NEEDS.map(n => { const on = s.needs.indexOf(n) >= 0, cnt = this.P.filter(p => p.need.indexOf(n) >= 0).length; return { name: n, count: String(cnt), mark: on ? '✓' : '', pressed: on ? 'true' : 'false', cls: 'gl-fchip' + (on ? ' on' : ''), pick: () => this.setState(st => ({ needs: on ? st.needs.filter(x => x !== n) : st.needs.concat([n]) })) }; }),
      inStockCls: 'gl-fchip' + (s.inStock ? ' on' : ''), inStockP: s.inStock ? 'true' : 'false', inStockMark: s.inStock ? '✓' : '', toggleStock: () => this.setState({ inStock: !s.inStock }),
      saleCls: 'gl-fchip' + (s.sale ? ' on' : ''), saleP: s.sale ? 'true' : 'false', saleMark: s.sale ? '✓' : '', saleCount: String(this.P.filter(p => p.save).length), toggleSale: () => this.setState({ sale: !s.sale }),
      pmin: s.pmin, pmax: s.pmax, setMin: e => this.setState({ pmin: e.target.value.replace(/[^0-9.]/g, '') }), setMax: e => this.setState({ pmax: e.target.value.replace(/[^0-9.]/g, '') }),
      clearAll: () => this.setState({ cat: 'All', needs: [], sale: false, inStock: false, pmin: '', pmax: '', q: '' }),
      countTxt: items.length + (items.length === 1 ? ' product' : ' products'), q: s.q, setQ: e => this.setState({ q: e.target.value }),
      sorts: SORTS.map(x => ({ v: x[0], t: x[1] })), sort: s.sort, setSort: e => this.setState({ sort: e.target.value }), sortNote: so[2],
      hasChips: chips.length > 0, chips, isLips: s.cat === 'Lips', isEmpty: s.cat !== 'Lips' && items.length === 0, items: items.map(card),
      cmpOn: s.cmp.length > 0 && s.view === 'catalog', cmpN: String(s.cmp.length), cmpImgs: cm.map(p => p.img), openCmp: () => this.setState({ cmpModal: true }), closeCmp: () => this.setState({ cmpModal: false }), clearCmp: () => this.setState({ cmp: [], cmpModal: false }), cmpModal: s.cmpModal && s.cmp.length > 0,
      cmpRows: [['Product', p => p.name], ['Price', p => '$' + p.price + (p.was ? ' (was $' + p.was + ')' : '')], ['Collection', p => p.cat], ['For', p => p.need.join(', ')], ['Shades', p => p.shades.map(x => x[0]).join(', ')], ['Reviews', p => p.rev ? fmt(p.rev) : '—'], ['Savings', p => p.save ? p.save + '%' : '—']].map(r => ({ k: r[0], v: cm.map(r[1]) })),
      qvOn: !!qvP, closeQv: () => this.setState({ qv: null }),
      qv: qvP ? { img: qvP.img, cat: qvP.cat, name: qvP.name, sub: qvP.sub, stars: qvP.rev ? '★★★★★' : '', rev: qvP.rev ? fmt(qvP.rev) + ' reviews' : '', price: '$' + qvP.price, was: qvP.was ? '$' + qvP.was : '', view: () => this.pdp(qvP.id), add: () => { this.add(qvP.id, qvP.shades[s.qvSh][0]); this.setState({ qv: null }); }, shades: qvP.shades.map((x, i) => ({ name: x[0], hex: x[1], cls: 'opt' + (i === s.qvSh ? ' on' : ''), pick: () => this.setState({ qvSh: i }) })) } : { img: '', cat: '', name: '', sub: '', stars: '', rev: '', price: '', was: '', view: () => {}, add: () => {}, shades: [] },
      lines: lines.map(lineOf), empty: lines.length === 0, countN: String(countN),
      bagPct: String(Math.min(100, Math.round(kinds / 3 * 100))), bagSeg: [0, 1, 2].map(i => ({ cls: i < kinds ? 'on' : '' })), kindsTxt: Math.min(3, kinds) + ' of 3', routineOn: routine,
      routineCls: 'tag ' + (routine ? 'ok' : 'line'), routineTag: routine ? '✓ Routine −10% · concept' : 'Routine −10% at 3 products',
      bagMsg: routine ? 'Routine complete: 10% off applied in this concept. Shipping is free.' : lines.length ? 'Add ' + (3 - kinds) + ' more different product' + (3 - kinds > 1 ? 's' : '') + ' to unlock the routine discount (concept).' : 'Shipping is free on every order.',
      pts: String(Math.round(total)),
      giftOn: s.gift, giftCls: 'gl-gift' + (s.gift ? ' on' : ''), giftP: s.gift ? 'true' : 'false', toggleGift: () => this.setState({ gift: !s.gift }), giftMsg: s.giftMsg, setGiftMsg: e => this.setState({ giftMsg: e.target.value.slice(0, 160) }), giftLeft: String(160 - s.giftMsg.length),
      ups: ['shine-define', 'ironboost', 'browgenius', 'dream-primer', 'daily-trio'].filter(id => !lines.find(l => l.id === id)).slice(0, 5).map(id => ({ img: this.by[id].img, name: this.by[id].name, price: money(this.by[id].price), aria: 'Add ' + this.by[id].name, add: () => this.add(id) })),
      code: s.code, setCode: e => this.setState({ code: e.target.value, codeMsg: '' }), codeMsg: s.codeMsg || 'Concept code: CONCEPT10', codeMsgCls: s.codeOk ? 'tag ok' : s.codeMsg ? 'err' : 'mute',
      apply: () => { const ok = s.code.trim().toUpperCase() === 'CONCEPT10'; this.setState({ codeOk: ok, codeMsg: ok ? '✓ 10% off applied · concept' : 'That code does not exist in this concept.' }); },
      sub: money(sub), hasRoutine: routine, rdisc: money(rdisc), hasCode: s.codeOk, cdisc: money(cdisc), total: money(total),
      toCheckout: () => { if (lines.length) this.go('checkout', 0); }, backCart: () => this.go('cart'),
      steps: ['Contact & delivery', 'Payment', 'Review'].map((n, i) => ({ n: '0' + (i + 1), name: n, cls: 'gl-seg-b' + (i === s.step ? ' on' : i < s.step ? ' done' : ''), go: () => { if (i < s.step) this.setState({ step: i }); } })),
      st0: s.step === 0, st1: s.step === 1, st2: s.step === 2, f: s.f, e: s.err,
      set: { email: setF('email'), first: setF('first'), last: setF('last'), country: setF('country'), addr: setF('addr'), city: setF('city'), zip: setF('zip') },
      countries: ['United States', 'United Kingdom', 'Germany', 'France', 'Australia', 'Canada', 'Denmark', 'Sweden', 'New Zealand'],
      next0: () => { if (valid0()) this.setState({ step: 1 }); }, next1: () => this.setState({ step: 2 }), back: () => this.setState({ step: Math.max(0, s.step - 1) }), edit0: () => this.setState({ step: 0 }), edit1: () => this.setState({ step: 1 }),
      pays: PAYS.map((p, i) => ({ name: p[0], sub: p[1], k: p[2], cls: 'gl-radio' + (s.pay === i ? ' on' : ''), pick: () => this.setState({ pay: i }) })), payName: PAYS[s.pay][0],
      shipTo: [s.f.first + ' ' + s.f.last, s.f.addr, [s.f.city, s.f.zip].filter(Boolean).join(' '), s.f.country].filter(x => x && x.trim()).join(' · '),
      termsCls: 'chk gl-terms' + (s.terms ? ' on' : ''), termsP: s.terms ? 'true' : 'false', termsMark: s.terms ? '✓' : '', toggleTerms: () => this.setState({ terms: !s.terms }), noPlace: !s.terms || !lines.length,
      place: () => { if (!s.terms) return; const no = 'FL-' + (2500 + Math.floor(Math.random() * 400)); try { localStorage.setItem('fl3_lastorder', JSON.stringify({ no, lines: s.cart, total, at: Date.now(), name: s.f.first })); } catch (e) {} this.setState({ orderNo: no }); this.saveCart([]); this.go('done'); },
      firstName: s.f.first || 'beautiful', orderNo: s.orderNo,
      tl: [['Order placed', 'Concept order, nothing charged', 'Now', 'done', '✓'], ['Packed', 'You get an email when it ships', 'Next', 'cur', '2'], ['Shipped', 'Tracking link by email', 'Later', '', '3'], ['Delivered', 'Free shipping', 'Later', '', '4']].map(t => ({ name: t[0], sub: t[1], when: t[2], cls: t[3], mark: t[4] })),
      toasts: s.toasts
    };
  }
}

export default define('Shop', tpl, Component, {"view": "catalog"});
