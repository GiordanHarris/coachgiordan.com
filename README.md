# Gold Medal Performance website

Production source for the Gold Medal Performance hub and product pages at `https://gmpswim.com`.

This project is a separate build from the live coach-links site at `https://coach-links.apps.grok.bot`.

## Status

- GitHub Pages production target: `https://gmpswim.com`
- Custom domain file: `public/CNAME`
- Deploy workflow: `.github/workflows/deploy-pages.yml`

## Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- React Router

## Scripts

```bash
npm install
npm run dev
npm run build
npm test
npm run preview
```

## Routes

- `/` Hub with Offerings and About Me tabs
- `/?tab=about` and `/#about` About Me deep links
- `/college-prep/` GMP College Prep product page
- `/recruit-ready/` static redirect to `/college-prep/`
- `/coaching/` Individualized 1:1 Coaching product page
- `/video-analysis/` Standalone Video Analysis page
- `/privacy/` Privacy Notice
- `/apply/` Native intake form

## Staging defaults

- GMP logo: metallic gold wave mark at `public/gmp-metallic-logo.png` on Ink `#0B0D10`. Favicon stays the flat white one-colour SVG for 16px legibility.
- Palette: dark Ink background, `#14181D` cards, `#3A434D` borders, and GMP Gold `#C9A32C` for the brand name, tagline, creed lines, credential box borders, primary CTAs, and the featured GMP College Prep card border. Giordan Harris and the coaching promise stay crisp white.
- Portrait: approved headshot at `public/brand/giordan-headshot.jpg`
- Pricing: locked product-page prices. The Main Hub stays price-free.
- Case studies: 3 recent athlete development cases, with no athlete names
- Application: native intake form at `/apply/`

## Content rules

- Only the approved locked prices, with no invented prices, testimonials, or extra case study details
- Complete athlete inventory preserved from the live coach-links config
- Zero em dashes or en dashes in customer-facing copy
