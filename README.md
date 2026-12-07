# AltSelf progress site

A site for the client with five pages: Home (every update), Progress, Architecture, Backend and Design (Figma updates).

## Run it

```
npm install
npm run dev
```

Then open the address it prints. `npm run build` builds the site with Next.js; `npm start` serves that build.

## Post an update

Everything the site shows is in `src/data/content.ts`.

- Add a new entry at the top of `updates` (date, kind, title, body, state).
- Change `lastUpdated`.
- Design updates are in `figmaUpdates`; new screen pictures go in `public/screens/` and are listed in `screens`.

## Parts

Next.js (App Router) and TypeScript.

- `src/app/`: one folder per page (`page.tsx`), the shared frame in `layout.tsx`, all styles in `globals.css`.
- `src/components/`: the navigation, footer, hero, update feed and shared blocks.
- `src/components/TechText.tsx`, `SlicedWaves.tsx`: from React Bits (reactbits.dev), used for the hero word and the footer background.
