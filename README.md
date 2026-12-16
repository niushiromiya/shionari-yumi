# Shionari Yumi: An Archive of Narumi Gen

A small mobile-first web archive of trivia about Narumi Gen, made to accompany a birthday postcard. Visitors open the short URL printed on the postcard, point their phone camera at the illustration, and open the archive once the image is recognized. A manual link to the archive is always available.

## Stack

- React 19, TypeScript, Vite
- React Router
- MindAR for image-target recognition
- Hosted on Vercel as a static single-page app, no backend

## Structure

```
src/components/
  atoms|molecules|organisms|templates/<kebab-name>/
  pages/<kebab-name>/
    index.tsx          UI only
    action.ts          Logic, added when a component needs it
    styles.module.css  Styles of that component only
```

Imports use the `@/` alias for `src/` and `@tests/` for `tests/`. Imports flow atoms, molecules, organisms, templates, pages, never upward.

## Routes

| Route      | Purpose                                     |
| ---------- | ------------------------------------------- |
| `/`        | Redirects to `/scan`                        |
| `/scan`    | Camera scanner that recognizes the postcard |
| `/archive` | Card-based trivia archive                   |

## Getting started

Requires Node 24 or newer.

```sh
npm install
npm run dev
```

The dev server runs at `http://localhost:5173`. Camera access needs a secure context: `localhost` works for development, the deployed site must be served over HTTPS.

## Scripts

| Command                | Description                     |
| ---------------------- | ------------------------------- |
| `npm run dev`          | Start the dev server            |
| `npm run build`        | Type-check and build to `dist`  |
| `npm run preview`      | Preview the production build    |
| `npm run lint`         | Lint with oxlint, warnings fail |
| `npm run typecheck`    | Type-check with `tsc -b`        |
| `npm run format`       | Format with Prettier            |
| `npm run format:check` | Check formatting                |

## Deployment

Deployed to Vercel from the `dist` output. `vercel.json` rewrites every path to `index.html` so `/scan` and `/archive` work when opened directly.

## Privacy

The camera is used only for local image recognition in the visitor's browser. Nothing is recorded, uploaded, or stored.
