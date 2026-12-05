/* Ops panel · Drops & gifts: plan limited drops, watch demand before launch, and run the gift season.
   Waitlist count is live from this device; units, schedule and gift numbers are concept or demo data. */
import { DCLogic, define } from '../runtime/dc';
import tpl from './OpsDrops.html?raw';

const DROP = new Date('2026-12-15T15:00:00Z').getTime();
const DROPS = [
  {
    id: 'glow-box',
    k: 'Drop 01',
    name: 'Holiday Glow Box',
    price: 79,
    units: 300,
    img: 'assets/img/everlove_0_front.webp',
    when: 'Tue 15 Dec · 12:00 ART'
  },
  {
    id: 'royal-blue',
    k: 'Drop 02',
    name: 'Everlove · Royal Blue edition',
    price: 29,
    units: 150,
    img: 'assets/img/everlove_2_alt.webp',
    when: 'Tue 15 Dec · 12:00 ART'
  },
  {
    id: 'autumn-sleeve',
    k: 'Drop 03',
    name: 'Autumn Edit · holiday sleeve',
    price: 78,
    units: 200,
    img: 'assets/img/autumn-edit_0_front.webp',
    when: 'Fri 18 Dec · 12:00 ART'
  }
];
const STEPS = [
  ['Brief', 'Products, story and price agreed'],
  ['Waitlist', '"Notify me" opens on the store'],
  ['Email', 'Launch email to the waitlist first'],
  ['Live', 'Units go on sale, counter visible'],
  ['Sold out', 'Page switches to "next drop"']
];

class Component extends DCLogic {
  constructor(p) {
    super(p);
    this.state = { now: Date.now(), mail: true, early: true, cap: 2 };
  }
  componentDidMount() {
    this.t = setInterval(() => this.setState({ now: Date.now() }), 1000);
  }
  componentWillUnmount() {
    clearInterval(this.t);
  }
  renderVals() {
    const s = this.state;
    let wl = [];
    try {
      wl = JSON.parse(localStorage.getItem('fl3_waitlist') || '[]');
    } catch (e) {}
    const left = Math.max(0, DROP - s.now),
      p2 = n => String(n).padStart(2, '0');
    const cd = [
      [Math.floor(left / 864e5), 'days'],
      [Math.floor(left / 36e5) % 24, 'hrs'],
      [Math.floor(left / 6e4) % 60, 'min'],
      [Math.floor(left / 1e3) % 60, 'sec']
    ].map(x => ({ v: p2(x[0]), l: x[1] }));
    const total = DROPS.reduce((a, d) => a + d.units * d.price, 0);
    return {
      cd,
      wlN: String(wl.length),
      wlTxt: wl.length === 1 ? 'list joined on this device' : 'lists joined on this device',
      potential: '$' + total.toLocaleString('en-US'),
      unitsAll: String(DROPS.reduce((a, d) => a + d.units, 0)),
      drops: DROPS.map(d => {
        const on = wl.indexOf(d.id) >= 0;
        return {
          k: d.k,
          name: d.name,
          img: d.img,
          when: d.when,
          units: d.units + ' units',
          price: '$' + d.price,
          rev: '$' + (d.units * d.price).toLocaleString('en-US') + ' if sold out',
          wl: on ? 'On your waitlist' : 'Not joined here yet',
          wlCls: 'ai-badge ' + (on ? 'live' : 'demo')
        };
      }),
      steps: STEPS.map((x, i) => ({
        n: '0' + (i + 1),
        t: x[0],
        d: x[1],
        cls: 'ai-dstep' + (i < 2 ? ' done' : i === 2 ? ' now' : '')
      })),
      rules: [
        {
          t: 'Email the waitlist 30 minutes early',
          on: s.mail,
          cls: 'ai-tg' + (s.mail ? ' on' : ''),
          flip: () => this.setState({ mail: !s.mail })
        },
        {
          t: 'Club members get early access',
          on: s.early,
          cls: 'ai-tg' + (s.early ? ' on' : ''),
          flip: () => this.setState({ early: !s.early })
        }
      ],
      capTxt: s.cap + ' per order',
      capDn: () => this.setState({ cap: Math.max(1, s.cap - 1) }),
      capUp: () => this.setState({ cap: Math.min(5, s.cap + 1) }),
      gifts: [
        { v: '≥ 20%', l: 'Orders with the gift box', s: 'Target' },
        { v: '+$10', l: 'Average order on gift orders', s: 'Target' },
        { v: '1 in 5', l: 'Gift finder visits that add to bag', s: 'Target' },
        { v: '$50', l: 'Gift card value we expect most', s: 'Target' }
      ]
    };
  }
}
define('OpsDrops', tpl, Component, {});
export default Component;
