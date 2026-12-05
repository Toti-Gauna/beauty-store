/* Imported from the design canvas artboard Main.dc.html. */
/* eslint-disable */
import { DCLogic, define } from '../runtime/dc';
import tpl from './Main.html?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    const B = '';
    this.P = [
      { id: 'everlove', name: 'Everlove Mascara', sub: 'For mature lashes', cat: 'Eyes', price: 29, was: 60, save: 50, rev: 559, img: B + 'assets/img/everlove_0_front.webp', alt: B + 'assets/img/everlove_0_alt.webp', spin: B + 'assets/spin/everlove.webp', shades: [['Intense Black', '#18141a'], ['Balm Brown', '#5a3a2c'], ['Royal Blue', '#24357a']] },
      { id: 'foundation-stick', name: 'Changing Foundation Stick', sub: 'The stick that makes mature skin glow again', cat: 'Face', price: 39, was: 59, save: 35, rev: 4624, isNew: true, img: B + 'assets/img/foundation-stick_1_front.webp', alt: B + 'assets/img/foundation-stick_0_alt.webp', spin: B + 'assets/spin/foundation-stick.webp', shades: [['Fair / Light', '#ecd0bd'], ['Natural / Medium', '#d2a184'], ['Bronze / Caramel', '#9a6646']] },
      { id: 'ironboost', name: 'IronBoost+', sub: 'Eyelash serum', cat: 'Eyes', price: 25, was: 35, save: 30, rev: 253, img: B + 'assets/img/ironboost_0_front.webp', alt: B + 'assets/img/ironboost_0_alt.webp', shades: [['Clear', '#d9cfe6']] },
      { id: 'shine-define', name: 'Shine & Define', sub: 'Eye shadow stick', cat: 'Eyes', price: 19, rev: 142, img: B + 'assets/img/shine-define_2_front.webp', alt: B + 'assets/img/shine-define_0_alt.webp', shades: [['Mocha', '#7a5848'], ['Champagne', '#e5c9a6'], ['Dusty Rose', '#c48e93'], ['Smokey', '#4f4652'], ['Bronzed Elegance', '#a5703f']] },
      { id: 'browgenius', name: 'BrowGenius', sub: 'Eyebrow pencil', cat: 'Eyes', price: 22, img: B + 'assets/img/browgenius_2_front.webp', alt: B + 'assets/img/browgenius_0_alt.webp', shades: [['Blonde', '#c7a47a'], ['Light Brown', '#8c6649'], ['Dark Brown', '#4e3427'], ['Ash Gray', '#7c7a7e'], ['Jet Black', '#1c1a1d']] },
      { id: 'color-foundation', name: 'Color Changing Foundation', sub: 'Liquid foundation', cat: 'Face', price: 40, img: B + 'assets/img/color-foundation_0_front.webp', alt: B + 'assets/img/color-foundation_0_alt.webp', shades: [['One shade', '#d8ab8f']] },
      { id: 'dream-primer', name: 'Dream Skin Primer', sub: 'Smoothing primer', cat: 'Face', price: 30, img: B + 'assets/img/dream-primer_0_front.webp', alt: B + 'assets/img/dream-primer_0_alt.webp', shades: [['Universal', '#f1dfe6']] },
      { id: 'daily-trio', name: 'Daily Routine Trio', sub: 'Three everyday essentials', cat: 'Bundles', price: 55, was: 79, save: 30, img: B + 'assets/img/daily-trio_0_front.webp', alt: B + 'assets/img/daily-trio_0_alt.webp', shades: [['Shades at checkout', '#cdb4ee']] },
      { id: 'back-to-basics', name: 'Back to Basics Bundle', sub: 'The core routine', cat: 'Bundles', price: 75, was: 100, save: 25, img: B + 'assets/img/back-to-basics_0_front.webp', alt: B + 'assets/img/back-to-basics_0_alt.webp', shades: [['Shades at checkout', '#cdb4ee']] },
      { id: 'autumn-edit', name: 'Autumn Edit Bundle', sub: 'A seasonal edit', cat: 'Bundles', price: 78, was: 120, save: 35, img: B + 'assets/img/autumn-edit_0_front.webp', alt: B + 'assets/img/autumn-edit_0_alt.webp', shades: [['Shades at checkout', '#cdb4ee']] }
    ];
    this.by = {}; this.P.forEach(p => { this.by[p.id] = p; });
    let prefs = {}, favs = []; try { prefs = JSON.parse(localStorage.getItem('fl3_prefs') || '{}'); favs = JSON.parse(localStorage.getItem('fl3_favs') || '[]'); } catch (e) {}
    this.state = { loading: props.loader !== false && window.innerHeight < 1500 && !(() => { try { return sessionStorage.getItem('fl_seen'); } catch (e) { return false; } })(), slide: 0, play: false, tab: 'All', sh: { everlove: 0, 'foundation-stick': 1 }, rt: { lash: 'everlove', brow: 'browgenius', face: 'foundation-stick' }, favs, comfort: !!prefs.comfort, toasts: [], fly: null, email: '', subbed: false, emailErr: false, mmTick: 0, mt: { s: 2, u: 1, h: 1, l: 1 }, saved: false };
  }
  componentDidMount() {
    this.onPrefs = e => this.setState({ comfort: !!e.detail.comfort }); window.addEventListener('fl:prefs', this.onPrefs);
    this.onFavs = () => { try { this.setState({ favs: JSON.parse(localStorage.getItem('fl3_favs') || '[]') }); } catch (e) {} }; window.addEventListener('fl:favs', this.onFavs);
    this.auto = setInterval(() => { if (this.state.play && !this.state.loading) this.setState(s => ({ slide: (s.slide + 1) % 3 })); }, 6500);
    this.mm = setInterval(() => this.setState(s => ({ mmTick: s.mmTick + 1 })), 1400);
    if (location.hash) setTimeout(() => { try { const el = document.querySelector(location.hash); if (el) el.scrollIntoView(); } catch (e) {} }, 300);
  }
  componentWillUnmount() { window.removeEventListener('fl:prefs', this.onPrefs); window.removeEventListener('fl:favs', this.onFavs); clearInterval(this.auto); clearInterval(this.mm); clearTimeout(this.ft); }
  pdp(id) { try { localStorage.setItem('fl3_pdp', id); } catch (e) {} }
  add(id, shade, ev, quiet) {
    const p = this.by[id]; shade = shade || p.shades[0][0]; let cart = []; try { cart = JSON.parse(localStorage.getItem('fl3_cart') || '[]'); } catch (e) {}
    const l = cart.find(c => c.id === id && c.shade === shade); if (l) l.q++; else cart.push({ id, shade, q: 1 });
    try { localStorage.setItem('fl3_cart', JSON.stringify(cart)); } catch (e) {}
    window.dispatchEvent(new CustomEvent('fl:cart', { detail: { count: cart.reduce((a, c) => a + c.q, 0) } }));
    if (quiet) return;
    const k = Date.now() + Math.random(); this.setState(s => ({ toasts: s.toasts.concat([{ k, img: p.img, title: 'Added to your bag', sub: p.name + ' · ' + shade }]) })); setTimeout(() => this.setState(s => ({ toasts: s.toasts.filter(t => t.k !== k) })), 2600);
    try { const from = ev && ev.currentTarget ? ev.currentTarget.getBoundingClientRect() : null, bag = document.querySelector('.bagb'); if (from && bag) { const to = bag.getBoundingClientRect(); this.setState({ fly: { img: p.img, x: from.left + from.width / 2 - 32, y: from.top - 20, s: 1 } }); requestAnimationFrame(() => requestAnimationFrame(() => this.setState({ fly: { img: p.img, x: to.left + to.width / 2 - 32, y: to.top - 10, s: .3 } }))); clearTimeout(this.ft); this.ft = setTimeout(() => this.setState({ fly: null }), 800); } } catch (e) {}
  }
  fav(id) { const f = this.state.favs.indexOf(id) >= 0 ? this.state.favs.filter(x => x !== id) : this.state.favs.concat([id]); try { localStorage.setItem('fl3_favs', JSON.stringify(f)); } catch (e) {} this.setState({ favs: f }); window.dispatchEvent(new CustomEvent('fl:favs')); }
  glow(s, money, fmt) {
    const by = this.by, sw = (id, i) => 'assets/sw/' + id + '-' + i + '.webp';
    const V = ['ink', 'glow', 'paper', 'slate'];
    const order = ['everlove', 'foundation-stick', 'ironboost', 'shine-define', 'browgenius', 'daily-trio', 'dream-primer', 'autumn-edit', 'color-foundation', 'back-to-basics'];
    const rail = order.map((id, i) => { const p = by[id]; return { n: String(i + 1).padStart(2, '0'), name: p.name, sub: p.sub, img: p.img, price: money(p.price), was: p.was ? money(p.was) : '', hasSave: !!p.save, save: p.save ? 'Save ' + p.save + '%' : '', sws: p.shades.slice(0, 5).map(x => x[1]), shadesTxt: p.shades.length > 1 ? p.shades.length + ' shades' : p.shades[0][0], rev: p.rev ? fmt(p.rev) + ' reviews' : 'New to the concept', cls: 'gl-rc v-' + V[i % 4], add: e => this.add(id, null, e), view: () => this.pdp(id) }; });
    const C = [['Thinning lashes', 'Lashes', ['everlove', 'ironboost']], ['Glow for mature skin', 'Glow', ['foundation-stick', 'dream-primer', 'color-foundation']], ['Fine lines', 'Fine lines', ['dream-primer', 'foundation-stick']], ['Sparse brows and lids', 'Definition', ['browgenius', 'shine-define']], ['A full routine', 'Routine', ['daily-trio', 'back-to-basics', 'autumn-edit']]];
    const rows = C.map((c, i) => ({ n: String(i + 1).padStart(2, '0'), name: c[0], count: c[2].length + ' products', names: c[2].map(id => by[id].name).join(' · '), img: by[c[2][0]].img, go: () => { try { localStorage.setItem('fl3_open', 'need:' + c[1]); } catch (e) {} } }));
    const ST = [['01', 'Prep', 'dream-primer', 'Smooth first. A thin layer after moisturizer, then wait a minute.', 'paper'], ['02', 'Glow', 'foundation-stick', 'One swipe on the centre of the face, then blend outward with your fingertips.', 'glow'], ['03', 'Define', 'browgenius', 'Short, light strokes in the direction the hairs grow, then soften with the spoolie.', 'slate'], ['04', 'Lift', 'everlove', 'Wiggle the wand at the root, sweep up and out, then a second coat on the corners.', 'ink']];
    const steps = ST.map(x => { const p = by[x[2]]; return { n: x[0], k: x[1], name: p.name, txt: x[3], img: p.img, price: money(p.price), was: p.was ? money(p.was) : '', chips: p.shades.slice(0, 5).map(c => c[0]), cls: 'gl-step v-' + x[4], add: e => this.add(x[2], null, e), view: () => this.pdp(x[2]) }; });
    const SK = [['Fair', '#f1d6c4', 0], ['Light', '#e6c0a4', 0], ['Medium', '#cf9f7e', 1], ['Tan', '#a8744f', 2], ['Deep', '#6e4630', 2]], UN = [['Cool', '#e7b7c4'], ['Neutral', '#d8b9a6'], ['Warm', '#e2b86f']], HA = [['Blonde', '#c7a47a', 0], ['Light brown', '#8c6649', 1], ['Dark brown', '#4e3427', 2], ['Gray', '#9a979c', 3], ['Black', '#1c1a1d', 4]], LA = [['Natural', '#5a3a2c', 1], ['Defined', '#18141a', 0], ['A pop of colour', '#24357a', 2]];
    const m = s.mt, fsI = m.s === 1 && m.u === 2 ? 1 : SK[m.s][2], bgI = HA[m.h][2], evI = LA[m.l][2];
    const setM = (k, v) => () => this.setState(st => ({ mt: Object.assign({}, st.mt, { [k]: v }), saved: false }));
    const grp = (k, list, label) => ({ label, opts: list.map((o, i) => ({ name: o[0], hex: o[1], cls: 'gl-opt' + (m[k] === i ? ' on' : ''), sel: m[k] === i ? 'true' : 'false', pick: setM(k, i) })) });
    const res = [['foundation-stick', fsI, 'Skin'], ['browgenius', bgI, 'Brows'], ['everlove', evI, 'Lashes']].map(r => { const p = by[r[0]]; return { k: r[2], name: p.name, shade: p.shades[r[1]][0], hex: p.shades[r[1]][1], sw: sw(r[0], r[1]), img: p.img, price: money(p.price), view: () => this.pdp(r[0]) }; });
    const tint = m.u === 0 ? '#f3c9d2' : m.u === 2 ? '#f0cf8e' : null, base = SK[m.s][1];
    const mix = (a, b, k) => { const q = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16)); const A = q(a), B = q(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
    const skin = tint ? mix(base, tint, 0.12) : base;
    const words = 'Beauty doesn\'t come with an expiration date. We make makeup for lashes, skin and brows that have changed: | easy to use | and made to bring out natural beauty, at every age.'.split(' ');
    let hi = false; const idea = []; words.forEach(w => { if (w === '|') { hi = !hi; return; } idea.push({ t: w, cls: 'w' + (hi ? ' hi' : '') + (/expiration|date\./.test(w) ? ' s' : '') }); });
    const bulbs = []; { const W = 1, H = 4 / 3, r = .455, cx = .5, cy = .5, n = 11; for (let i = 0; i < n; i++) { const t = Math.PI - i * Math.PI / (n - 1); bulbs.push([cx + r * Math.cos(t), cy - r * Math.sin(t)]); } [.66, .82, .98, 1.14].forEach(y => { bulbs.unshift([cx - r, y]); bulbs.push([cx + r, y]); }); }
    const gBulbs = bulbs.map((b, i) => ({ st: 'left:' + (b[0] * 100).toFixed(2) + '%;top:' + (b[1] / (4 / 3) * 100).toFixed(2) + '%;animation-delay:' + (0.9 + i * 0.07).toFixed(2) + 's,' + (2.4 + (i % 5) * 0.37).toFixed(2) + 's' }));
    return {
      gBulbs,
      gRail: rail, gRows: rows, gSteps: steps, gIdea: idea,
      gQs: [grp('s', SK, 'Skin tone'), grp('u', UN, 'Undertone'), grp('h', HA, 'Hair colour'), grp('l', LA, 'Lash look')],
      gRes: res, gArm: skin, gResTotal: money(by['foundation-stick'].price + by.browgenius.price + by.everlove.price),
      gSave: () => { try { localStorage.setItem('fl3_match', JSON.stringify({ 'foundation-stick': fsI, browgenius: bgI, everlove: evI, skin })); } catch (e) {} window.dispatchEvent(new CustomEvent('fl:match')); this.setState({ saved: true }); },
      gSaveTxt: s.saved ? 'Saved on this device ✓' : 'Save my shades',
      gAddAll: e => { this.add('foundation-stick', by['foundation-stick'].shades[fsI][0], null, true); this.add('browgenius', by.browgenius.shades[bgI][0], null, true); this.add('everlove', by.everlove.shades[evI][0], e); },
      gStats: [['foundation-stick', 'Changing Foundation Stick'], ['everlove', 'Everlove Mascara'], ['ironboost', 'IronBoost+'], ['shine-define', 'Shine & Define']].map(x => ({ n: fmt(by[x[0]].rev), name: x[1], go: () => this.pdp(x[0]) })),
      gKin: [['Mascara', 'f'], ['Foundation', 'o'], ['Brows', 'g'], ['Primer', 'f'], ['Serum', 'o'], ['Shadow', 'f'], ['Bundles', 'g'], ['Mascara', 'f'], ['Foundation', 'o'], ['Brows', 'g']].map(k => ({ t: k[0], cls: 'k-' + k[1] }))
    };
  }
  renderVals() {
    const s = this.state, self = this, money = (v => '$' + (Math.round(Number(v) * 100) % 100 ? Number(v).toFixed(2) : String(Math.round(Number(v))))), fmt = n => n.toLocaleString('en-US');
    const setCat = c => () => { try { localStorage.setItem('fl3_open', 'cat:' + c); } catch (e) {} };
    const ev = this.by.everlove, fs = this.by['foundation-stick'];
    const slides = [
      { n: '01', k: 'Cyber Monday', eb: 'Cyber Monday · up to 60% off', t1: 'Love your face,', t2: 'love yourself.', lead: 'Makeup made for mature skin, lashes and eyes. Free shipping on every order.', isSale: true, cells: [['Sale', 'Up to 60%', 'Bundles and best sellers'], ['Best seller', '$29', 'Everlove Mascara · was $60'], ['Most reviewed', '4,624', 'Changing Foundation Stick'], ['Shipping', 'Free', 'On every order']] },
      { n: '02', k: 'Everlove', eb: 'Eyes · best seller', t1: 'Everlove', t2: 'Mascara.', lead: 'For mature lashes. Three shades: Intense Black, Balm Brown and Royal Blue.', isSale: false, p: ev, cells: [['Price · save 50%', '$29', 'Was $60'], ['Reviews', '559', 'On the original store'], ['Shades', '3', '', ev], ['Shipping', 'Free', 'On every order']] },
      { n: '03', k: 'New', eb: 'Face · new', t1: 'Changing Foundation', t2: 'Stick.', lead: 'The stick that makes mature skin glow again. Three shade families.', isSale: false, p: fs, cells: [['Price · save 35%', '$39', 'Was $59'], ['Reviews', '4,624', 'On the original store'], ['Shades', '3', '', fs], ['Format', 'Stick', 'Swipe and blend']] }
    ];
    const cur = slides[s.slide];
    const sl = { k: cur.eb, t1: cur.t1, t2: cur.t2, lead: cur.lead, isSale: cur.isSale, isProd: !cur.isSale,
      price: cur.p ? money(cur.p.price) : '', spin: cur.p ? cur.p.spin : '', spinLbl: cur.p ? cur.p.name + ', 360 degree view. Drag to turn.' : '',
      add: e => cur.p && this.add(cur.p.id, null, e), view: () => cur.p && this.pdp(cur.p.id),
      cells: cur.cells.map(c => ({ k: c[0], v: c[1], d: c[2], sw: !!c[3], sws: c[3] ? c[3].shades.map(x => x[1]) : [] })) };
    const cardOf = p => { const on = s.favs.indexOf(p.id) >= 0; return { name: p.name, sub: p.sub, cat: p.cat, img: p.img, alt: p.alt, price: money(p.price), was: p.was ? money(p.was) : '', stars: p.rev ? '★★★★★' : '', rev: p.rev ? fmt(p.rev) + ' reviews' : 'New to the concept', tag: p.save ? 'Save ' + p.save + '%' : p.isNew ? 'New' : '', hasTag: !!(p.save || p.isNew), tagCls: 'lx-tag' + (p.save ? ' save' : ''), shadesTxt: p.shades.length > 1 ? p.shades.length + ' shades' : p.shades[0][0], sws: p.shades.slice(0, 5).map(x => x[1]), cls: 'lx-card' + (p.alt ? ' hasalt' : ''), hasRev: !!p.rev, revN: p.rev ? fmt(p.rev) : '', favCls: 'fav' + (on ? ' on' : ''), favAria: on ? 'Remove from favorites' : 'Save to favorites', fav: () => this.fav(p.id), add: e => this.add(p.id, null, e), view: () => this.pdp(p.id) }; };
    const order = ['everlove', 'foundation-stick', 'ironboost', 'shine-define', 'browgenius', 'daily-trio', 'dream-primer', 'autumn-edit', 'color-foundation', 'back-to-basics'];
    const list = order.map(id => this.by[id]).filter(p => s.tab === 'All' || p.cat === s.tab).slice(0, 8);
    const feats = [ev, fs].map((p, fi) => { const si = s.sh[p.id]; const on = s.favs.indexOf(p.id) >= 0; return { cls: 'lx-feat' + (fi ? ' rev' : ''), spin: p.spin, swImg: 'assets/sw/' + p.id + '-' + si + '.webp', shadeName: p.shades[si][0], name: p.name, sub: p.sub, cat: p.cat + ' · ' + (p.id === 'everlove' ? 'best seller' : 'new'), save: String(p.save), img: p.img, rev: fmt(p.rev), price: money(p.price), was: money(p.was), favCls: 'fav' + (on ? ' on' : ''), favAria: on ? 'Remove from favorites' : 'Save to favorites', fav: () => this.fav(p.id), view: () => this.pdp(p.id),
      shades: p.shades.map((x, i) => ({ name: x[0], hex: x[1], sw: 'assets/sw/' + p.id + '-' + i + '.webp', sel: i === si ? 'true' : 'false', cls: 'lx-shade' + (i === si ? ' on' : ''), pick: () => this.setState(st => ({ sh: Object.assign({}, st.sh, { [p.id]: i }) })) })), add: e => this.add(p.id, p.shades[si][0], e) }; });
    const R = { lash: ['Lashes', ['everlove', 'ironboost']], brow: ['Brows & lids', ['browgenius', 'shine-define']], face: ['Skin', ['foundation-stick', 'color-foundation', 'dream-primer']] };
    const slots = Object.keys(R).map((k, i) => { const id = s.rt[k], p = id ? this.by[id] : null; return { n: '0' + (i + 1), k: R[k][0], has: !!p, empty: !p, img: p ? p.img : '', name: p ? p.name : '', led: p ? p.name + ' · $' + p.price : 'Empty', cls: 'lx-slot' + (p ? ' on' : ''),
      opts: R[k][1].map(o => ({ name: this.by[o].name, price: '$' + this.by[o].price, cls: 'chip' + (o === id ? ' on' : ''), pick: () => this.setState(st => ({ rt: Object.assign({}, st.rt, { [k]: st.rt[k] === o ? null : o }) })) })) }; });
    const picked = Object.keys(s.rt).map(k => s.rt[k]).filter(Boolean); const rsub = picked.reduce((a, id) => a + this.by[id].price, 0); const rdisc = picked.length === 3 ? Math.round(rsub * 10) / 100 : 0;
    const mmImgs = [ev.img, this.by['shine-define'].img, this.by.browgenius.img];
    const G = this.glow(s, money, fmt);
    return {
      ...G, turnSw: [['Intense Black', '#18141a'], ['Balm Brown', '#5a3a2c'], ['Royal Blue', '#24357a']].map((x, i) => ({ name: x[0], img: 'assets/sw/everlove-' + i + '.webp', dot: 'background:' + x[1] })), turnAdd: e => this.add('everlove', null, e), turnPdp: () => this.pdp('everlove'),
      concerns: [['Thinning lashes', 'Lashes', 'Length and care for lashes that have changed', ['everlove', 'ironboost']], ['Glow for mature skin', 'Glow', 'Light-reflecting bases that do not look flat', ['foundation-stick', 'dream-primer', 'color-foundation']], ['Fine lines', 'Fine lines', 'Smooth first, then a base that stays put', ['dream-primer', 'foundation-stick']], ['Sparse brows and lids', 'Definition', 'Pencil and shadow stick, no brushes needed', ['browgenius', 'shine-define']]].map((c, i) => ({ n: '0' + (i + 1), name: c[0], sub: c[2], count: c[3].length + ' products', imgs: c[3].map(id => this.by[id].img), go: () => { try { localStorage.setItem('fl3_open', 'need:' + c[1]); } catch (e) {} } })),
      openFinder: () => window.dispatchEvent(new CustomEvent('fl:finder')),
      sfTones: [['Fair', '#f1d6c4', 0], ['Light', '#e6c0a4', 0], ['Medium', '#cf9f7e', 1], ['Tan', '#a8744f', 2], ['Deep', '#6e4630', 2]].map(t => ({ name: t[0], skin: t[1], sw: 'assets/sw/foundation-stick-' + t[2] + '.webp', shade: fs.shades[t[2]][0] })),
      silkPal: ['#efe1d9', '#f8f3ee', '#ecdcd6', '#ffffff'], heroView: () => this.pdp('foundation-stick'),
      rootCls: s.comfort ? 'comfort' : '', loading: s.loading, loaded: () => { try { sessionStorage.setItem('fl_seen', '1'); } catch (e) {} this.setState({ loading: false }); },
      segs: slides.map((x, i) => ({ n: x.n, k: x.k, aria: 'Show slide ' + (i + 1) + ': ' + x.k, cls: 'seg-b' + (i < s.slide ? ' done' : i === s.slide ? ' cur' + (s.play ? '' : ' paused') : ''), go: () => this.setState({ slide: i }) })),
      heroCls: 'hero-t k' + (s.slide % 2), heroVCls: 'hero-v ped k' + (s.slide % 2), sl, togglePlay: () => this.setState({ play: !s.play }), playAria: s.play ? 'Pause slides' : 'Play slides', playIcon: s.play ? 'M8 5v14M16 5v14' : 'M7 5l12 7-12 7z',
      prev: () => this.setState({ slide: (s.slide + 2) % 3 }), next: () => this.setState({ slide: (s.slide + 1) % 3 }), shopAll: setCat('All'),
      feats, tabs: ['All', 'Eyes', 'Face', 'Bundles'].map(t => ({ name: t, n: String(t === 'All' ? 10 : this.P.filter(p => p.cat === t).length), sel: s.tab === t ? 'true' : 'false', cls: 'lx-tab' + (s.tab === t ? ' on' : ''), pick: () => this.setState({ tab: t }) })), grid: list.map(cardOf),
      fsSw: 'assets/sw/foundation-stick-' + s.sh['foundation-stick'] + '.webp', fsShadeName: fs.shades[s.sh['foundation-stick']][0], fsShades: fs.shades.map((x, i) => ({ name: x[0], hex: x[1], sw: 'assets/sw/foundation-stick-' + i + '.webp', sel: i === s.sh['foundation-stick'] ? 'true' : 'false', cls: 'lx-shade' + (i === s.sh['foundation-stick'] ? ' on' : ''), pick: () => this.setState(st => ({ sh: Object.assign({}, st.sh, { 'foundation-stick': i }) })) })),
      fsAdd: e => this.add('foundation-stick', fs.shades[s.sh['foundation-stick']][0], e), fsView: () => this.pdp('foundation-stick'),
      colls: [['Eyes', 'Mascara, serum, shadow and brows', 'Eyes', ['shine-define', 'everlove', 'browgenius']], ['Face', 'Foundation and primer', 'Face', ['dream-primer', 'foundation-stick', 'color-foundation']], ['Bundles', 'Save up to 35%', 'Bundles', ['back-to-basics', 'daily-trio', 'autumn-edit']]].map((c, i) => { const n = this.P.filter(p => p.cat === c[2]).length; return { n: '0' + (i + 1), name: c[0], sub: c[1], count: n ? n + ' products' : 'Not in concept', imgs: c[3].map(id => this.by[id].img), none: c[3].length === 0, go: setCat(c[2]) }; }),
      slots, rtTag: picked.length === 3 ? '✓ Routine −10% · concept' : picked.length + ' of 3', rtTagCls: 'tag ' + (picked.length === 3 ? 'ok' : 'line'),
      rtSub: money(rsub), rtDisc: rdisc ? '−' + money(rdisc) : '—', rtTotal: money(rsub - rdisc), rtNone: picked.length === 0,
      rtAdd: e => { picked.forEach((id, i) => this.add(id, null, i === picked.length - 1 ? e : null, i !== picked.length - 1)); }, trioView: () => this.pdp('daily-trio'),
      promises: [['01', 'Made for mature skin', 'Formulas and shades chosen for lashes, lids and skin that have changed.'], ['02', 'Easy to use', 'Sticks, pencils and wands that work with fingertips and a steady hand.'], ['03', 'At every stage', 'Celebrate what makes you unique instead of turning back the clock.']].map(r => ({ n: r[0], k: r[1], v: r[2] })),
      revs: ['foundation-stick', 'everlove', 'ironboost', 'shine-define'].map(id => ({ n: fmt(this.by[id].rev), name: this.by[id].name, cat: this.by[id].cat, img: this.by[id].img, go: () => this.pdp(id) })),
      trust: [['01', 'Free shipping', 'On every order, like the original store.'], ['02', 'Need help?', 'Write to support or ask the beauty advisor any time.'], ['03', 'Secure payment', 'PayPal, Apple Pay, Google Pay, Shop Pay and cards at checkout. Not active in this concept.']].map(t => ({ n: t[0], k: t[1], v: t[2] })),
      games: [['Lash Ninja', 'play-ninja.html'], ['Scratch & Glow', 'play-scratch.html'], ['Lash Lift', 'play-lift.html'], ['Shade Drop', 'play-drop.html']].map(g => ({ t: g[0], h: g[1] })),
      mm: Array.from({ length: 9 }, (_, i) => { const up = (i * 5 + s.mmTick) % 9 < 3; return { cls: 'mm' + (up ? ' up' : ''), img: mmImgs[i % 3] }; }),
      email: s.email, onEmail: e => this.setState({ email: e.target.value, emailErr: false }), emailErr: s.emailErr, subTxt: s.subbed ? 'Subscribed ✓' : 'Subscribe',
      subscribe: () => { const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email.trim()); this.setState(ok ? { subbed: true } : { emailErr: true }); },
      toasts: s.toasts, flyOn: !!s.fly, flyImg: s.fly ? s.fly.img : '', flyX: s.fly ? Math.round(s.fly.x) : 0, flyY: s.fly ? Math.round(s.fly.y) : 0, flyS: s.fly ? s.fly.s : 1
    };
  }
}

export default define('Main', tpl, Component, {"loader": true});
