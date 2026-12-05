/* Imported from the design canvas artboard Game-Match.dc.html. */
/* eslint-disable */
import { DCLogic, define } from '../runtime/dc';
import tpl from './Game-Match.html?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    const B = '';
    this.K = {
      ev: ['Everlove', B + 'assets/img/everlove_0_front.webp', 'Free Everlove with your next order'],
      sd: ['Shine & Define', B + 'assets/img/shine-define_0_front.webp', 'Free Shine & Define stick'],
      bg: ['BrowGenius', B + 'assets/img/browgenius_2_front.webp', 'Free BrowGenius pencil']
    };
    this.state = { phase: 'intro', deck: this.deal(), up: [], flips: 0, time: 60, winKey: '' };
  }
  deal() {
    const d = ['ev', 'ev', 'ev', 'sd', 'sd', 'sd', 'bg', 'bg'];
    for (let i = d.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = d[i];
      d[i] = d[j];
      d[j] = t;
    }
    return d;
  }
  componentWillUnmount() {
    clearInterval(this.tm);
    clearTimeout(this.wt);
  }
  start() {
    clearInterval(this.tm);
    this.setState({ phase: 'play', deck: this.deal(), up: [], flips: 0, time: 60, winKey: '' });
    this.tm = setInterval(
      () =>
        this.setState(s => {
          if (s.phase !== 'play') return null;
          const t = s.time - 1;
          if (t <= 0) {
            clearInterval(this.tm);
            return { time: 0, phase: 'timeup' };
          }
          return { time: t };
        }),
      1000
    );
  }
  flip(i) {
    const s = this.state;
    if (s.phase !== 'play' || s.up.indexOf(i) > -1) return;
    const up = s.up.concat([i]);
    const key = s.deck[i];
    const n = up.filter(j => s.deck[j] === key).length;
    this.setState({ up, flips: s.flips + 1 });
    if (n >= 3) {
      clearInterval(this.tm);
      try {
        localStorage.setItem(
          'fl3_best_match',
          String(Math.max(+(localStorage.getItem('fl3_best_match') || 0), this.state.time))
        );
      } catch (e) {}
      this.setState({ phase: 'reveal', winKey: key });
      this.wt = setTimeout(() => this.setState({ phase: 'won', up: [0, 1, 2, 3, 4, 5, 6, 7] }), 1300);
    }
  }
  renderVals() {
    const s = this.state;
    const cards = s.deck.map((k, i) => {
      const on = s.up.indexOf(i) > -1;
      const win = s.winKey === k && on;
      return {
        cls: 'fcard' + (on ? ' up' : '') + (win ? ' win' : ''),
        img: this.K[k][1],
        name: this.K[k][0],
        label: on ? this.K[k][0] : 'Face-down card ' + (i + 1),
        flip: () => this.flip(i)
      };
    });
    const pk = this.K[s.winKey || 'ev'];
    return {
      cards,
      flips: s.flips,
      secs: s.time,
      timeTxt: s.time + ' seconds left',
      ringOff: Math.round(176 * (1 - s.time / 60)),
      intro: s.phase === 'intro',
      won: s.phase === 'won',
      timeUp: s.phase === 'timeup',
      prizeImg: pk[1],
      prizeName: pk[2],
      start: () => this.start()
    };
  }
}

export default define('Game-Match', tpl, Component, {});
