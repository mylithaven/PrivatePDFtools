# Private Toolkit

A 100% client-side PDF and image utility web app built with React, TypeScript, Tailwind CSS, and Vite. All file processing runs locally in your browser using JavaScript, WebAssembly, Web Workers, and the Canvas API—with no backend, no file uploads, no accounts, and no analytics on your files.

## Prerequisites

- Node.js 20+ and npm

## Run locally

```bash
npm install
npm run dev
```

The dev server starts on port `3000` (`http://localhost:3000`).

## Build & preview

```bash
npm run build
npm run preview
```

Type-check only:

```bash
npm run lint
```

Static output is written to `dist/`. A `public/_headers` file in Cloudflare Pages / Netlify format is included and copied to `dist/_headers` during the build.
