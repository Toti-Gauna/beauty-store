/* Ops panel · Knowledge RAG: BM25 retrieval over the concept's own documents, an extractive grounded answer with citations,
   and a live retrieval evaluation. In production Claude writes the answer from the same chunks. */
import { DCLogic, define } from '../runtime/dc';
import tpl from './OpsRag.html?raw';
import { search, evaluate, oov, DOCS } from './ragcore.js';

const SUGG = ['How much is shipping?', 'Which shades does Everlove come in?', 'A customer had an allergic reaction', 'Does the lash serum make lashes grow?', 'What foundation shade for tan skin?', 'When does the Holiday Glow Box drop?'];

class Component extends DCLogic {
  constructor(props) { super(props); this.ev = evaluate(); this.state = { q: '', msgs: [{ who: 'a', text: 'Ask anything a customer might ask. I answer only from the knowledge base and cite the source.', cites: [] }], res: [], ms: 0 }; }
  ask(q) {
    q = (q || this.state.q).trim(); if (!q) return;
    const t0 = performance.now(), res = search(q, 3), ms = performance.now() - t0;
    let text, cites = [], out = !res.length || res[0].score < 1.2 || oov(q) >= 0.5;
    if (out) text = 'I can\'t find this in the knowledge base, so I won\'t guess. Escalate to a human agent.';
    else { const use = res.filter((r, i) => i === 0 || r.rel > .62).slice(0, 2); text = use.map((r, i) => r.text + ' [' + (i + 1) + ']').join(' '); cites = use.map((r, i) => ({ n: String(i + 1), title: r.doc.title, src: r.doc.src })); }
    this.setState(s => ({ q: '', res: out ? [] : res, ms, msgs: s.msgs.concat([{ who: 'u', text: q, cites: [] }, { who: 'a', text, cites }]).slice(-8) }));
  }
  renderVals() {
    const s = this.state, e = this.ev;
    return {
      q: s.q, onQ: e2 => this.setState({ q: e2.target.value }), onKey: e2 => { if (e2.key === 'Enter') this.ask(); }, send: () => this.ask(),
      sugg: SUGG.map(t => ({ t, go: () => this.ask(t) })),
      msgs: s.msgs.map(m => ({ cls: 'ai-msg ' + m.who, text: m.text, hasCites: m.cites.length > 0, cites: m.cites })),
      hasRes: s.res.length > 0, noRes: s.res.length === 0,
      res: s.res.map((r, i) => ({ n: String(i + 1), title: r.doc.title, src: r.doc.src, text: r.text, score: r.score.toFixed(2), w: String(Math.round(r.rel * 100)) })),
      ms: s.ms ? s.ms.toFixed(2) + ' ms' : '—',
      hit: Math.round(e.hit * 100) + '%', mrr: e.mrr.toFixed(2), nq: String(e.n), docs: String(e.docs), chunks: String(e.chunks),
      evRows: e.rows.map(r => ({ q: r.q, got: r.got, rank: r.ok ? '#' + r.rank : 'miss', cls: 'ai-ev' + (r.ok ? ' ok' : ' bad') })),
      docList: DOCS.map(d => ({ title: d.title, src: d.src }))
    };
  }
}
export default define('OpsRag', tpl, Component, {});
