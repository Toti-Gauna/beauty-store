/**
 * Grounded answers for the Knowledge RAG module: a Cloudflare Worker.
 *
 * The browser does the retrieval (BM25 in src/dc/ragcore.js) and sends the question with the top chunks.
 * This worker asks Claude to answer only from those chunks, cite them as [1], [2], and say so when they do
 * not cover the question. The Anthropic key lives here as a secret and never reaches the browser.
 *
 * Deploy:
 *   npx wrangler deploy server/answer-worker.js --name facelove-answer
 *   npx wrangler secret put ANTHROPIC_API_KEY
 *   npx wrangler secret put ALLOWED_ORIGIN    # e.g. https://toti-gauna.github.io
 * Then build the site with VITE_RAG_ENDPOINT=https://facelove-answer.<account>.workers.dev
 */

const MODEL = 'claude-haiku-5-5';
const MAX_Q = 400,
  MAX_CHUNKS = 4,
  MAX_CHUNK = 1200;

const SYSTEM = `You answer customer questions for a makeup store, using only the numbered sources you are given.
Rules:
- Use only facts stated in the sources. Never add prices, claims or policies that are not there.
- Cite every sentence with the number of its source, like [1] or [2].
- If the sources do not answer the question, reply exactly: NOT_COVERED
- Medical questions (allergies, reactions, pregnancy, treatments) are never answered: reply NOT_COVERED.
- Plain, warm English. At most three sentences.`;

const json = (body, status, origin) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      Vary: 'Origin'
    }
  });

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    const allowed = (env.ALLOWED_ORIGIN || '')
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);
    const ok = allowed.includes(origin);
    if (request.method === 'OPTIONS') return json({}, ok ? 204 : 403, ok ? origin : 'null');
    if (!ok) return json({ error: 'origin not allowed' }, 403, 'null');
    if (request.method !== 'POST') return json({ error: 'POST only' }, 405, origin);

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: 'invalid JSON' }, 400, origin);
    }
    const question = String(body.question || '')
      .trim()
      .slice(0, MAX_Q);
    const chunks = (Array.isArray(body.chunks) ? body.chunks : [])
      .slice(0, MAX_CHUNKS)
      .map((c, i) => ({
        n: i + 1,
        title: String(c.title || '').slice(0, 120),
        text: String(c.text || '').slice(0, MAX_CHUNK)
      }))
      .filter(c => c.text);
    if (!question || !chunks.length) return json({ error: 'question and chunks are required' }, 400, origin);

    const sources = chunks.map(c => `[${c.n}] ${c.title}\n${c.text}`).join('\n\n');
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 300,
        system: SYSTEM,
        messages: [{ role: 'user', content: `Sources:\n${sources}\n\nQuestion: ${question}` }]
      })
    });
    if (!res.ok) return json({ error: 'model error', status: res.status }, 502, origin);
    const out = await res.json();
    const text = (out.content || [])
      .filter(b => b.type === 'text')
      .map(b => b.text)
      .join('')
      .trim();
    if (!text || text.includes('NOT_COVERED')) return json({ answer: null, covered: false }, 200, origin);
    const cited = [...new Set([...text.matchAll(/\[(\d+)\]/g)].map(m => Number(m[1])))].filter(
      n => n >= 1 && n <= chunks.length
    );
    // an answer that cites nothing is not grounded: treat it as not covered
    if (!cited.length) return json({ answer: null, covered: false }, 200, origin);
    return json({ answer: text, covered: true, cited, model: MODEL }, 200, origin);
  }
};
