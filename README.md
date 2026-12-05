# facelove — premium e-commerce concept

**Unofficial concept by Ignacio Gauna. Not affiliated with Facelove Cosmetics. Nothing is charged and no order is real.**

Live: https://toti-gauna.github.io/beauty-store/

A full storefront reimagined for [facelove-cosmetics.com](https://facelove-cosmetics.com), told in the same design language as my
[Glofy concept](https://github.com/Toti-Gauna/Glofy-demo): paper, ink and a lilac glow, a floating capsule header, heavy display type with
serif italics, chaptered sections, a pinned product rail, stacked routine steps and live demos that run in the browser.

Prices, review counts and shade names are the ones listed on the original store in December 2026. Product images are 3D renders made for this concept.

## Pages

| Page | What it shows |
| --- | --- |
| `index.html` | Cyber Monday loader, hero with 360° products (user-controlled, no autoplay), shop by concern, featured offers, best sellers, shade finder promo, kinetic type band, new launch, collections, routine builder, story, reviews, club band, newsletter, mission |
| `shop.html` | All products with the original store's nine sort orders, filters, compare (up to 3) and quick view |
| `product.html` | 360° viewer, shade picker that opens on your shade finder match, highlights, every shade painted on five skin tones (illustration), accordions, an illustrated try-on studio with a before/after split |
| `cart.html`, `checkout.html` | Bag page with routine discount, concept coupon `CONCEPT10`, three-step checkout that never asks for card data, confirmation with tracking |
| `account.html` | Order tracking with route map, rebuy reminders, favorites, gift studio, preferences |
| `help.html` | Help center FAQ and a beauty advisor that answers from a fixed, honest list |
| `club.html` + five `play-*.html` games | Lovepoints club, advent calendar, medals unlocked by real scores, Lash Ninja, Match the Glow, Scratch & Glow, Lash Lift, Shade Drop |
| `gifts.html` | Limited drops with countdown, gift finder, ready-to-give sets, gift card preview |
| `ops.html` | Ops panel with demo data: to-do list by urgency, KPIs, orders, stock cover, segments, campaign builder with live pop-up preview, review moderation, support inbox with drafted replies, 34 job heartbeats, dead-letter queue, roles and audit log |

## Art direction

- **Signature (Vanity layer, `src/styles/vanity.css`)**: an arched vanity mirror with warm bulbs that switch on one by one, pearlescent shimmer on the serif italics and buttons, glass reflections under the products, arched mirror windows inside every card and on the product stage, a warm light that follows the cursor across dark sections, and a fine film grain. A tapered, hand-drawn liner stroke paints itself under the italic word of every title, product photos get a round loupe on hover, and the Club and the five games use the same night palette (lilac and pearl, no gold).

- **Palette**: paper `#f3f0ec`, ink `#151217`, slate `#2b2430` and a lilac glow `#c9a7ff` that echoes the packaging.
- **Type**: Inter Tight 800 for display, Instrument Serif italics for the accents, JetBrains Mono for chapter labels. All self-hosted with Fontsource.
- **Home**: a hero over a turning sphere of dots in five skin tones (`Orb`, canvas), a ticker band, a statement that lights up word by word,
  a pinned horizontal rail of all ten products, a concern list with a pointer preview, four stacked routine steps, a live shade match,
  a pinned **spotlight** where Everlove turns 720° as you scroll while the copy moves through formula, ritual and the three shades
  (the background goes from night to slate to pearl), review counts over a 360° render, kinetic product words, a glow club band and the story.
- **Swatches**: `scripts/make-swatches.py` renders a cream swipe or a pencil/mascara stroke for every shade (numpy + Pillow). They are illustrations of the shade colours and are labelled as such.

## Shade finder

Four questions (skin tone, undertone, hair colour, lash look) suggest a starting shade of Changing Foundation Stick, BrowGenius and Everlove. The match is saved on the device and carried into every product page and the try-on studio. It is a starting point from the shade names, not a colour-science match, and the UI says so.

## Gifts and limited drops

`gifts.html`: three limited drops proposed from real products (Holiday Glow Box, a Royal Blue edition of Everlove, the Autumn Edit in a
holiday sleeve) with a live countdown to a concept date, demo stock and a "Notify me" list saved on the device; a three-tap gift finder over
the real catalogue; the ready-to-give bundles; a gift card preview; and a free gift box and note that can be switched on in the bag.
Drops, their prices and the date are concept proposals and are labelled as such.

## Ops panel: Impact, Knowledge RAG, Video studio, Drops & gifts

- **Structure**: the sidebar is grouped by job (Overview, Commerce, Growth, Care, System), collapses to an icon rail, and every module opens
  with a breadcrumb, today's date and its group. The ⌘K bar jumps to modules, runs actions and, when you type a question, answers it from the
  knowledge base with its source, or says plainly that no approved source covers it.
- **Drops & gifts**: a countdown to the next drop, the waitlist count from this device (*Live*), units and sell-out revenue (*Concept*), the
  five-step launch path, demo launch rules (early email, Club early access, limit per order) and the gift-season numbers to watch.

- **Impact**: one job and one number per feature (RAG, video studio, limited drops, gifts). Each number is badged *Live* (computed in the
  browser now) or *Demo data* (what we would track, with how it would be measured).
- **Knowledge RAG** (`src/dc/ragcore.js`): 14 documents written from this concept's own pages, chunked and indexed with BM25 in the browser.
  Answers are extractive with numbered citations, out-of-scope questions are refused instead of guessed, and a 12-question eval set reports
  hit rate at 3 and MRR live. In production Claude writes the reply from the same chunks.
- **Video studio**: a brief (product, format, angle, voice) becomes a five-scene plan with Higgsfield prompts, an ElevenLabs voice-over and the
  exact MCP tool calls Claude would make, as a dry run. It shows the server-side sketch for the Claude API MCP connector with the hosted
  Higgsfield (`https://mcp.higgsfield.ai/mcp`) and ElevenLabs (`https://api.elevenlabs.io/v1/mcp`) servers. Nothing is called from the browser.

## Motion

GSAP, ScrollTrigger and SplitText with Lenis smooth scrolling: a pearl iris page transition that opens from the exact point you clicked and
lifts away like a lid on the next page (with the destination's name), split-line headings, staggered reveals,
count-up figures, a hero that swipes its swatches in and follows the pointer with depth, scroll-parallax swatches, a scroll-scrubbed footer wordmark,
magnetic icons, a contextual cursor label and scroll progress. All of it switches off with "reduce motion" or the store's comfort mode.

## How it is built

- **Vite + TypeScript**, multi-page, static build deployed by GitHub Actions to Pages.
- **Design to code**: every screen was designed as a Design Component artboard on a design canvas. `scripts/import-canvas.py` turned each artboard into
  a template (`src/dc/*.html`) and a logic class (`src/dc/*.js`). `src/runtime/dc.ts` is a ~200-line runtime that parses the templates
  (`{{ holes }}`, `<sc-for>`, `<sc-if>`, `<dc-import>`) and renders them with **Preact**, so the design and the site share one source.
- **Motion layer** (`src/motion`) sits on top of the components and only adds classes, transforms and its own overlays, so a re-render always wins.
- State lives in `localStorage` (bag, favorites, club, last order, best scores) and travels between pages with window events.

```bash
npm install
npm run dev      # local server
npm run build    # typecheck + production build in dist/
```

© 2026 Ignacio Gauna. Facelove is a trademark of its owner; this project is a non-commercial portfolio concept.
