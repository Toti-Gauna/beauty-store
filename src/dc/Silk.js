/* Imported from the design canvas artboard Silk.dc.html. */
/* eslint-disable */
import { DCLogic, define } from '../runtime/dc';
import tpl from './Silk.html?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.setCv = el => {
      this.cv = el;
    };
    this.cur = null;
    this.tgt = null;
    this.m = [0.5, 0.5];
    this.tm = [0.5, 0.5];
  }
  hex(h) {
    const n = parseInt(String(h).slice(1), 16);
    return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }
  pal() {
    const p = this.props.palette || ['#d8c3f1', '#f7f0f4', '#f0cfdb', '#ffffff'];
    return p.map(h => this.hex(h));
  }
  componentDidMount() {
    const cv = this.cv;
    if (!cv) return;
    const gl = cv.getContext('webgl', { antialias: false, alpha: false });
    if (!gl) return;
    this.gl = gl;
    const FS =
      'precision highp float;uniform vec2 R;uniform float T;uniform vec2 M;uniform vec3 A;uniform vec3 B;uniform vec3 C;uniform vec3 D;' +
      'float h(vec2 p){float t=T*.07;float a=sin(p.x*1.6+sin(p.y*1.1+t*2.)*1.7+t*1.3);float b=sin(p.y*2.4+sin(p.x*1.4-t*1.6)*1.4-t);float c=sin((p.x*.7+p.y)*3.3+sin(p.x*2.1+t)*.8+t*.8);return a*.55+b*.3+c*.15;}' +
      'void main(){vec2 uv=gl_FragCoord.xy/R;vec2 p=uv*vec2(R.x/R.y,1.)*1.35;p+=(M-.5)*.22;float e=.004;float v=h(p);float dx=(h(p+vec2(e,0.))-v)/e;float dy=(h(p+vec2(0.,e))-v)/e;' +
      'vec3 n=normalize(vec3(-dx*.16,-dy*.16,1.));vec3 L=normalize(vec3(-.45,.55,.7));float dif=clamp(dot(n,L),0.,1.);vec3 H=normalize(L+vec3(0.,0.,1.));float sp=pow(clamp(dot(n,H),0.,1.),46.);float rim=pow(1.-n.z,1.4);' +
      'vec3 col=mix(B,A,smoothstep(-.9,.9,v));col=mix(col,C,smoothstep(.2,1.,uv.x*.6+uv.y*.2+v*.25)*.55);col*=.78+.32*dif;col+=sp*.42*D;col=mix(col,D,rim*.35);' +
      'float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);col+=(g-.5)*.025;gl_FragColor=vec4(col,1.);}';
    const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
    const sh = (t, src) => {
      const o = gl.createShader(t);
      gl.shaderSource(o, src);
      gl.compileShader(o);
      return o;
    };
    const pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
    gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(pr);
    gl.useProgram(pr);
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    this.U = {};
    ['R', 'T', 'M', 'A', 'B', 'C', 'D'].forEach(k => {
      this.U[k] = gl.getUniformLocation(pr, k);
    });
    this.cur = this.pal();
    this.tgt = this.pal();
    this.size = () => {
      const r = cv.getBoundingClientRect();
      const sc = 0.55;
      cv.width = Math.max(2, Math.round(r.width * sc));
      cv.height = Math.max(2, Math.round(r.height * sc));
      gl.viewport(0, 0, cv.width, cv.height);
      gl.uniform2f(this.U.R, cv.width, cv.height);
    };
    this.size();
    window.addEventListener('resize', this.size);
    this.onPtr = e => {
      this.tm = [e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight];
    };
    window.addEventListener('pointermove', this.onPtr, { passive: true });
    this.vis = true;
    if ('IntersectionObserver' in window) {
      this.io = new IntersectionObserver(es => {
        this.vis = es[0].isIntersecting;
      });
      this.io.observe(cv);
    }
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t0 = performance.now();
    const loop = () => {
      this.raf = requestAnimationFrame(loop);
      if (!this.vis) return;
      for (let i = 0; i < 4; i++)
        for (let j = 0; j < 3; j++) this.cur[i][j] += (this.tgt[i][j] - this.cur[i][j]) * 0.04;
      gl.uniform3fv(this.U.A, this.cur[0]);
      gl.uniform3fv(this.U.B, this.cur[1]);
      gl.uniform3fv(this.U.C, this.cur[2]);
      gl.uniform3fv(this.U.D, this.cur[3]);
      this.m[0] += (this.tm[0] - this.m[0]) * 0.03;
      this.m[1] += (this.tm[1] - this.m[1]) * 0.03;
      gl.uniform2f(this.U.M, this.m[0], this.m[1]);
      const sp = this.props.speed == null ? 1 : this.props.speed;
      gl.uniform1f(this.U.T, reduce ? 20 : ((performance.now() - t0) / 1000) * sp + 12);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    loop();
  }
  componentDidUpdate() {
    if (this.gl) this.tgt = this.pal();
  }
  componentWillUnmount() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.size);
    window.removeEventListener('pointermove', this.onPtr);
    if (this.io) this.io.disconnect();
  }
  renderVals() {
    return { setCv: this.setCv };
  }
}

export default define('Silk', tpl, Component, { palette: ['#d8c3f1', '#f7f0f4', '#f0cfdb', '#ffffff'], speed: 1 });
