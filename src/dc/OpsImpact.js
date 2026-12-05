/* Ops panel · Impact: what each new feature is for, the metric that proves it, and whether the number is live or demo. */
import { DCLogic, define } from '../runtime/dc';
import tpl from './OpsImpact.html?raw';
import { evaluate } from './ragcore.js';

const spark = a => { const mn = Math.min(...a), mx = Math.max(...a), n = a.length; return a.map((v, i) => (i ? 'L' : 'M') + (i / (n - 1) * 200).toFixed(1) + ',' + (34 - (v - mn) / ((mx - mn) || 1) * 30).toFixed(1)).join(' '); };

class Component extends DCLogic {
  renderVals() {
    const ev = evaluate();
    let wl = 0, orders = 0, match = false; try { wl = JSON.parse(localStorage.getItem('fl3_waitlist') || '[]').length; orders = localStorage.getItem('fl3_lastorder') ? 1 : 0; match = !!localStorage.getItem('fl3_match'); } catch (e) {}
    const G = [
      { k: 'Knowledge RAG', why: 'Answer customers from approved sources only, faster, without guessing.', go: 'rag', cards: [
        { v: Math.round(ev.hit * 100) + '%', l: 'Retrieval hit rate at 3', live: true, how: ev.n + ' test questions, computed now', s: [70, 78, 84, 88, 92, 96, 100] },
        { v: '38%', l: 'Tickets answered without an agent', live: false, how: 'Resolved with no human reply, 30 days', s: [12, 18, 22, 27, 31, 35, 38] },
        { v: '−41%', l: 'Average handle time', live: false, how: 'Agent time per ticket vs the month before', s: [100, 92, 85, 77, 70, 64, 59] } ] },
      { k: 'Video studio', why: 'More ad variations from one brief, with brand rules applied every time.', go: 'studio', cards: [
        { v: '2.4×', l: 'ROAS vs control ads', live: false, how: '14-day holdout, same budget and audience', s: [1.5, 1.7, 1.9, 2.0, 2.2, 2.3, 2.4] },
        { v: '3 h', l: 'Brief to first cut', live: false, how: 'From the render queue log, median', s: [48, 40, 26, 14, 8, 5, 3] },
        { v: '24', l: 'Ad variations this month', live: false, how: 'Published after human approval', s: [3, 6, 9, 13, 17, 21, 24] } ] },
      { k: 'Limited drops', why: 'Create a reason to come back, and measure demand before producing.', go: '', cards: [
        { v: String(wl), l: 'Waitlist sign-ups on this device', live: true, how: '"Notify me" taps saved locally', s: [0, 0, 1, 1, 2, 2, Math.max(2, wl)] },
        { v: '64%', l: 'Sell-through in the first 48 h', live: false, how: 'Units sold / units released', s: [10, 22, 35, 44, 52, 59, 64] },
        { v: '18%', l: 'Waitlist to order', live: false, how: 'Orders from notified customers / sign-ups', s: [6, 8, 11, 13, 15, 17, 18] } ] },
      { k: 'Gifts', why: 'Make giving easy in December and lift the average order.', go: '', cards: [
        { v: '22%', l: 'Orders with the gift box', live: false, how: 'Gift toggle on at checkout', s: [8, 11, 14, 16, 19, 21, 22] },
        { v: '+$14', l: 'Average order on gift orders', live: false, how: 'Gift vs non-gift orders, same period', s: [4, 6, 8, 10, 11, 13, 14] },
        { v: match ? 'Yes' : 'Not yet', l: 'Shade match saved on this device', live: true, how: 'Shade finder used and saved', s: [0, 1, 1, 2, 2, 3, 3] } ] }
    ];
    return {
      groups: G.map(g => ({ k: g.k, why: g.why, hasGo: !!g.go, go: () => this.props.onGo && this.props.onGo(g.go), cards: g.cards.map(c => ({ v: c.v, l: c.l, how: c.how, badge: c.live ? 'Live' : 'Demo data', bCls: 'ai-badge ' + (c.live ? 'live' : 'demo'), d: spark(c.s) })) })),
      orders: String(orders)
    };
  }
}
export default define('OpsImpact', tpl, Component, {});
