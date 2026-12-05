/* Imported from the design canvas artboard Game-Scratch.dc.html. */
/* eslint-disable */
import { DCLogic, define } from '../runtime/dc';
import tpl from './Game-Scratch.html?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { pct: 0, done: false, gone: false };
    this.setCv = el => {
      this.cv = el;
    };
    this.setDust = el => {
      this.dc = el;
    };
    this.dust = [];
    this.n = 0;
  }
  componentDidMount() {
    this.paint();
    this.onR = () => this.paint();
    window.addEventListener('resize', this.onR);
    const loop = () => {
      this.raf = requestAnimationFrame(loop);
      this.drawDust();
    };
    loop();
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.onR);
  }
  paint() {
    const c = this.cv,
      d = this.dc;
    if (!c || !d) return;
    const r = c.getBoundingClientRect();
    if (!r.width) return;
    const k = Math.min(2, window.devicePixelRatio || 1);
    [c, d].forEach(e => {
      e.width = r.width * k;
      e.height = r.height * k;
    });
    this.k = k;
    this.w = r.width;
    this.h = r.height;
    const x = c.getContext('2d');
    x.setTransform(k, 0, 0, k, 0, 0);
    x.globalCompositeOperation = 'source-over';
    const g = x.createLinearGradient(0, 0, r.width, r.height);
    g.addColorStop(0, '#f6eef7');
    g.addColorStop(0.3, '#e2d2f3');
    g.addColorStop(0.5, '#ffffff');
    g.addColorStop(0.7, '#f0d6e2');
    g.addColorStop(1, '#dccbef');
    x.fillStyle = g;
    x.fillRect(0, 0, r.width, r.height);
    for (let i = 0; i < 1600; i++) {
      x.fillStyle =
        'hsla(' + (260 + Math.random() * 80) + ',70%,' + (78 + Math.random() * 18) + '%,' + Math.random() * 0.5 + ')';
      x.fillRect(Math.random() * r.width, Math.random() * r.height, 1.5, 1.5);
    }
    const sh = x.createLinearGradient(0, 0, r.width, 0);
    sh.addColorStop(0.3, 'rgba(255,255,255,0)');
    sh.addColorStop(0.5, 'rgba(255,255,255,.55)');
    sh.addColorStop(0.7, 'rgba(255,255,255,0)');
    x.fillStyle = sh;
    x.fillRect(0, 0, r.width, r.height);
    x.fillStyle = '#5b2a5e';
    x.textAlign = 'center';
    x.font = 'italic 300 ' + Math.round(r.width * 0.085) + 'px Fraunces, Georgia, serif';
    x.fillText('Scratch to glow', r.width / 2, r.height / 2);
    x.font = '500 13px "DM Mono", monospace';
    x.fillStyle = 'rgba(91,42,94,.7)';
    x.fillText('DRAG ACROSS THE PEARL', r.width / 2, r.height / 2 + 36);
    x.strokeStyle = 'rgba(201,164,92,.8)';
    x.lineWidth = 2;
    x.strokeRect(12, 12, r.width - 24, r.height - 24);
  }
  scratch(px, py) {
    const x = this.cv.getContext('2d');
    x.globalCompositeOperation = 'destination-out';
    const g = x.createRadialGradient(px, py, 0, px, py, 34);
    g.addColorStop(0, 'rgba(0,0,0,1)');
    g.addColorStop(0.7, 'rgba(0,0,0,.9)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g;
    x.beginPath();
    x.arc(px, py, 34, 0, 6.283);
    x.fill();
    for (let i = 0; i < 5; i++)
      this.dust.push({
        x: px,
        y: py,
        vx: (Math.random() - 0.5) * 4,
        vy: -Math.random() * 3 - 1,
        r: 1 + Math.random() * 2.5,
        h: 260 + Math.random() * 90,
        life: 1
      });
    if (++this.n % 8 === 0) this.measure();
  }
  measure() {
    const c = this.cv,
      x = c.getContext('2d');
    const d = x.getImageData(0, 0, c.width, c.height).data;
    let clear = 0,
      tot = 0;
    for (let i = 3; i < d.length; i += 4 * 40) {
      tot++;
      if (d[i] < 40) clear++;
    }
    const pct = Math.round((clear / tot) * 100);
    this.setState({ pct });
    if (pct > 52 && !this.state.done) {
      try {
        localStorage.setItem('fl3_best_scratch', '1');
      } catch (e) {}
      this.setState({ gone: true, pct: 100 });
      for (let i = 0; i < 120; i++)
        this.dust.push({
          x: this.w / 2 + (Math.random() - 0.5) * this.w * 0.6,
          y: this.h / 2 + (Math.random() - 0.5) * this.h * 0.5,
          vx: (Math.random() - 0.5) * 8,
          vy: -Math.random() * 6 - 2,
          r: 1 + Math.random() * 3,
          h: 30 + Math.random() * 30,
          life: 1.4
        });
      setTimeout(() => this.setState({ done: true }), 900);
    }
  }
  drawDust() {
    const c = this.dc;
    if (!c || !this.k) return;
    const x = c.getContext('2d');
    x.setTransform(this.k, 0, 0, this.k, 0, 0);
    x.clearRect(0, 0, this.w, this.h);
    for (const p of this.dust) {
      p.vy += 0.12;
      p.x += p.vx;
      p.y += p.vy;
      p.life -= 0.016;
      x.fillStyle = 'hsla(' + p.h + ',80%,80%,' + Math.max(0, p.life) + ')';
      x.beginPath();
      x.arc(p.x, p.y, p.r, 0, 6.283);
      x.fill();
    }
    this.dust = this.dust.filter(p => p.life > 0);
  }
  renderVals() {
    const s = this.state;
    const pos = e => {
      const r = e.currentTarget.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    return {
      setCv: this.setCv,
      setDust: this.setDust,
      pct: s.pct,
      done: s.done,
      coverOp: s.gone ? 0 : 1,
      down: e => {
        this.dn = true;
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch (x) {}
        const p = pos(e);
        this.scratch(p[0], p[1]);
      },
      move: e => {
        if (!this.dn) return;
        const p = pos(e);
        this.scratch(p[0], p[1]);
      },
      up: () => {
        this.dn = false;
      },
      again: () => {
        this.n = 0;
        this.setState({ pct: 0, done: false, gone: false });
        setTimeout(() => this.paint(), 50);
      }
    };
  }
}

export default define('Game-Scratch', tpl, Component, {});
