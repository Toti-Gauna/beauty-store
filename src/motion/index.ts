/**
 * Motion layer for the concept store. It runs on top of the rendered components and never owns their content:
 * it only adds classes, inline transforms and its own overlay elements, so a re-render can always win.
 *
 * - Lenis smooth scrolling, wired to GSAP's ticker and ScrollTrigger
 * - page transitions with a five-panel curtain in the brand colours
 * - scroll reveals with stagger, split-line headings, count-up figures
 * - parallax, kinetic type band, story lock-up, footer wordmark, section tints
 * - magnetic buttons, card tilt, contextual cursor label, scroll progress, ticker that speeds up with scroll
 * Everything is skipped with "reduce motion" or the store's comfort mode.
 */
import type Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

const fine = matchMedia('(pointer: fine)').matches;
const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)');
const comfort = () => {
  try {
    return !!JSON.parse(localStorage.getItem('fl3_prefs') || '{}').comfort;
  } catch {
    return false;
  }
};
const calm = () => reducedQuery.matches || comfort();
let lenis: Lenis | null = null;

const REVEAL = [
  '.gl-chap',
  '.gl-row',
  '.gl-promises > div',
  '.gl-ticks > span',
  '.gl-ft-g > div',
  '.lx-head2 > *',
  '.lx-card',
  '.lx-con',
  '.lx-slot',
  '.lx-promises > div',
  '.lx-trust > div',
  '.lx-feat-t > *',
  '.lx-finder-t > *',
  '.sec-head > *',
  '.cell',
  '.pc',
  '.coll',
  '.cells > *',
  '.rows4 > div',
  '.ft .rows > div',
  '.tl > div',
  '.empty',
  '.mission > *',
  '.earn > div',
  '.tiers .t',
  '.medal',
  '.gc',
  '.cl-shop > div',
  '.streak > div',
  '.door',
  '.cl-ref',
  '.cl-tip',
  '.a-p',
  '.a-td',
  '.acc-i',
  '.up',
  '.rb',
  '.hist',
  '.mcard',
  '.colls > *'
].join(',');
const SKIP =
  '.gl-rail-sec *, .gl-step, .gl-step *, .gl-match *, .hero, .hero *, .hd, .hd *, .tk *, .lx-bar *, .lx-ft *, .sheet *, .modal *, .ld, .ld *, .a-drawer *, .a-pal *, .bnav *, .cmpbar *, .sbar *, .toast';

export function startMotion(page: string) {
  const root = document.documentElement;
  root.classList.add('m-ready');
  curtainIn();
  links();
  if (calm()) {
    root.classList.add('calm');
    watch(page, true);
    return;
  }
  // smooth wheel scrolling only helps a mouse; on touch screens Lenis is pure startup cost
  const smooth = fine && /^(Main|Gifts|Club)$/.test(page);
  // Lenis is only downloaded where it is used (mouse and trackpad)
  if (smooth)
    import('lenis').then(({ default: L }) => {
      lenis = new L({
        lerp: 0.16,
        wheelMultiplier: 1,
        anchors: { offset: -110 },
        prevent: (n: HTMLElement) =>
          !!n.closest?.('.sheet, .modal, .msgs, .chat, .a-drawer, .a-pal, .a-log, .a-feed, .mega, [data-lenis-prevent]')
      });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis?.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    });
  // the rest is not needed for the first paint: run each step in its own task,
  // so the main thread never blocks long enough to delay a tap
  later([
    () => watch(page, false),
    progress,
    tickerSpeed,
    () => page === 'Main' && home(),
    () => page === 'Product' && fine && loupe(),
    footerWord,
    () => ScrollTrigger.refresh()
  ]);
  window.addEventListener('fl:prefs', () => {
    if (comfort()) {
      root.classList.add('calm');
      lenis?.destroy();
      lenis = null;
    }
  });
}

/* run setup steps one per task, yielding to the browser between them */
function later(steps: Array<() => unknown>) {
  const idle: (cb: () => void) => void =
    'requestIdleCallback' in window
      ? cb => (window as any).requestIdleCallback(cb, { timeout: 300 })
      : cb => setTimeout(cb, 16);
  const next = () => {
    const step = steps.shift();
    if (!step) return;
    step();
    idle(next);
  };
  idle(next);
}

/* ---------- page transitions ---------- */
const PAGES: Record<string, string> = {
  index: 'Home',
  shop: 'Shop',
  product: 'Product',
  cart: 'Your bag',
  checkout: 'Checkout',
  gifts: 'Gifts & limited',
  account: 'Account',
  help: 'Help',
  club: 'Club',
  advisor: 'Shade finder',
  ops: 'Ops panel'
};
function curtain(): HTMLElement {
  let c = document.querySelector<HTMLElement>('.pt');
  if (c) return c;
  c = document.createElement('div');
  c.className = 'pt pt-iris';
  c.setAttribute('aria-hidden', 'true');
  c.innerHTML = '<div class="pt-in"><span class="pt-l">facelove<b></b></span><small class="pt-d"></small></div>';
  document.body.appendChild(c);
  return c;
}
/* arrive: the pearl sheet lifts away like a lid */
function curtainIn() {
  let came = '';
  try {
    came = sessionStorage.getItem('fl_pt') || '';
    sessionStorage.removeItem('fl_pt');
  } catch {
    /* storage off */
  }
  if (!came || calm()) return;
  const c = curtain(),
    inner = c.querySelector('.pt-in');
  (c.querySelector('.pt-d') as HTMLElement).textContent = '→ ' + came;
  gsap.set(c, { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0% round 0px)' });
  gsap
    .timeline({ delay: 0.02 })
    .to(inner, { autoAlpha: 0, y: -16, duration: 0.18, ease: 'power2.in' })
    .to(c, { clipPath: 'inset(0% 0% 100% 0% round 0px 0px 48px 48px)', duration: 0.42, ease: 'power3.inOut' }, 0.06)
    .set(c, { autoAlpha: 0 });
}
/* leave: a pearl iris opens from the exact point you clicked */
function links() {
  document.addEventListener('click', e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = (e.target as HTMLElement).closest?.('a[href]') as HTMLAnchorElement | null;
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;
    if (url.pathname === location.pathname && url.hash) {
      e.preventDefault();
      const el = document.querySelector(url.hash);
      if (el)
        lenis
          ? lenis.scrollTo(el as HTMLElement, { offset: -110, duration: 1.4 })
          : el.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (!/\.html$|\/$/.test(url.pathname)) return;
    const key = (url.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
    // buying should feel instant: no transition into or between product, bag and checkout
    const buying = /^(product|cart|checkout)/;
    const here = (location.pathname.split('/').pop() || 'index.html').replace('.html', '') || 'index';
    if (buying.test(key) && buying.test(here)) return;
    e.preventDefault();
    if (calm()) {
      location.href = url.href;
      return;
    }
    const dest = PAGES[key] || (key.indexOf('product-') === 0 ? 'Product' : 'facelove');
    try {
      sessionStorage.setItem('fl_pt', dest);
    } catch {
      /* storage off */
    }
    const c = curtain(),
      x = e.clientX || innerWidth / 2,
      y = e.clientY || innerHeight / 2;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 40;
    (c.querySelector('.pt-d') as HTMLElement).textContent = '→ ' + dest;
    gsap.set(c, { autoAlpha: 1, clipPath: `circle(0px at ${x}px ${y}px)` });
    gsap.set(c.querySelector('.pt-in'), { autoAlpha: 0, y: 18 });
    gsap
      .timeline({
        onComplete: () => {
          location.href = url.href;
        }
      })
      .to(c, { clipPath: `circle(${r}px at ${x}px ${y}px)`, duration: 0.36, ease: 'power2.in' })
      .to(c.querySelector('.pt-in'), { autoAlpha: 1, y: 0, duration: 0.2, ease: 'power2.out' }, 0.16);
  });
  window.addEventListener('pageshow', e => {
    if ((e as PageTransitionEvent).persisted) gsap.set('.pt', { autoAlpha: 0 });
  });
}

/* ---------- reveals, splits, counters (also for nodes rendered later) ---------- */
function watch(page: string, still: boolean) {
  const io = new IntersectionObserver(
    entries => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        const el = en.target as HTMLElement;
        io.unobserve(el);
        el.classList.add('in');
        if (el.matches('[data-split]')) splitIn(el);
        if (el.matches('.cells .big') || el.matches('.cells > * .big') || el.matches('.gl-num')) count(el);
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  // a hand-drawn liner stroke draws itself under the italic words of each title
  const ink = new IntersectionObserver(
    en =>
      en.forEach(x => {
        if (x.isIntersecting) {
          ink.unobserve(x.target);
          x.target.classList.add('ink');
        }
      }),
    { rootMargin: '0px 0px -18% 0px' }
  );
  const seen = new WeakSet<Element>();
  const scan = (scope: ParentNode) => {
    scope.querySelectorAll<HTMLElement>(REVEAL).forEach(el => {
      if (seen.has(el) || el.closest(SKIP)) return;
      seen.add(el);
      if (still) return;
      const sibs = el.parentElement ? Array.from(el.parentElement.children).filter(x => x.matches(REVEAL)) : [];
      el.style.setProperty('--i', String(Math.min(8, Math.max(0, sibs.indexOf(el)))));
      el.classList.add('rv');
      io.observe(el);
    });
    scope.querySelectorAll<HTMLElement>('.gl-h2 em').forEach(el => {
      if (seen.has(el)) return;
      seen.add(el);
      if (still) el.classList.add('ink');
      else ink.observe(el);
    });
    if (!still)
      scope.querySelectorAll<HTMLElement>('[data-split], .cells .big, .gl-num').forEach(el => {
        if (!seen.has(el) && !el.closest('.hero')) {
          seen.add(el);
          io.observe(el);
        }
      });
    if (!still && page === 'Main')
      scope.querySelectorAll<HTMLElement>('.newv img.p, .feat-b .ped img.p, .story-q .lockup').forEach(el => {
        if (!seen.has(el)) {
          seen.add(el);
          parallax(el);
        }
      });
    if (fine && !still)
      scope.querySelectorAll<HTMLElement>('.pc, .coll, .gc').forEach(el => {
        if (!seen.has(el)) {
          seen.add(el);
          tilt(el);
        }
      });
  };
  scan(document);
  new MutationObserver(muts => {
    for (const m of muts)
      m.addedNodes.forEach(n => {
        if (n.nodeType === 1) scan(n as Element);
      });
  }).observe(document.getElementById('app')!, { childList: true, subtree: true });
}
function splitIn(el: HTMLElement) {
  if (el.dataset.splitDone) return;
  el.dataset.splitDone = '1';
  const s = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'sl' });
  gsap.from(s.lines, { yPercent: 105, duration: 1.05, ease: 'expo.out', stagger: 0.09, onComplete: () => s.revert() });
}
function count(el: HTMLElement) {
  // Animate the existing text node in place, so the component that owns it can still update it later.
  const node = Array.from(el.childNodes).find(n => n.nodeType === 3 && /\d/.test((n as Text).data)) as Text | undefined;
  if (!node) return;
  const orig = node.data;
  const m = /^(\s*\D*?)([\d,]+)(\D*\s*)$/.exec(orig);
  if (!m) return;
  const target = parseInt(m[2].replace(/,/g, ''), 10);
  if (!target || target < 10) return;
  const o = { v: 0 };
  let last = orig;
  const tw = gsap.to(o, {
    v: target,
    duration: 1.4,
    ease: 'power3.out',
    onUpdate: () => {
      if (node.data !== last) {
        tw.kill();
        return;
      }
      last = m[1] + Math.round(o.v).toLocaleString('en-US') + m[3];
      node.data = last;
    },
    onComplete: () => {
      if (node.data === last) node.data = orig;
    }
  });
}
function parallax(el: HTMLElement) {
  const host = el.closest('.ped, .story-q') || el;
  gsap.fromTo(
    el,
    { yPercent: 6 },
    {
      yPercent: -6,
      ease: 'none',
      scrollTrigger: { trigger: host, start: 'top bottom', end: 'bottom top', scrub: true }
    }
  );
}
function tilt(el: HTMLElement) {
  const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3' });
  const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3' });
  gsap.set(el, { transformPerspective: 1000 });
  el.addEventListener('pointermove', e => {
    const r = el.getBoundingClientRect();
    ry(((e.clientX - r.left) / r.width - 0.5) * 3);
    rx(-((e.clientY - r.top) / r.height - 0.5) * 3);
  });
  el.addEventListener('pointerleave', () => {
    rx(0);
    ry(0);
  });
}

/* ---------- home: kinetic band, lock-up, tints, hero entrance ---------- */
function home() {
  glow();
  const hv = document.querySelector<HTMLElement>('.lx-hero-v');
  if (hv && fine) {
    const items = Array.from(hv.querySelectorAll<HTMLElement>('.lx-p, .lx-sw')).map((el, i) => ({
      d: el.classList.contains('lx-sw') ? 8 : 16 + i * 3,
      x: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3' })
    }));
    hv.addEventListener('pointermove', e => {
      const r = hv.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5,
        dy = (e.clientY - r.top) / r.height - 0.5;
      items.forEach(it => {
        it.x(dx * it.d);
        it.y(dy * it.d);
      });
    });
    hv.addEventListener('pointerleave', () =>
      items.forEach(it => {
        it.x(0);
        it.y(0);
      })
    );
  }
  document.querySelectorAll<HTMLElement>('.lx-feat-sw').forEach(el =>
    gsap.fromTo(
      el,
      { yPercent: 18 },
      {
        yPercent: -18,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement!, start: 'top bottom', end: 'bottom top', scrub: true }
      }
    )
  );
  const band = document.querySelector('.kinetic');
  if (band) {
    gsap.fromTo(
      '.kinetic .kt-row',
      { xPercent: (i: number) => (i ? -18 : 0) },
      {
        xPercent: (i: number) => (i ? 0 : -18),
        ease: 'none',
        scrollTrigger: { trigger: band, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
      }
    );
  }
  const lock = document.querySelector('.lockup');
  if (lock) {
    gsap
      .timeline({ scrollTrigger: { trigger: lock, start: 'top 80%' } })
      .from(lock.querySelector('.w1'), { xPercent: -40, autoAlpha: 0, duration: 0.8, ease: 'expo.out' })
      .from(lock.querySelector('.w2'), { xPercent: 40, autoAlpha: 0, duration: 0.8, ease: 'expo.out' }, '<0.1')
      .from(
        lock.querySelectorAll('.op'),
        { scale: 0, autoAlpha: 0, duration: 0.5, ease: 'back.out(3)', stagger: 0.15 },
        '-=0.4'
      )
      .from(lock.querySelector('.w3'), { yPercent: 60, autoAlpha: 0, duration: 0.9, ease: 'expo.out' }, '-=0.2');
  }
  const fl = document.querySelector<HTMLElement>('#app > .fl');
  if (fl)
    document.querySelectorAll<HTMLElement>('[data-tint]').forEach(sec => {
      ScrollTrigger.create({
        trigger: sec,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: st => {
          if (st.isActive) gsap.to(fl, { '--bg': sec.dataset.tint, duration: 1.2, ease: 'power2.out' });
        }
      });
    });
  const intro = () => document.documentElement.classList.add('intro');
  if (document.querySelector('.ld')) {
    const mo = new MutationObserver(() => {
      if (!document.querySelector('.ld')) {
        mo.disconnect();
        intro();
      }
    });
    mo.observe(document.getElementById('app')!, { childList: true, subtree: true });
  } else intro();
}
function footerWord() {
  const w = document.querySelector('.ft-word');
  if (!w) return;
  gsap.fromTo(
    w,
    { yPercent: 35, autoAlpha: 0.2, letterSpacing: '0.04em' },
    {
      yPercent: 0,
      autoAlpha: 1,
      letterSpacing: '-0.06em',
      ease: 'none',
      scrollTrigger: { trigger: w, start: 'top bottom', end: 'bottom bottom', scrub: 0.8 }
    }
  );
}

/* ---------- pointer details ---------- */
function progress() {
  const bar = document.createElement('div');
  bar.className = 'sp-bar';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);
  const set = gsap.quickSetter(bar, 'scaleX');
  const upd = () => {
    const h = document.documentElement.scrollHeight - innerHeight;
    set(h > 0 ? scrollY / h : 0);
  };
  addEventListener('scroll', upd, { passive: true });
  upd();
}
function cursor() {
  const c = document.createElement('div');
  c.className = 'cu';
  c.setAttribute('aria-hidden', 'true');
  c.innerHTML = '<span></span>';
  document.body.appendChild(c);
  const x = gsap.quickTo(c, 'x', { duration: 0.45, ease: 'power3' }),
    y = gsap.quickTo(c, 'y', { duration: 0.45, ease: 'power3' });
  const label = c.querySelector('span')!;
  addEventListener(
    'pointermove',
    e => {
      x(e.clientX);
      y(e.clientY);
      const t = e.target as HTMLElement;
      const txt = t.closest?.('[role=img][aria-label*="Drag"], [role=img][aria-label*="360"]')
        ? 'Drag'
        : t.closest?.('.to-stage')
          ? 'Compare'
          : t.closest?.('canvas')
            ? ''
            : t.closest?.('a.ped, .pc .ped a, .coll, .feat .ped')
              ? 'View'
              : '';
      if (label.textContent !== txt) label.textContent = txt;
      c.classList.toggle('on', !!txt);
    },
    { passive: true }
  );
  document.addEventListener('pointerleave', () => c.classList.remove('on'));
}
function magnets() {
  const sel = '.bagb, .ib, .up-add';
  document.addEventListener(
    'pointermove',
    e => {
      const el = (e.target as HTMLElement).closest?.(sel) as HTMLElement | null;
      if (!el || el.closest('.sheet, .modal, .a-drawer')) return;
      const r = el.getBoundingClientRect();
      gsap.to(el, {
        x: (e.clientX - r.left - r.width / 2) * 0.12,
        y: (e.clientY - r.top - r.height / 2) * 0.16,
        duration: 0.4,
        ease: 'power3.out'
      });
    },
    { passive: true }
  );
  document.addEventListener('pointerout', e => {
    const el = (e.target as HTMLElement).closest?.(sel) as HTMLElement | null;
    if (el && !el.contains(e.relatedTarget as Node)) gsap.to(el, { x: 0, y: 0, duration: 0.5, ease: 'power3.out' });
  });
}
function tickerSpeed() {
  let v = 0;
  addEventListener(
    'wheel',
    e => {
      v = Math.min(6, v + Math.abs(e.deltaY) / 120);
    },
    { passive: true }
  );
  gsap.ticker.add(() => {
    const rail = document.querySelector('.tk .rail');
    const an = rail?.getAnimations?.()[0];
    v *= 0.93;
    if (an) an.playbackRate = 1 + v;
  });
}

/* ---------- Glow home: pinned rail, lit words, stacked steps, list preview, kinetic rows ---------- */
/* product page: a round loupe magnifies the photo under the pointer (Front / Detail views) */
function loupe() {
  const L = document.createElement('div');
  L.className = 'gl-loupe';
  L.setAttribute('aria-hidden', 'true');
  document.body.appendChild(L);
  const Z = 2.4,
    R = 95;
  let img: HTMLImageElement | null = null;
  document.addEventListener(
    'pointermove',
    e => {
      const t = (e.target as HTMLElement).closest?.('.gl-stage')
        ? document.querySelector<HTMLImageElement>('.gl-stage .lx-stage-img')
        : null;
      if (!t) {
        if (img) {
          L.classList.remove('on');
          img = null;
        }
        return;
      }
      const r = t.getBoundingClientRect(),
        x = e.clientX - r.left,
        y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) {
        L.classList.remove('on');
        img = null;
        return;
      }
      if (img !== t || !L.style.backgroundImage.includes(t.currentSrc)) {
        L.style.backgroundImage = 'url("' + t.currentSrc + '")';
        img = t;
      }
      L.style.backgroundSize = r.width * Z + 'px ' + r.height * Z + 'px';
      L.style.backgroundPosition = -x * Z + R + 'px ' + (-y * Z + R) + 'px';
      L.style.transform = 'translate3d(' + (e.clientX - R) + 'px,' + (e.clientY - R) + 'px,0)';
      L.classList.add('on');
    },
    { passive: true }
  );
}

function glow() {
  // a warm light follows the cursor on dark sections
  if (fine)
    document.querySelectorAll<HTMLElement>('.gl-dark, .gl-limited').forEach(sec => {
      sec.addEventListener('pointermove', e => {
        const r = sec.getBoundingClientRect();
        sec.style.setProperty('--lx', e.clientX - r.left + 'px');
        sec.style.setProperty('--ly', e.clientY - r.top + 'px');
        sec.style.setProperty('--lo', '1');
      });
      sec.addEventListener('pointerleave', () => sec.style.setProperty('--lo', '0'));
    });
  // the mirror tilts a little toward the pointer
  const mir = document.querySelector<HTMLElement>('.gl-mirror-frame');
  if (mir && fine) {
    const rx = gsap.quickTo(mir, 'rotationX', { duration: 1, ease: 'power3' }),
      ry = gsap.quickTo(mir, 'rotationY', { duration: 1, ease: 'power3' });
    gsap.set(mir, { transformPerspective: 1200 });
    addEventListener(
      'pointermove',
      e => {
        ry((e.clientX / innerWidth - 0.5) * 8);
        rx(-(e.clientY / innerHeight - 0.5) * 6);
      },
      { passive: true }
    );
  }
  const desk = matchMedia('(min-width: 861px)').matches;
  // pinned horizontal product rail
  const sec = document.querySelector<HTMLElement>('.gl-rail-sec'),
    track = sec?.querySelector<HTMLElement>('.gl-rail-track'),
    bar = sec?.querySelector<HTMLElement>('.gl-rail-prog i');
  if (sec && track && desk) {
    sec.classList.add('pin');
    let dist = 0;
    const size = () => {
      dist = Math.max(0, track.scrollWidth - innerWidth);
      sec.style.height = dist + innerHeight + 'px';
    };
    size();
    addEventListener('resize', () => {
      size();
      ScrollTrigger.refresh();
    });
    const apply = (p: number) => {
      track.style.transform = 'translate3d(' + -p * dist + 'px,0,0)';
      if (bar) bar.style.transform = 'scaleX(' + p + ')';
    };
    ScrollTrigger.create({
      trigger: sec,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: st => apply(st.progress),
      onRefresh: st => apply(st.progress)
    });
  }
  // spotlight: the product turns a full 720° as you scroll, copy changes in three beats
  const turn = document.querySelector<HTMLElement>('.gl-turn'),
    spr = turn?.querySelector<HTMLElement>('.gl-turn-spr');
  if (turn && spr) {
    const cs = Array.from(turn.querySelectorAll<HTMLElement>('.gl-turn-c')),
      idx = turn.querySelector('.gl-turn-i'),
      deg = turn.querySelector('.gl-turn-deg'),
      tb = turn.querySelector<HTMLElement>('.gl-turn-bar i'),
      word = turn.querySelector<HTMLElement>('.gl-turn-word');
    let last = -1,
      lastSt = -1;
    const frame = (f: number) => {
      if (f === last) return;
      last = f;
      spr.style.backgroundPosition = ((f % 6) / 5) * 100 + '% ' + (Math.floor(f / 6) / 3) * 100 + '%';
    };
    const apply = (p: number) => {
      frame(Math.min(47, Math.floor(p * 48)) % 24);
      if (deg) deg.textContent = String(Math.round(p * 720) % 360).padStart(3, '0') + '°';
      if (tb) tb.style.transform = 'scaleX(' + p + ')';
      if (word) word.style.transform = 'translate3d(' + -p * 38 + '%,-50%,0)';
      if (!desk) return;
      const st = Math.min(2, Math.floor(p * 3));
      if (st === lastSt) return;
      lastSt = st;
      cs.forEach((c, i) => c.classList.toggle('on', i === st));
      turn.classList.remove('st-0', 'st-1', 'st-2');
      turn.classList.add('st-' + st);
      if (idx) idx.textContent = '0' + (st + 1);
    };
    if (desk) {
      turn.classList.add('pin');
      ScrollTrigger.create({
        trigger: turn,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: s => apply(s.progress),
        onRefresh: s => apply(s.progress)
      });
    } else
      ScrollTrigger.create({
        trigger: turn,
        start: 'top 85%',
        end: 'bottom 15%',
        onUpdate: s => apply(s.progress),
        onRefresh: s => apply(s.progress)
      });
  }
  // words light up as the statement scrolls through
  const idea = document.querySelector<HTMLElement>('.gl-idea');
  if (idea) {
    const ws = Array.from(idea.querySelectorAll<HTMLElement>('.w'));
    ScrollTrigger.create({
      trigger: idea,
      start: 'top 82%',
      end: 'bottom 45%',
      onUpdate: st => {
        const n = Math.round(st.progress * ws.length);
        ws.forEach((w, i) => w.classList.toggle('lit', i < n));
      }
    });
  }
  // stacked steps: the card underneath settles back as the next one arrives
  const steps = Array.from(document.querySelectorAll<HTMLElement>('.gl-step'));
  steps.forEach((c, i) => {
    if (i === steps.length - 1) return;
    gsap.fromTo(
      c,
      { scale: 1, filter: 'brightness(1)' },
      {
        scale: 0.93,
        filter: 'brightness(0.85)',
        ease: 'none',
        scrollTrigger: { trigger: steps[i + 1], start: 'top bottom', end: 'top 25%', scrub: true }
      }
    );
  });
  steps.forEach(c => {
    const n = c.querySelector('.gl-step-n');
    if (n)
      gsap.from(n, {
        yPercent: 40,
        opacity: 0,
        duration: 1.2,
        ease: 'expo.out',
        scrollTrigger: { trigger: c, start: 'top 70%' }
      });
  });
  // concern list: a product preview follows the pointer
  const list = document.querySelector<HTMLElement>('.gl-list'),
    img = list?.querySelector<HTMLImageElement>('.gl-list-img');
  if (list && img && fine) {
    const x = gsap.quickTo(img, 'x', { duration: 0.5, ease: 'power3' }),
      y = gsap.quickTo(img, 'y', { duration: 0.5, ease: 'power3' });
    list.addEventListener('pointermove', e => {
      const r = list.getBoundingClientRect();
      x(e.clientX - r.left - 100);
      y(e.clientY - r.top - 120);
    });
    list.querySelectorAll<HTMLElement>('.gl-row').forEach(row => {
      row.addEventListener('pointerenter', () => {
        const src = row.dataset.img;
        if (src && img.getAttribute('src') !== src) img.src = src;
        img.classList.add('on');
      });
      row.addEventListener('pointerleave', () => img.classList.remove('on'));
    });
  }
  // kinetic product words: drift with the scroll and lean with its speed
  const rows = Array.from(document.querySelectorAll<HTMLElement>('.gl-kin-r'));
  if (rows.length) {
    const kin = rows[0].parentElement!;
    rows.forEach((r, i) =>
      gsap.fromTo(
        r,
        { xPercent: i ? -22 : 0 },
        {
          xPercent: i ? 0 : -22,
          ease: 'none',
          scrollTrigger: { trigger: kin, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
        }
      )
    );
    const sk = gsap.quickTo(rows, 'skewX', { duration: 0.6, ease: 'power3' });
    ScrollTrigger.create({
      trigger: kin,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: st => sk(Math.max(-10, Math.min(10, st.getVelocity() / -250)))
    });
  }
}
