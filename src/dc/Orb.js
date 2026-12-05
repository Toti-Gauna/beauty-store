/* A slowly turning sphere of dots coloured across five skin tones, for the home hero. Pointer tilts it. */
import { DCLogic, define } from '../runtime/dc';
import tpl from './Orb.html?raw';

const TONES = ['#f1d6c4', '#e6c0a4', '#cf9f7e', '#a8744f', '#6e4630'];
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const lerp = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
function toneAt(t) { const x = Math.max(0, Math.min(.999, t)) * (TONES.length - 1), i = Math.floor(x); return lerp(rgb(TONES[i]), rgb(TONES[i + 1]), x - i); }

class Component extends DCLogic {
  constructor(props) { super(props); this.setCv = el => { this.cv = el; }; this.tx = 0; this.ty = 0; this.rx = 0; this.ry = 0; }
  componentDidMount() {
    const cv = this.cv; if (!cv) return; const ctx = cv.getContext('2d'); if (!ctx) return;
    const N = this.props.count || 1500, pts = [];
    for (let i = 0; i < N; i++) { const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963; pts.push([Math.cos(th) * r, y, Math.sin(th) * r]); }
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, dpr = 1;
    this.size = () => { const b = cv.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = b.width; H = b.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); };
    this.size(); addEventListener('resize', this.size);
    this.onPtr = e => { const b = cv.getBoundingClientRect(); this.tx = ((e.clientX - b.left) / b.width - .5) * .5; this.ty = ((e.clientY - b.top) / b.height - .5) * .35; };
    addEventListener('pointermove', this.onPtr, { passive: true });
    this.vis = true; if ('IntersectionObserver' in window) { this.io = new IntersectionObserver(es => { this.vis = es[0].isIntersecting; }); this.io.observe(cv); }
    const t0 = performance.now();
    const draw = () => {
      this.raf = requestAnimationFrame(draw); if (!this.vis || !W) return;
      this.rx += (this.ty - this.rx) * .05; this.ry += (this.tx - this.ry) * .05;
      const t = reduce ? 0 : (performance.now() - t0) / 1000;
      const a = t * .12 + this.ry, b = -.35 + this.rx, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      const R = Math.min(W, H) * .47, cx = W / 2, cy = H / 2;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      for (let i = 0; i < N; i++) {
        const p = pts[i]; let x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca; let y = p[1] * cb - z * sb; z = p[1] * sb + z * cb;
        if (z < -.15) continue;
        const depth = (z + 1) / 2, c = toneAt((p[0] + 1) / 2 * .55 + (1 - p[1]) / 2 * .45);
        ctx.fillStyle = 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (0.25 + depth * .75).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(cx + x * R, cy + y * R, .6 + depth * 2.6, 0, 6.2832); ctx.fill();
      }
    };
    draw();
  }
  componentWillUnmount() { cancelAnimationFrame(this.raf); removeEventListener('resize', this.size); removeEventListener('pointermove', this.onPtr); if (this.io) this.io.disconnect(); }
  renderVals() { return { setCv: this.setCv }; }
}

export default define('Orb', tpl, Component, { count: 1500 });
