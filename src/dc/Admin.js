/* Imported from the design canvas artboard Admin.dc.html. */
/* eslint-disable */
import { DCLogic, define } from '../runtime/dc';
import { CATALOG, BY_ID, storeUrl } from '../data/catalog.js';
import { search as ragSearch, oov as ragOov } from './ragcore.js';
import tpl from './Admin.html?raw';

/* demo stock levels, sales per day and share of revenue: invented for the panel, not store data */
const DEMO_STOCK = {
  everlove: [1840, 62, 0.34],
  'foundation-stick': [410, 44, 0.22],
  ironboost: [960, 18, 0.08],
  'shine-define': [1220, 21, 0.12],
  browgenius: [300, 16, 0.09],
  'color-foundation': [640, 9, 0.02],
  'dream-primer': [520, 12, 0.04],
  'daily-trio': [210, 11, 0.06],
  'back-to-basics': [150, 6, 0.02],
  'autumn-edit': [90, 7, 0.01]
};

class Component extends DCLogic {
  constructor(props) {
    super(props);
    const B = '';
    let seed = 20261204;
    const r = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    this.rnd = r;
    this.P = CATALOG.map(p => {
      const d = DEMO_STOCK[p.id];
      return [p.id, p.name, p.price, p.img, d[0], d[1], d[2]];
    }).map(p => ({ id: p[0], name: p[1], price: p[2], img: B + p[3], stock: p[4], perDay: p[5], share: p[6] }));
    this.byId = {};
    this.P.forEach(p => {
      this.byId[p.id] = p;
    });
    this.days = [];
    const end = new Date(2026, 11, 4);
    for (let i = 0; i < 30; i++) {
      const d = new Date(end);
      d.setDate(end.getDate() - (29 - i));
      const wd = d.getDay();
      let v = 7200 + (r() - 0.5) * 2200;
      if (wd === 0 || wd === 6) v *= 1.12;
      const md = d.getMonth() + 1 + '-' + d.getDate();
      const boost = { '11-27': 2.6, '11-28': 1.8, '11-29': 1.6, '11-30': 3.1, '12-1': 1.5 }[md];
      if (boost) v *= boost;
      if (i === 29) v *= 0.64;
      this.days.push({ v: Math.round(v), lbl: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) });
    }
    const names = [
      'Maria R.',
      'Helen B.',
      'Carmen S.',
      'Susan T.',
      'Grace L.',
      'Ana P.',
      'Patricia W.',
      'Karen O.',
      'Beth N.',
      'Diane F.',
      'Ruth D.',
      'Margaret H.',
      'Lucia V.',
      'Ingrid S.',
      'Joan M.',
      'Linda K.'
    ];
    this.MK = [
      'United States',
      'United Kingdom',
      'Euro area',
      'Australia',
      'Canada',
      'Denmark',
      'Sweden',
      'New Zealand'
    ];
    const sts = [
      'Paid',
      'Paid',
      'Paid',
      'Packed',
      'Packed',
      'Shipped',
      'Shipped',
      'Shipped',
      'Issue',
      'Shipped',
      'Delivered',
      'Delivered',
      'Delivered',
      'Delivered',
      'Delivered',
      'Issue'
    ];
    const whens = [
      '4 min ago',
      '11 min ago',
      '26 min ago',
      '48 min ago',
      '1 h ago',
      '2 h ago',
      '3 h ago',
      '5 h ago',
      '7 h ago',
      '9 h ago',
      'Yesterday',
      'Yesterday',
      '2 days ago',
      '2 days ago',
      '3 days ago',
      '4 days ago'
    ];
    const shadeOf = {
      everlove: 'Intense Black',
      'foundation-stick': 'Natural / Medium',
      'shine-define': 'Champagne',
      browgenius: 'Dark Brown',
      ironboost: 'Clear'
    };
    const orders = names.map((nm, i) => {
      const n = 1 + Math.floor(r() * 3),
        lines = [];
      for (let k = 0; k < n; k++) {
        const p = this.P[Math.floor(r() * (k ? 10 : 5))];
        if (!lines.find(l => l.id === p.id))
          lines.push({ id: p.id, shade: shadeOf[p.id] || 'One shade', q: r() < 0.2 ? 2 : 1 });
      }
      return {
        no: 'FL-' + (2481 - i),
        cust: nm,
        mk: i === 5 ? 'Australia' : this.MK[Math.floor(r() * r() * 8)],
        lines,
        status: sts[i],
        when: whens[i],
        issue:
          i === 8
            ? 'Carrier webhook failed three times. The scan is waiting in the DLQ.'
            : i === 15
              ? 'Address could not be confirmed by the carrier.'
              : ''
      };
    });
    try {
      const last = JSON.parse(localStorage.getItem('fl3_lastorder') || 'null');
      if (last && last.no && Array.isArray(last.lines)) {
        const lines = last.lines.filter(l => this.byId[l.id]);
        if (lines.length)
          orders.unshift({
            no: last.no,
            cust: 'You · concept checkout',
            mk: 'United States',
            lines,
            status: 'Paid',
            when: 'Just now',
            issue: ''
          });
      }
    } catch (e) {}
    const jobNames = [
      'order-ingest',
      'payment-capture',
      'payment-reconcile',
      'refund-sync',
      'stock-sync',
      'stock-forecast',
      'po-draft',
      'carrier-label',
      'carrier-tracking-sync',
      'carrier-webhook',
      'delivery-eta',
      'email-transactional',
      'email-replenish',
      'sms-notify',
      'review-ingest',
      'review-moderation-ai',
      'support-triage-ai',
      'support-sla-watch',
      'points-accrual',
      'tier-recalc',
      'advent-door-unlock',
      'game-odds-guard',
      'game-reward-issue',
      'fraud-score',
      'currency-rates',
      'tax-rates',
      'catalog-publish',
      'image-cdn-purge',
      'search-index',
      'analytics-rollup',
      'kpi-digest',
      'backup-snapshot',
      'audit-export',
      'privacy-erasure'
    ];
    this.jobs = jobNames.map(n => ({
      name: n,
      hb: Array.from({ length: 24 }, () => 4 + Math.round(r() * 12)),
      last: Math.round(2 + r() * 50) + ' s'
    }));
    const T = (h, m) => String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
    this.state = {
      mod: 'home',
      range: 7,
      hov: -1,
      tick: 0,
      liveAdd: 0,
      feed: [],
      aiV: 0,
      aiBusy: false,
      orders,
      ordF: 'All',
      ordQ: '',
      ordSel: null,
      lead: 14,
      po: [],
      seg: 'loyal',
      camp: { name: 'Cyber week · Try your luck', game: 1, reward: 'ship', odds: 12, seg: 'loyal', cap: 400, when: 0 },
      camps: [
        ['Cyber Monday · Match the Glow', 'Match the Glow', '4,812 plays · 588 wins', 'Ended'],
        ['Glow advent doors', 'Advent calendar', '2,140 opens today', 'Live'],
        ['Lash Ninja weekly', 'Lash Ninja', '1,306 plays · 122 rewards', 'Live']
      ],
      revs: [
        [
          'everlove',
          5,
          'Lifts my short lashes without clumping and lasts through a full workday.',
          [
            ['POSITIVE', 'ok'],
            ['LASH LIFT', 'li'],
            ['PHOTO', 'ch']
          ],
          'Safe to approve. Mentions lift and wear time.'
        ],
        [
          'foundation-stick',
          4,
          'Lovely glow. I wish the shade guide had more photos of each shade.',
          [
            ['MIXED', 'wa'],
            ['SHADE GUIDE', 'li']
          ],
          'Approve, and send the shade-guide note to the content team.'
        ],
        [
          'browgenius',
          5,
          'Easy to control even when my hands are not steady.',
          [
            ['POSITIVE', 'ok'],
            ['EASE OF USE', 'li']
          ],
          'Safe to approve.'
        ],
        [
          'shine-define',
          2,
          'Arrived a week late. The product itself is fine.',
          [
            ['NEGATIVE', 'er'],
            ['SHIPPING', 'wa']
          ],
          'Approve as written. Send to support about the late parcel.'
        ],
        [
          'ironboost',
          3,
          'Too early to tell. Two weeks in.',
          [
            ['NEUTRAL', ''],
            ['FOLLOW-UP', 'li']
          ],
          'Approve. Suggest a follow-up email at day 60.'
        ],
        [
          'daily-trio',
          1,
          'Please call me back on my mobile, the number is in my account.',
          [['PERSONAL DATA', 'er']],
          'Not a review. Hide for privacy and open a support ticket.'
        ]
      ].map(v => ({ id: v[0], stars: v[1], text: v[2], tags: v[3], ai: v[4], st: '' })),
      conv: 0,
      reply: '',
      threads: [
        {
          who: 'Ana P.',
          subj: 'Where is my order FL-2476?',
          sla: '12 min',
          slaCls: 'a-tag wa',
          tag: 'ORDER STATUS',
          tagCls: 'a-tag li',
          meta: 'Australia · order FL-2476 · shipped',
          msgs: [['Hi, my order FL-2476 still says shipped. When will it arrive?', false]],
          draft:
            'Hi Ana, your order FL-2476 left our warehouse on Dec 2 and the carrier shows it in transit to Sydney. The current estimate is Dec 8. I have sent you the live tracking link and I will keep an eye on it.',
          src: ['Order FL-2476 · Shipped', 'Carrier scan · Dec 3', 'Shipping policy · AU']
        },
        {
          who: 'Linda K.',
          subj: 'Which Foundation Stick shade for fair skin?',
          sla: '34 min',
          slaCls: 'a-tag',
          tag: 'PRODUCT',
          tagCls: 'a-tag li',
          meta: 'United States · no order yet',
          msgs: [['I have very fair skin. Which shade of the Foundation Stick should I pick?', false]],
          draft:
            'Hi Linda, for fair skin most people start with Fair / Light. The stick settles as you blend, so try a swipe along the jaw in daylight. If it is not right, write back and we will help you swap it.',
          src: ['Product page · shades', 'Shade guide']
        },
        {
          who: 'Carmen S.',
          subj: 'Can I change my delivery address?',
          sla: '5 min',
          slaCls: 'a-tag er',
          tag: 'ORDER CHANGE',
          tagCls: 'a-tag wa',
          meta: 'Order FL-2479 · paid, not packed',
          msgs: [['I just ordered and used my old address. Can you change it?', false]],
          draft:
            'Hi Carmen, yes. Order FL-2479 has not been packed yet, so I have put it on hold. Reply with the new address and I will update it before it ships.',
          src: ['Order FL-2479 · Paid', 'Policy · address changes']
        },
        {
          who: 'Joan M.',
          subj: 'Is Everlove OK with my eye allergy?',
          sla: '48 min',
          slaCls: 'a-tag',
          tag: 'SAFE HAND-OFF',
          tagCls: 'a-tag ch',
          meta: 'Health question · no advice given',
          msgs: [['I have an eye allergy. Can I use Everlove?', false]],
          draft:
            'Hi Joan, thank you for checking first. We cannot give medical advice, so I have attached the full ingredient list for Everlove. Please go through it with your doctor or eye specialist before using it.',
          src: ['Ingredient list · Everlove', 'Policy · health questions']
        },
        {
          who: 'Ruth D.',
          subj: 'Charged twice?',
          sla: '1 h',
          slaCls: 'a-tag',
          tag: 'PAYMENT',
          tagCls: 'a-tag li',
          meta: 'Order FL-2471 · delivered',
          msgs: [
            ['My bank shows two charges for one order.', false],
            ['It is order FL-2471.', false]
          ],
          draft:
            'Hi Ruth, I checked FL-2471. Your bank placed two holds on Dec 3, but only one payment was taken. The second hold is released by your bank automatically, usually within a few days.',
          src: ['payment-reconcile · Dec 3', 'Order FL-2471']
        }
      ],
      dlq: [
        { id: 'd1', job: 'carrier-webhook', msg: '502 from the carrier for the FL-2473 scan', age: '14 min', tries: 3 },
        {
          id: 'd2',
          job: 'stock-sync',
          msg: 'Timeout pushing Foundation Stick stock to the storefront',
          age: '38 min',
          tries: 5
        },
        { id: 'd3', job: 'email-replenish', msg: 'Template failed to render for locale da-DK', age: '2 h', tries: 2 }
      ],
      recOk: false,
      recNote: false,
      role: 'Admin',
      perms: {
        Admin: ['Orders', 'Refunds', 'Stock', 'Campaigns', 'Reviews', 'Support', 'Ops', 'Roles'],
        Ops: ['Orders', 'Stock', 'Ops'],
        Support: ['Orders', 'Refunds', 'Reviews', 'Support'],
        Marketing: ['Campaigns', 'Reviews'],
        Viewer: []
      },
      log: [
        [T(17, 58), 'System', 'game-odds-guard capped Match the Glow rewards at 400'],
        [T(17, 40), 'Ops', 'Retried 12 carrier scans'],
        [T(16, 12), 'Marketing', 'Scheduled advent door 5'],
        [T(15, 3), 'Support', 'Refunded FL-2459 · demo'],
        [T(11, 20), 'Admin', 'Gave Support the Reviews permission'],
        [T(9, 0), 'System', 'kpi-digest sent to the team']
      ],
      pal: false,
      palQ: '',
      palI: 0,
      toast: '',
      side: true
    };
    this.MODS = [
      ['home', 'Today', '◐', '', 'Store', 'pulse', 'Overview'],
      ['impact', 'Impact', '▲', '', 'Impact', 'metrics', 'Overview'],
      ['orders', 'Orders', '#', 'Orders', 'Orders', 'in motion', 'Commerce'],
      ['stock', 'Products & stock', '▤', 'Stock', 'Products', '& stock', 'Commerce'],
      ['customers', 'Customers', '◎', 'Orders', 'Customers', '& segments', 'Commerce'],
      ['drops', 'Drops & gifts', '✧', 'Campaigns', 'Drops', '& gifts', 'Growth'],
      ['campaigns', 'Campaigns & games', '✦', 'Campaigns', 'Campaigns', '& games', 'Growth'],
      ['studio', 'Video studio', '▶', 'Campaigns', 'Video', 'studio', 'Growth'],
      ['support', 'Support inbox', '✉', 'Support', 'Support', 'inbox', 'Care'],
      ['rag', 'Knowledge RAG', '⌕', 'Support', 'Knowledge', 'RAG', 'Care'],
      ['reviews', 'Reviews', '★', 'Reviews', 'Reviews', 'moderation', 'Care'],
      ['ops', 'Ops hub', '⚙', 'Ops', 'Ops', 'hub', 'System'],
      ['audit', 'Audit & roles', '⌘', 'Roles', 'Audit', '& roles', 'System']
    ];
    this.PERMS = ['Orders', 'Refunds', 'Stock', 'Campaigns', 'Reviews', 'Support', 'Ops', 'Roles'];
    this.SEG = [
      [
        'new',
        'New · 30 days',
        1284,
        'First order in the last 30 days',
        '$48',
        '9%',
        'Everlove Mascara',
        'Scratch & Glow welcome game'
      ],
      [
        'loyal',
        'Loyal',
        3912,
        '3+ orders and active in the last 90 days',
        '$61',
        '47%',
        'Changing Foundation Stick',
        'Early access and Lilac advent doors'
      ],
      [
        'risk',
        'At risk',
        846,
        'Were loyal, quiet for 90+ days',
        '$57',
        '8%',
        'Everlove Mascara',
        'Replenish reminder with 2× points'
      ],
      ['vip', 'Plum VIPs', 212, '2,500+ Lovepoints', '$94', '14%', 'Back to Basics', 'Personal shade check by chat'],
      [
        'lapsed',
        'Lapsed',
        2040,
        'No order in 180+ days',
        '$44',
        '6%',
        'Daily Routine Trio',
        'Win-back: Lash Ninja and free express'
      ]
    ];
    this.REW = [
      ['ship', 'Free express shipping', 6],
      ['mini', 'Shine & Define mini', 4],
      ['ten', '10% off next order', 5.5],
      ['pts', '100 Lovepoints', 1]
    ];
    this.GAMES = [
      ['Lash Ninja', 'Slice the glow in 45 seconds', 'everlove'],
      ['Match the Glow', 'Find three of a kind to win', ''],
      ['Scratch & Glow', 'Scratch the pearl to reveal', 'shine-define'],
      ['Lash Lift', 'Trace the perfect lift', 'everlove'],
      ['Shade Drop', 'Catch the drops in your shade', 'foundation-stick']
    ];
    this.setPalIn = el => {
      if (el)
        setTimeout(() => {
          try {
            el.focus();
          } catch (e) {}
        }, 40);
    };
  }
  componentDidMount() {
    this.iv = setInterval(() => {
      const r = this.rnd,
        p = this.P[Math.floor(r() * r() * 10)],
        mk = this.MK[Math.floor(r() * r() * 8)];
      const kinds = [
        ['ORDER', p.name + ' · ' + mk, '$' + p.price],
        ['ORDER', p.name + ' · ' + mk, '$' + p.price],
        ['GAME', 'Lash Ninja reward issued · ' + mk, '+40 pts'],
        ['REVIEW', 'New review for ' + p.name, 'queued'],
        ['CLUB', 'Advent door opened · ' + mk, '+20 pts']
      ];
      const k = kinds[Math.floor(r() * kinds.length)];
      this.setState(s => ({
        tick: s.tick + 1,
        liveAdd: s.liveAdd + (k[0] === 'ORDER' ? p.price : 0),
        feed: [{ id: s.tick, k: k[0], t: k[1], v: k[2] }].concat(s.feed).slice(0, 6)
      }));
    }, 2600);
  }
  componentWillUnmount() {
    clearInterval(this.iv);
    clearTimeout(this.tt);
    clearTimeout(this.at);
  }
  now() {
    const d = new Date();
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }
  audit(what) {
    this.setState(s => ({ log: [[this.now(), s.role, what]].concat(s.log) }));
  }
  say(t) {
    clearTimeout(this.tt);
    this.setState({ toast: t });
    this.tt = setTimeout(() => this.setState({ toast: '' }), 2600);
  }
  can(perm, role) {
    const s = this.state;
    return !perm || (s.perms[role || s.role] || []).indexOf(perm) >= 0;
  }
  go(id) {
    const m = this.MODS.find(x => x[0] === id);
    if (!this.can(m[3])) {
      this.say(this.state.role + ' cannot open ' + m[1] + '. Ask an Admin.');
      return false;
    }
    this.setState({ mod: id, pal: false, ordSel: null });
    return true;
  }
  money(v) {
    return '$' + Math.round(v).toLocaleString('en-US');
  }
  spark(a) {
    const mn = Math.min.apply(null, a),
      mx = Math.max.apply(null, a),
      n = a.length;
    const pts = a.map((v, i) => [(i / (n - 1)) * 200, 38 - ((v - mn) / (mx - mn || 1)) * 32]);
    const line = 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L');
    return { line, area: line + ' L200,42 L0,42 Z' };
  }
  retry(id) {
    const d = this.state.dlq.find(x => x.id === id);
    if (!d) return;
    this.setState(s => ({
      dlq: s.dlq.filter(x => x.id !== id),
      orders:
        id === 'd1'
          ? s.orders.map(o => (o.no === 'FL-2473' ? Object.assign({}, o, { status: 'Shipped', issue: '' }) : o))
          : s.orders
    }));
    this.audit('Retried ' + d.job + ' · processed');
    this.say(d.job + ' processed on retry');
  }
  renderVals() {
    const s = this.state,
      self = this;
    const modOk = m => this.can(m[3]);
    const dlqJobs = s.dlq.map(d => d.job);
    const issues = s.orders.filter(o => o.status === 'Issue').length;
    const queue = s.revs.filter(v => !v.st).length;
    const cnt = { orders: issues, reviews: queue, support: s.threads.length, ops: s.dlq.length };
    const nav = this.MODS.map(m => ({
      group: m[6],
      name: m[1],
      ic: m[2],
      cls: (s.mod === m[0] ? 'on' : '') + (modOk(m) ? '' : ' lock'),
      mcls: s.mod === m[0] ? 'on' : '',
      hasCnt: !!cnt[m[0]],
      cnt: String(cnt[m[0]] || ''),
      go: () => this.go(m[0])
    }));
    const M = this.MODS.find(m => m[0] === s.mod);
    const vals = this.days.map((d, i) => d.v + (i === 29 ? s.liveAdd : 0));
    const sum = a => a.reduce((x, y) => x + y, 0);
    const R = s.range,
      cur = sum(vals.slice(30 - R));
    const prev = R === 1 ? vals[22] * 0.64 : R === 7 ? sum(vals.slice(16, 23)) : cur / 1.18;
    const ord = Math.round(cur / 52.4),
      pord = Math.round(prev / 51.1);
    const conv = { 1: 2.9, 7: 3.4, 30: 3.1 }[R],
      pconv = { 1: 2.7, 7: 2.8, 30: 2.9 }[R];
    const dl = (a, b) => {
      const p = ((a - b) / b) * 100;
      return { t: (p >= 0 ? '▲ ' : '▼ ') + Math.abs(p).toFixed(1) + '%', c: 'num ' + (p >= 0 ? 'up' : 'dn') };
    };
    const last14 = vals.slice(16);
    const cmp = { 1: 'vs same time last Friday', 7: 'vs the 7 days before', 30: 'vs the 30 days before' }[R];
    const kp = [
      ['Revenue', this.money(cur), dl(cur, prev), last14],
      ['Orders', ord.toLocaleString('en-US'), dl(ord, pord), last14.map(v => v / 52)],
      [
        'Average order',
        '$' + (cur / ord).toFixed(2),
        dl(cur / ord, prev / pord),
        last14.map((v, i) => 52 + ((i * 7) % 5) - (i % 3))
      ],
      [
        'Conversion',
        conv.toFixed(1) + '%',
        dl(conv, pconv),
        last14.map((v, i) => 3 + ((i * 5) % 7) / 10 + (v > 15000 ? 0.8 : 0))
      ]
    ].map(k => {
      const sp = this.spark(k[3]);
      return { name: k[0], v: k[1], delta: k[2].t, dCls: k[2].c, line: sp.line, area: sp.area, cmp };
    });
    const mx = Math.max.apply(null, vals) * 1.12;
    const X = i => (i / 29) * 800,
      Y = v => 196 - (v / mx) * 176;
    const lineD = 'M' + vals.map((v, i) => X(i).toFixed(1) + ',' + Y(v).toFixed(1)).join(' L');
    const shadeX = Math.max(0, X(30 - R - 0.5));
    const h = s.hov,
      hovOn = h >= 0;
    const bfI = this.days.findIndex(d => d.lbl === 'Nov 27'),
      cmI = this.days.findIndex(d => d.lbl === 'Nov 30');
    const units = ord * 1.35;
    const topP = this.P.slice()
      .sort((a, b) => b.share - a.share)
      .slice(0, 6);
    const tmax = topP[0].share;
    const mshare = [0.46, 0.14, 0.12, 0.1, 0.09, 0.03, 0.03, 0.03];
    const p7 = sum(vals.slice(23)),
      pw = sum(vals.slice(16, 23)),
      wk = ((p7 - pw) / pw) * 100;
    const fs = this.byId['foundation-stick'];
    const warnJobs = dlqJobs.length + (s.recOk ? 0 : 1);
    const aiLines =
      s.aiV % 2 === 0
        ? [
            [
              'Revenue for the last 7 days is ',
              this.money(p7),
              ', ' +
                (wk >= 0 ? 'up ' : 'down ') +
                Math.abs(wk).toFixed(0) +
                '% on the week before. Cyber Monday alone brought in ' +
                this.money(vals[cmI]) +
                '.'
            ],
            [
              'Everlove is ',
              '34% of units',
              '. Changing Foundation Stick follows at 22% and has ' +
                Math.round(fs.stock / fs.perDay) +
                ' days of stock at this pace, under the ' +
                s.lead +
                '-day lead time.'
            ],
            [
              'Ops: ',
              warnJobs ? warnJobs + ' things need a look' : 'all clear',
              warnJobs
                ? ': ' +
                  s.dlq.length +
                  ' messages in the dead-letter queue' +
                  (s.recOk ? '.' : ' and one refund that does not match the payment export.')
                : '. Every job is healthy and the books match.'
            ]
          ]
        : [
            [
              'The United States brings ',
              '46% of revenue',
              '. Australia has the most open delivery questions in the inbox this week.'
            ],
            [
              'Games are pulling their weight: ',
              '1,306 Lash Ninja plays',
              ' this week, with rewards capped by the odds guard.'
            ],
            [
              'Before the weekend: ',
              'reorder the Foundation Stick',
              ' and clear the dead-letter queue so tracking emails go out.'
            ]
          ];
    const q = s.ordQ.trim().toLowerCase();
    const tagOf = st =>
      'a-tag ' + ({ Paid: 'li', Packed: 'ch', Shipped: '', Delivered: 'ok', Issue: 'er', Refunded: 'wa' }[st] || '');
    const rows = s.orders.filter(
      o => (s.ordF === 'All' || o.status === s.ordF) && (!q || (o.no + ' ' + o.cust).toLowerCase().indexOf(q) >= 0)
    );
    const ordTotal = o => o.lines.reduce((a, l) => a + this.byId[l.id].price * l.q, 0);
    const sel = s.orders.find(o => o.no === s.ordSel);
    const steps = ['Paid', 'Packed', 'Shipped', 'Out for delivery', 'Delivered'];
    let dr = {
      no: '',
      status: '',
      tagCls: '',
      mk: '',
      when: '',
      lines: [],
      total: '',
      tl: [],
      cust: '',
      hasIssue: false,
      issue: ''
    };
    if (sel) {
      const at = ['Dec 4 · 09:12', 'Dec 4 · 13:40', 'Dec 4 · 17:05', 'Dec 5 · est.', 'Dec 8 · est.'];
      const idx = { Paid: 0, Packed: 1, Shipped: 2, Issue: 2, Delivered: 4, Refunded: 0 }[sel.status];
      const tl = steps.map((n, i) => ({
        name: n,
        at: i <= idx ? at[i].replace(' est.', '') : 'expected ' + at[i].replace(' · est.', ''),
        cls: i <= idx ? 'done' : ''
      }));
      if (sel.status === 'Refunded') tl.splice(1, 4, { name: 'Refunded · demo', at: 'just now', cls: 'done' });
      dr = {
        no: sel.no,
        status: sel.status,
        tagCls: tagOf(sel.status),
        mk: sel.mk,
        when: sel.when,
        cust: sel.cust,
        hasIssue: !!sel.issue,
        issue: sel.issue,
        total: this.money(ordTotal(sel)),
        tl,
        lines: sel.lines.map(l => {
          const p = this.byId[l.id];
          return { img: p.img, name: p.name, shade: l.shade || '', q: String(l.q), sum: '$' + p.price * l.q };
        })
      };
    }
    const nextSt = sel
      ? { Paid: 'Packed', Packed: 'Shipped', Shipped: 'Delivered', Issue: 'Shipped' }[sel.status] || ''
      : '';
    const setOrder = (no, patch) =>
      this.setState(st => ({ orders: st.orders.map(o => (o.no === no ? Object.assign({}, o, patch) : o)) }));
    const stk = this.P.map(p => {
      const days = p.stock / p.perDay,
        lvl = days < s.lead ? 'er' : days < s.lead + 7 ? 'wa' : 'ok',
        done = s.po.indexOf(p.id) >= 0;
      return {
        img: p.img,
        name: p.name,
        price: '$' + p.price,
        stock: p.stock.toLocaleString('en-US'),
        perDay: String(p.perDay),
        days: Math.round(days) + ' d',
        dCls: 'a-days ' + lvl,
        tagCls: 'a-tag ' + lvl,
        st: { er: 'Reorder now', wa: 'Reorder soon', ok: 'Healthy' }[lvl],
        noPo: done || lvl === 'ok',
        poTxt: done ? 'PO drafted' : lvl === 'ok' ? '—' : 'Draft PO',
        po: () => {
          if (!this.can('Stock')) return;
          this.setState(st => ({ po: st.po.concat([p.id]) }));
          this.audit(
            'Drafted a purchase order for ' + p.name + ' · ' + Math.round(p.perDay * (s.lead + 30)) + ' units'
          );
          this.say('PO drafted · ' + Math.round(p.perDay * (s.lead + 30)) + ' units of ' + p.name);
        },
        rawDays: days,
        lvl
      };
    });
    const low = stk.filter(p => p.lvl !== 'ok').length;
    const sg = this.SEG.find(g => g[0] === s.seg);
    const heatV = [
      [420, 310, 180, 120, 90],
      [380, 260, 150, 95, 60],
      [300, 190, 110, 70, 40],
      [260, 140, 80, 45, 25],
      [540, 160, 60, 30, 12]
    ];
    const cg = s.camp,
      rw = this.REW.find(x => x[0] === cg.reward),
      aud = this.SEG.find(g => g[0] === cg.seg)[2];
    const plays = Math.round(aud * 0.35),
      wins = Math.round((plays * cg.odds) / 100),
      issued = Math.min(wins, cg.cap),
      cost = issued * rw[2];
    const setCamp = patch => this.setState(st => ({ camp: Object.assign({}, st.camp, patch) }));
    const G = this.GAMES[cg.game];
    const th = s.threads[s.conv] || s.threads[0];
    const ticks = s.tick;
    const jobs = this.jobs.map(j => {
      const bad = dlqJobs.indexOf(j.name) >= 0,
        er = bad && j.name === 'carrier-webhook';
      const off = ticks % 12;
      return {
        name: j.name,
        dot: er ? 'er' : bad ? 'wa' : '',
        last: bad ? 'retrying' : j.last + ' ago',
        hb: j.hb.slice(off, off + 12).map((v, i) => ({ h: String(v), cls: er && i > 8 ? 'x' : '' }))
      };
    });
    const healthy = this.jobs.length - dlqJobs.length;
    const tick = (on, ok) => ({ cls: 'a-tag ' + (ok ? 'ok' : 'er'), st: ok ? 'MATCH' : 'GAP' });
    const recs = [
      ['Payments captured vs orders paid', '1,284 / 1,284', true],
      ['Refunds issued vs refunds recorded', s.recOk ? '12 / 12' : '12 / 11', s.recOk],
      ['Points accrued vs orders', '61,240 / 61,240', true],
      ['Game rewards vs wins', '41 / 41', true]
    ].map(x => Object.assign({ name: x[0], v: x[1] }, tick(true, x[2])));
    const palAll = this.MODS.map(m => ({
      k: 'GO TO',
      name: m[1],
      hint: modOk(m) ? '' : 'locked for ' + s.role,
      run: () => this.go(m[0])
    })).concat([
      {
        k: 'ORDER',
        name: 'Open order FL-2476',
        hint: 'Ana P. · Australia',
        run: () => {
          if (this.go('orders')) this.setState({ ordSel: 'FL-2476' });
        }
      },
      {
        k: 'ORDER',
        name: 'Show orders with issues',
        hint: issues + ' open',
        run: () => {
          if (this.go('orders')) this.setState({ ordF: 'Issue' });
        }
      },
      {
        k: 'STOCK',
        name: 'Draft POs for everything low',
        hint: low + ' products',
        run: () => {
          if (!this.go('stock')) return;
          const ids = stk.filter(p => p.lvl !== 'ok').map((p, i) => this.P.find(x => x.name === p.name).id);
          this.setState(st => ({ po: Array.from(new Set(st.po.concat(ids))) }));
          this.audit('Drafted purchase orders for ' + ids.length + ' products');
          this.say(ids.length + ' purchase orders drafted');
        }
      },
      { k: 'CAMPAIGN', name: 'New campaign', hint: 'games builder', run: () => this.go('campaigns') },
      {
        k: 'OPS',
        name: 'Retry every DLQ message',
        hint: s.dlq.length + ' waiting',
        run: () => {
          if (!this.go('ops')) return;
          s.dlq.forEach(d => this.retry(d.id));
        }
      },
      {
        k: 'ROLE',
        name: 'View as Support',
        hint: 'switch role',
        run: () => {
          this.setState({ role: 'Support', mod: 'home', pal: false });
          this.say('Now viewing as Support');
        }
      },
      {
        k: 'ROLE',
        name: 'View as Admin',
        hint: 'switch role',
        run: () => {
          this.setState({ role: 'Admin', pal: false });
          this.say('Now viewing as Admin');
        }
      }
    ]);
    const pq = s.palQ.trim().toLowerCase();
    const palIsQ = pq.length > 8 && (/\?$/.test(pq) || pq.split(' ').length > 2);
    let palAns = null;
    if (palIsQ) {
      const r = ragSearch(pq, 1);
      if (r.length && r[0].score > 1.2 && ragOov(pq) < 0.5)
        palAns = { text: r[0].text, src: r[0].doc.title + ' · ' + r[0].doc.src };
    }
    const palF = palAll.filter(p => !pq || (p.k + ' ' + p.name + ' ' + p.hint).toLowerCase().indexOf(pq) >= 0);
    const palI = Math.min(s.palI, Math.max(0, palF.length - 1));
    const T4 = [];
    s.orders
      .filter(o => o.status === 'Issue')
      .forEach(o =>
        T4.push([
          'late',
          o.no.replace('FL-', '#'),
          'order',
          o.no + ' needs a person',
          o.cust + ' · ' + o.mk + ' · ' + o.issue,
          'Open order',
          () => {
            if (this.go('orders')) this.setState({ ordSel: o.no });
          }
        ])
      );
    stk
      .filter(p => p.lvl === 'er' && !p.noPo)
      .forEach(p =>
        T4.push([
          'today',
          p.days,
          'cover',
          p.name + ': under the lead time',
          'Sells ' + p.perDay + ' a day · ' + p.stock + ' on hand · lead time ' + s.lead + ' days',
          'Draft PO',
          p.po
        ])
      );
    if (s.dlq.length)
      T4.push([
        'today',
        String(s.dlq.length).padStart(2, '0'),
        'messages',
        s.dlq.length + ' messages in the dead-letter queue',
        s.dlq.map(d => d.job).join(' · '),
        'Retry all',
        () => s.dlq.forEach(d => this.retry(d.id))
      ]);
    if (!s.recOk)
      T4.push([
        'today',
        '1',
        'gap',
        'Refunds do not match the payment export',
        '12 issued, 11 recorded · reconciliation job',
        'Investigate',
        () => {
          this.setState({ recOk: true, recNote: true });
          this.audit('Resolved refund gap · R-118 duplicate in export');
          this.say('Refund gap explained · books match');
        }
      ]);
    const unrep = s.threads.map((t, i) => ({ t, i })).filter(x => x.t.sla !== 'replied');
    if (unrep.length)
      T4.push([
        'next',
        String(unrep.length).padStart(2, '0'),
        'chats',
        unrep[0].t.who + ': ' + unrep[0].t.subj,
        unrep.length + ' conversations waiting · first SLA ' + unrep[0].t.sla,
        'Reply',
        () => {
          if (this.go('support')) this.setState({ conv: unrep[0].i, reply: '' });
        }
      ]);
    if (queue)
      T4.push([
        'next',
        String(queue).padStart(2, '0'),
        'reviews',
        queue + ' sample reviews to moderate',
        'Policy: never edit a review',
        'Moderate',
        () => this.go('reviews')
      ]);
    stk
      .filter(p => p.lvl === 'wa' && !p.noPo)
      .forEach(p =>
        T4.push([
          'next',
          p.days,
          'cover',
          p.name + ': reorder soon',
          'Under lead time plus 7 days of safety',
          'Draft PO',
          p.po
        ])
      );
    const GRP = [
      ['late', 'Late'],
      ['today', 'For today'],
      ['next', 'Next']
    ];
    let ti = 0;
    const todo = GRP.map(g => {
      const items = T4.filter(t => t[0] === g[0]).map(t => {
        ti++;
        return {
          i: String(ti).padStart(2, '0'),
          big: t[1],
          unit: t[2].toUpperCase(),
          title: t[3],
          sub: t[4],
          btn: t[5],
          act: t[6],
          cls: 'a-td ' + t[0]
        };
      });
      return { name: g[1], n: String(items.length), cls: 'grp ' + g[0], items };
    }).filter(g => g.items.length);
    return {
      crumb: M[1],
      crumbG: M[6],
      today: new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
      hello: (h => (h < 12 ? 'Good morning.' : h < 19 ? 'Good afternoon.' : 'Good evening.'))(new Date().getHours()),
      greet: T4.length ? 'You have ' + T4.length + ' things today. Start with the first one.' : 'Nothing urgent today.',
      todo,
      todoN: String(T4.length),
      todoDone: T4.length === 0,
      nav,
      roles: Object.keys(s.perms).map(id => ({ id })),
      role: s.role,
      setRole: e => {
        const role = e.target.value;
        const m = this.MODS.find(x => x[0] === this.state.mod);
        this.setState({ role, mod: this.can(m[3], role) ? this.state.mod : 'home', ordSel: null });
        this.say('Now viewing as ' + role);
      },
      title: M[4],
      titleEm: M[5],
      isDrops: s.mod === 'drops',
      admCls: 'adm' + (s.side ? '' : ' slim'),
      toggleSide: () => this.setState({ side: !s.side }),
      sideTxt: s.side ? '⟨' : '⟩',
      navGroups: ['Overview', 'Commerce', 'Growth', 'Care', 'System'].map(g => ({
        name: g,
        items: nav.filter(n => n.group === g)
      })),
      palAsk: palAns ? true : false,
      palAns: palAns ? palAns.text : '',
      palSrc: palAns ? palAns.src : '',
      palAskGo: () => this.go('rag'),
      isHome: s.mod === 'home',
      isImpact: s.mod === 'impact',
      isRag: s.mod === 'rag',
      isStudio: s.mod === 'studio',
      goMod: id => this.go(id),
      isOrders: s.mod === 'orders',
      isStock: s.mod === 'stock',
      isCustomers: s.mod === 'customers',
      isCampaigns: s.mod === 'campaigns',
      isReviews: s.mod === 'reviews',
      isSupport: s.mod === 'support',
      isOps: s.mod === 'ops',
      isAudit: s.mod === 'audit',
      ranges: [
        [1, 'Today'],
        [7, '7 days'],
        [30, '30 days']
      ].map(x => ({ name: x[1], cls: s.range === x[0] ? 'on' : '', pick: () => this.setState({ range: x[0] }) })),
      openPal: () => this.setState({ pal: true, palQ: '', palI: 0 }),
      closePal: () => this.setState({ pal: false }),
      stop: e => e.stopPropagation(),
      kpis: kp,
      rangeLbl: { 1: 'today so far', 7: 'last 7 days', 30: 'last 30 days' }[R],
      lineD,
      areaD: lineD + ' L800,196 L0,196 Z',
      shadeX: shadeX.toFixed(1),
      shadeW: (800 - shadeX).toFixed(1),
      hovX: hovOn ? X(h).toFixed(1) : '0',
      hovOp: hovOn ? '.35' : '0',
      hovOn,
      hovPct: hovOn ? ((h / 29) * 100).toFixed(2) : '0',
      hovY: hovOn ? Y(vals[h]).toFixed(0) : '0',
      tipY: hovOn ? String(Math.max(0, Math.round(Y(vals[h])) - 58)) : '0',
      hovDay: hovOn ? this.days[h].lbl + (h === 29 ? ' (so far)' : '') : '',
      hovVal: hovOn ? this.money(vals[h]) : '',
      chartMove: e => {
        const rc = e.currentTarget.getBoundingClientRect();
        const i = Math.max(0, Math.min(29, Math.round(((e.clientX - rc.left) / rc.width) * 29)));
        if (i !== this.state.hov) this.setState({ hov: i });
      },
      chartLeave: () => this.setState({ hov: -1 }),
      marks: [
        [bfI, 'Black Fri'],
        [cmI, 'Cyber Mon']
      ].map(m => ({ x: ((m[0] / 29) * 100).toFixed(2), t: m[1] })),
      firstDay: this.days[0].lbl,
      midDay: this.days[15].lbl,
      aiWhen: s.aiBusy ? 'rewriting…' : 'updated ' + this.now(),
      aiLines: aiLines.map(l => ({ a: l[0], b: l[1], c: l[2] })),
      regenTxt: s.aiBusy ? 'Rewriting…' : 'Another angle',
      regen: () => {
        if (s.aiBusy) return;
        this.setState({ aiBusy: true });
        this.at = setTimeout(() => this.setState(st => ({ aiBusy: false, aiV: st.aiV + 1 })), 900);
      },
      goStock: () => this.go('stock'),
      goOps: () => this.go('ops'),
      topP: topP.map(p => ({
        name: p.name,
        w: ((p.share / tmax) * 100).toFixed(0),
        v: Math.round(units * p.share).toLocaleString('en-US')
      })),
      mkts: this.MK.map((m, i) => ({
        name: m,
        w: ((mshare[i] / 0.46) * 100).toFixed(0),
        v: this.money(cur * mshare[i])
      })),
      feed: s.feed.length ? s.feed : [{ k: 'READY', t: 'Waiting for the next event', v: '' }],
      ordStats: [
        [
          'Open orders',
          String(s.orders.filter(o => ['Paid', 'Packed'].indexOf(o.status) >= 0).length),
          'paid or packed'
        ],
        ['Ships today', String(s.orders.filter(o => o.status === 'Packed').length + 38), 'cut-off 16:00'],
        ['Issues', String(issues), 'need a person'],
        ['Time to ship', '1.4 d', 'median, last 30 days']
      ].map(k => ({ name: k[0], v: k[1], sub: k[2] })),
      ordChips: ['All', 'Paid', 'Packed', 'Shipped', 'Delivered', 'Issue'].map(c => ({
        name: c,
        cls: s.ordF === c ? 'on' : '',
        pick: () => this.setState({ ordF: c })
      })),
      ordQ: s.ordQ,
      setOrdQ: e => this.setState({ ordQ: e.target.value }),
      ordEmpty: rows.length === 0,
      ordRows: rows.map(o => ({
        no: o.no,
        cust: o.cust,
        mk: o.mk,
        items: o.lines.map(l => this.byId[l.id].name + (l.q > 1 ? ' ×' + l.q : '')).join(', '),
        total: this.money(ordTotal(o)),
        status: o.status,
        tagCls: tagOf(o.status),
        when: o.when,
        cls: 'a-tr c-ord rw' + (o.no === s.ordSel ? ' sel' : ''),
        open: () => this.setState({ ordSel: o.no })
      })),
      drOn: !!sel,
      dr,
      closeDr: () => this.setState({ ordSel: null }),
      advTxt: nextSt
        ? sel.status === 'Issue'
          ? 'Resolve and mark shipped'
          : 'Mark ' + nextSt.toLowerCase()
        : 'Nothing to advance',
      noAdv: !nextSt,
      advOrder: () => {
        if (!nextSt) return;
        setOrder(sel.no, { status: nextSt, issue: '' });
        this.audit('Moved ' + sel.no + ' to ' + nextSt);
        this.say(sel.no + ' → ' + nextSt);
      },
      resend: () => {
        this.audit('Resent tracking for ' + sel.no);
        this.say('Tracking email queued for ' + sel.cust);
      },
      noRefund: !sel || !this.can('Refunds') || sel.status === 'Refunded',
      refundTxt: this.can('Refunds') ? 'Refund · demo' : 'Refund needs the Refunds permission',
      refund: () => {
        if (!this.can('Refunds')) return;
        setOrder(sel.no, { status: 'Refunded', issue: '' });
        this.audit('Refunded ' + sel.no + ' · demo, no money moved');
        this.say(sel.no + ' refunded · demo');
      },
      stkStats: [
        ['Products', '10', 'live on the storefront'],
        ['Need a reorder', String(low), 'at a ' + s.lead + '-day lead time'],
        ['Units on hand', this.P.reduce((a, p) => a + p.stock, 0).toLocaleString('en-US'), 'all warehouses'],
        [
          'Stock value',
          this.money(this.P.reduce((a, p) => a + p.stock * p.price * 0.28, 0)),
          'at an assumed 28% unit cost'
        ]
      ].map(k => ({ name: k[0], v: k[1], sub: k[2] })),
      lead: s.lead,
      setLead: e => this.setState({ lead: +e.target.value }),
      stk,
      cover: stk
        .slice()
        .sort((a, b) => a.rawDays - b.rawDays)
        .map(p => ({
          name: p.name,
          w: Math.min(100, (p.rawDays / 75) * 100).toFixed(0),
          v: p.days,
          bg:
            p.lvl === 'er'
              ? 'background:linear-gradient(90deg,#f08a8a,#f6b6b6)'
              : p.lvl === 'wa'
                ? 'background:linear-gradient(90deg,#f0c27a,#f6e7c0)'
                : ''
        })),
      segs: this.SEG.map(g => ({
        k: g[0] === s.seg ? 'SELECTED' : 'SEGMENT',
        n: g[2].toLocaleString('en-US'),
        name: g[1],
        d: g[3],
        cls: 'a-segc' + (g[0] === s.seg ? ' on' : ''),
        pick: () => this.setState({ seg: g[0] })
      })),
      heat: heatV.map((row, i) => ({
        lbl: ['0–30', '31–60', '61–90', '91–180', '180+'][i],
        cells: row.map(v => {
          const a = v / 540;
          return {
            n: String(v),
            bg: 'rgba(91,42,94,' + (0.06 + a * 0.88).toFixed(2) + ')',
            fg: a > 0.4 ? '#ffffff' : '#241726'
          };
        })
      })),
      sg: {
        name: sg[1],
        n: sg[2].toLocaleString('en-US'),
        d: sg[3],
        aov: sg[4],
        share: sg[5],
        top: sg[6],
        play: sg[7]
      },
      segToCamp: () => {
        if (!this.go('campaigns')) return;
        setCamp({ seg: sg[0], name: sg[1] + ' · ' + sg[7] });
      },
      cName: cg.name,
      setCName: e => setCamp({ name: e.target.value }),
      cGames: this.GAMES.map((g, i) => ({
        name: g[0],
        cls: cg.game === i ? 'on' : '',
        pick: () => setCamp({ game: i })
      })),
      rewards: this.REW.map(x => ({ id: x[0], name: x[1] + ' · ~$' + x[2] })),
      cReward: cg.reward,
      setCReward: e => setCamp({ reward: e.target.value }),
      cOdds: String(cg.odds),
      setCOdds: e => setCamp({ odds: +e.target.value }),
      segOpts: this.SEG.map(g => ({ id: g[0], name: g[1] + ' · ' + g[2].toLocaleString('en-US') })),
      cSeg: cg.seg,
      setCSeg: e => setCamp({ seg: e.target.value }),
      cCap: String(cg.cap),
      setCCap: e => setCamp({ cap: +e.target.value }),
      whens: ['Now', 'This weekend', 'Next Cyber Monday'].map((w, i) => ({
        name: w,
        cls: cg.when === i ? 'on' : '',
        pick: () => setCamp({ when: i })
      })),
      noCamp: !this.can('Campaigns') || !cg.name.trim(),
      pubTxt: this.can('Campaigns') ? 'Schedule campaign · demo' : 'Needs the Campaigns permission',
      publish: () => {
        if (!this.can('Campaigns')) return;
        this.setState(st => ({
          camps: [
            [
              cg.name,
              G[0],
              'forecast ' + plays.toLocaleString('en-US') + ' plays',
              ['Live', 'Scheduled', 'Scheduled'][cg.when]
            ]
          ].concat(st.camps)
        }));
        this.audit('Scheduled campaign “' + cg.name + '” · ' + G[0] + ' · ' + cg.odds + '% odds · cap ' + cg.cap);
        this.say('Campaign scheduled · demo');
      },
      pvKicker: 'TRY YOUR LUCK · ' + ['NOW', 'THIS WEEKEND', 'CYBER MONDAY'][cg.when],
      pvTitle: G[0],
      pvSub: G[1] + ' · win ' + rw[1].toLowerCase(),
      pvGrid: !G[2],
      pvImg: !!G[2],
      pvSrc: G[2] ? this.byId[G[2]].img : '',
      pvOdds: cg.odds + '% CHANCE TO WIN · UP TO ' + cg.cap + ' REWARDS · CONCEPT',
      fc: [
        ['Audience', aud.toLocaleString('en-US')],
        ['Expected plays', plays.toLocaleString('en-US')],
        ['Expected wins', wins.toLocaleString('en-US')],
        ['Rewards issued', issued.toLocaleString('en-US') + (wins > cg.cap ? ' · capped' : '')],
        ['Reward cost', this.money(cost)],
        ['Cost per play', '$' + (plays ? cost / plays : 0).toFixed(2)]
      ].map(f => ({ k: f[0], v: f[1] })),
      camps: s.camps.map(c => ({
        name: c[0],
        game: c[1],
        perf: c[2],
        st: c[3],
        tagCls: 'a-tag ' + (c[3] === 'Live' ? 'ok' : c[3] === 'Scheduled' ? 'ch' : '')
      })),
      revStats: [
        ['In queue', String(queue), 'oldest 3 h'],
        ['Approved today', String(46 + s.revs.filter(v => v.st === 'Approved').length), 'demo count'],
        ['Hidden', String(s.revs.filter(v => v.st.indexOf('Hidden') === 0).length), 'policy only'],
        ['Median time', '2.1 h', 'to moderate']
      ].map(k => ({ name: k[0], v: k[1], sub: k[2] })),
      revs: s.revs.map((v, i) => {
        const p = this.byId[v.id];
        const set = (st, what) => {
          this.setState(x => ({ revs: x.revs.map((y, j) => (j === i ? Object.assign({}, y, { st }) : y)) }));
          this.audit(what + ' · ' + p.name + ' sample review');
        };
        return {
          p: p.name,
          img: p.img,
          stars: '★★★★★'.slice(0, v.stars) + '☆☆☆☆☆'.slice(0, 5 - v.stars),
          text: v.text,
          tags: v.tags.map(t => ({ t: t[0], cls: 'a-tag ' + t[1] })),
          ai: v.ai,
          st: v.st,
          done: !!v.st,
          cls: 'a-rev' + (v.st ? ' gone' : ''),
          approve: () => set('Approved', 'Approved'),
          hide: () => set('Hidden · policy', 'Hid'),
          route: () => {
            set('Sent to support', 'Routed to support');
            this.say('Ticket opened in the support inbox');
          }
        };
      }),
      convs: s.threads.map((t, i) => ({
        who: t.who,
        subj: t.subj,
        prev: t.msgs[t.msgs.length - 1][0],
        sla: t.sla,
        slaCls: t.slaCls,
        cls: s.conv === i ? 'on' : '',
        pick: () => this.setState({ conv: i, reply: '' })
      })),
      th: {
        who: th.who,
        subj: th.subj,
        meta: th.meta + ' · demo customer',
        tag: th.tag,
        tagCls: th.tagCls,
        draft: th.draft,
        src: th.src,
        msgs: th.msgs.map(m => ({ t: m[0], cls: 'a-msg' + (m[1] ? ' me' : '') }))
      },
      reply: s.reply,
      setReply: e => this.setState({ reply: e.target.value }),
      useDraft: () => this.setState({ reply: th.draft }),
      macros: [
        ['Thank you', 'Thank you for writing to us. '],
        ['Tracking link', 'Here is your live tracking link: (link). '],
        ['Sign-off', 'Warmly, the Facelove team']
      ].map(m => ({ name: m[0], use: () => this.setState(st => ({ reply: st.reply + m[1] })) })),
      noSend: !s.reply.trim() || !this.can('Support'),
      send: () => {
        if (!s.reply.trim() || !this.can('Support')) return;
        const i = s.conv;
        this.setState(st => ({
          reply: '',
          threads: st.threads.map((t, j) =>
            j === i
              ? Object.assign({}, t, { msgs: t.msgs.concat([[st.reply, true]]), sla: 'replied', slaCls: 'a-tag ok' })
              : t
          )
        }));
        this.audit('Replied to ' + th.who + ' · ' + th.subj);
        this.say('Reply sent · demo, no email left this page');
      },
      opsStats: [
        [
          'Jobs healthy',
          healthy + ' / ' + this.jobs.length,
          healthy === this.jobs.length ? 'all green' : this.jobs.length - healthy + ' retrying',
          healthy === this.jobs.length ? 'up' : 'wa'
        ],
        ['Runs, last hour', '1,208', 'p95 1.8 s', 'sub'],
        [
          'Dead-letter queue',
          String(s.dlq.length),
          s.dlq.length ? 'oldest ' + s.dlq[s.dlq.length - 1].age : 'empty',
          s.dlq.length ? 'dn' : 'up'
        ],
        ['Books', s.recOk ? 'Match' : '1 gap', s.recOk ? 'all four checks' : 'refunds', s.recOk ? 'up' : 'dn']
      ].map(k => ({ name: k[0], v: k[1], sub: k[2], cls: k[3] })),
      jobs,
      jobsTxt: this.jobs.length + ' scheduled jobs · bars show the last 12 runs',
      recs,
      recBad: !s.recOk,
      recTag: s.recOk ? 'ALL MATCH' : '1 GAP',
      recCls: 'a-tag ' + (s.recOk ? 'ok' : 'er'),
      recNote: s.recNote,
      recNoteTxt:
        'Found it: refund R-118 appears twice in the payment export. Marked as a duplicate and logged · demo.',
      investigate: () => {
        this.setState({ recOk: true, recNote: true });
        this.audit('Resolved refund gap · R-118 duplicate in export');
        this.say('Refund gap explained · books match');
      },
      dlq: s.dlq.map(d => ({
        job: d.job,
        msg: d.msg,
        age: d.age,
        tries: String(d.tries),
        retry: () => this.retry(d.id)
      })),
      hasDlq: s.dlq.length > 0,
      dlqEmpty: s.dlq.length === 0,
      retryAll: () => s.dlq.forEach(d => this.retry(d.id)),
      incidents: [
        ['Carrier webhook 502 burst, retried automatically', 'Dec 3 · 22:14 · 6 min'],
        ['Cyber Monday peak at 4.1× normal traffic, scaled out', 'Nov 30 · 14:00 · no impact'],
        ['Currency rates feed late, previous rates kept', 'Nov 26 · 06:02 · 19 min']
      ].map(t => ({ t: t[0], at: t[1] })),
      permNames: this.PERMS,
      matrix: Object.keys(s.perms).map(role => ({
        role,
        cells: this.PERMS.map(p => {
          const on = s.perms[role].indexOf(p) >= 0,
            lock = role === 'Admin' || !this.can('Roles');
          return {
            cls: on ? 'on' : '',
            mark: on ? '✓' : '',
            lock,
            aria: role + ' · ' + p + (on ? ' · allowed' : ' · not allowed'),
            toggle: () => {
              if (lock) return;
              this.setState(st => {
                const cur = st.perms[role];
                const next = cur.indexOf(p) >= 0 ? cur.filter(x => x !== p) : cur.concat([p]);
                return { perms: Object.assign({}, st.perms, { [role]: next }) };
              });
              this.audit((on ? 'Removed ' : 'Gave ') + role + (on ? ' the ' : ' the ') + p + ' permission');
            }
          };
        })
      })),
      log: s.log.map(l => ({ t: l[0], who: l[1], what: l[2] })),
      logCount: s.log.length + ' ENTRIES',
      palOn: s.pal,
      palQ: s.palQ,
      setPalIn: this.setPalIn,
      setPalQ: e => this.setState({ palQ: e.target.value, palI: 0 }),
      palEmpty: palF.length === 0 && !palIsQ,
      palNo: palIsQ && !palAns,
      palItems: palF.map((p, i) => ({
        k: p.k,
        name: p.name,
        hint: p.hint,
        cls: i === palI ? 'on' : '',
        run: () => {
          this.setState({ pal: false });
          p.run();
        }
      })),
      palKey: e => {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          this.setState({ palI: Math.min(palF.length - 1, palI + 1) });
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          this.setState({ palI: Math.max(0, palI - 1) });
        } else if (e.key === 'Enter') {
          e.preventDefault();
          const p = palF[palI];
          if (p) {
            this.setState({ pal: false });
            p.run();
          }
        } else if (e.key === 'Escape') {
          e.preventDefault();
          this.setState({ pal: false });
        }
      },
      toastOn: !!s.toast,
      toast: s.toast
    };
  }
}

export default define('Admin', tpl, Component, {});
