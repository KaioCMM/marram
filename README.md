# Marram — concept e-commerce site (portfolio piece)

Fictional modular-furniture brand built as a UI/UX portfolio piece in the same niche as high-end
sofa and upholstery stores. Four pages, one design system, light and dark mode, responsive.

**Live:** https://kaiocmm.github.io/marram/ (GitHub Pages, branch `main`). Locally, open `index.html`; no build step. Append `?theme=dark` to force dark mode.

## Pages

| File | What it shows |
|---|---|
| `index.html` | Home: asymmetric hero, interactive module builder (price updates live), five-piece bento, fabric band, workshop collage, two reviews, FAQ, design-call CTA |
| `collection.html` | Catalogue with filter chips and sort (state mirrored in the URL), promo tile inside the grid, empty state |
| `cinema.html` | Studio: cinematic home. Wordmark backdrop with a turnable 3D lounge chair, dark collection band where six 3D pieces switch into one viewer, manifesto, uneven material cards, numbers band, rooms, giant closing CTA |
| `product.html` | Product page: sticky gallery, fabric swatches, layout options with live price, quantity, assurances, four hero specs + full spec disclosure, story, reviews, related, sticky mobile buy bar |

## Design decisions (what to say when asked)

- **Palette:** bone `#F3F2EC`, deep green `#1F3D30`, one amber accent `#D9A441`. Chosen to avoid the
  default "cream + brass" look that every AI-generated furniture site falls into, and to contrast with
  the Adorn Croft study so the portfolio shows range.
- **Type:** Cabinet Grotesk (display) + General Sans (body), both free from Fontshare. Sans on purpose:
  the product is modern and modular, not heritage.
- **Shape rule:** containers and images 12px radius, every interactive element a pill. One rule, applied everywhere.
- **No framework:** three static pages. HTML, CSS custom properties and ~120 lines of vanilla JS.
  A framework would add build time and hide nothing that needs hiding.
- **Motion:** scroll reveal via IntersectionObserver and hover transitions on `transform`/`opacity` only.
  Everything collapses to static under `prefers-reduced-motion`.
- **Accessibility:** skip link, visible focus rings, labelled icon buttons, decorative icons hidden,
  `scroll-margin-top` under the sticky header, 16px inputs on mobile, `color-scheme` and `theme-color` per theme.
- **Images:** Unsplash photography (free licence). Product names, prices, ratings and specs are sample data.
- **3D:** glTF models from Poly Haven (CC0), rendered with Google's `<model-viewer>` web component: drag to turn, auto-rotate off under `prefers-reduced-motion`, one WebGL context for the whole collection band. Models live in `models/` (about 10 MB, 1k textures).

## Files

```
index.html  collection.html  product.html
styles.css   # tokens, components, page layouts, responsive rules
app.js       # theme toggle, reveal, builder, filters, product options
img/         # optimised JPGs (1600 and 800 px); img/raw holds the originals
capturas/    # full-page and above-the-fold screenshots, light and dark
capturar.py  # regenerates the screenshots with headless Chromium
```

## Figma

Import each page with the free *html.to.design* plugin at 1440 and 390 px, then organise as:
Cover · Tokens · Components · Desktop · Mobile · Redlines. Token names in `styles.css` map 1:1 to Figma styles.
