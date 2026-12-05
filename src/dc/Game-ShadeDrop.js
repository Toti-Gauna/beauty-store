/* Imported from the design canvas artboard Game-ShadeDrop.dc.html. */
/* eslint-disable */
import { DCLogic, define } from '../runtime/dc';
import tpl from './Game-ShadeDrop.html?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.F = [
      ['Fair / Light', '#ecd0bd'],
      ['Natural / Medium', '#d2a184'],
      ['Bronze / Caramel', '#9a6646']
    ];
    let best = 0;
    try {
      best = +(localStorage.getItem('fl3_best_drop') || 0);
    } catch (e) {}
    this.state = { best, phase: 'intro', fam: 1, score: 0, streak: 0, caught: 0, time: 45, pops: [] };
    this.setCv = el => {
      this.cv = el;
    };
    this.drops = [];
    this.splash = [];
    this.cup = { x: 0, tx: 0 };
  }
  componentDidMount() {
    this.size = () => {
      const c = this.cv;
      if (!c) return;
      const r = c.getBoundingClientRect(),
        d = Math.min(2, window.devicePixelRatio || 1);
      c.width = r.width * d;
      c.height = r.height * d;
      this.w = r.width;
      this.h = r.height;
      this.d = d;
      if (!this.cup.x) this.cup.x = this.cup.tx = r.width / 2;
    };
    this.size();
    window.addEventListener('resize', this.size);
    let last = performance.now();
    const loop = t => {
      this.raf = requestAnimationFrame(loop);
      const dt = Math.min(0.033, (t - last) / 1000);
      last = t;
      this.step(dt);
      this.draw(t / 1000);
    };
    this.raf = requestAnimationFrame(loop);
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.size);
    clearInterval(this.tm);
  }
  begin(f) {
    this.drops = [];
    this.spawnT = 0.5;
    this.setState({ phase: 'play', fam: f, score: 0, streak: 0, caught: 0, time: 45, pops: [] });
    clearInterval(this.tm);
    this.tm = setInterval(
      () =>
        this.setState(s => {
          if (s.phase !== 'play') return null;
          const t = s.time - 1;
          if (t <= 0) {
            clearInterval(this.tm);
            const best = Math.max(s.best, s.score);
            try {
              localStorage.setItem('fl3_best_drop', String(best));
            } catch (e) {}
            return { time: 0, phase: 'end', best };
          }
          return { time: t };
        }),
      1000
    );
  }
  step(dt) {
    if (!this.w) return;
    this.cup.x += (this.cup.tx - this.cup.x) * 0.18;
    if (this.state.phase === 'play') {
      this.spawnT -= dt;
      if (this.spawnT <= 0) {
        const k = Math.random() < 0.45 ? this.state.fam : Math.floor(Math.random() * 3);
        this.drops.push({
          x: this.w * (0.1 + Math.random() * 0.8),
          y: 120,
          v: this.h * (0.32 + Math.random() * 0.25 + (45 - this.state.time) / 200),
          k,
          ph: Math.random() * 6
        });
        this.spawnT = 0.45 + Math.random() * 0.45;
      }
    }
    const cy = this.h - 120;
    for (const d of this.drops) {
      d.y += d.v * dt;
      d.x += Math.sin(d.y / 60 + d.ph) * 0.6;
      if (!d.done && d.y > cy - 24 && d.y < cy + 10 && Math.abs(d.x - this.cup.x) < 70) {
        d.done = true;
        this.catch(d);
      }
    }
    this.drops = this.drops.filter(d => !d.done && d.y < this.h + 40);
    for (const p of this.splash) {
      p.vy += 500 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt * 1.6;
    }
    this.splash = this.splash.filter(p => p.life > 0);
  }
  catch(d) {
    if (this.state.phase !== 'play') return;
    const ok = d.k === this.state.fam;
    const col = this.F[d.k][1];
    for (let i = 0; i < 16; i++)
      this.splash.push({ x: d.x, y: d.y, vx: (Math.random() - 0.5) * 300, vy: -Math.random() * 300, c: col, life: 1 });
    if (ok) {
      const streak = this.state.streak + 1,
        pts = streak >= 5 ? 20 : 10;
      this.setState(s => ({ score: s.score + pts, streak, caught: s.caught + 1 }));
      this.pop(d.x, d.y - 30, '+' + pts);
    } else {
      this.setState(s => ({ score: Math.max(0, s.score - 5), streak: 0 }));
      this.pop(d.x, d.y - 30, 'Not your shade');
    }
  }
  pop(x, y, t) {
    const k = Date.now() + Math.random();
    this.setState(s => ({ pops: s.pops.slice(-5).concat([{ k, x: Math.round(x), y: Math.round(y), t }]) }));
    setTimeout(() => this.setState(s => ({ pops: s.pops.filter(p => p.k !== k) })), 1000);
  }
  draw(t) {
    const c = this.cv;
    if (!c || !this.w) return;
    const x = c.getContext('2d');
    x.setTransform(this.d, 0, 0, this.d, 0, 0);
    x.clearRect(0, 0, this.w, this.h);
    for (const d of this.drops) {
      const col = this.F[d.k][1];
      const g = x.createLinearGradient(d.x, d.y - 26, d.x, d.y + 18);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.35, col);
      g.addColorStop(1, col);
      x.fillStyle = g;
      x.shadowColor = col;
      x.shadowBlur = 16;
      x.beginPath();
      x.moveTo(d.x, d.y - 28);
      x.bezierCurveTo(d.x + 18, d.y - 4, d.x + 18, d.y + 18, d.x, d.y + 18);
      x.bezierCurveTo(d.x - 18, d.y + 18, d.x - 18, d.y - 4, d.x, d.y - 28);
      x.fill();
      x.shadowBlur = 0;
      x.fillStyle = 'rgba(255,255,255,.6)';
      x.beginPath();
      x.ellipse(d.x - 6, d.y + 2, 3, 6, -0.3, 0, 6.283);
      x.fill();
    }
    for (const p of this.splash) {
      x.globalAlpha = Math.max(0, p.life);
      x.fillStyle = p.c;
      x.beginPath();
      x.arc(p.x, p.y, 3, 0, 6.283);
      x.fill();
    }
    x.globalAlpha = 1;
    const cy = this.h - 120,
      cx = this.cup.x,
      col = this.F[this.state.fam][1];
    const pg = x.createLinearGradient(cx - 80, 0, cx + 80, 0);
    pg.addColorStop(0, '#5f5a66');
    pg.addColorStop(0.3, '#e9e6ee');
    pg.addColorStop(0.5, '#ffffff');
    pg.addColorStop(0.7, '#b9b4c2');
    pg.addColorStop(1, '#5f5a66');
    x.fillStyle = pg;
    x.beginPath();
    x.ellipse(cx, cy + 6, 82, 22, 0, 0, 6.283);
    x.fill();
    x.fillStyle = col;
    x.beginPath();
    x.ellipse(cx, cy, 70, 16, 0, 0, 6.283);
    x.fill();
    x.fillStyle = 'rgba(255,255,255,.35)';
    x.beginPath();
    x.ellipse(cx - 20, cy - 4, 26, 5, 0, 0, 6.283);
    x.fill();
    x.font = '500 12px "DM Mono", monospace';
    x.textAlign = 'center';
    x.fillStyle = '#c9a7ff';
    x.fillText(this.F[this.state.fam][0].toUpperCase(), cx, cy + 50);
  }
  renderVals() {
    const s = this.state;
    return {
      setCv: this.setCv,
      score: s.score,
      streak: s.streak,
      secs: s.time,
      timeTxt: s.time + ' seconds left',
      ringOff: Math.round(176 * (1 - s.time / 45)),
      pops: s.pops,
      intro: s.phase === 'intro',
      ended: s.phase === 'end',
      famName: this.F[s.fam][0],
      caught: s.caught,
      best: s.best,
      fams: this.F.map((f, i) => ({ name: f[0], hex: f[1], pick: () => this.begin(i) })),
      again: () => this.setState({ phase: 'intro' }),
      move: e => {
        const r = e.currentTarget.getBoundingClientRect();
        this.cup.tx = e.clientX - r.left;
      }
    };
  }
}

export default define('Game-ShadeDrop', tpl, Component, {});
