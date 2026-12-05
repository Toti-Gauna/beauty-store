/* Imported from the design canvas artboard Game-LashLift.dc.html. */
/* eslint-disable */
import { DCLogic, define } from '../runtime/dc';
import tpl from './Game-LashLift.html?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    let best = 0;
    try {
      best = +(localStorage.getItem('fl3_best_lift') || 0);
    } catch (e) {}
    this.state = { phase: 'intro', last: 0, best, tries: 0, rating: '—' };
    this.setCv = el => {
      this.cv = el;
    };
    this.pts = [];
    this.grow = [];
    this.target = [];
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
    };
    this.size();
    window.addEventListener('resize', this.size);
    this.grow = new Array(44).fill(0.2);
    this.target = new Array(44).fill(0.2);
    const loop = t => {
      this.raf = requestAnimationFrame(loop);
      this.draw(t / 1000);
    };
    this.raf = requestAnimationFrame(loop);
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.size);
  }
  geo() {
    const w = this.w,
      h = this.h,
      cx = w / 2,
      cy = h * 0.6,
      ew = Math.min(w * 0.34, 480);
    return { cx, cy, ew };
  }
  lid(u) {
    const { cx, cy, ew } = this.geo();
    const ax = cx - ew,
      bx = cx + ew,
      X = (1 - u) * (1 - u) * ax + 2 * (1 - u) * u * cx + u * u * bx,
      Y = (1 - u) * (1 - u) * cy + 2 * (1 - u) * u * (cy - ew * 0.55) + u * u * (cy - ew * 0.04);
    return [X, Y];
  }
  guideY(x) {
    const { cx, ew } = this.geo();
    const u = Math.max(0, Math.min(1, (x - (cx - ew)) / (2 * ew)));
    return this.lid(u)[1] - ew * 0.16;
  }
  draw(t) {
    const c = this.cv;
    if (!c || !this.w) return;
    const x = c.getContext('2d');
    x.setTransform(this.d, 0, 0, this.d, 0, 0);
    x.clearRect(0, 0, this.w, this.h);
    const { cx, cy, ew } = this.geo();
    const sp = x.createRadialGradient(cx, cy - ew * 0.1, 0, cx, cy - ew * 0.1, ew * 1.5);
    sp.addColorStop(0, 'rgba(246,238,247,.95)');
    sp.addColorStop(0.55, 'rgba(230,217,247,.55)');
    sp.addColorStop(1, 'rgba(230,217,247,0)');
    x.fillStyle = sp;
    x.beginPath();
    x.ellipse(cx, cy - ew * 0.1, ew * 1.5, ew * 0.95, 0, 0, 6.283);
    x.fill();
    x.save();
    x.beginPath();
    for (let i = 0; i <= 40; i++) {
      const p = this.lid(i / 40);
      i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]);
    }
    x.quadraticCurveTo(cx, cy + ew * 0.5, cx - ew, cy);
    x.closePath();
    x.fillStyle = '#fbf6f2';
    x.fill();
    x.clip();
    const ix = cx + ew * 0.04,
      iy = cy - ew * 0.13,
      ir = ew * 0.2;
    const ig = x.createRadialGradient(ix, iy, 0, ix, iy, ir);
    ig.addColorStop(0, '#120a14');
    ig.addColorStop(0.4, '#5b2a5e');
    ig.addColorStop(0.85, '#b88aa7');
    ig.addColorStop(1, '#3b1f3a');
    x.fillStyle = ig;
    x.beginPath();
    x.arc(ix, iy, ir, 0, 6.283);
    x.fill();
    x.fillStyle = '#0c060d';
    x.beginPath();
    x.arc(ix, iy, ir * 0.4, 0, 6.283);
    x.fill();
    x.fillStyle = '#fff';
    x.beginPath();
    x.arc(ix + ir * 0.35, iy - ir * 0.35, ir * 0.14, 0, 6.283);
    x.fill();
    x.restore();
    x.strokeStyle = '#241726';
    x.lineWidth = 3;
    x.beginPath();
    for (let i = 0; i <= 40; i++) {
      const p = this.lid(i / 40);
      i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]);
    }
    x.stroke();
    if (this.state.phase === 'play' && !this.drawing) {
      x.setLineDash([2, 10]);
      x.lineCap = 'round';
      x.strokeStyle = 'rgba(232,211,160,' + (0.5 + 0.4 * Math.sin(t * 3)) + ')';
      x.lineWidth = 4;
      x.beginPath();
      for (let i = 0; i <= 50; i++) {
        const px = cx - ew + (2 * ew * i) / 50,
          py = this.guideY(px);
        i ? x.lineTo(px, py) : x.moveTo(px, py);
      }
      x.stroke();
      x.setLineDash([]);
      const s0 = [cx - ew, this.guideY(cx - ew)];
      x.fillStyle = '#c9a7ff';
      x.beginPath();
      x.arc(s0[0], s0[1], 8 + 3 * Math.sin(t * 4), 0, 6.283);
      x.fill();
    }
    const N = this.grow.length;
    for (let i = 0; i < N; i++) {
      this.grow[i] += (this.target[i] - this.grow[i]) * 0.08;
      const u = 0.05 + (0.9 * i) / (N - 1),
        p = this.lid(u),
        q = this.lid(u + 0.01);
      const dx = q[0] - p[0],
        dy = q[1] - p[1],
        nl = Math.hypot(dx, dy) || 1,
        nx = dy / nl,
        ny = -dx / nl;
      const len = ew * (0.06 + 0.22 * this.grow[i]) * (0.7 + 0.3 * Math.sin(Math.PI * u));
      const curl = (u - 0.45) * ew * 0.14 * this.grow[i];
      x.strokeStyle = '#18141a';
      x.lineWidth = 1.4 + this.grow[i] * 1.8;
      x.lineCap = 'round';
      x.beginPath();
      x.moveTo(p[0], p[1]);
      x.quadraticCurveTo(
        p[0] + nx * len * 0.55,
        p[1] + ny * len * 0.55,
        p[0] + nx * len + curl,
        p[1] + ny * len - ew * 0.02
      );
      x.stroke();
    }
    if (this.pts.length > 1) {
      x.strokeStyle = 'rgba(232,211,160,.85)';
      x.shadowColor = '#c9a7ff';
      x.shadowBlur = 14;
      x.lineWidth = 5;
      x.lineCap = 'round';
      x.beginPath();
      this.pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])));
      x.stroke();
      x.shadowBlur = 0;
    }
  }
  score() {
    const P = this.pts;
    if (P.length < 6) return null;
    const { cx, ew } = this.geo();
    const N = this.grow.length;
    let acc = 0;
    const tg = [];
    for (let i = 0; i < N; i++) {
      const u = 0.05 + (0.9 * i) / (N - 1);
      const lx = this.lid(u)[0];
      let best = null;
      for (const p of P) if (!best || Math.abs(p[0] - lx) < Math.abs(best[0] - lx)) best = p;
      const dxm = Math.abs(best[0] - lx);
      const dev = Math.abs(best[1] - this.guideY(lx));
      const a = dxm > 30 ? 0 : Math.max(0, 1 - dev / (ew * 0.2));
      tg.push(0.2 + 0.8 * a);
      acc += a;
    }
    let jit = 0;
    for (let i = 2; i < P.length; i++) {
      const ax = P[i][0] - 2 * P[i - 1][0] + P[i - 2][0],
        ay = P[i][1] - 2 * P[i - 1][1] + P[i - 2][1];
      jit += Math.hypot(ax, ay);
    }
    jit /= P.length;
    const cover = Math.min(1, (P[P.length - 1][0] - P[0][0]) / (2 * ew));
    const sc = Math.max(0, Math.round((acc / N) * 100 * Math.max(0, cover) - Math.min(20, jit * 1.5)));
    this.target = tg;
    return sc;
  }
  renderVals() {
    const s = this.state;
    const rate = v => (v >= 90 ? 'Flawless lift' : v >= 75 ? 'Beautiful' : v >= 55 ? 'Nice sweep' : 'Go slower');
    return {
      setCv: this.setCv,
      last: s.last,
      best: s.best,
      tries: s.tries,
      rating: s.rating,
      intro: s.phase === 'intro',
      ended: s.phase === 'end',
      pts: Math.round(s.best / 4),
      endTxt: rate(s.best) + '.',
      start: () => {
        this.target = new Array(44).fill(0.2);
        this.pts = [];
        this.setState({ phase: 'play', tries: 0, last: 0, rating: '—' });
      },
      down: e => {
        if (s.phase !== 'play') return;
        this.drawing = true;
        this.pts = [];
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch (x) {}
        const r = e.currentTarget.getBoundingClientRect();
        this.pts.push([e.clientX - r.left, e.clientY - r.top]);
      },
      move: e => {
        if (!this.drawing) return;
        const r = e.currentTarget.getBoundingClientRect();
        this.pts.push([e.clientX - r.left, e.clientY - r.top]);
      },
      up: () => {
        if (!this.drawing) return;
        this.drawing = false;
        const sc = this.score();
        if (sc == null) return;
        const tries = s.tries + 1,
          best = Math.max(s.best, sc);
        try {
          localStorage.setItem('fl3_best_lift', String(best));
        } catch (x) {}
        this.setState({ last: sc, best, tries, rating: rate(sc) });
        if (tries >= 3) setTimeout(() => this.setState({ phase: 'end' }), 1200);
        setTimeout(() => {
          this.pts = [];
        }, 900);
      }
    };
  }
}

export default define('Game-LashLift', tpl, Component, {});
