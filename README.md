# MILANI

Luxury fashion storefront — React + Vite.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (default http://localhost:5173).

## Build

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build locally
```

## Structure

```
src/
  main.jsx                 entry
  App.jsx                  composes all sections
  index.css                design tokens (colors), reset, shared utilities
  data/products.js         product + category data (swap for real data / API)
  components/
    Header.jsx / .css
    Hero.jsx / .css
    Editorial.jsx / .css
    CategoryTrio.jsx / .css
    ProductGrid.jsx / .css
    Ethos.jsx / .css
    Footer.jsx / .css      (newsletter input has local state; wire handleSubscribe)
```

## Design tokens

All colors live as CSS custom properties in `src/index.css` (`--alabaster`,
`--sable`, `--taupe`, `--brass`, ...). Change them in one place to reskin.

Fonts (Bodoni Moda + Jost) load via Google Fonts in `index.html`.

## Adding real imagery

The tonal gradient panels are placeholders. To use real photography:
- Hero: replace the `.hero` background in `Hero.css` with your image.
- Editorial: replace `.edit-img` background in `Editorial.css`.
- Categories: give each `cat.tone` an image, or set `.fill` background-image.
- Products: add an `image` field in `data/products.js` and render it in
  `ProductGrid.jsx` instead of the gradient `<span>`.

## Deploy to Cloudflare Pages

- Build command: `npm run build`
- Build output directory: `dist`
- Or via Wrangler: `npx wrangler pages deploy dist`

## Next steps to a real store

- Product detail routes (add react-router)
- Cart state (Context or Zustand) + Stripe checkout
- Pull products from a CMS / D1 / Supabase instead of the static data file
- Wire the newsletter `handleSubscribe` to Resend or a Worker
