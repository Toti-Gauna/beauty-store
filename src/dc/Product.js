/* Imported from the design canvas artboard Product.dc.html. */
/* eslint-disable */
import { DCLogic, define } from '../runtime/dc';
import tpl from './Product.html?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    const B = '';
    const P = [
      { id: 'everlove', name: 'Everlove Mascara', sub: 'For mature lashes', cat: 'Eyes', price: 29, was: 60, rev: 559, badge: 'No. 1 for mature lashes', spin: B+'assets/spin/everlove.webp', open: [B+'assets/spin/everlove-open-0.webp', B+'assets/spin/everlove-open-1.webp', B+'assets/spin/everlove-open-2.webp'], front: [B+'assets/img/everlove_0_front.webp'], alt: [B+'assets/img/everlove_0_alt.webp', B+'assets/img/everlove_1_alt.webp', B+'assets/img/everlove_2_alt.webp'], shades: [['Intense Black', '#18141a'], ['Balm Brown', '#5a3a2c'], ['Royal Blue', '#24357a']], copy: 'A lightweight mascara made for thinner, mature lashes. Coats the small corner lashes without making them stiff.', how: ['Wiggle the wand at the root of the lashes.', 'Sweep up and out in one coat.', 'Add a second coat on the outer corners.'], forTxt: 'Thinner, shorter or mature lashes that need length without weight.' },
      { id: 'foundation-stick', name: 'Changing Foundation Stick', sub: 'The stick that makes mature skin glow again', cat: 'Face', price: 39, was: 59, rev: 4624, badge: 'New', spin: B+'assets/spin/foundation-stick.webp', front: [B+'assets/img/foundation-stick_0_front.webp', B+'assets/img/foundation-stick_1_front.webp', B+'assets/img/foundation-stick_2_front.webp'], alt: [B+'assets/img/foundation-stick_0_alt.webp'], shades: [['Fair / Light', '#ecd0bd'], ['Natural / Medium', '#d2a184'], ['Bronze / Caramel', '#9a6646']], copy: 'A creamy foundation stick that melts into mature skin for a fresh, lit-from-within finish.', how: ['Swipe directly onto the cheeks, forehead and chin.', 'Blend outward with fingertips or a brush.', 'Build a second layer where you want more coverage.'], forTxt: 'Mature skin that wants glow and even tone without a heavy layer.' },
      { id: 'ironboost', name: 'IronBoost+', sub: 'Eyelash serum', cat: 'Eyes', price: 25, was: 35, rev: 253, spin: B+'assets/spin/ironboost.webp', front: [B+'assets/img/ironboost_0_front.webp'], alt: [B+'assets/img/ironboost_0_alt.webp'], shades: [['Clear', '#d9cfe6']], copy: 'A nightly lash serum to care for thinner, fragile lashes.', how: ['Apply on clean, dry skin at night.', 'Draw one thin line at the base of the upper lashes.', 'Use daily for best results.'], forTxt: 'Thinner, fragile lashes, as a nightly step before sleep.' },
      { id: 'shine-define', name: 'Shine & Define', sub: 'Eye shadow stick', cat: 'Eyes', price: 19, rev: 142, spin: B+'assets/spin/shine-define.webp', front: [B+'assets/img/shine-define_0_front.webp', B+'assets/img/shine-define_1_front.webp', B+'assets/img/shine-define_2_front.webp', B+'assets/img/shine-define_3_front.webp', B+'assets/img/shine-define_4_front.webp'], alt: [B+'assets/img/shine-define_0_alt.webp'], shades: [['Mocha', '#7a5848'], ['Champagne', '#e5c9a6'], ['Dusty Rose', '#c48e93'], ['Smokey', '#4f4652'], ['Bronzed Elegance', '#a5703f']], copy: 'A creamy shadow stick that glides on without tugging delicate lids.', how: ['Swipe across the lid.', 'Blend the edge with a fingertip.', 'Layer a deeper shade along the lash line.'], forTxt: 'Delicate, mature lids that crease with powder shadows.' },
      { id: 'browgenius', name: 'BrowGenius', sub: 'Eyebrow pencil', cat: 'Eyes', price: 22, spin: B+'assets/spin/browgenius.webp', front: [B+'assets/img/browgenius_0_front.webp', B+'assets/img/browgenius_1_front.webp', B+'assets/img/browgenius_2_front.webp', B+'assets/img/browgenius_3_front.webp', B+'assets/img/browgenius_4_front.webp'], alt: [B+'assets/img/browgenius_0_alt.webp'], shades: [['Blonde', '#c7a47a'], ['Light Brown', '#8c6649'], ['Dark Brown', '#4e3427'], ['Ash Gray', '#7c7a7e'], ['Jet Black', '#1c1a1d']], copy: 'A precise brow pencil to fill sparse areas with natural, hair-like strokes.', how: ['Outline the lower edge of the brow.', 'Fill sparse areas with short strokes.', 'Brush through to soften.'], forTxt: 'Brows that have thinned or faded over the years.' },
      { id: 'color-foundation', name: 'Color Changing Foundation', sub: 'Liquid foundation', cat: 'Face', price: 40, spin: B+'assets/spin/color-foundation.webp', front: [B+'assets/img/color-foundation_0_front.webp'], alt: [B+'assets/img/color-foundation_0_alt.webp'], shades: [['One shade', '#d8ab8f']], copy: 'A liquid foundation designed to blend into your skin tone.', how: ['Shake well.', 'Apply a few drops to the center of the face.', 'Blend outward evenly.'], forTxt: 'Anyone who prefers a liquid base over a stick.' },
      { id: 'dream-primer', name: 'Dream Skin Primer', sub: 'Smoothing primer', cat: 'Face', price: 30, spin: B+'assets/spin/dream-primer.webp', front: [B+'assets/img/dream-primer_0_front.webp'], alt: [B+'assets/img/dream-primer_0_alt.webp'], shades: [['Universal', '#f1dfe6']], copy: 'A primer that preps skin so makeup goes on smoother and lasts longer.', how: ['Apply after moisturizer.', 'Smooth a thin layer over the face.', 'Wait a minute before foundation.'], forTxt: 'A smoother base under foundation on textured or mature skin.' },
      { id: 'daily-trio', name: 'Daily Routine Trio', sub: 'Bundle', cat: 'Bundles', price: 55, was: 79, spin: B+'assets/spin/daily-trio.webp', front: [B+'assets/img/daily-trio_0_front.webp'], alt: [B+'assets/img/daily-trio_0_alt.webp'], shades: [['Choose at checkout', '#cdb4ee']], copy: 'Three everyday essentials in one bundle.', how: ['Choose your shades.', 'Follow the steps of each product.', 'Save compared to buying separately.'], forTxt: 'A complete everyday routine at the bundle price.' },
      { id: 'back-to-basics', name: 'Back to Basics', sub: 'Bundle', cat: 'Bundles', price: 75, was: 100, spin: B+'assets/spin/back-to-basics.webp', front: [B+'assets/img/back-to-basics_0_front.webp'], alt: [B+'assets/img/back-to-basics_0_alt.webp'], shades: [['Choose at checkout', '#cdb4ee']], copy: 'The core routine in a single bundle.', how: ['Choose your shades.', 'Use each product as directed.', 'Save compared to buying separately.'], forTxt: 'Starting from zero with the essentials.' },
      { id: 'autumn-edit', name: 'Autumn Edit', sub: 'Bundle', cat: 'Bundles', price: 78, was: 120, spin: B+'assets/spin/autumn-edit.webp', front: [B+'assets/img/autumn-edit_0_front.webp'], alt: [B+'assets/img/autumn-edit_0_alt.webp'], shades: [['Choose at checkout', '#cdb4ee']], copy: 'A seasonal edit of favorites.', how: ['Choose your shades.', 'Use each product as directed.', 'Save compared to buying separately.'], forTxt: 'A seasonal set of favorites at the bundle price.' }
    ];
    this.P = P; this.byId = {}; P.forEach(p => { this.byId[p.id] = p; });
    let prefs = {}, favs = [], pid = props.product || 'everlove'; try { prefs = JSON.parse(localStorage.getItem('fl3_prefs') || '{}'); favs = JSON.parse(localStorage.getItem('fl3_favs') || '[]'); const x = localStorage.getItem('fl3_pdp'); if (x && this.byId[x]) pid = x; } catch (e) {}
    const match = this.readMatch();
    this.state = { pid, shade: match && match[pid] != null ? match[pid] : 0, match, view: '360', opened: false, qty: 1, favs, comfort: !!prefs.comfort, sticky: false, cam: false, toasts: [], fly: null, acc: 0,
      to: { lash: match ? match.everlove : 0, lashI: 80, brow: match ? match.browgenius : 2, browI: 70, lid: 0, lidI: 55, skin: match ? match['foundation-stick'] : 1, skinI: 60 }, split: .5 };
    this.setCta = el => { this.cta = el; }; this.setTo = el => { this.toCv = el; };
  }
  readMatch() { try { const m = JSON.parse(localStorage.getItem('fl3_match') || 'null'); return m && typeof m === 'object' ? m : null; } catch (e) { return null; } }
  componentDidMount() {
    this.onMatch = () => { const m = this.readMatch(); if (!m) return; this.setState(st => ({ match: m, shade: m[st.pid] != null ? m[st.pid] : st.shade, to: Object.assign({}, st.to, { lash: m.everlove, brow: m.browgenius, skin: m['foundation-stick'] }) })); }; window.addEventListener('fl:match', this.onMatch);
    this.onPrefs = e => this.setState({ comfort: !!e.detail.comfort }); window.addEventListener('fl:prefs', this.onPrefs);
    if ('IntersectionObserver' in window && this.cta) { this.io = new IntersectionObserver(es => { const e = es[0]; this.setState({ sticky: !e.isIntersecting && e.boundingClientRect.top < 0 }); }); this.io.observe(this.cta); }
    this.onResize = () => this.drawTo(); window.addEventListener('resize', this.onResize); this.drawTo();
  }
  componentDidUpdate() { this.drawTo(); }
  componentWillUnmount() { window.removeEventListener('fl:prefs', this.onPrefs); window.removeEventListener('fl:match', this.onMatch); window.removeEventListener('resize', this.onResize); if (this.io) this.io.disconnect(); clearTimeout(this.ft); }
  money(n) { return (v => '$' + (Math.round(Number(v) * 100) % 100 ? Number(v).toFixed(2) : String(Math.round(Number(v)))))(n); }
  add(id, shade, q, e) {
    const p = this.byId[id]; let cart = []; try { cart = JSON.parse(localStorage.getItem('fl3_cart') || '[]'); } catch (x) {}
    const l = cart.find(c => c.id === id && c.shade === shade); if (l) l.q += q; else cart.push({ id, shade, q });
    try { localStorage.setItem('fl3_cart', JSON.stringify(cart)); } catch (x) {}
    window.dispatchEvent(new CustomEvent('fl:cart', { detail: { count: cart.reduce((s, c) => s + c.q, 0) } }));
    const k = Date.now() + Math.random(); const img = p.front[Math.min(p.front.length - 1, Math.max(0, p.shades.findIndex(s => s[0] === shade)))] || p.front[0];
    this.setState(s => ({ toasts: s.toasts.concat([{ k, img, title: 'Added to your bag', sub: p.name + (shade && p.shades.length > 1 ? ' · ' + shade : '') }]) }));
    setTimeout(() => this.setState(s => ({ toasts: s.toasts.filter(t => t.k !== k) })), 2600);
    try { const from = e && e.currentTarget ? e.currentTarget.getBoundingClientRect() : null, bag = document.querySelector('.bagb'); if (from && bag) { const to = bag.getBoundingClientRect(); this.setState({ fly: { img, x: from.left + from.width / 2 - 32, y: from.top - 20, s: 1 } }); requestAnimationFrame(() => requestAnimationFrame(() => this.setState({ fly: { img, x: to.left + to.width / 2 - 32, y: to.top - 10, s: .3 } }))); clearTimeout(this.ft); this.ft = setTimeout(() => this.setState({ fly: null }), 800); } } catch (x) {}
  }
  /* ---- try-on illustration ---- */
  drawTo() {
    const cv = this.toCv; if (!cv) return; const r = cv.getBoundingClientRect(); if (!r.width) return; const d = Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(r.width * d)) { cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); }
    const x = cv.getContext('2d'); x.setTransform(d, 0, 0, d, 0, 0); const w = r.width, h = r.height, sx = w * this.state.split;
    x.save(); x.beginPath(); x.rect(0, 0, sx, h); x.clip(); this.face(x, w, h, true); x.restore();
    x.save(); x.beginPath(); x.rect(sx, 0, w - sx, h); x.clip(); this.face(x, w, h, false); x.restore();
  }
  face(x, w, h, bare) {
    const T = this.state.to, LS = ['#18141a', '#5a3a2c', '#24357a'], BS = ['#c7a47a', '#8c6649', '#4e3427', '#7c7a7e', '#1c1a1d'], DS = ['#7a5848', '#e5c9a6', '#c48e93', '#4f4652', '#a5703f'], SS = ['#ecd0bd', '#d2a184', '#9a6646'];
    const mix = (a, b, k) => { const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16)); return '#' + pa.map((v, i) => Math.round(v + (pb[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
    const rgba = (hx, a) => 'rgba(' + [1, 3, 5].map(i => parseInt(hx.substr(i, 2), 16)).join(',') + ',' + a + ')';
    const skin0 = '#d6ae98', k = bare ? 0 : T.skinI / 100 * .75, skin = mix(skin0, SS[T.skin], k);
    const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, mix(skin0, '#f3dccd', .45)); g.addColorStop(.5, skin); g.addColorStop(1, mix(skin, '#9b6f5c', .35)); x.fillStyle = g; x.fillRect(0, 0, w, h);
    let a = 5; const rnd = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
    for (let i = 0; i < 18; i++) { const px = rnd() * w, py = rnd() * h, rr = 40 + rnd() * 90; const rg = x.createRadialGradient(px, py, 0, px, py, rr); rg.addColorStop(0, 'rgba(176,96,96,' + ((bare ? .1 : .1 * (1 - k * 1.2)) * rnd()) + ')'); rg.addColorStop(1, 'rgba(176,96,96,0)'); x.fillStyle = rg; x.fillRect(px - rr, py - rr, rr * 2, rr * 2); }
    if (!bare) { const hl = x.createRadialGradient(w * .78, h * .92, 0, w * .78, h * .92, w * .32); hl.addColorStop(0, 'rgba(255,240,230,' + (.25 * T.skinI / 100) + ')'); hl.addColorStop(1, 'rgba(255,240,230,0)'); x.fillStyle = hl; x.fillRect(0, 0, w, h); }
    const cx = w * .52, cy = h * .6, ew = w * .2, eh = h * .14;
    const curve = (u, up, open) => { const ax = cx - ew, bx = cx + ew; const cyc = up ? cy - eh * 1.35 * open : cy + eh * .95 * open; const X = (1 - u) * (1 - u) * ax + 2 * (1 - u) * u * (cx + ew * .08) + u * u * bx; const Y = (1 - u) * (1 - u) * (cy + eh * .05) + 2 * (1 - u) * u * cyc + u * u * (cy - eh * .18); return [X, Y]; };
    /* under-eye shadow (bare) */
    const ue = x.createRadialGradient(cx, cy + eh * 1.1, 0, cx, cy + eh * 1.1, ew * 1.1); ue.addColorStop(0, 'rgba(110,70,80,' + (bare ? .16 : .16 * (1 - k)) + ')'); ue.addColorStop(1, 'rgba(110,70,80,0)'); x.fillStyle = ue; x.fillRect(0, 0, w, h);
    /* crease + lid shadow */
    if (!bare && T.lidI > 0) { x.save(); x.beginPath(); for (let i = 0; i <= 40; i++) { const p = curve(i / 40, true, 1); i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); } for (let i = 40; i >= 0; i--) { const p = curve(i / 40, true, 1); x.lineTo(p[0], p[1] - eh * (1.05 + .35 * Math.sin(Math.PI * i / 40))); } x.closePath(); x.filter = 'blur(10px)'; x.fillStyle = rgba(DS[T.lid], .62 * T.lidI / 100); x.fill(); x.filter = 'none'; x.restore(); }
    x.strokeStyle = 'rgba(120,78,70,.35)'; x.lineWidth = 1.6; x.beginPath(); for (let i = 0; i <= 40; i++) { const p = curve(.04 + .9 * i / 40, true, 1); const y = p[1] - eh * (.9 + .3 * Math.sin(Math.PI * i / 40)); i ? x.lineTo(p[0], y) : x.moveTo(p[0], y); } x.stroke();
    /* fine lines */
    x.strokeStyle = 'rgba(110,70,60,' + (bare ? .22 : .1) + ')'; x.lineWidth = 1; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(cx + ew * 1.08, cy - eh * .2 + i * eh * .32); x.quadraticCurveTo(cx + ew * 1.3, cy - eh * .1 + i * eh * .38, cx + ew * 1.48, cy - eh * .35 + i * eh * .5); x.stroke(); }
    /* eye */
    x.save(); x.beginPath(); for (let i = 0; i <= 40; i++) { const p = curve(i / 40, true, 1); i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); } for (let i = 40; i >= 0; i--) { const p = curve(i / 40, false, 1); x.lineTo(p[0], p[1]); } x.closePath(); x.fillStyle = '#f4ece6'; x.fill(); x.clip();
    const ir = eh * .78, ix = cx + ew * .04, iy = cy - eh * .1; const ig = x.createRadialGradient(ix, iy, 0, ix, iy, ir); ig.addColorStop(0, '#2a1a12'); ig.addColorStop(.3, '#5e3d24'); ig.addColorStop(.75, '#7d5a35'); ig.addColorStop(1, '#3a2416'); x.fillStyle = ig; x.beginPath(); x.arc(ix, iy, ir, 0, 6.283); x.fill();
    x.fillStyle = '#0d0807'; x.beginPath(); x.arc(ix, iy, ir * .38, 0, 6.283); x.fill(); x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); x.arc(ix + ir * .32, iy - ir * .3, ir * .14, 0, 6.283); x.fill();
    const lidS = x.createLinearGradient(0, cy - eh * 1.3, 0, cy); lidS.addColorStop(0, 'rgba(60,30,30,.28)'); lidS.addColorStop(1, 'rgba(60,30,30,0)'); x.fillStyle = lidS; x.fillRect(cx - ew, cy - eh * 1.4, ew * 2, eh * 1.4); x.restore();
    x.strokeStyle = '#3a2522'; x.lineWidth = 2.6; x.lineCap = 'round'; x.beginPath(); for (let i = 0; i <= 40; i++) { const p = curve(i / 40, true, 1); i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); } x.stroke();
    x.strokeStyle = 'rgba(80,50,45,.45)'; x.lineWidth = 1.2; x.beginPath(); for (let i = 0; i <= 40; i++) { const p = curve(i / 40, false, 1); i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); } x.stroke();
    /* lashes */
    const N = bare ? 22 : 40, li = bare ? .35 : .5 + T.lashI / 100 * .9, col = bare ? 'rgba(58,40,36,.7)' : LS[T.lash];
    for (let i = 0; i < N; i++) { const u = .05 + .9 * i / (N - 1); if (bare && i % 3 === 1) continue; const p = curve(u, true, 1), q = curve(u + .01, true, 1); const dx = q[0] - p[0], dy = q[1] - p[1], nl = Math.hypot(dx, dy) || 1, nx = dy / nl, ny = -dx / nl; const len = eh * (.45 + .45 * Math.sin(Math.PI * (.15 + u * .8))) * li; const curl = (u - .45) * eh * .8 * li;
      x.strokeStyle = col; x.lineWidth = bare ? 1 : 1.3 + T.lashI / 100 * 1.4; x.beginPath(); x.moveTo(p[0], p[1]); x.quadraticCurveTo(p[0] + nx * len * .6 + curl * .2, p[1] + ny * len * .6, p[0] + nx * len + curl, p[1] + ny * len - eh * .12); x.stroke(); }
    for (let i = 0; i < (bare ? 10 : 16); i++) { const u = .25 + .7 * i / 15, p = curve(u, false, 1); x.strokeStyle = bare ? 'rgba(58,40,36,.45)' : rgba(LS[T.lash], .6); x.lineWidth = .9; x.beginPath(); x.moveTo(p[0], p[1]); x.lineTo(p[0] + (u - .5) * 6, p[1] + eh * .2 * (bare ? .7 : 1)); x.stroke(); }
    /* brow */
    const bp = u => { const ax = cx - ew * 1.15, ay = cy - eh * 2.55, px = cx + ew * .25, py = cy - eh * 3.45, bx = cx + ew * 1.25, by = cy - eh * 2.75; return [(1 - u) * (1 - u) * ax + 2 * (1 - u) * u * px + u * u * bx, (1 - u) * (1 - u) * ay + 2 * (1 - u) * u * py + u * u * by]; };
    const bn = bare ? 70 : 70 + Math.round(T.browI * 1.6); a = 9;
    for (let i = 0; i < bn; i++) { const u = rnd(); if (bare && u > .55 && u < .78 && rnd() < .7) continue; const p = bp(u), thick = eh * .42 * (1 - Math.abs(u - .3) * .9); const off = (rnd() - .5) * thick; const ang = -1.1 + u * 1.6 + (rnd() - .5) * .3; const L = eh * (.28 + rnd() * .22);
      x.strokeStyle = bare ? 'rgba(120,88,66,' + (.25 + rnd() * .3) + ')' : rgba(BS[T.brow], .35 + .5 * T.browI / 100 * rnd() + .1); x.lineWidth = bare ? .9 : 1.1; x.beginPath(); x.moveTo(p[0], p[1] + off); x.lineTo(p[0] + Math.cos(ang) * L, p[1] + off + Math.sin(ang) * L); x.stroke(); }
  }
  renderVals() {
    const s = this.state, p = this.byId[s.pid] || this.P[0], si = Math.min(s.shade, p.shades.length - 1);
    const isEv = p.id === 'everlove';
    const front = p.front[Math.min(si, p.front.length - 1)], alt = p.alt[Math.min(si, p.alt.length - 1)];
    const spinSrc = isEv && (s.opened || si > 0) ? p.open[si] : p.spin;
    const T = s.to;
    const setTo = (k, v) => this.setState(st => ({ to: Object.assign({}, st.to, { [k]: v }) }));
    const row = (title, key, keyI, list, lbl) => ({ title, shade: list[T[key]][0], lbl, val: T[keyI], set: e => setTo(keyI, +e.target.value), sws: list.map((c, i) => ({ name: c[0], hex: c[1], cls: 'sw' + (T[key] === i ? ' on' : ''), pick: () => setTo(key, i) })) });
    const ev = this.byId['everlove'], bg = this.byId['browgenius'], sd = this.byId['shine-define'], fs = this.byId['foundation-stick'];
    const toRows = [row('Lashes · Everlove', 'lash', 'lashI', ev.shades, 'Coats'), row('Brows · BrowGenius', 'brow', 'browI', bg.shades, 'Fill'), row('Lids · Shine & Define', 'lid', 'lidI', sd.shades, 'Intensity'), row('Skin · Foundation Stick', 'skin', 'skinI', fs.shades, 'Glow')];
    const switchTo = id => () => { this.setState({ pid: id, shade: s.match && s.match[id] != null ? s.match[id] : 0, view: '360', opened: false, qty: 1, acc: 0 }); try { localStorage.setItem('fl3_pdp', id); window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (x) {} };
    const pairs = this.P.filter(q => q.id !== p.id).slice(0, 6).map(q => ({ name: q.name, img: q.front[0], price: this.money(q.price) + (q.was ? ' · was ' + this.money(q.was) : ''), aria: 'Add ' + q.name, add: e => this.add(q.id, q.shades[0][0], 1, e), view: switchTo(q.id) }));
    const lookTotal = ev.price + bg.price + sd.price + fs.price;
    const favOn = s.favs.indexOf(p.id) > -1;
    const save = p.was ? { 'everlove': 50, 'foundation-stick': 35, 'ironboost': 30, 'daily-trio': 30, 'back-to-basics': 25, 'autumn-edit': 35 }[p.id] || Math.round((1 - p.price / p.was) * 100) : 0;
    const canMatch = ['everlove', 'browgenius', 'foundation-stick'].indexOf(p.id) >= 0;
    const mi = canMatch && s.match && s.match[p.id] != null ? s.match[p.id] : null;
    const TONES = [['Fair', '#f1d6c4'], ['Light', '#e6c0a4'], ['Medium', '#cf9f7e'], ['Tan', '#a8744f'], ['Deep', '#6e4630']];
    const line = p.id === 'everlove' || p.id === 'browgenius';
    const toneSw = ['everlove', 'browgenius', 'foundation-stick', 'shine-define'].indexOf(p.id) >= 0;
    const hl = { everlove: ['Smudge-proof volume', 'Made for mature lashes', 'Three shades: black, brown and royal blue'] }[p.id] || [p.copy, 'For ' + p.forTxt.charAt(0).toLowerCase() + p.forTxt.slice(1), p.shades.length > 1 ? p.shades.length + ' shades to choose from' : 'Free shipping on every order'];
    const hasSw = ['everlove', 'browgenius', 'foundation-stick', 'shine-define'].indexOf(p.id) >= 0;
    const views = [['360', '360°'], ['front', 'Front'], ['alt', 'Detail']];
    const ACC = [['How to use', p.how.map((h, i) => (i + 1) + '. ' + h)], ['Ingredients', ['The full ingredient list is on the product page of facelove-cosmetics.com. This concept does not copy it.']], ['Shipping and returns', ['Free shipping on every order.', 'Returns follow the Return and Refund Policy of the original store.']]];
    return {
      rootCls: s.comfort ? 'comfort' : '',
      p: { name: p.name, sub: p.sub, cat: p.cat, eyebrow: p.cat + ' · ' + (p.id === 'foundation-stick' ? 'New' : p.was ? 'Save ' + save + '%' : p.sub), hasWas: !!p.was, wasTxt: p.was ? this.money(p.was) : '', save, priceTxt: this.money(p.price), hasRev: !!p.rev, revTxt: p.rev ? p.rev.toLocaleString('en-US') : '', isEv },
      toCat: () => { try { localStorage.setItem('fl3_open', 'cat:' + p.cat); } catch (x) {} },
      picker: this.P.map(q => ({ name: q.name, img: q.front[0], cls: 'pk' + (q.id === p.id ? ' on' : ''), sel: q.id === p.id ? 'true' : 'false', pick: switchTo(q.id) })),
      shades: p.shades.map((c, i) => ({ name: c[0], hex: c[1], sw: hasSw ? 'assets/sw/' + p.id + '-' + i + '.webp' : '', hasSw, noSw: !hasSw, cls: 'lx-shade' + (i === si ? ' on' : '') + (mi === i ? ' match' : ''), sel: i === si ? 'true' : 'false', pick: () => this.setState({ shade: i }) })), shadeName: p.shades[si][0],
      canMatch, hasMatch: mi != null, noMatch: canMatch && mi == null, matchTxt: mi != null ? 'Your match: ' + p.shades[mi][0] : '', openFinder: () => window.dispatchEvent(new CustomEvent('fl:finder')),
      highlights: hl.map(t => ({ t })),
      hasTones: p.shades.length > 1 && p.cat !== 'Bundles', toneHead: TONES.map(t => t[0]),
      toneRows: p.shades.map((c, i) => ({ name: c[0], hex: c[1], match: mi === i, cls: 'tones-r' + (i === si ? ' on' : ''), pick: () => this.setState({ shade: i }), cells: TONES.map(t => ({ skin: t[1], hex: c[1], cls: line ? 'smear line' : 'smear', sw: toneSw ? 'assets/sw/' + p.id + '-' + i + '.webp' : '', hasSw: toneSw, noSw: !toneSw })) })), toneSkin: s.match && s.match.skin ? s.match.skin : '',
      specs: [['Shades', String(p.shades.length)], ['Reviews', p.rev ? p.rev.toLocaleString('en-US') : '—'], ['Format', { Eyes: p.id === 'ironboost' ? 'Serum' : p.id === 'browgenius' ? 'Pencil' : p.id === 'shine-define' ? 'Stick' : 'Mascara', Face: p.id === 'foundation-stick' ? 'Stick' : p.id === 'dream-primer' ? 'Primer' : 'Liquid', Bundles: 'Bundle' }[p.cat]], ['Shipping', 'Free']].map(c => ({ k: c[0], v: c[1] })),
      is360: s.view === '360', isImg: s.view !== '360', stageImg: s.view === 'alt' ? alt : front, viewLbl: s.view === '360' ? 'Drag to turn' : s.view === 'alt' ? 'Detail' : 'Front',
      hasStageSw: hasSw, stageSw: hasSw ? 'assets/sw/' + p.id + '-' + si + '.webp' : '', swCap: hasSw ? ' · swatch illustrated' : '',
      vtabs: views.map((v, i) => ({ img: v[0] === 'alt' ? alt : front, n: '0' + (i + 1), name: v[1], cls: 'vt' + (s.view === v[0] ? ' on' : ''), go: () => this.setState({ view: v[0] }) })),
      spinSrc, spinLabel: '360 degree view of ' + p.name + '. Drag to turn.', frontImg: front,
      toggleOpen: () => this.setState({ opened: !s.opened, view: '360' }), openP: s.opened ? 'true' : 'false', openLbl: s.opened ? 'Close the cap' : 'Open the cap · see the wand',
      qty: String(s.qty), qMinus: () => this.setState({ qty: Math.max(1, s.qty - 1) }), qPlus: () => this.setState({ qty: Math.min(9, s.qty + 1) }), lineTotal: this.money(p.price * s.qty),
      addMain: e => this.add(p.id, p.shades[si][0], s.qty, e), points: String(Math.round(p.price * s.qty)),
      favCls: 'fav' + (favOn ? ' on' : ''), favP: favOn ? 'true' : 'false',
      toggleFav: () => { const f = favOn ? s.favs.filter(x => x !== p.id) : s.favs.concat([p.id]); try { localStorage.setItem('fl3_favs', JSON.stringify(f)); } catch (x) {} this.setState({ favs: f }); window.dispatchEvent(new CustomEvent('fl:favs')); },
      accs: ACC.map((a, i) => ({ t: a[0], body: a[1], on: s.acc === i, cls: 'acc-i' + (s.acc === i ? ' on' : ''), exp: s.acc === i ? 'true' : 'false', toggle: () => this.setState({ acc: s.acc === i ? -1 : i }) })),
      setCta: this.setCta, setTo: this.setTo,
      toRows, splitPct: Math.round(s.split * 1000) / 10,
      splitDown: e => { this.splitting = true; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {} const r = e.currentTarget.getBoundingClientRect(); this.setState({ split: Math.max(.04, Math.min(.96, (e.clientX - r.left) / r.width)) }); },
      splitMove: e => { if (!this.splitting) return; const r = e.currentTarget.getBoundingClientRect(); this.setState({ split: Math.max(.04, Math.min(.96, (e.clientX - r.left) / r.width)) }); },
      splitUp: () => { this.splitting = false; },
      lookTotal: this.money(lookTotal),
      addLook: e => { this.add('everlove', ev.shades[T.lash][0], 1, e); this.add('browgenius', bg.shades[T.brow][0], 1); this.add('shine-define', sd.shades[T.lid][0], 1); this.add('foundation-stick', fs.shades[T.skin][0], 1); },
      openCam: () => this.setState({ cam: true }), camOpen: s.cam, closeAll: () => this.setState({ cam: false }),
      camSteps: ['We ask for camera access once, with a clear reason.', 'Face landmarks are found in the browser, frame by frame.', 'Lashes, brows, lids and glow are drawn with the shades you picked.', 'Nothing is uploaded. Close the tab and it is gone.'].map((t, i) => ({ n: String(i + 1), t })),
      revTitle: p.rev ? p.rev.toLocaleString('en-US') + ' reviews' : 'Reviews live', revLead: p.rev ? 'That is the count on facelove-cosmetics.com today. The review texts belong to their writers and stay on the original store.' : 'This product has no review count in the concept data. Reviews are collected on the original store.',
      howSteps: p.how.map((h, i) => ({ n: '0' + (i + 1), t: h, cls: 'gl-how v-' + ['paper', 'glow', 'ink'][i % 3] })), forTxt: p.forTxt.charAt(0).toLowerCase() + p.forTxt.slice(1), copyTxt: p.copy,
      pairsG: pairs.map((u, i) => Object.assign({}, u, { cls: 'gl-rc v-' + ['paper', 'glow', 'ink', 'slate'][i % 4] })),
      revBig: p.rev ? p.rev.toLocaleString('en-US') : '—', revSub: p.rev ? 'on the original store' : 'see the original store',
      pairs, sticky: s.sticky,
      toasts: s.toasts, flyOn: !!s.fly, flyImg: s.fly ? s.fly.img : '', flyX: s.fly ? Math.round(s.fly.x) : 0, flyY: s.fly ? Math.round(s.fly.y) : 0, flyS: s.fly ? s.fly.s : 1
    };
  }
}

export default define('Product', tpl, Component, {"product": "everlove"});
