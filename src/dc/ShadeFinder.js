/* Shade finder: four questions, three starting shades, saved as fl3_match so product pages open on the same shade. */
import { DCLogic, define } from '../runtime/dc';
import tpl from './ShadeFinder.html?raw';

const SKIN = [
  ['Fair', 'Pale, burns easily', '#f1d6c4', 0],
  ['Light', 'Light with some colour', '#e6c0a4', 0],
  ['Medium', 'Olive to golden beige', '#cf9f7e', 1],
  ['Tan', 'Rich caramel', '#a8744f', 2],
  ['Deep', 'Deep brown', '#6e4630', 2]
];
const UNDER = [
  ['Cool', 'Veins look blue or purple. Silver suits you.', '#e7b7c4'],
  ['Neutral', 'A mix of both, or hard to tell.', '#d8b9a6'],
  ['Warm', 'Veins look green. Gold suits you.', '#e2b86f']
];
const HAIR = [
  ['Blonde', 'Light or golden', '#c7a47a', 0],
  ['Light brown', 'Soft brown', '#8c6649', 1],
  ['Dark brown', 'Deep brown', '#4e3427', 2],
  ['Gray or silver', 'Natural gray', '#9a979c', 3],
  ['Black', 'Jet or near black', '#1c1a1d', 4]
];
const LASH = [
  ['Soft and natural', 'Barely-there definition', '#5a3a2c', 1],
  ['Defined', 'Classic, everyday black', '#18141a', 0],
  ['A pop of colour', 'Blue that brightens the eyes', '#24357a', 2]
];
const FS = [
  ['Fair / Light', '#ecd0bd'],
  ['Natural / Medium', '#d2a184'],
  ['Bronze / Caramel', '#9a6646']
];
const BG = [
  ['Blonde', '#c7a47a'],
  ['Light Brown', '#8c6649'],
  ['Dark Brown', '#4e3427'],
  ['Ash Gray', '#7c7a7e'],
  ['Jet Black', '#1c1a1d']
];
const EV = [
  ['Intense Black', '#18141a'],
  ['Balm Brown', '#5a3a2c'],
  ['Royal Blue', '#24357a']
];
const IMG = {
  fs: 'assets/img/foundation-stick_1_front.webp',
  bg: 'assets/img/browgenius_2_front.webp',
  ev: 'assets/img/everlove_0_front.webp'
};

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { open: false, step: 0, a: [null, null, null, null] };
  }
  componentDidMount() {
    this.onOpen = () => this.setState({ open: true, step: 0 });
    this.onKey = e => {
      if (e.key === 'Escape' && this.state.open) this.setState({ open: false });
    };
    window.addEventListener('fl:finder', this.onOpen);
    window.addEventListener('keydown', this.onKey);
  }
  componentWillUnmount() {
    window.removeEventListener('fl:finder', this.onOpen);
    window.removeEventListener('keydown', this.onKey);
  }
  componentDidUpdate(pp, ps) {
    if (this.state.step >= 4 && (ps.step < 4 || !ps.open)) this.save();
  }
  save() {
    const r = this.result();
    try {
      localStorage.setItem(
        'fl3_match',
        JSON.stringify({ 'foundation-stick': r.fs, browgenius: r.bg, everlove: r.ev, skin: r.skin })
      );
    } catch (e) {}
    window.dispatchEvent(new CustomEvent('fl:match'));
  }
  result() {
    const [s, u, h, l] = this.state.a;
    let fs = SKIN[s][3];
    if (s === 1 && u === 2) fs = 1;
    const tint = u === 0 ? '#f3c9d2' : u === 2 ? '#f0cf8e' : null;
    return { fs, bg: HAIR[h][3], ev: LASH[l][3], skin: tint ? this.mix(SKIN[s][2], tint, 0.12) : SKIN[s][2] };
  }
  mix(a, b, k) {
    const p = x => [1, 3, 5].map(i => parseInt(x.slice(i, i + 2), 16));
    const A = p(a),
      Bc = p(b);
    return (
      '#' +
      A.map((v, i) =>
        Math.round(v + (Bc[i] - v) * k)
          .toString(16)
          .padStart(2, '0')
      ).join('')
    );
  }
  renderVals() {
    const s = this.state,
      Q = [
        {
          k: 'Step 1 · Skin',
          t: 'Which tone is closest to your skin?',
          help: 'Look at your jawline in daylight, without makeup.',
          list: SKIN
        },
        {
          k: 'Step 2 · Undertone',
          t: 'What is your undertone?',
          help: 'Check the veins on your wrist, or think of the jewellery that suits you.',
          list: UNDER
        },
        {
          k: 'Step 3 · Brows',
          t: 'What colour is your hair now?',
          help: 'Brows look most natural one shade lighter than dark hair, or matching light hair.',
          list: HAIR
        },
        {
          k: 'Step 4 · Lashes',
          t: 'How do you like your lashes?',
          help: 'Pick the look you reach for most days.',
          list: LASH
        }
      ];
    const isRes = s.step >= 4,
      q = Q[Math.min(s.step, 3)];
    const r = isRes ? this.result() : null;
    const res = r
      ? [
          {
            k: 'Skin · Changing Foundation Stick',
            name: 'Changing Foundation Stick',
            id: 'foundation-stick',
            shade: FS[r.fs][0],
            hex: FS[r.fs][1],
            img: IMG.fs,
            price: 39,
            why:
              'Matched to your skin depth' +
              (s.a[1] === 2 && s.a[0] === 1 ? ' and warm undertone.' : '.') +
              (s.a[0] === 4 ? ' The deepest family on the store; check it against your jawline.' : '')
          },
          {
            k: 'Brows · BrowGenius',
            name: 'BrowGenius',
            id: 'browgenius',
            shade: BG[r.bg][0],
            hex: BG[r.bg][1],
            img: IMG.bg,
            price: 22,
            why: 'Follows your hair colour.'
          },
          {
            k: 'Lashes · Everlove Mascara',
            name: 'Everlove Mascara',
            id: 'everlove',
            shade: EV[r.ev][0],
            hex: EV[r.ev][1],
            img: IMG.ev,
            price: 29,
            why: 'For the look you chose.'
          }
        ]
      : [];
    return {
      open: s.open,
      close: () => this.setState({ open: false }),
      stepTxt: isRes ? 'your match' : 'step ' + (s.step + 1) + ' of 4',
      pct: String(isRes ? 100 : s.step * 25 + 8),
      isQ: !isRes,
      isRes,
      q: {
        k: q.k,
        t: q.t,
        help: q.help,
        opts: q.list.map((o, i) => ({
          name: o[0],
          sub: o[1],
          hex: o[2],
          sel: s.a[s.step] === i ? 'true' : 'false',
          cls: 'sf-o' + (s.a[s.step] === i ? ' on' : ''),
          pick: () =>
            this.setState(st => {
              const a = st.a.slice();
              a[st.step] = i;
              return { a, step: st.step + 1 };
            })
        }))
      },
      back: () => this.setState({ step: Math.max(0, s.step - 1) }),
      noBack: s.step === 0,
      skin: r ? r.skin : '#e6c0a4',
      res: res.map(x => ({
        sw:
          'assets/sw/' +
          x.id +
          '-' +
          (x.id === 'foundation-stick' ? r.fs : x.id === 'browgenius' ? r.bg : r.ev) +
          '.webp',
        k: x.k,
        name: x.name,
        shade: x.shade,
        hex: x.hex,
        img: x.img,
        why: x.why,
        href: 'product-' + x.id + '.html',
        view: () => {
          try {
            localStorage.setItem('fl3_pdp', x.id);
          } catch (e) {}
        }
      })),
      addTxt: 'Add all three · $' + res.reduce((a, x) => a + x.price, 0),
      addAll: () => {
        let cart = [];
        try {
          cart = JSON.parse(localStorage.getItem('fl3_cart') || '[]');
        } catch (e) {}
        res.forEach(x => {
          const l = cart.find(c => c.id === x.id && c.shade === x.shade);
          if (l) l.q++;
          else cart.push({ id: x.id, shade: x.shade, q: 1 });
        });
        try {
          localStorage.setItem('fl3_cart', JSON.stringify(cart));
        } catch (e) {}
        window.dispatchEvent(new CustomEvent('fl:cart', { detail: { count: cart.reduce((a, c) => a + c.q, 0) } }));
        this.setState({ open: false });
        window.dispatchEvent(new CustomEvent('fl:open', { detail: 'bag' }));
      },
      restart: () => this.setState({ step: 0, a: [null, null, null, null] })
    };
  }
}

export default define('ShadeFinder', tpl, Component, {});
