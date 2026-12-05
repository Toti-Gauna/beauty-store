/* Imported from the design canvas artboard Spin.dc.html. */
/* eslint-disable */
import { DCLogic, define } from '../runtime/dc';
import tpl from './Spin.html?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.f = 0;
    this.v = 0;
    this.drag = false;
    this.setImg = el => {
      this.img = el;
    };
    this.setBox = el => {
      this.box = el;
    };
  }
  componentDidMount() {
    let last = performance.now();
    const loop = t => {
      this.raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      if (!this.drag) {
        const auto = this.props.auto === false ? 0 : 9;
        this.v += (auto - this.v) * 0.04;
        this.f += this.v * dt;
      }
      this.paint();
    };
    this.raf = requestAnimationFrame(loop);
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
  }
  paint() {
    if (!this.img) return;
    const n = 24;
    const i = ((Math.round(this.f) % n) + n) % n;
    const c = i % 6,
      r = Math.floor(i / 6);
    this.img.style.transform = 'translate(' + (-c * 100) / 6 + '%,' + -r * 25 + '%)';
  }
  renderVals() {
    return {
      src: this.props.src || 'assets/spin/everlove.webp',
      loading: this.props.lazy ? 'lazy' : 'eager',
      label: this.props.label || '360 degree product view. Drag to turn.',
      setImg: this.setImg,
      setBox: this.setBox,
      down: e => {
        this.drag = true;
        this.lx = e.clientX;
        this.lt = performance.now();
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch (x) {}
        if (this.box) this.box.style.cursor = 'grabbing';
      },
      move: e => {
        if (!this.drag) return;
        const dx = e.clientX - this.lx,
          now = performance.now();
        this.f -= dx / 14;
        this.v = -dx / 14 / Math.max(0.008, (now - this.lt) / 1000);
        this.v = Math.max(-60, Math.min(60, this.v));
        this.lx = e.clientX;
        this.lt = now;
        this.paint();
      },
      up: () => {
        this.drag = false;
        if (this.box) this.box.style.cursor = 'grab';
      }
    };
  }
}

export default define('Spin', tpl, Component, {
  src: 'assets/spin/everlove.webp',
  auto: true,
  label: '360 degree product view. Drag to turn.'
});
