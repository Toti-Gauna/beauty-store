/* Gifts and limited drops. Limited drops are concept proposals made from real products, with demo stock and a concept date. */
import { DCLogic, define } from '../runtime/dc';
import { CATALOG, BY_ID, storeUrl } from '../data/catalog.js';
import tpl from './Gifts.html?raw';

const P = CATALOG.map(p => [p.id, p.name, p.sub, p.cat, p.price, p.was, p.need, p.img]).map(p => ({
  id: p[0],
  name: p[1],
  sub: p[2],
  cat: p[3],
  price: p[4],
  was: p[5],
  need: p[6],
  img: p[7]
}));
const BY = {};
P.forEach(p => {
  BY[p.id] = p;
});
const DROP = new Date('2026-12-15T15:00:00Z').getTime();
const money = v => '$' + (Math.round(v * 100) % 100 ? v.toFixed(2) : String(Math.round(v)));

class Component extends DCLogic {
  constructor(props) {
    super(props);
    let prefs = {};
    try {
      prefs = JSON.parse(localStorage.getItem('fl3_prefs') || '{}');
    } catch (e) {}
    let lists = [];
    try {
      lists = JSON.parse(localStorage.getItem('fl3_waitlist') || '[]');
    } catch (e) {}
    this.state = {
      now: Date.now(),
      who: 0,
      budget: 1,
      love: 1,
      card: 1,
      cardTo: '',
      cardMsg: '',
      lists,
      toasts: [],
      comfort: !!prefs.comfort
    };
  }
  componentDidMount() {
    this.t = setInterval(() => this.setState({ now: Date.now() }), 1000);
    this.onPrefs = e => this.setState({ comfort: !!e.detail.comfort });
    addEventListener('fl:prefs', this.onPrefs);
  }
  componentWillUnmount() {
    clearInterval(this.t);
    removeEventListener('fl:prefs', this.onPrefs);
  }
  add(ids, label) {
    let cart = [];
    try {
      cart = JSON.parse(localStorage.getItem('fl3_cart') || '[]');
    } catch (e) {}
    ids.forEach(id => {
      const l = cart.find(c => c.id === id && !c.shade);
      if (l) l.q++;
      else cart.push({ id, q: 1 });
    });
    try {
      localStorage.setItem('fl3_cart', JSON.stringify(cart));
    } catch (e) {}
    dispatchEvent(new CustomEvent('fl:cart', { detail: { count: cart.reduce((a, c) => a + c.q, 0) } }));
    const k = Date.now();
    this.setState(s => ({
      toasts: s.toasts.concat([{ k, img: BY[ids[0]].img, title: 'Added to your bag', sub: label }])
    }));
    setTimeout(() => this.setState(s => ({ toasts: s.toasts.filter(t => t.k !== k) })), 2600);
  }
  join(id) {
    const lists = this.state.lists.indexOf(id) >= 0 ? this.state.lists : this.state.lists.concat([id]);
    try {
      localStorage.setItem('fl3_waitlist', JSON.stringify(lists));
    } catch (e) {}
    this.setState({ lists });
  }
  renderVals() {
    const s = this.state,
      left = Math.max(0, DROP - s.now),
      d = Math.floor(left / 864e5),
      h = Math.floor(left / 36e5) % 24,
      m = Math.floor(left / 6e4) % 60,
      sec = Math.floor(left / 1e3) % 60;
    const pad = n => String(n).padStart(2, '0');
    const DROPS = [
      {
        id: 'glow-box',
        k: 'Drop 01',
        name: 'Holiday Glow Box',
        txt: 'Everlove Mascara, Changing Foundation Stick and BrowGenius in a keepsake box with a note card.',
        ids: ['everlove', 'foundation-stick', 'browgenius'],
        price: 79,
        value: 90,
        units: 300,
        sold: 0,
        cls: 'gl-drop v-ink',
        img: 'assets/img/back-to-basics_0_front.webp'
      },
      {
        id: 'royal-blue',
        k: 'Drop 02',
        name: 'Everlove · Royal Blue edition',
        txt: 'The Royal Blue shade of Everlove in a numbered gift sleeve.',
        ids: ['everlove'],
        price: 29,
        value: 29,
        units: 150,
        sold: 0,
        cls: 'gl-drop v-glow',
        img: 'assets/img/everlove_2_alt.webp'
      },
      {
        id: 'autumn-sleeve',
        k: 'Drop 03',
        name: 'Autumn Edit · holiday sleeve',
        txt: 'The Autumn Edit Bundle in a holiday sleeve, ready to give.',
        ids: ['autumn-edit'],
        price: 78,
        value: 120,
        units: 200,
        sold: 0,
        cls: 'gl-drop v-paper',
        img: 'assets/img/autumn-edit_0_front.webp'
      }
    ];
    const WHO = ['Mom', 'A friend', 'Myself', 'A sister'],
      BUD = [
        ['Under $30', 0, 30],
        ['$30 to $60', 30, 60],
        ['$60 and up', 60, 999]
      ],
      LOVE = [
        ['Lashes', 'Lashes'],
        ['A glow', 'Glow'],
        ['Brows and lids', 'Definition'],
        ['A full routine', 'Routine']
      ];
    const b = BUD[s.budget],
      lv = LOVE[s.love][1];
    let res = P.filter(p => p.price >= b[1] && p.price < b[2])
      .map(p => ({
        p,
        sc: (p.need.indexOf(lv) >= 0 ? 10 : 0) + (p.was ? 3 : 0) + (p.cat === 'Bundles' && s.who !== 2 ? 2 : 0)
      }))
      .sort((a, c) => c.sc - a.sc)
      .slice(0, 3);
    if (!res.length)
      res = P.filter(p => p.need.indexOf(lv) >= 0)
        .slice(0, 3)
        .map(p => ({ p, sc: 1 }));
    const why = p =>
      (p.need.indexOf(lv) >= 0 ? 'Made for ' + LOVE[s.love][0].toLowerCase() : 'A favourite in this budget') +
      (p.was ? ' · save ' + Math.round((1 - p.price / p.was) * 100) + '%' : '');
    const opt = (list, k, lab) => ({
      label: lab,
      opts: list.map((o, i) => ({
        name: Array.isArray(o) ? o[0] : o,
        cls: 'gl-opt light' + (s[k] === i ? ' on' : ''),
        sel: s[k] === i ? 'true' : 'false',
        pick: () => this.setState({ [k]: i })
      }))
    });
    const AMTS = [25, 50, 100];
    return {
      rootCls: s.comfort ? 'comfort' : '',
      cd: [
        [pad(d), 'days'],
        [pad(h), 'hours'],
        [pad(m), 'min'],
        [pad(sec), 'sec']
      ].map(x => ({ v: x[0], k: x[1] })),
      dropOpen: left === 0,
      drops: DROPS.map(x => {
        const on = s.lists.indexOf(x.id) >= 0;
        return {
          k: x.k,
          name: x.name,
          txt: x.txt,
          img: x.img,
          cls: x.cls,
          price: money(x.price),
          value: x.value > x.price ? money(x.value) + ' value' : '',
          units: x.units + ' units',
          pct: '0',
          inc: x.ids.map(id => BY[id].name).join(' · '),
          joinTxt: on ? 'On the list ✓' : 'Notify me',
          joinCls: 'gl-cta' + (on ? ' ghost' : ''),
          join: () => this.join(x.id)
        };
      }),
      qs: [opt(WHO, 'who', 'For'), opt(BUD, 'budget', 'Budget'), opt(LOVE, 'love', 'She loves')],
      res: res.map((r, i) => ({
        n: '0' + (i + 1),
        name: r.p.name,
        sub: r.p.sub,
        img: r.p.img,
        price: money(r.p.price),
        was: r.p.was ? money(r.p.was) : '',
        why: why(r.p),
        cls: 'gl-rc v-' + ['glow', 'paper', 'ink'][i],
        add: () => this.add([r.p.id], r.p.name + ' · gift'),
        href: 'product-' + r.p.id + '.html',
        view: () => {
          try {
            localStorage.setItem('fl3_pdp', r.p.id);
          } catch (e) {}
        }
      })),
      resFor: WHO[s.who] === 'Myself' ? 'for you' : 'for ' + WHO[s.who].toLowerCase(),
      sets: ['daily-trio', 'back-to-basics', 'autumn-edit'].map((id, i) => {
        const p = BY[id];
        return {
          name: p.name,
          sub: p.sub,
          img: p.img,
          price: money(p.price),
          was: money(p.was),
          save: 'Save ' + Math.round((1 - p.price / p.was) * 100) + '%',
          cls: 'gl-set v-' + ['paper', 'glow', 'slate'][i],
          add: () => this.add([id], p.name),
          href: 'product-' + id + '.html',
          view: () => {
            try {
              localStorage.setItem('fl3_pdp', id);
            } catch (e) {}
          }
        };
      }),
      amts: AMTS.map((a, i) => ({
        v: '$' + a,
        cls: 'gl-opt light' + (s.card === i ? ' on' : ''),
        pick: () => this.setState({ card: i })
      })),
      cardAmt: '$' + AMTS[s.card],
      cardTo: s.cardTo,
      setTo: e => this.setState({ cardTo: e.target.value }),
      cardMsg: s.cardMsg,
      setMsg: e => this.setState({ cardMsg: e.target.value.slice(0, 120) }),
      cardName: s.cardTo.trim() || 'Someone special',
      cardNote: s.cardMsg.trim() || 'Love your face, love yourself.',
      toasts: s.toasts
    };
  }
}

export default define('Gifts', tpl, Component, {});
