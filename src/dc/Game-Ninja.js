/* Imported from the design canvas artboard Game-Ninja.dc.html. */
/* eslint-disable */
import { DCLogic, define } from '../runtime/dc';
import tpl from './Game-Ninja.html?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    let best = 0;
    try {
      best = +(localStorage.getItem('fl3_best_ninja') || 0);
    } catch (e) {}
    this.state = {
      phase: 'intro',
      score: 0,
      lives: 3,
      time: 45,
      best,
      pops: [],
      flash: 0,
      flashBg: '',
      combo: 0,
      bestCombo: 0
    };
    this.setCv = el => {
      this.cv = el;
    };
    this.items = [];
    this.bits = [];
    this.halves = [];
    this.trail = [];
    this.down = false;
    const B = '';
    this.srcs = [
      B + 'assets/img/everlove_0_front.webp',
      B + 'assets/img/shine-define_0_front.webp',
      B + 'assets/img/ironboost_0_front.webp',
      B + 'assets/img/browgenius_2_front.webp',
      B + 'assets/img/foundation-stick_1_front.webp'
    ];
    this.imgs = [];
  }
  componentDidMount() {
    this.imgs = this.srcs.map(s => {
      const i = new Image();
      i.src = s;
      return i;
    });
    this.size = () => {
      const c = this.cv;
      if (!c) return;
      const r = c.getBoundingClientRect(),
        d = Math.min(2, window.devicePixelRatio || 1);
      c.width = Math.max(2, r.width * d);
      c.height = Math.max(2, r.height * d);
      this.w = r.width;
      this.h = r.height;
      this.d = d;
    };
    this.size();
    window.addEventListener('resize', this.size);
    let last = performance.now();
    const loop = t => {
      this.raf = requestAnimationFrame(loop);
      const dt = Math.min(0.033, (t - last) / 1000);
      last = t;
      this.step(dt, t / 1000);
      this.draw(t / 1000);
    };
    this.raf = requestAnimationFrame(loop);
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.size);
    clearInterval(this.tick);
  }
  start() {
    this.items = [];
    this.bits = [];
    this.halves = [];
    this.spawnT = 0.3;
    this.elapsed = 0;
    this.stroke = 0;
    this.setState({ phase: 'play', score: 0, lives: 3, time: 45, pops: [], combo: 0, bestCombo: 0 });
    clearInterval(this.tick);
    this.tick = setInterval(() => {
      if (this.state.phase !== 'play') return;
      const t = Math.max(0, this.state.time - 0.25);
      this.setState({ time: t });
      if (t <= 0) this.end();
    }, 250);
  }
  end() {
    clearInterval(this.tick);
    const s = this.state;
    const best = Math.max(s.best, s.score);
    try {
      localStorage.setItem('fl3_best_ninja', String(best));
    } catch (e) {}
    this.setState({ phase: 'end', best });
  }
  spawn() {
    const w = this.w,
      h = this.h,
      n = 1 + (Math.random() < 0.45 ? 1 : 0) + (Math.random() < 0.18 ? 1 : 0);
    const clumpP = 0.1 + Math.min(0.12, this.elapsed / 300);
    for (let i = 0; i < n; i++) {
      const r = Math.random();
      let type = r < clumpP ? 'clump' : r < 0.38 ? 'pearl' : r < 0.56 ? 'flower' : r < 0.74 ? 'drop' : 'product';
      const x = w * (0.15 + Math.random() * 0.7);
      this.items.push({
        type,
        x,
        y: h + 40,
        vx: (w / 2 - x) * (0.25 + Math.random() * 0.35),
        vy: -(h * (1.15 + Math.random() * 0.3)),
        r: type === 'product' ? 34 : type === 'flower' ? 30 : 26,
        rot: Math.random() * 6,
        vr: (Math.random() - 0.5) * 3,
        img: this.imgs[Math.floor(Math.random() * this.imgs.length)],
        hue: Math.random()
      });
    }
  }
  step(dt) {
    if (!this.w) return;
    const g = this.h * 1.45;
    if (this.state.phase === 'play') {
      this.elapsed += dt;
      this.spawnT -= dt;
      if (this.spawnT <= 0) {
        this.spawn();
        this.spawnT = Math.max(0.42, 0.95 - this.elapsed / 70) * (0.7 + Math.random() * 0.6);
      }
    }
    for (const it of this.items) {
      it.vy += g * dt;
      it.x += it.vx * dt;
      it.y += it.vy * dt;
      it.rot += it.vr * dt;
    }
    this.items = this.items.filter(it => it.y < this.h + 80 && !it.dead);
    for (const hf of this.halves) {
      hf.vy += g * dt;
      hf.x += hf.vx * dt;
      hf.y += hf.vy * dt;
      hf.rot += hf.vr * dt;
      hf.life -= dt;
    }
    this.halves = this.halves.filter(h => h.life > 0 && h.y < this.h + 100);
    for (const b of this.bits) {
      b.vy += g * 0.4 * dt;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      b.life -= dt;
    }
    this.bits = this.bits.filter(b => b.life > 0);
    const now = performance.now();
    this.trail = this.trail.filter(p => now - p.t < 140);
    if (this.stroke > 0 && now - this.lastHit > 260 && !this.down) this.finishStroke();
  }
  drawItem(x, it) {
    if (it.type === 'pearl') {
      const g = x.createRadialGradient(-8, -10, 2, 0, 0, it.r);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.45, it.hue > 0.5 ? '#e6d9f7' : '#f6e3ea');
      g.addColorStop(1, it.hue > 0.5 ? '#b99be0' : '#d99aad');
      x.fillStyle = g;
      x.beginPath();
      x.arc(0, 0, it.r, 0, 6.283);
      x.fill();
      x.fillStyle = 'rgba(255,255,255,.8)';
      x.beginPath();
      x.arc(-9, -10, 6, 0, 6.283);
      x.fill();
    } else if (it.type === 'flower') {
      for (let i = 0; i < 5; i++) {
        x.save();
        x.rotate(i * 1.2566);
        const g = x.createLinearGradient(0, 0, 0, -it.r);
        g.addColorStop(0, '#f6e3ea');
        g.addColorStop(1, '#e7b7c4');
        x.fillStyle = g;
        x.beginPath();
        x.ellipse(0, -it.r * 0.5, it.r * 0.32, it.r * 0.55, 0, 0, 6.283);
        x.fill();
        x.restore();
      }
      x.fillStyle = '#c9a7ff';
      x.beginPath();
      x.arc(0, 0, it.r * 0.22, 0, 6.283);
      x.fill();
    } else if (it.type === 'drop') {
      const g = x.createLinearGradient(0, -it.r, 0, it.r);
      g.addColorStop(0, '#e6d9f7');
      g.addColorStop(1, '#9f7cc4');
      x.fillStyle = g;
      x.beginPath();
      x.moveTo(0, -it.r * 1.2);
      x.bezierCurveTo(it.r * 0.9, -it.r * 0.1, it.r * 0.9, it.r, 0, it.r);
      x.bezierCurveTo(-it.r * 0.9, it.r, -it.r * 0.9, -it.r * 0.1, 0, -it.r * 1.2);
      x.fill();
      x.fillStyle = 'rgba(255,255,255,.7)';
      x.beginPath();
      x.ellipse(-6, 2, 4, 8, -0.3, 0, 6.283);
      x.fill();
    } else if (it.type === 'product') {
      const im = it.img;
      if (im && im.complete && im.naturalWidth) {
        const hh = 96,
          ww = (hh * im.naturalWidth) / im.naturalHeight;
        x.drawImage(im, -ww / 2, -hh / 2, ww, hh);
      } else {
        x.fillStyle = '#cdb4ee';
        x.fillRect(-14, -40, 28, 80);
      }
    } else {
      x.fillStyle = '#1a1218';
      x.beginPath();
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * 6.283,
          rr = it.r * (i % 2 ? 0.62 : 1.05);
        i ? x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : x.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
      }
      x.closePath();
      x.fill();
      x.strokeStyle = 'rgba(231,183,196,.55)';
      x.lineWidth = 2;
      x.stroke();
      x.strokeStyle = '#e7b7c4';
      x.lineWidth = 3;
      x.beginPath();
      x.moveTo(-7, -7);
      x.lineTo(7, 7);
      x.moveTo(7, -7);
      x.lineTo(-7, 7);
      x.stroke();
    }
  }
  draw(t) {
    const c = this.cv;
    if (!c || !this.w) return;
    const x = c.getContext('2d');
    x.setTransform(this.d, 0, 0, this.d, 0, 0);
    x.clearRect(0, 0, this.w, this.h);
    for (let i = 0; i < 40; i++) {
      const px = ((i * 97.3) % 1) * this.w,
        py = (i * 53.7 + t * 6 * (1 + (i % 3))) % this.h;
      x.fillStyle = 'rgba(232,211,160,' + (0.08 + 0.12 * Math.abs(Math.sin(t + i))) + ')';
      x.beginPath();
      x.arc((i * 131.7) % this.w, this.h - py, 1.2, 0, 6.283);
      x.fill();
    }
    for (const it of this.items) {
      x.save();
      x.translate(it.x, it.y);
      x.rotate(it.rot);
      x.shadowColor = it.type === 'clump' ? 'rgba(231,183,196,.4)' : 'rgba(205,180,238,.5)';
      x.shadowBlur = 18;
      this.drawItem(x, it);
      x.restore();
    }
    for (const hf of this.halves) {
      x.save();
      x.globalAlpha = Math.max(0, Math.min(1, hf.life * 1.5));
      x.translate(hf.x, hf.y);
      x.rotate(hf.cut);
      x.beginPath();
      x.rect(-120, hf.side > 0 ? 0 : -120, 240, 120);
      x.clip();
      x.rotate(hf.rot - hf.cut);
      this.drawItem(x, hf.it);
      x.restore();
    }
    for (const b of this.bits) {
      x.globalAlpha = Math.max(0, b.life * 1.4);
      x.fillStyle = b.c;
      x.beginPath();
      x.arc(b.x, b.y, b.r, 0, 6.283);
      x.fill();
    }
    x.globalAlpha = 1;
    if (this.trail.length > 1) {
      const now = performance.now();
      x.lineCap = 'round';
      x.lineJoin = 'round';
      for (let i = 1; i < this.trail.length; i++) {
        const a = this.trail[i - 1],
          b = this.trail[i],
          k = 1 - (now - b.t) / 140;
        x.strokeStyle = 'rgba(232,211,160,' + 0.9 * k + ')';
        x.shadowColor = '#c9a7ff';
        x.shadowBlur = 16;
        x.lineWidth = 2 + 10 * k * (i / this.trail.length);
        x.beginPath();
        x.moveTo(a.x, a.y);
        x.lineTo(b.x, b.y);
        x.stroke();
      }
      x.shadowBlur = 0;
    }
  }
  hit(a, b) {
    for (const it of this.items) {
      if (it.dead) continue;
      const dx = b.x - a.x,
        dy = b.y - a.y,
        l2 = dx * dx + dy * dy || 1;
      let t = ((it.x - a.x) * dx + (it.y - a.y) * dy) / l2;
      t = Math.max(0, Math.min(1, t));
      const px = a.x + dx * t,
        py = a.y + dy * t;
      if (Math.hypot(it.x - px, it.y - py) < it.r + 6) this.slice(it, Math.atan2(dy, dx));
    }
  }
  slice(it, ang) {
    it.dead = true;
    const nx = -Math.sin(ang),
      ny = Math.cos(ang);
    [1, -1].forEach(sd =>
      this.halves.push({
        it,
        x: it.x,
        y: it.y,
        vx: it.vx * 0.4 + nx * 160 * sd,
        vy: it.vy * 0.4 + ny * 160 * sd - 60,
        rot: it.rot,
        vr: sd * 4,
        cut: ang,
        side: sd,
        life: 1.1
      })
    );
    const cols = it.type === 'clump' ? ['#3a2a30', '#e7b7c4'] : ['#c9a7ff', '#cdb4ee', '#e7b7c4', '#ffffff'];
    for (let i = 0; i < 22; i++) {
      const a = Math.random() * 6.283,
        sp = 80 + Math.random() * 260;
      this.bits.push({
        x: it.x,
        y: it.y,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp,
        r: 1.5 + Math.random() * 3,
        c: cols[i % cols.length],
        life: 0.5 + Math.random() * 0.5
      });
    }
    if (this.state.phase !== 'play') return;
    if (it.type === 'clump') {
      const lives = this.state.lives - 1;
      this.stroke = 0;
      this.pop(it.x, it.y, 'Clump!');
      this.setState({
        lives,
        flash: Date.now(),
        flashBg: 'radial-gradient(circle,rgba(231,120,150,.35),transparent 70%)'
      });
      if (lives <= 0) setTimeout(() => this.end(), 300);
      return;
    }
    const pts = it.type === 'product' ? 25 : 10;
    this.stroke++;
    this.lastHit = performance.now();
    this.setState(s => ({ score: s.score + pts }));
    this.pop(it.x, it.y, '+' + pts);
  }
  finishStroke() {
    const n = this.stroke;
    this.stroke = 0;
    if (n >= 3 && this.state.phase === 'play') {
      const bonus = n * 10;
      this.setState(s => ({
        score: s.score + bonus,
        bestCombo: Math.max(s.bestCombo, n),
        flash: Date.now(),
        flashBg: 'radial-gradient(circle,rgba(232,211,160,.4),transparent 70%)'
      }));
      this.pop(this.w / 2, this.h * 0.4, 'Golden combo ×' + n + '  +' + bonus);
    }
  }
  pop(px, py, t) {
    const k = Date.now() + Math.random();
    this.setState(s => ({ pops: s.pops.slice(-6).concat([{ k, x: Math.round(px), y: Math.round(py), t }]) }));
    setTimeout(() => this.setState(s => ({ pops: s.pops.filter(p => p.k !== k) })), 1000);
  }
  renderVals() {
    const s = this.state;
    const pts = Math.min(50, Math.floor(s.score / 20));
    return {
      setCv: this.setCv,
      score: s.score,
      best: Math.max(s.best, s.score),
      lives: [0, 1, 2].map(i => (i < s.lives ? '' : 'off')),
      livesTxt: s.lives + ' lives left',
      secs: Math.ceil(s.time),
      timeTxt: Math.ceil(s.time) + ' seconds left',
      ringOff: Math.round(176 * (1 - s.time / 45)),
      pops: s.pops,
      flashOn: Date.now() - s.flash < 600,
      flashBg: s.flashBg,
      intro: s.phase === 'intro',
      ended: s.phase === 'end',
      endTitle: s.lives <= 0 ? 'Out of lives' : 'Time!',
      pts,
      won: s.score >= 400,
      bestCombo: s.bestCombo || 0,
      start: () => this.start(),
      pDown: e => {
        this.down = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch (x) {}
        const r = e.currentTarget.getBoundingClientRect();
        this.prev = { x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() };
        this.trail = [this.prev];
      },
      pMove: e => {
        const r = e.currentTarget.getBoundingClientRect();
        const p = { x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() };
        if (this.down || (e.pointerType === 'mouse' && e.buttons)) {
          this.trail.push(p);
          if (this.prev) this.hit(this.prev, p);
        }
        this.prev = p;
      },
      pUp: () => {
        this.down = false;
        this.prev = null;
      }
    };
  }
}

export default define('Game-Ninja', tpl, Component, {});
