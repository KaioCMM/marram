# Marram — furniture brand website with a 3D opening

**Live:** https://kaiocmm.github.io/marram/

A fictional modular-furniture brand, designed and built as a UX / web design portfolio piece.
It is meant to read as the brand's real website: a home that opens on a piece you can turn around
in 3D, a collection with a 3D viewer, the Dune modular system with a live price builder, then the
catalogue and a product page. One design system, light and dark mode, responsive, no framework.

![Home: giant wordmark behind a turnable 3D lounge chair](docs/home-fold.jpg)

![Turn them around: four 3D pieces switching into one viewer](docs/home-pieces.jpg)

![Materials: pick a swatch, the close-up follows. Leather and wood close-ups are rendered from the 3D models](docs/home-materials.jpg)

## Pages

| Page | What it does |
|---|---|
| [Home](https://kaiocmm.github.io/marram/) `index.html` | 3D opening (drag the chair), "Turn them around" with six 3D pieces switching into one viewer, Dune builder with live price, manifesto, materials, workshop, numbers, rooms, reviews, FAQ, closing with design call and newsletter |
| [Collection](https://kaiocmm.github.io/marram/collection.html) `collection.html` | Catalogue with filter chips and sort (state mirrored in the URL), promo tile inside the grid, empty state |
| [Product](https://kaiocmm.github.io/marram/product.html?p=tarn) `product.html?p=…` | One template for all eleven pieces, filled from the catalogue in `app.js`: 3D viewer first when the piece has a model, photos otherwise, finish swatches, Dune layouts with live price, quantity, four hero specs, related pieces, sticky mobile buy bar |
| [Help](https://kaiocmm.github.io/marram/info.html) `info.html` | Delivery and returns, care, warranty, trade program, contact, privacy. Every footer link lands somewhere real |

## Screenshots

Captured at 1440 × 900 (a common laptop and desktop viewport) and 390 px wide for mobile.

### Product page, 3D piece and Dune sofa

![Tarn lounge chair product page with the 3D viewer](docs/product-tarn-fold.jpg)

![Dune three-seat product page](docs/product-fold.jpg)

### Dark mode

![Home in dark mode](docs/home-fold-dark.jpg)

### Mobile

![Home, Collection and Product on a 390 px viewport](docs/mobile-trio.jpg)

### Full pages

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
- **No framework, but real state:** HTML, CSS custom properties and one `app.js` holding the catalogue, a cart in `localStorage`
  (badge, drawer, quantities, subtotal and deposit), a mobile menu, a contact modal with inline validation and a success state,
  URL-synced filters and a data-driven product page. Nothing is wired to a backend, and the site says so where it matters.
- **3D:** glTF models from [Poly Haven](https://polyhaven.com) (CC0), rendered with Google's
  [`<model-viewer>`](https://modelviewer.dev) web component. Drag to turn, auto-rotate switched off under
  `prefers-reduced-motion`, one WebGL context for the whole collection band. Models live in `models/` (about 10 MB, 1k textures).
- **Motion:** entry choreography on the opening (wordmark, then the piece, then the copy), scroll reveal via
  IntersectionObserver, hover transitions on `transform`/`opacity` only. Everything collapses to static under `prefers-reduced-motion`.
- **Accessibility:** skip link, visible focus rings, labelled icon buttons, decorative icons hidden,
  `scroll-margin-top` under the sticky header, 16 px inputs on mobile, `color-scheme` and `theme-color` per theme.
- **Images:** Unsplash photography (free licence) for rooms, plus studio renders and material close-ups of the four 3D pieces made with `<model-viewer>` on the brand's own background, so catalogue, 3D and materials match. Product names, prices and specs are sample data.

## Run it locally

No build step, but the home loads glTF files over `fetch`, which browsers block on `file://`, so serve the folder:

```powershell
python -m http.server 8765
```

Then open http://localhost:8765/. Append `?theme=dark` to any page to force dark mode.

## Files

```
index.html  collection.html  product.html  info.html
styles.css   # tokens, components, page layouts, responsive rules
app.js       # theme toggle, reveal, 3D switcher, builder, filters, product options
models/      # Poly Haven glTF models (CC0) and their thumbnails
img/         # optimised JPGs (1600 and 800 px); img/raw holds the originals (not committed)
docs/        # README screenshots
capturas/    # full-page and above-the-fold screenshots, light and dark
capturar.py  # regenerates the screenshots with headless Chromium
```

## Figma

Import each page with the free *html.to.design* plugin at 1440 and 390 px, then organise as:
Cover · Tokens · Components · Desktop · Mobile · Redlines. Token names in `styles.css` map 1:1 to Figma styles.
