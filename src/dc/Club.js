/* Imported from the design canvas artboard Club.dc.html. */
/* eslint-disable */
import { DCLogic, define } from '../runtime/dc';
import tpl from './Club.html?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    const B = '';
    this.IMG = {
      ev: B + 'assets/img/everlove_0_front.webp',
      sd: B + 'assets/img/shine-define_2_front.webp',
      bg: B + 'assets/img/browgenius_2_front.webp',
      fs: B + 'assets/img/foundation-stick_1_front.webp'
    };
    const now = new Date();
    this.today = now.getMonth() === 11 ? now.getDate() : 4;
    this.wd = (now.getDay() + 6) % 7;
    this.dayKey = now.toISOString().slice(0, 10);
    let c = {},
      prefs = {};
    try {
      c = JSON.parse(localStorage.getItem('fl3_club') || '{}');
      prefs = JSON.parse(localStorage.getItem('fl3_prefs') || '{}');
    } catch (e) {}
    const pts = typeof c.pts === 'number' ? c.pts : 640;
    this.state = {
      pts,
      shown: 0,
      checked: c.lastCheck === this.dayKey,
      doors: c.doors || [],
      got: c.got || [],
      tier: pts >= 2500 ? 2 : pts >= 1000 ? 1 : 0,
      autoTier: true,
      copied: false,
      toasts: [],
      comfort: !!prefs.comfort,
      campaign: !!prefs.campaign,
      bests: this.readBests()
    };
  }
  readBests() {
    const g = k => {
      try {
        return +(localStorage.getItem('fl3_best_' + k) || 0);
      } catch (e) {
        return 0;
      }
    };
    let order = false;
    try {
      order = !!localStorage.getItem('fl3_lastorder');
    } catch (e) {}
    return { ninja: g('ninja'), match: g('match'), scratch: g('scratch'), lift: g('lift'), drop: g('drop'), order };
  }
  componentDidMount() {
    this.onPrefs = e => this.setState({ comfort: !!e.detail.comfort, campaign: !!e.detail.campaign });
    window.addEventListener('fl:prefs', this.onPrefs);
    this.cyc = setInterval(() => this.setState(s => (s.autoTier ? { tier: (s.tier + 1) % 3 } : null)), 3400);
    const t0 = performance.now();
    const run = t => {
      const k = Math.min(1, (t - t0) / 1400),
        e = 1 - Math.pow(1 - k, 3);
      this.setState(s => ({ shown: Math.round(s.pts * e) }));
      if (k < 1) this.raf = requestAnimationFrame(run);
    };
    this.raf = requestAnimationFrame(run);
    this.onFocus = () => this.setState({ bests: this.readBests() });
    window.addEventListener('focus', this.onFocus);
  }
  componentWillUnmount() {
    window.removeEventListener('fl:prefs', this.onPrefs);
    window.removeEventListener('focus', this.onFocus);
    clearInterval(this.cyc);
    cancelAnimationFrame(this.raf);
  }
  save(patch) {
    this.setState(s => {
      const n = Object.assign({}, s, patch);
      try {
        localStorage.setItem(
          'fl3_club',
          JSON.stringify({ pts: n.pts, doors: n.doors, got: n.got, lastCheck: n.checked ? this.dayKey : '' })
        );
      } catch (e) {}
      return Object.assign({ shown: n.pts }, patch);
    });
  }
  toast(title, sub, img) {
    const k = Date.now() + Math.random();
    this.setState(s => ({ toasts: s.toasts.concat([{ k, img: img || this.IMG.ev, title, sub }]) }));
    setTimeout(() => this.setState(s => ({ toasts: s.toasts.filter(t => t.k !== k) })), 2600);
  }
  renderVals() {
    const s = this.state;
    const T = [
      ['Pearl', 'pearl', '0 – 999 pts', 'Free shipping always'],
      ['Lilac', 'lilac', '1,000 – 2,499 pts', 'Early access to drops'],
      ['Plum', 'plum', '2,500+ pts', 'Birthday Everlove gift']
    ];
    const cur = s.pts >= 2500 ? 2 : s.pts >= 1000 ? 1 : 0;
    const nextAt = [1000, 2500, 2500][cur];
    const base = [0, 1000, 2500][cur];
    const frac = cur === 2 ? 1 : (s.pts - base) / (nextAt - base);
    const tips = [
      [
        'Wiggle the Everlove wand at the root, then pull up and out. Two thin coats lift more than one heavy coat.',
        'product-everlove.html',
        'See Everlove'
      ],
      [
        'Curl first, mascara second. Curling after mascara can bend lashes the wrong way.',
        'play-lift.html',
        'Practise the lift'
      ],
      [
        'Swipe the Changing Foundation Stick on the back of your hand and watch it settle into your shade.',
        'product-foundation-stick.html',
        'See the Foundation Stick'
      ],
      [
        'Brush brows up with BrowGenius, then fill only the sparse spots with short, hair-like strokes.',
        'product-browgenius.html',
        'See BrowGenius'
      ],
      [
        'Tap Shine & Define on the centre of the lid with a fingertip, then blend out to the edges.',
        'index.html#lab',
        'Try it in the Glow lab'
      ],
      [
        'Give Dream Skin Primer a minute to settle before foundation goes on.',
        'product-dream-primer.html',
        'See the primer'
      ],
      ['Under bright light, check your shade along the jaw, not on the cheek.', 'play-drop.html', 'Play Shade Drop']
    ];
    const tp = tips[(this.today + this.wd) % tips.length];
    const D = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const week = D.map((l, i) => ({
      lbl: l,
      n: i < this.wd || (i === this.wd && s.checked) ? '✓' : String(i + 1),
      cls: i < this.wd || (i === this.wd && s.checked) ? 'done' : i === this.wd ? 'today' : ''
    }));
    const streak = this.wd + (s.checked ? 1 : 0);
    const prizes = [
      ['+20', 'points'],
      ['Tip', 'Curl, then coat'],
      ['+20', 'points'],
      ['Free ship', 'upgrade · concept'],
      ['2×', 'points day'],
      ['+20', 'points'],
      ['Tip', 'Brows up first'],
      ['Mini', 'mirror · concept'],
      ['+20', 'points'],
      ['Tip', 'Shade on the jaw'],
      ['+50', 'points'],
      ['Swatch', 'card · concept'],
      ['+20', 'points'],
      ['Tip', 'Primer, then wait'],
      ['2×', 'points day'],
      ['+20', 'points'],
      ['Gift', 'wrap · concept'],
      ['+20', 'points'],
      ['Tip', 'Two thin coats'],
      ['+50', 'points'],
      ['Pouch', 'concept'],
      ['+20', 'points'],
      ['Tip', 'Tap, don’t rub'],
      ['Mystery', 'concept']
    ];
    const doors = prizes.map((p, i) => {
      const n = i + 1,
        open = s.doors.indexOf(n) >= 0,
        locked = n > this.today;
      return {
        n: String(n),
        prize: p[0],
        sub: p[1],
        cls: 'door' + (open ? ' open' : '') + (locked ? ' locked' : ''),
        lockTxt: locked ? 'DEC ' + n : n === this.today ? 'TODAY' : '',
        aria: locked ? 'Door ' + n + ' opens on December ' + n : 'Open door ' + n,
        open: () => {
          if (locked) {
            this.toast('Not yet', 'Door ' + n + ' opens on December ' + n);
            return;
          }
          if (open) return;
          const pts = p[0] === '+20' ? 20 : p[0] === '+50' ? 50 : 0;
          this.save({ doors: s.doors.concat([n]), pts: s.pts + pts });
          this.toast('Door ' + n + ' opened', pts ? '+' + pts + ' Lovepoints' : p[0] + ' · ' + p[1]);
        }
      };
    });
    const b = s.bests;
    const medals = [
      ['1', 'First glow', 'Place an order', b.order, 'shop.html'],
      ['N', 'Lash Ninja', '400+ in Lash Ninja', b.ninja >= 400, 'play-ninja.html'],
      ['3', 'Perfect trio', 'Win Match the Glow', b.match > 0, 'play-match.html'],
      ['✦', 'Lucky dust', 'Reveal a Scratch & Glow', b.scratch > 0, 'play-scratch.html'],
      ['L', 'Steady hand', '80+ in Lash Lift', b.lift >= 80, 'play-lift.html'],
      ['S', 'Shade finder', '150+ in Shade Drop', b.drop >= 150, 'play-drop.html']
    ].map(m => ({
      g: m[0],
      name: m[1],
      req: m[2],
      href: m[4],
      cls: 'medal' + (m[3] ? '' : ' lock'),
      state: m[3] ? 'UNLOCKED' : 'LOCKED'
    }));
    const games = [
      [
        'Game 01 · 45 s',
        'Slice the glow, skip the clumps.',
        'Lash Ninja',
        b.ninja ? 'Best ' + b.ninja : 'Not played yet',
        'play-ninja.html'
      ],
      [
        'Game 02 · 60 s',
        'Find three of a kind behind the cards.',
        'Match the Glow',
        b.match ? 'Won with ' + b.match + ' s left' : 'Not won yet',
        'play-match.html'
      ],
      [
        'Game 03 · 20 s',
        'Scratch the pearl to reveal a reward.',
        'Scratch & Glow',
        b.scratch ? 'Revealed' : 'Not played yet',
        'play-scratch.html'
      ],
      [
        'Game 04 · 30 s',
        'Trace the perfect lift along the lid.',
        'Lash Lift',
        b.lift ? 'Best ' + b.lift + '%' : 'Not played yet',
        'play-lift.html'
      ],
      [
        'Game 05 · 45 s',
        'Catch the drops in your shade.',
        'Shade Drop',
        b.drop ? 'Best ' + b.drop : 'Not played yet',
        'play-drop.html'
      ]
    ].map(g => ({ k: g[0], d: g[1], name: g[2], best: g[3], href: g[4] }));
    const shop = [
      [300, 'Express upgrade', 'Turns free shipping into express on one order.', 'ship'],
      [600, 'Shine & Define mini', 'A travel size with your next order.', 'mini'],
      [800, '$10 off', 'One order over $40.', 'ten'],
      [1500, 'Everlove on us', 'A full-size Everlove Mascara.', 'ev']
    ].map(r => {
      const got = s.got.indexOf(r[3]) >= 0,
        off = !got && s.pts < r[0];
      return {
        cost: r[0].toLocaleString('en-US') + ' pts',
        name: r[1],
        d: r[2],
        off,
        cls: got ? 'got' : '',
        btn: got ? 'Redeemed · concept' : off ? r[0] - s.pts + ' pts to go' : 'Redeem',
        redeem: () => {
          if (got || off) return;
          this.save({ pts: s.pts - r[0], got: s.got.concat([r[3]]) });
          this.toast(
            'Reward redeemed',
            r[1] + ' · concept, nothing ships',
            r[3] === 'mini' ? this.IMG.sd : this.IMG.ev
          );
        }
      };
    });
    const tilt = e => {
      const el = e.currentTarget,
        r = el.getBoundingClientRect(),
        x = (e.clientX - r.left) / r.width - 0.5,
        y = (e.clientY - r.top) / r.height - 0.5;
      el.style.setProperty('--ry', x * 12 + 'deg');
      el.style.setProperty('--rx', -y * 12 + 'deg');
      el.style.setProperty('--mx', e.clientX - r.left + 'px');
      el.style.setProperty('--my', e.clientY - r.top + 'px');
    };
    return {
      rootCls: [s.campaign ? 'campaign' : '', s.comfort ? 'comfort' : ''].join(' '),
      silkPal: ['#151217', '#2b2430', '#0f0c10', '#4a3a5c'],
      ptsShown: s.shown.toLocaleString('en-US'),
      ringOff: Math.round(503 * (1 - Math.max(0, Math.min(1, frac)))),
      ringTxt: s.pts + ' Lovepoints',
      toNext:
        cur === 2
          ? 'TOP TIER · PLUM'
          : (nextAt - s.pts).toLocaleString('en-US') + ' PTS TO ' + T[cur + 1][0].toUpperCase() + ' · DEMO BALANCE',
      checkTxt: s.checked ? 'Checked in today ✓' : 'Check in · +10 pts',
      checkIn: () => {
        if (s.checked) {
          this.toast('Already checked in', 'Come back tomorrow for the next tip');
          return;
        }
        const bonus = this.wd === 6 ? 100 : 0;
        this.save({ checked: true, pts: s.pts + 10 + bonus });
        this.toast('Checked in', '+' + (10 + bonus) + ' Lovepoints' + (bonus ? ' · 7-day bonus' : ''));
      },
      tierCls: T[s.tier][1],
      tierName: T[s.tier][0],
      tierPerk: T[s.tier][3].toUpperCase(),
      tierBtns: T.map((t, i) => ({
        name: t[0],
        cls: i === s.tier ? 'on' : '',
        pick: () => this.setState({ tier: i, autoTier: false })
      })),
      tilt,
      untilt: e => {
        e.currentTarget.style.setProperty('--rx', '0deg');
        e.currentTarget.style.setProperty('--ry', '0deg');
      },
      earn: [
        ['1 pt', 'per $1 spent', 'On every order, shipping excluded.'],
        ['50', 'per photo review', 'Reviews are never edited for points.'],
        ['10', 'daily check-in', '100 bonus at seven days in a row.'],
        ['40', 'per day from games', 'Capped so it stays a treat.'],
        ['200', 'per friend', 'When their first order ships.'],
        ['2×', 'birthday month', 'Every point counts double.']
      ].map(e => ({ v: e[0], t: e[1], d: e[2] })),
      tiers: T.map((t, i) => ({
        name: t[0],
        range: t[2],
        you: i === cur ? 'YOU ARE HERE' : '',
        cls: 't' + (i === cur ? ' cur' : ''),
        perks: [
          [t[3], 'Points on every order', 'Member-only games', 'Birthday 2× points'],
          [t[3], 'Everything in Pearl', '1.25× points', 'Lilac advent doors'],
          [t[3], 'Everything in Lilac', '1.5× points', 'Personal shade check by chat']
        ][i]
      })),
      shop,
      week,
      streakTxt: streak + (streak === 1 ? ' DAY' : ' DAYS') + ' IN A ROW · DEMO WEEK',
      tip: tp[0],
      tipHref: tp[1],
      tipLink: tp[2],
      tipDay: 'Dec ' + this.today,
      medals,
      doors,
      games,
      advTxt: s.doors.length + ' OF ' + this.today + ' DOORS OPEN · ' + (24 - this.today) + ' TO COME',
      advPct: Math.round((s.doors.length / 24) * 100),
      copyTxt: s.copied ? 'Copied' : 'Copy link',
      copy: () => {
        try {
          navigator.clipboard && navigator.clipboard.writeText('facelove-cosmetics.com/?ref=IGNACIO-LOVE (concept)');
        } catch (e) {}
        this.setState({ copied: true });
        setTimeout(() => this.setState({ copied: false }), 1800);
      },
      refTxt: 'Referral link preview only · no tracking in this concept',
      toasts: s.toasts
    };
  }
}

export default define('Club', tpl, Component, {});
