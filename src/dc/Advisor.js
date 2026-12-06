/* Imported from the design canvas artboard Advisor.dc.html. */
/* eslint-disable */
import { DCLogic, define } from '../runtime/dc';
import { search as ragSearch, oov as ragOov } from './ragcore.js';
import tpl from './Advisor.html?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    const B = '';
    this.C = {
      everlove: ['Everlove Mascara', 29, B + 'assets/img/everlove_0_front.webp', 'Intense Black'],
      ironboost: ['IronBoost+', 25, B + 'assets/img/ironboost_0_front.webp', 'Clear'],
      browgenius: ['BrowGenius', 22, B + 'assets/img/browgenius_2_front.webp', 'Dark Brown'],
      'shine-define': ['Shine & Define', 19, B + 'assets/img/shine-define_2_front.webp', 'Mocha'],
      'foundation-stick': [
        'Changing Foundation Stick',
        39,
        B + 'assets/img/foundation-stick_1_front.webp',
        'Adapts to your tone'
      ],
      'dream-primer': ['Dream Skin Primer', 30, B + 'assets/img/dream-primer_0_front.webp', 'Universal'],
      'daily-trio': ['Daily Routine Trio', 55, B + 'assets/img/daily-trio_0_front.webp', 'Shades at checkout']
    };
    this.R = [
      {
        k: ['lash', 'lashes', 'mascara', 'thin', 'thinner', 'short', 'pestañas'],
        t: 'For mature lashes, the store suggests Everlove Mascara: it is made for mature lashes and comes in Intense Black, Balm Brown, Royal Blue, Mulberry and a limited Christmas Wine. Start at the base and wiggle the brush up to the tips; use the tip of the brush for corner lashes.\n\nIronBoost+ is the eyelash serum of the line, $25 instead of $35.',
        p: ['everlove', 'ironboost']
      },
      {
        k: ['brow', 'brows', 'eyebrow', 'sparse', 'faded', 'cejas'],
        t: 'BrowGenius is the eyebrow pencil: short, hair-like strokes fill sparse areas. It comes in Blonde, Light Brown, Dark Brown, Ash Gray and Jet Black. If you are unsure, pick one shade lighter than your hair.',
        p: ['browgenius']
      },
      {
        k: ['glow', 'dull', 'skin', 'foundation', 'base', 'wrinkle', 'wrinkles', 'lines', 'cakey', 'tired', 'piel'],
        t: 'The Changing Foundation Stick is described as the stick that makes mature skin glow again: swipe on cheeks, forehead and chin, then blend outward. There is no shade to pick: it adapts to your tone as you blend, and it is made for light to medium skin.\n\nDream Skin Primer goes first if you like a smoother base.',
        p: ['dream-primer', 'foundation-stick']
      },
      {
        k: ['lid', 'lids', 'shadow', 'eyeshadow', 'crease', 'define', 'párpado'],
        t: 'Shine & Define is the eye shadow stick, $19. Swipe, blend the edge with a fingertip, and layer a deeper shade along the lash line. Five shades: Mocha, Champagne, Dusty Rose, Smokey and Bronzed Elegance.',
        p: ['shine-define']
      },
      {
        k: ['gift', 'present', 'mom', 'mother', 'birthday', 'regalo'],
        t: 'For a gift, the Daily Routine Trio is $55 instead of $79. You can also build your own box in the Gift studio of your account, with a note.',
        p: ['daily-trio']
      },
      {
        k: ['ship', 'shipping', 'delivery', 'track', 'tracking', 'order', 'envío'],
        t: 'Shipping is free on every order, like the original store. You can follow each scan of your parcel from your account. If something looks stuck, the support team can help.',
        p: []
      },
      {
        k: ['cheap', 'budget', 'price', 'under', 'affordable', 'barato'],
        t: 'The most affordable picks: Shine & Define at $19, BrowGenius at $22, IronBoost+ at $25 and Everlove Mascara at $29 (was $60). Shipping is free on all of them.',
        p: ['shine-define', 'browgenius', 'ironboost', 'everlove']
      },
      {
        k: ['allergy', 'allergic', 'ingredient', 'ingredients', 'sensitive', 'pregnant', 'irritation', 'alergia'],
        t: 'I do not have ingredient lists in this concept, so I will not guess. Please check the full list on the product page of the original store, and talk to your doctor if you have a known allergy.',
        p: []
      }
    ];
    this.F = [
      ['Shipping', 'How much does shipping cost?', 'Shipping is free on every order, as stated on the original store.'],
      [
        'Shipping',
        'Which countries do you ship to?',
        'The original store lists the United States and several international markets in its country selector, including the United Kingdom, Canada, Australia and euro countries.'
      ],
      [
        'Orders',
        'How do I track my order?',
        'Open your account and choose Orders & tracking. Each carrier scan appears on the timeline, from packed to delivered.'
      ],
      [
        'Orders',
        'Can I change my address after ordering?',
        'In this concept, support can pause an order that has not been packed yet. On the real store, write to support as soon as possible.'
      ],
      [
        'Returns',
        'What is the return policy?',
        'Returns and refunds follow the Return and Refund Policy published on facelove-cosmetics.com. This concept does not restate its terms.'
      ],
      [
        'Payment',
        'Which payment methods are accepted?',
        'The original store shows PayPal, American Express, Apple Pay, Google Pay, Shop Pay, Mastercard, Visa and others at checkout. Payment is not active in this concept.'
      ],
      [
        'Products',
        'Are the products made for mature skin?',
        'Yes. Facelove makes makeup for mature skin, lashes and eyes, as its about page describes.'
      ],
      [
        'Products',
        'Where can I find the ingredients?',
        'On the product pages of the original store. This concept does not copy ingredient lists.'
      ],
      [
        'Club',
        'What are Lovepoints?',
        'A concept loyalty program: points for orders, reviews and short games, with three tiers. Values are demo values.'
      ]
    ];
    let prefs = {};
    try {
      prefs = JSON.parse(localStorage.getItem('fl3_prefs') || '{}');
    } catch (e) {}
    this.state = {
      msgs: [
        {
          who: 'a',
          text: 'Hi! Tell me what you would like to love more, and I will suggest products from the Facelove line.',
          p: []
        }
      ],
      draft: '',
      typing: false,
      toasts: [],
      comfort: !!prefs.comfort,
      fcat: 'All',
      fq: '',
      open: 0
    };
    this.setMsgs = el => {
      this.box = el;
    };
    this.setChat = el => {
      this.chatEl = el;
    };
  }
  componentDidMount() {
    this.onPrefs = e => this.setState({ comfort: !!e.detail.comfort });
    window.addEventListener('fl:prefs', this.onPrefs);
  }
  componentDidUpdate() {
    if (this.box) this.box.scrollTop = this.box.scrollHeight;
  }
  componentWillUnmount() {
    window.removeEventListener('fl:prefs', this.onPrefs);
    clearTimeout(this.tm);
  }
  ask(q) {
    q = (q || '').trim();
    if (!q) return;
    const words = q
      .toLowerCase()
      .replace(/[^a-záéíóúñ\s]/g, ' ')
      .split(/\s+/);
    const scored = this.R.map(r => ({
      r,
      s: r.k.reduce(
        (a, k) => a + (words.some(w => w.indexOf(k) === 0 || (k.indexOf(w) === 0 && w.length > 3)) ? 1 : 0),
        0
      )
    }))
      .filter(x => x.s > 0)
      .sort((a, b) => b.s - a.s);
    let ans;
    // no shopping intent matched: answer from the same knowledge base the ops team uses, with its source, or say so
    const hit = scored.length ? null : ragSearch(q, 1)[0];
    if (hit && hit.score > 1.2 && ragOov(q) < 0.5)
      ans = { who: 'a', text: hit.text + '\n\nSource: ' + hit.doc.title + '.', p: [] };
    else if (!scored.length)
      ans = {
        who: 'a',
        text: 'I want to get this right. Is it about lashes, brows, lids, skin glow, a gift or an order? You can also tell me your age range and how long your morning routine is.',
        p: []
      };
    else {
      const top = scored.slice(0, 2).map(x => x.r);
      const p = [];
      top.forEach(r =>
        r.p.forEach(id => {
          if (p.indexOf(id) < 0) p.push(id);
        })
      );
      ans = { who: 'a', text: top.map(r => r.t).join('\n\n'), p: p.slice(0, 4) };
    }
    this.setState(s => ({ msgs: s.msgs.concat([{ who: 'u', text: q, p: [] }]), draft: '', typing: true }));
    clearTimeout(this.tm);
    this.tm = setTimeout(
      () => this.setState(s => ({ typing: false, msgs: s.msgs.concat([ans]) })),
      900 + Math.min(1400, ans.text.length * 4)
    );
  }
  addAll(ids) {
    let cart = [];
    try {
      cart = JSON.parse(localStorage.getItem('fl3_cart') || '[]');
    } catch (e) {}
    ids.forEach(id => {
      const c = this.C[id];
      const l = cart.find(x => x.id === id && x.shade === c[3]);
      if (l) l.q++;
      else cart.push({ id, shade: c[3], q: 1 });
    });
    try {
      localStorage.setItem('fl3_cart', JSON.stringify(cart));
    } catch (e) {}
    window.dispatchEvent(new CustomEvent('fl:cart', { detail: { count: cart.reduce((s, c) => s + c.q, 0) } }));
    const k = Date.now();
    const c0 = this.C[ids[0]];
    this.setState(s => ({
      toasts: s.toasts.concat([
        { k, img: c0[2], title: 'Added to your bag', sub: ids.length > 1 ? ids.length + ' products' : c0[0] }
      ])
    }));
    setTimeout(() => this.setState(s => ({ toasts: s.toasts.filter(t => t.k !== k) })), 2600);
  }
  renderVals() {
    const s = this.state,
      q = s.fq.trim().toLowerCase();
    const cats = ['All', 'Shipping', 'Orders', 'Returns', 'Payment', 'Products', 'Club'];
    const list = this.F.map((f, i) => ({ f, i })).filter(
      x => (s.fcat === 'All' || x.f[0] === s.fcat) && (!q || (x.f[1] + ' ' + x.f[2]).toLowerCase().indexOf(q) >= 0)
    );
    return {
      rootCls: s.comfort ? 'comfort' : '',
      setMsgs: this.setMsgs,
      setChat: this.setChat,
      fq: s.fq,
      setFq: e => this.setState({ fq: e.target.value }),
      cats: cats.map(c => ({
        name: c,
        n: String(c === 'All' ? this.F.length : this.F.filter(f => f[0] === c).length),
        cls: 'chip' + (s.fcat === c ? ' on' : ''),
        pick: () => this.setState({ fcat: c })
      })),
      faqs: list.map(x => ({
        cat: x.f[0],
        q: x.f[1],
        a: x.f[2],
        on: s.open === x.i,
        cls: 'acc-i' + (s.open === x.i ? ' on' : ''),
        exp: s.open === x.i ? 'true' : 'false',
        toggle: () => this.setState({ open: s.open === x.i ? -1 : x.i })
      })),
      noFaq: list.length === 0,
      goReturns: () => this.setState({ fcat: 'Returns', open: 4, fq: '' }),
      focusChat: () => {
        try {
          this.chatEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } catch (e) {}
      },
      msgs: s.msgs.map(m => ({
        cls: 'msg ' + m.who,
        text: m.text,
        hasSrc: m.p.length > 0,
        src: m.p.map(id => ({ name: this.C[id][0], img: this.C[id][2], price: '$' + this.C[id][1].toFixed(2) })),
        addLbl: m.p.length > 1 ? 'Add all ' + m.p.length + ' to bag' : 'Add to bag',
        addAll: () => this.addAll(m.p)
      })),
      typing: s.typing,
      draft: s.draft,
      onDraft: e => this.setState({ draft: e.target.value }),
      send: e => {
        e.preventDefault();
        this.ask(s.draft);
      },
      sugg: [
        'My lashes got thinner',
        'My brows faded',
        'Makeup settles into my lines',
        'A gift for my mom',
        'Under $25',
        'Is shipping free?'
      ].map(t => ({ t, ask: () => this.ask(t) })),
      clear: () => this.setState({ msgs: this.state.msgs.slice(0, 1) }),
      toasts: s.toasts
    };
  }
}

export default define('Advisor', tpl, Component, {});
