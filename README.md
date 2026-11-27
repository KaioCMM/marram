# Marram — concept furniture e-commerce with a 3D studio page

**Live:** https://kaiocmm.github.io/marram/ · **Studio (3D):** https://kaiocmm.github.io/marram/cinema.html

A fictional modular-furniture brand built as a UI/UX portfolio piece, in the niche of high-end sofa and
upholstery stores. Four pages, one design system, light and dark mode, responsive, no framework.
Two directions for the same brand: a working store (home, collection, product) and a cinematic
studio page where every piece can be turned around in 3D.

![Studio: giant wordmark behind a turnable 3D lounge chair](docs/cinema-fold.jpg)

## Pages

| Page | What it shows |
|---|---|
| [Studio](https://kaiocmm.github.io/marram/cinema.html) `cinema.html` | Cinematic home. Wordmark backdrop with a turnable 3D lounge chair, dark collection band where six 3D pieces switch into one viewer, manifesto, uneven material cards, numbers band, rooms, giant closing CTA |
| [Home](https://kaiocmm.github.io/marram/) `index.html` | Asymmetric hero, interactive module builder (price updates live), five-piece bento, fabric band, workshop collage, two reviews, FAQ, design-call CTA |
| [Collection](https://kaiocmm.github.io/marram/collection.html) `collection.html` | Catalogue with filter chips and sort (state mirrored in the URL), promo tile inside the grid, empty state |
| [Product](https://kaiocmm.github.io/marram/product.html) `product.html` | Sticky gallery, fabric swatches, layout options with live price, quantity, assurances, four hero specs + full spec disclosure, story, reviews, related, sticky mobile buy bar |

## Screenshots

Captured at 1440 × 900 (a common laptop and desktop viewport) and 390 px wide for mobile.

### Store home

![Home above the fold](docs/home-fold.jpg)

### Product page

![Product page above the fold](docs/product-fold.jpg)

### Studio in dark mode

![Studio hero in dark mode](docs/cinema-fold-dark.jpg)

### Mobile

![Home, Studio and Product on a 390 px viewport](docs/mobile-trio.jpg)

### Full pages

<details>
<summary>Studio, full page</summary>

![Studio full page](docs/cinema-desktop.jpg)
</details>

<details>
<summary>Home, full page</summary>

![Home full page](docs/home-desktop.jpg)
</details>

<details>
<summary>Collection, full page</summary>

![Collection full page](docs/collection-desktop.jpg)
</details>

<details>
<summary>Product, full page</summary>

![Product full page](docs/product-desktop.jpg)
</details>

## Design decisions

- **Palette:** bone `#F3F2EC`, deep green `#1F3D30`, one amber accent `#D9A441`. Chosen to avoid the
  default "cream + brass" look most furniture sites fall into. One accent, used the same way on every page.
- **Type:** Cabinet Grotesk (display) + General Sans (body), both free from Fontshare. Sans on purpose:
  the product is modern and modular, not heritage.
- **Shape rule:** containers and images 12 px radius, every interactive element a pill. One rule, applied everywhere.
- **No framework:** four static pages. HTML, CSS custom properties and about 150 lines of vanilla JS.
  A framework would add build time and hide nothing that needs hiding.
- **3D:** glTF models from [Poly Haven](https://polyhaven.com) (CC0), rendered with Google's
  [`<model-viewer>`](https://modelviewer.dev) web component. Drag to turn, auto-rotate switched off under
  `prefers-reduced-motion`, one WebGL context for the whole collection band. Models live in `models/` (about 10 MB, 1k textures).
- **Motion:** scroll reveal via IntersectionObserver and hover transitions on `transform`/`opacity` only.
  Everything collapses to static under `prefers-reduced-motion`.
- **Accessibility:** skip link, visible focus rings, labelled icon buttons, decorative icons hidden,
  `scroll-margin-top` under the sticky header, 16 px inputs on mobile, `color-scheme` and `theme-color` per theme.
- **Images:** Unsplash photography (free licence). Product names, prices, ratings and specs are sample data.

## Run it locally

No build step. Open `index.html` in a browser for the store pages. The Studio page loads glTF files
over `fetch`, which browsers block on `file://`, so serve the folder:

```powershell
python -m http.server 8765
```

Then open http://localhost:8765/cinema.html. Append `?theme=dark` to any page to force dark mode.

## Files

```
index.html  collection.html  product.html  cinema.html
styles.css   # tokens, components, page layouts, responsive rules
cinema.css   # what the Studio page adds on top of styles.css
app.js       # theme toggle, reveal, builder, filters, product options
models/      # Poly Haven glTF models (CC0) and their thumbnails
img/         # optimised JPGs (1600 and 800 px); img/raw holds the originals (not committed)
docs/        # README screenshots
capturas/    # full-page and above-the-fold screenshots, light and dark
capturar.py  # regenerates the screenshots with headless Chromium
```

## Figma

Import each page with the free *html.to.design* plugin at 1440 and 390 px, then organise as:
Cover · Tokens · Components · Desktop · Mobile · Redlines. Token names in `styles.css` map 1:1 to Figma styles.
