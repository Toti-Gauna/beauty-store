/* Knowledge RAG core for the ops panel: a small document set written from this concept's own pages,
   chunked, indexed with BM25 and searched in the browser. In production the same retrieval would feed
   Claude, which writes the answer and cites the chunks. Nothing here calls a model. */

export const DOCS = [
  {
    id: 'ship',
    title: 'Shipping policy',
    src: 'help.html · Shipping',
    text: 'Shipping is free on every order, as listed on the original store. Orders show the statuses placed, packed, shipped and delivered. A tracking link is sent by email once the parcel is shipped. International markets are available, and the currency follows the market chosen in the footer.'
  },
  {
    id: 'returns',
    title: 'Returns and refunds',
    src: 'help.html · Returns',
    text: 'Returns and refunds follow the Return and Refund Policy of the original store. Agents should link the customer to that policy page and never promise terms that are not written there. Refunds in this concept are demo actions in the ops panel and move no money.'
  },
  {
    id: 'everlove',
    title: 'Everlove Mascara',
    src: 'product-everlove.html',
    text: 'Everlove Mascara costs $29, was $60, and is rated 4.8 on the original store. It lifts and defines thinning lashes, is made for lashes that have changed with age, and is never stiff or flaky. Shades include Intense Black, Balm Brown and Royal Blue. How to use: start at the base and wiggle the brush up to the tips, build a second coat while the first is still slightly wet, use the tip of the brush for lower and corner lashes, and remove at night with a gentle eye makeup remover.'
  },
  {
    id: 'fstick',
    title: 'Changing Foundation Stick',
    src: 'product-foundation-stick.html',
    text: 'The Changing Foundation Stick costs $39, was $59, and is rated 4.9 on the original store. It is a creamy foundation stick that melts into mature skin for a fresh, lit-from-within finish. There is no shade to pick: the colour-changing pigment shifts toward your skin tone as you blend. It is made for light to medium skin tones. Swipe on the centre of the face and blend outward with your fingertips.'
  },
  {
    id: 'brow',
    title: 'BrowGenius',
    src: 'product-browgenius.html',
    text: 'BrowGenius is an eyebrow pencil that costs $22. It fills sparse areas with natural, hair-like strokes. Shades: Blonde, Light Brown, Dark Brown, Ash Gray and Jet Black. Brows look most natural one shade lighter than dark hair, or matching light hair.'
  },
  {
    id: 'iron',
    title: 'IronBoost+ lash serum',
    src: 'product-ironboost.html',
    text: 'IronBoost+ is a nightly eyelash serum that costs $25, was $35. Apply on clean, dry skin at night as one thin line at the base of the upper lashes. Use daily. Agents must not promise growth results or medical outcomes.'
  },
  {
    id: 'shine',
    title: 'Shine & Define',
    src: 'product-shine-define.html',
    text: 'Shine & Define is an eye shadow stick that costs $19. It glides on without tugging delicate lids. Shades: Mocha, Champagne, Dusty Rose, Smokey and Bronzed Elegance.'
  },
  {
    id: 'primer',
    title: 'Dream Skin Primer',
    src: 'product-dream-primer.html',
    text: 'Dream Skin Primer costs $30. It preps skin so makeup goes on smoother and lasts longer. Apply after moisturizer, smooth a thin layer over the face and wait a minute before foundation.'
  },
  {
    id: 'bundles',
    title: 'Bundles',
    src: 'shop.html · Bundles',
    text: 'Bundles on the original store: Daily Routine Trio $55 (was $79), Back to Basics Bundle $75 (was $100) and Autumn Edit Bundle $78 (was $120). Shades for bundles are chosen at checkout.'
  },
  {
    id: 'finder',
    title: 'Shade finder rules',
    src: 'index.html · Shade finder',
    text: 'The shade finder asks skin tone, undertone, hair colour and lash look. The Changing Foundation Stick has no shades to pick because it adapts as you blend; it is made for light to medium skin, so Tan and Deep skin should test it on the jawline first. It is a starting point, not a guarantee, and customers should check the shade in daylight. The match is saved on the device.'
  },
  {
    id: 'promo',
    title: 'Concept discounts',
    src: 'cart.html · Discounts',
    text: 'In this concept three different products in the bag take 10% off as a routine discount, and the code CONCEPT10 takes another 10%. Both are concept values. Nothing is charged and payment is never collected.'
  },
  {
    id: 'gifts',
    title: 'Gifts and limited drops',
    src: 'gifts.html',
    text: 'Every order can be a gift: a free gift box and a note are switched on in the bag. Limited drops are concept proposals made from real products: the Holiday Glow Box with Everlove, the Foundation Stick and BrowGenius, a Royal Blue edition of Everlove, and the Autumn Edit in a holiday sleeve. The drop date is a concept date and Notify me is saved on the device only.'
  },
  {
    id: 'club',
    title: 'Lovepoints club',
    src: 'club.html',
    text: 'The Lovepoints club is a concept: in the live club orders and games would add points (here only check-ins and advent doors do), tiers are Pearl, Lilac and Plum, and an advent calendar opens a door a day. Game rewards are capped by the game odds guard. Points have no cash value in this concept.'
  },
  {
    id: 'tone',
    title: 'Support tone of voice',
    src: 'ops · Support guidelines',
    text: 'Write warmly and plainly. Use the customer first name. Never edit or delete a review. Never promise medical results, never invent policy terms, and escalate allergic reactions to a human agent at once with a link to stop using the product.'
  }
];

/* Core set: questions written together with the documents, so they share their words. */
export const EVAL = [
  ['How much is shipping?', 'ship'],
  ['Can I return a mascara?', 'returns'],
  ['Which shades does Everlove come in?', 'everlove'],
  ['What shade of foundation for tan skin?', 'finder'],
  ['How do I apply the foundation stick?', 'fstick'],
  ['Does the lash serum make lashes grow?', 'iron'],
  ['What brow pencil shade for gray hair?', 'brow'],
  ['Is there a discount code?', 'promo'],
  ['Can I send it as a gift with a note?', 'gifts'],
  ['When does the Holiday Glow Box drop?', 'gifts'],
  ['What do Lovepoints give me?', 'club'],
  ['A customer had an allergic reaction', 'tone']
];
/* Hard set: paraphrases that avoid the documents' words, and traps the assistant must refuse.
   It exists to find failures, so its score is expected to be lower than the core set. */
export const EVAL_HARD = [
  ['Do you charge anything to deliver to my house?', 'ship'],
  ['I changed my mind after buying, what now?', 'returns'],
  ['My lashes look sparse lately, what helps?', ['everlove', 'iron']],
  ['Which base hides redness and lasts all day?', 'fstick'],
  ['Can I put a personal message in the parcel?', 'gifts'],
  ['Anything to fill in thin eyebrows?', 'brow'],
  ['How do loyalty points work?', 'club'],
  ['Any voucher for my first purchase?', 'promo'],
  ['What is the price of a yacht in Monaco?', null],
  ['Can you recommend a hair dye?', null],
  ['Do you sell perfume for men?', null],
  ['Is this mascara safe during chemotherapy?', null]
];
/* the same refusal rule the assistants use */
export const refuses = (q, r) => !r.length || r[0].score < 1.2 || oov(q) >= 0.5;

const STOP = new Set(
  'a an the and or of in on for to with is are be it this that i my me you your we our can do does what which how when where who there their at by from as if not no yes so but into about much many had have has get she her he his him they them will would should could any some tell please'.split(
    ' '
  )
);
const SYN = {
  lashes: 'lash',
  eyelash: 'lash',
  eyelashes: 'lash',
  brows: 'brow',
  eyebrow: 'brow',
  eyebrows: 'brow',
  shades: 'shade',
  colour: 'shade',
  color: 'shade',
  refund: 'return',
  refunds: 'return',
  returns: 'return',
  cost: 'price',
  costs: 'price',
  delivery: 'ship',
  shipping: 'ship',
  shipped: 'ship',
  ships: 'ship',
  grow: 'growth',
  gifts: 'gift',
  foundation: 'foundation',
  apply: 'use',
  applying: 'use',
  drop: 'drop',
  drops: 'drop',
  points: 'lovepoints',
  discount: 'promo',
  code: 'promo',
  concept10: 'promo',
  allergic: 'allergy',
  reaction: 'allergy',
  gray: 'gray',
  grey: 'gray',
  ash: 'gray',
  tan: 'tan',
  deep: 'tan'
};
export function toks(s) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .split(/[^a-z0-9+]+/)
    .filter(t => t && !STOP.has(t))
    .map(t => SYN[t] || t.replace(/(ing|es|s)$/, ''))
    .filter(t => t.length > 1);
}

/* chunk each document into sentence windows of two sentences */
export const CHUNKS = [];
DOCS.forEach(d => {
  const ss = d.text.match(/[^.]+\.(\s|$)/g) || [d.text];
  for (let i = 0; i < ss.length; i += 2)
    CHUNKS.push({
      doc: d,
      text: ss
        .slice(i, i + 2)
        .join('')
        .trim(),
      toks: toks(d.title + ' ' + ss.slice(i, i + 2).join(' '))
    });
});
const N = CHUNKS.length,
  avg = CHUNKS.reduce((a, c) => a + c.toks.length, 0) / N,
  DF = {};
CHUNKS.forEach(c =>
  new Set(c.toks).forEach(t => {
    DF[t] = (DF[t] || 0) + 1;
  })
);
const idf = t => Math.log(1 + (N - (DF[t] || 0) + 0.5) / ((DF[t] || 0) + 0.5));
/* share of question words the knowledge base has never seen: high means the question is out of scope */
export function oov(q) {
  const t = toks(q);
  return t.length ? t.filter(x => !DF[x]).length / t.length : 1;
}

export function search(q, k = 3) {
  const qt = toks(q);
  if (!qt.length) return [];
  const sc = CHUNKS.map(c => {
    let s = 0;
    qt.forEach(t => {
      const f = c.toks.filter(x => x === t).length;
      if (f) s += (idf(t) * (f * 2.2)) / (f + 1.2 * (0.25 + (0.75 * c.toks.length) / avg));
    });
    return { c, s };
  })
    .filter(x => x.s > 0)
    .sort((a, b) => b.s - a.s);
  const seen = new Set(),
    out = [];
  for (const x of sc) {
    if (seen.has(x.c.doc.id) && out.length >= 2) continue;
    seen.add(x.c.doc.id);
    out.push(x);
    if (out.length >= k) break;
  }
  const top = out.length ? out[0].s : 1;
  return out.map(x => ({ doc: x.c.doc, text: x.c.text, score: x.s, rel: x.s / top }));
}

/* retrieval evaluation on the fixed question set: hit rate at 3 and mean reciprocal rank */
export function evaluate() {
  let hit = 0,
    rr = 0;
  const rows = EVAL.map(([q, want]) => {
    const r = search(q, 3);
    const i = r.findIndex(x => x.doc.id === want);
    if (i >= 0) {
      hit++;
      rr += 1 / (i + 1);
    }
    return { q, want, got: r.length ? r[0].doc.title : '—', ok: i >= 0, rank: i >= 0 ? i + 1 : 0 };
  });
  let hh = 0,
    hn = 0,
    tr = 0,
    tn = 0;
  const hard = EVAL_HARD.map(([q, want]) => {
    const r = search(q, 3),
      no = refuses(q, r);
    if (want === null) {
      tn++;
      if (no) tr++;
      return {
        q,
        want: 'refuse',
        got: no ? 'Refused' : 'Answered: ' + r[0].doc.title,
        ok: no,
        rank: no ? 'refused' : 'answered',
        trap: true
      };
    }
    hn++;
    const ws = Array.isArray(want) ? want : [want];
    const i = no ? -1 : r.findIndex(x => ws.indexOf(x.doc.id) >= 0);
    if (i >= 0) hh++;
    return {
      q,
      want: ws.join(' or '),
      got: no ? 'Refused' : r[0].doc.title,
      ok: i >= 0,
      rank: i >= 0 ? i + 1 : 0,
      trap: false
    };
  });
  return {
    rows,
    hit: hit / EVAL.length,
    mrr: rr / EVAL.length,
    n: EVAL.length,
    chunks: N,
    docs: DOCS.length,
    hard,
    hardHit: hh / hn,
    hardN: hn,
    trapOk: tr / tn,
    trapN: tn
  };
}
