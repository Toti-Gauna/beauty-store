/* Imported from the design canvas artboard Footer.dc.html. */
/* eslint-disable */
import { DCLogic, define } from '../runtime/dc';
import tpl from './Footer.html?raw';

class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { mk: 'USD', email: '', done: false, err: false, wiped: false };
  }
  renderVals() {
    const s = this.state,
      setCat = c => () => {
        try {
          localStorage.setItem('fl3_open', 'cat:' + c);
        } catch (e) {}
      };
    const M = [
      ['USD', 'United States (USD $)'],
      ['GBP', 'United Kingdom (GBP £)'],
      ['EUR', 'Euro area (EUR €)'],
      ['AUD', 'Australia (AUD $)'],
      ['CAD', 'Canada (CAD $)'],
      ['DKK', 'Denmark (DKK kr)'],
      ['SEK', 'Sweden (SEK kr)'],
      ['NZD', 'New Zealand (NZD $)']
    ];
    return {
      resetTxt: s.wiped ? 'Cleared · reloading' : 'Reset this device',
      // clears everything this concept saved in the browser, then reloads
      resetDevice: () => {
        try {
          Object.keys(localStorage)
            .filter(k => k.indexOf('fl3_') === 0)
            .forEach(k => localStorage.removeItem(k));
        } catch (e) {}
        this.setState({ wiped: true });
        setTimeout(() => location.reload(), 400);
      },
      rows: [
        ['01', 'Shipping', 'Free on every order'],
        ['02', 'Support', 'Help center and beauty advisor'],
        ['03', 'Payment', 'Not active · nothing is charged'],
        ['04', 'Club', 'Lovepoints and games']
      ].map(r => ({ n: r[0], k: r[1], v: r[2] })),
      markets: M.map(m => ({ v: m[0], t: m[1] })),
      mk: s.mk,
      pickMk: e => this.setState({ mk: e.target.value }),
      shop: [
        ['Home', 'index.html', null],
        ['All products', 'shop.html', 'All'],
        ['Eyes', 'shop.html', 'Eyes'],
        ['Face', 'shop.html', 'Face'],
        ['Bundles', 'shop.html', 'Bundles'],
        ['Gifts and limited', 'gifts.html', null],
        ['Build a routine', 'index.html#routine', null]
      ].map(l => ({ t: l[0], h: l[1], go: l[2] ? setCat(l[2]) : () => {} })),
      help: [
        ['Track your order', 'account.html'],
        ['Help center', 'help.html'],
        ['Contact us', 'help.html'],
        ['About us', 'index.html#story'],
        ['Return and refund policy', 'help.html'],
        ['Shipping policies', 'help.html'],
        ['Accessibility', 'help.html']
      ].map(l => ({ t: l[0], h: l[1] })),
      pays: [
        'American Express',
        'Apple Pay',
        'Bancontact',
        'Bizum',
        'Diners Club',
        'Discover',
        'Google Pay',
        'Mastercard',
        'MB WAY',
        'PayPal',
        'Satispay',
        'Shop Pay',
        'Visa'
      ],
      email: s.email,
      onEmail: e => this.setState({ email: e.target.value, err: false }),
      emailErr: s.err,
      subTxt: s.done ? 'Subscribed' : 'Subscribe',
      sub: () => {
        const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.email.trim());
        this.setState(ok ? { done: true, err: false } : { err: true });
      }
    };
  }
}

export default define('Footer', tpl, Component, {});
