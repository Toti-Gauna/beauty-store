/* Ops panel · Impact: what each new feature is for, the metric that proves it, and whether the number is live or demo. */
import { DCLogic, define } from '../runtime/dc';
import tpl from './OpsImpact.html?raw';
import { evaluate } from './ragcore.js';

const spark = a => {
  const mn = Math.min(...a),
    mx = Math.max(...a),
    n = a.length;
  return a
    .map(
      (v, i) =>
        (i ? 'L' : 'M') + ((i / (n - 1)) * 200).toFixed(1) + ',' + (34 - ((v - mn) / (mx - mn || 1)) * 30).toFixed(1)
    )
    .join(' ');
};

class Component extends DCLogic {
  renderVals() {
    const ev = evaluate();
    let wl = 0,
      orders = 0,
      match = false;
    try {
      wl = JSON.parse(localStorage.getItem('fl3_waitlist') || '[]').length;
      orders = localStorage.getItem('fl3_lastorder') ? 1 : 0;
      match = !!localStorage.getItem('fl3_match');
    } catch (e) {}
    const T = (v, l, how) => ({ v, l, how, live: false });
    const G = [
      {
        k: 'Knowledge RAG',
        why: 'Answer customers from approved sources only, faster, without guessing.',
        go: 'rag',
        cards: [
          {
            v: Math.round(ev.hardHit * 100) + '%',
            l: 'Hit@3 on paraphrased questions',
            live: true,
            how:
              'Core set ' +
              Math.round(ev.hit * 100) +
              '%, out-of-scope traps refused ' +
              Math.round(ev.trapOk * 100) +
              '%. Computed now',
            s: null
          },
          T(
            '≥ 30%',
            'Tickets answered without an agent',
            'Resolved with no human reply over 30 days, from the help desk'
          ),
          T('−30%', 'Average handle time', 'Agent minutes per ticket against the month before')
        ]
      },
      {
        k: 'Video studio',
        why: 'More ad variations from one brief, with brand rules applied every time.',
        go: 'studio',
        cards: [
          T('> control', 'ROAS against ads made the old way', '14-day holdout with the same budget and audience'),
          T('< 1 day', 'Brief to first cut', 'Median time in the render queue log'),
          T('20 a month', 'Approved ad variations', 'Counted only after human approval')
        ]
      },
      {
        k: 'Limited drops',
        why: 'Create a reason to come back, and measure demand before producing.',
        go: 'drops',
        cards: [
          {
            v: String(wl),
            l: 'Waitlist sign-ups on this device',
            live: true,
            how: '"Notify me" taps saved locally',
            s: null
          },
          T('≥ 60%', 'Sell-through in the first 48 h', 'Units sold divided by units released'),
          T('≥ 15%', 'Waitlist to order', 'Orders from notified customers divided by sign-ups')
        ]
      },
      {
        k: 'Gifts',
        why: 'Make giving easy in December and lift the average order.',
        go: 'drops',
        cards: [
          T('≥ 20%', 'Orders with the gift box', 'Gift option turned on at checkout'),
          T('+$10', 'Average order on gift orders', 'Gift against non-gift orders in the same weeks'),
          {
            v: match ? 'Yes' : 'Not yet',
            l: 'Shade match saved on this device',
            live: true,
            how: 'Shade finder used and saved',
            s: null
          }
        ]
      }
    ];
    return {
      groups: G.map(g => ({
        k: g.k,
        why: g.why,
        hasGo: !!g.go,
        go: () => this.props.onGo && this.props.onGo(g.go),
        cards: g.cards.map(c => ({
          v: c.v,
          l: c.l,
          how: c.how,
          badge: c.live ? 'Live' : 'Target',
          bCls: 'ai-badge ' + (c.live ? 'live' : 'demo'),
          hasSpark: !!(c.s && c.s.length > 1),
          d: c.s && c.s.length > 1 ? spark(c.s) : ''
        }))
      })),
      orders: String(orders)
    };
  }
}
export default define('OpsImpact', tpl, Component, {});
