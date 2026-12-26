# Gold Medal Performance website

Production source for the Gold Medal Performance hub and product pages at `https://coachgiordan.com`.

This project is a separate build from the live coach-links site at `https://coach-links.apps.grok.bot`.

## Status

- GitHub Pages production target: `https://coachgiordan.com`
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
- `/?tab=about` About Me deep link
- `/recruit-ready` Recruit Ready product page
- `/coaching` Individualized 1:1 Coaching product page
- `/video-analysis` Standalone Video Analysis page

## Staging defaults

- GMP logo: `GMP_logo-one-colour_white_v0.2.svg` on Ink `#0B0D10`. Draft v0.2 pending final logo sign-off.
- Palette: dark Ink background, `#14181D` cards, `#3A434D` borders, and GMP Gold `#C9A32C` reserved for primary CTAs and the featured Recruit Ready card border.
- Portrait: approved headshot at `public/brand/giordan-headshot.jpg`
- Pricing: locked product-page prices. The Main Hub stays price-free.
- Case studies: 3 verified anonymized results, with no athlete names
- Application: central intake Google Form

## Content rules

- Only the approved locked prices, with no invented prices, testimonials, or extra case study details
- Complete athlete inventory preserved from the live coach-links config
- Zero em dashes or en dashes in customer-facing copy
