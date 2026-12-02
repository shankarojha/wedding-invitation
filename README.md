# Susmita and Shankar's wedding invitation

A responsive, English-language Bengali wedding invitation with a five-second Ganesha welcome, maroon-and-gold envelope opening, illustrated cultural details, and a multi-section celebration story. Update names, confirmed dates, venue details, gallery placeholders, and design tokens in `src/data/wedding.js`.

## Development

Requires Node.js 22 or newer.

```sh
npm install
npm run dev
```

## Quality and production

```sh
npm run lint
npm run lint:fix
npm run format
npm run format:check
npm run build
npm run preview
```

The production build is static and can be deployed to Vercel or GitHub Pages. Update Vite's `base` setting if deploying beneath a GitHub Pages project path.

## Structure

- `src/data/wedding.js` - couple, date, venue, gallery, ritual, and design configuration
- `src/sections/` - independently composed invitation experience sections
- `src/components/decorations/` - original SVG alpana-inspired and Bengali wedding illustrations
- `src/sections/GaneshaLoader.jsx` - timed, reduced-motion-aware welcome screen
- `src/components/ui/MotionLink.jsx` - Motion interaction loaded with the opened experience
- `src/hooks/useSmoothScroll.js` - reduced-motion-aware Lenis lifecycle
- `src/WeddingExperience.jsx` - scroll reveals, SVG strokes, and desktop parallax
- `src/App.jsx` - welcome-to-envelope transition, opening timeline, and design token setup

Couple portrait and gallery panels are explicitly marked placeholders until photographs are supplied. Venue and map details remain configurable and are not fabricated.
