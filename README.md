# facelove — premium e-commerce concept

**Unofficial concept by Ignacio Gauna. Not affiliated with Facelove Cosmetics. Nothing is charged and no order is real.**

Live: https://toti-gauna.github.io/beauty-store/

A full storefront and ops panel reimagined for [facelove-cosmetics.com](https://facelove-cosmetics.com): paper, ink and a lilac
glow, a floating capsule header, heavy display type with serif italics, and a vanity mirror as the signature image.

Product names, prices, real Shopify handles and official product wording come from the original store, checked on 5 December 2026
(`src/data/catalog.js`). Review texts and review counts stay on the original store; product pages link to them. Product images are 3D
renders made for this concept. Every page is `noindex`, and each product page points its canonical URL at the real product.

## Pages

| Page | What it shows |
| --- | --- |
| `index.html` | A hero that says what the store is (makeup for mature skin) with the three hero products and what each one does, four illustrated cards (thinning lashes, uneven tone, sparse brows, fine lines), live shade finder, best sellers, a 360° Everlove spotlight turned by the scroll, gifts and drops, ratings, story |
| `shop.html` | All ten products with sort, filters, compare (up to 3) and quick view |
| `product-<id>.html` | One static page per product with its own title, description, preview image and structured data. 360° viewer, shades, swatches, how to use, try-on, a link to the real reviews |
| `cart.html`, `checkout.html` | Bag with routine discount and the concept code `CONCEPT10`, three-step checkout that never asks for card data. An empty bag never reaches the checkout |
| `gifts.html` | Concept drops with countdown and waitlist, a three-tap gift finder, sets and a gift card preview |
| `account.html`, `help.html` | Orders, favourites and preferences on this device; help center whose advisor also answers from the knowledge base |
| `club.html` + `play-*.html` | Lovepoints club and five short games, kept out of the main navigation |
| `ops.html` | Ops panel (see below) |

## Ops panel

- **Look**: one sans for everything, white cards on a warm canvas, neutral buttons with ink for the main action, status colours checked for contrast (`src/styles/admin-premium.css`).
- **Structure**: sidebar grouped by job (Overview, Commerce, Growth, Care, System) that collapses to an icon rail; ⌘K jumps to modules,
  runs actions and answers questions from the knowledge base with its source, or says no approved source covers it.
- **Knowledge RAG**: retrieval runs in the browser (BM25 over 14 documents, `src/dc/ragcore.js`). Three live evaluations:
  a core set (100% hit@3), a paraphrase set written to avoid the documents' words (25% hit@3, the honest limit of keyword search and the
  reason to add embeddings), and out-of-scope traps (all refused).
  Generation runs on a server: `server/answer-worker.js` is a Cloudflare Worker that sends the retrieved chunks to Claude, requires a
  citation for every answer and returns "not covered" otherwise. The API key stays in the worker. Build with `VITE_RAG_ENDPOINT` to turn it on;
  without it the panel says that answers are quoted from the sources.
- **Video studio**: a brief becomes a five-scene plan with Higgsfield prompts, an ElevenLabs voice-over and the MCP calls Claude would make,
  as a dry run, plus a slot for a real spot made with the same flow (`public/assets/studio/real-output.mp4`).
- **Drops & gifts, Impact**: concept units and dates, the live waitlist count from this device, and targets with how each would be measured.
  The panel claims no results: there is no real store behind it.

## Shopify

The real store runs on Shopify. `src/lib/shopify.ts` is a Storefront API adapter: it maps a shade to a variant through the product's real
handle, creates a cart and returns Shopify's hosted checkout URL. It is off unless `VITE_SHOPIFY_DOMAIN` and
`VITE_SHOPIFY_STOREFRONT_TOKEN` are set; with them, "Place order" hands the bag to Shopify's own checkout.

## How it is built

- **Vite + TypeScript + Preact**, multi-page static build. A Vite plugin writes the per-product pages after the build.
- **Why a small custom runtime** (`src/runtime/dc.ts`): every screen started as an artboard on a design canvas, and the runtime renders those
  templates (`{{ holes }}`, `<sc-for>`, `<sc-if>`, `<dc-import>`) with Preact so design and site share one source. The trade-off is weaker
  tooling: templates are not type-checked. For the real store I would build on Shopify (theme sections or Hydrogen) instead.
- **One catalog** in `src/data/catalog.js`; every page, the ops panel and the build read from it.
- **Motion** (`src/motion`): GSAP and ScrollTrigger for reveals, the spotlight and a short page transition (none between product, bag and
  checkout). Smooth scrolling only on storytelling pages. Everything stops with "reduce motion" or comfort mode.
- **State** lives in `localStorage` and travels between pages with window events.

## Quality

- `npm test`: data checks (catalog, no unverified claims or copied review counts, knowledge base evaluations) and end-to-end tests in
  Chrome (product URLs, empty-bag guard, a full purchase, the ops command bar, and zero serious or critical axe violations on nine pages).
- `npm run check`: Prettier and the TypeScript check. CI runs check, build and tests before every deploy.
- `scripts/prune-css.py` removes selectors whose classes no longer exist in the source (631 removed in the last pass, verified by
  pixel comparison of every page).
- Measured on a throttled phone (4× CPU, 1.6 Mbps): home LCP about 1.9 s.
- The header holds at every width: full navigation on desktop, menu plus search and bag on tablets, and the classic menu · wordmark · search · bag bar on phones. It stays visible and compacts on scroll.

```bash
npm install
npm run dev      # local server
npm run build    # typecheck + production build in dist/
npm test         # needs Chrome (CHROME_PATH, default /usr/bin/google-chrome) and a build
```

© 2026 Ignacio Gauna. Facelove is a trademark of its owner; this project is a non-commercial portfolio concept.
