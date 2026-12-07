# AltSelf progress site

A site for the client with five pages: Home (every update), Progress, Architecture, Backend and Design (Figma updates).

## Run it

```
npm install
npm run dev
```

Then open the address it prints. `npm run build` writes the finished site to `dist/`, ready for any static host.

## Post an update

Everything the site shows is in `src/data/content.js`.

- Add a new entry at the top of `updates` (date, kind, title, body, state).
- Change `lastUpdated`.
- Design updates are in `figmaUpdates`; new screen pictures go in `public/screens/` and are listed in `screens`.

## Parts

- `src/App.jsx`: the page and its sections.
- `src/index.css`: all styles.
- `src/components/TechText.jsx`, `SlicedWaves.jsx`: from React Bits (reactbits.dev), used for the hero word and the footer background.
