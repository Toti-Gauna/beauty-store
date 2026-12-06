/* Ops panel · Video studio. A brief becomes a scene plan with the MCP tool calls Claude would make:
   Higgsfield for the shots, ElevenLabs for the voice-over. This is a dry run: no tool is called from the browser. */
import { DCLogic, define } from '../runtime/dc';
import tpl from './OpsStudio.html?raw';

const P = {
  everlove: {
    name: 'Everlove Mascara',
    claim: 'The No. 1 mascara for mature lashes on the original store',
    price: '$29',
    was: '$60',
    rev: 'rated 4.8 on the original store',
    shades: 'Intense Black, Balm Brown, Royal Blue, Mulberry and Christmas Wine (limited)',
    how: 'Wiggle from the base to the tips, build while wet, tip of the brush for the corners',
    look: 'mascara wand coating fine, mature lashes'
  },
  'foundation-stick': {
    name: 'Changing Foundation Stick',
    claim: 'The stick that makes mature skin glow again',
    price: '$39',
    was: '$59',
    rev: 'rated 4.9 on the original store',
    shades: 'no shades: adapts to your tone as you blend',
    how: 'One swipe, then blend with your fingertips',
    look: 'cream foundation stick gliding over mature skin'
  },
  browgenius: {
    name: 'BrowGenius',
    claim: 'Natural, hair-like strokes for sparse brows',
    price: '$22',
    was: '',
    rev: 'five shades',
    shades: 'Blonde, Light Brown, Dark Brown, Ash Gray and Jet Black',
    how: 'Short, light strokes in the direction the hairs grow',
    look: 'brow pencil drawing fine strokes'
  },
  'daily-trio': {
    name: 'Daily Routine Trio',
    claim: 'Three everyday essentials, one bundle',
    price: '$55',
    was: '$79',
    rev: 'a ready routine',
    shades: 'shades chosen at checkout',
    how: 'Primer, base, lashes in under five minutes',
    look: 'three products on a lilac vanity'
  }
};
const FMT = [
  ['9:16 · 15 s', '9:16', 15],
  ['1:1 · 15 s', '1:1', 15],
  ['16:9 · 30 s', '16:9', 30]
];
const ANG = ['Benefit first', 'Before and after', 'Shade demo', 'Gift it'];
const VOICE = ['Warm, mature, en-US', 'Calm narrator, en-GB', 'Bright, conversational, en-US'];

function plan(id, f, a, v) {
  const p = P[id],
    [, ar, sec] = FMT[f],
    k = sec / 15;
  const hook = [
    p.claim + '.',
    'Your lashes changed. Your mascara should too.'
      .replace('lashes', id === 'foundation-stick' ? 'skin' : id === 'browgenius' ? 'brows' : 'lashes')
      .replace('mascara', id === 'foundation-stick' ? 'foundation' : id === 'browgenius' ? 'pencil' : 'mascara'),
    'One product. ' + p.shades.split(',').length + '+ shades.',
    "The gift she'll actually use."
  ][a];
  const S = [
    [
      'Hook',
      2,
      'Macro close-up, ' + p.look + ', soft daylight, slow push-in, lilac set, ' + ar,
      hook,
      hook.split('.')[0]
    ],
    [
      'Show it',
      4,
      a === 1
        ? 'Split screen, the same face bare and finished, natural light, real skin texture, ' + ar
        : 'AI-generated model in her 50s, ' + p.look + ', natural window light, ' + ar,
      a === 3 ? 'Wrapped in a gift box with a note, free in every order.' : p.claim + '.',
      a === 1 ? 'Bare / with facelove' : 'Made for mature skin'
    ],
    [
      'How to',
      4,
      'Overhead hands demo, ' + p.how.toLowerCase() + ', clean paper background, ' + ar,
      p.how + '.',
      p.how.split(',')[0]
    ],
    [
      'Shades',
      3,
      'Textured swatches across five skin tones, swipe transition, ' + ar,
      'In ' + p.shades + '.',
      'Find your shade in 30 s'
    ],
    [
      'Offer',
      2,
      'End card: product render on lilac, price, free shipping, logo, ' + ar,
      p.name + '. ' + p.price + (p.was ? ', was ' + p.was : '') + '. Free shipping.',
      p.price + (p.was ? ' · was ' + p.was : '') + ' · free shipping'
    ]
  ];
  let t = 0;
  const scenes = S.map((x, i) => {
    const d = Math.round(x[1] * k);
    const from = t;
    t += d;
    return {
      n: String(i + 1).padStart(2, '0'),
      k: x[0],
      d,
      tc: from + 's–' + t + 's',
      prompt: x[2],
      vo: x[3],
      ost: x[4]
    };
  });
  const vo = scenes.map(x => x.vo).join(' ');
  const calls = scenes
    .map(x => ({
      tool: 'higgsfield · generate_video',
      args: '{ prompt: "' + x.prompt.slice(0, 64) + '…", aspect: "' + ar + '", seconds: ' + x.d + ' }'
    }))
    .concat([
      { tool: 'elevenlabs · text_to_speech', args: '{ voice: "' + VOICE[v] + '", chars: ' + vo.length + ' }' },
      { tool: 'claude · edit plan', args: '{ cuts: ' + scenes.length + ', captions: on, music: "soft, licensed" }' }
    ]);
  return { scenes, vo, calls, total: t };
}

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { id: 'everlove', f: 0, a: 0, v: 0, made: false, cfg: false, vid: 'checking' };
  }
  renderVals() {
    const s = this.state,
      pl = plan(s.id, s.f, s.a, s.v);
    const chip = (list, k, lab) =>
      list.map((x, i) => ({
        t: Array.isArray(x) ? x[0] : lab ? lab(x) : x,
        cls: s[k] === i ? 'on' : '',
        go: () => this.setState({ [k]: i, made: false })
      }));
    return {
      vidOn: this.state.vid === 'ok',
      vidOff: this.state.vid !== 'ok',
      vidCls: this.state.vid === 'ok' ? 'ai-vid' : 'ai-vid off',
      vidOk: () => this.setState({ vid: 'ok' }),
      vidErr: () => this.setState({ vid: 'missing' }),
      prods: Object.keys(P).map(id => ({
        t: P[id].name,
        cls: s.id === id ? 'on' : '',
        go: () => this.setState({ id, made: false })
      })),
      fmts: chip(FMT, 'f'),
      angs: chip(ANG, 'a'),
      voices: chip(VOICE, 'v'),
      make: () => this.setState({ made: true }),
      made: s.made,
      notMade: !s.made,
      scenes: pl.scenes.map(x => Object.assign({}, x, { w: String((x.d / pl.total) * 100), dTxt: x.d + ' s' })),
      vo: pl.vo,
      voChars: String(pl.vo.length),
      total: pl.total + ' s',
      calls: pl.calls.map((c, i) => ({ n: String(i + 1).padStart(2, '0'), tool: c.tool, args: c.args })),
      cfgOn: s.cfg,
      toggleCfg: () => this.setState({ cfg: !s.cfg }),
      cfgTxt: s.cfg ? 'Hide setup' : 'Show setup',
      queue: [
        ['Everlove · Benefit first · 9:16', 'Published', 'ok', 'Dec 2'],
        ['Foundation Stick · Shade demo · 9:16', 'Ready to review', 'li', 'Dec 3'],
        ['Daily Routine Trio · Gift it · 1:1', 'Rendering 3 of 5 shots', 'wa', 'Today'],
        ['BrowGenius · Before and after · 9:16', 'Script approved', 'mu', 'Today']
      ].map(q => ({ t: q[0], st: q[1], cls: 'ai-q ' + q[2], when: q[3] }))
    };
  }
}
export default define('OpsStudio', tpl, Component, {});
