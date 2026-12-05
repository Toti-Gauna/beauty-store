# facelove — premium e-commerce concept

**Unofficial concept by Ignacio Gauna. Not affiliated with Facelove Cosmetics. Nothing is charged and no order is real.**

Live: https://toti-gauna.github.io/beauty-store/

A full storefront reimagined for [facelove-cosmetics.com](https://facelove-cosmetics.com): the structure and copy of the original store
(Cyber Monday offer bar, "Save %" products with review counts, Eyes / Face / Lips collections, our story, benefits, newsletter, mission),
rebuilt with the interface system of my Volta demo store (hairline grid, bordered cells, mono labels, price-first cards, a cart that is a page,
an ops panel driven by a to-do list).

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
| `ops.html` | Ops panel with demo data: to-do list by urgency, KPIs, orders, stock cover, segments, campaign builder with live pop-up preview, review moderation, support inbox with drafted replies, 34 job heartbeats, dead-letter queue, roles and audit log |

## Shade finder

Four questions (skin tone, undertone, hair colour, lash look) suggest a starting shade of Changing Foundation Stick, BrowGenius and Everlove. The match is saved on the device and carried into every product page and the try-on studio. It is a starting point from the shade names, not a colour-science match, and the UI says so.

## Motion

GSAP, ScrollTrigger and SplitText with Lenis smooth scrolling: a five-panel page curtain between pages, split-line headings, staggered reveals,
count-up figures, a scroll-scrubbed kinetic type band and footer wordmark, parallax renders, section tints, magnetic buttons, card tilt,
a contextual cursor label, scroll progress and a ticker that speeds up with the scroll. All of it switches off with "reduce motion" or the store's comfort mode.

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
