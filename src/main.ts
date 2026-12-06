import './styles/base.css';
import './styles/store.css';
import './styles/components.css';
import './styles/motion.css';
import './styles/refine.css';
import './styles/atelier.css';
import './styles/glow.css';
import './styles/vanity.css';
import './styles/premium.css';
import './styles/header.css';
import './styles/home.css';
import './styles/shop.css';
import './styles/product.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource-variable/inter-tight/wght.css';
import { h, render } from 'preact';
import './dc/ShadeFinder.js';
import './dc/Header.js';
import './dc/Footer.js';

const pages: Record<string, () => Promise<{ default: any }>> = {
  Main: () => import('./dc/Main.js'),
  Shop: () => import('./dc/Shop.js'),
  Product: () => import('./dc/Spin.js').then(() => import('./dc/Product.js')),
  Account: () => import('./dc/Account.js'),
  Gifts: () => import('./dc/Gifts.js'),
  Advisor: () => import('./dc/Advisor.js'),
  Club: () => import('./dc/Silk.js').then(() => import('./pages/club')),
  'Game-Ninja': () => import('./pages/ninja'),
  'Game-Match': () => import('./pages/match'),
  'Game-Scratch': () => import('./pages/scratch'),
  'Game-LashLift': () => import('./pages/lift'),
  'Game-ShadeDrop': () => import('./pages/drop'),
  Admin: () => import('./pages/ops')
};

const app = document.getElementById('app')!;
const name = app.dataset.page || 'Main';
const props = JSON.parse(app.dataset.props || '{}');

pages[name]().then(mod => {
  app.textContent = '';
  render(h(mod.default, props), app);
  // motion (GSAP, ScrollTrigger, Lenis) loads after the first render, in its own task
  requestAnimationFrame(() => import('./motion').then(m => m.startMotion(name)));
});
