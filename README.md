# Hieu Le Portfolio · CSE 134B HW6

## Build and preview

Tested with Node.js 24.4.0. From the repository root, run:

```sh
npm ci
npm run build
npm run preview
```

Astro writes the full static site to `dist/`. Open [the local preview](http://localhost:8080/) and use the shared navigation to visit Home, Projects, Contact, and Experiments.

## Shared layout rebuild check

Each page keeps its main content in a file under `src/pages/`. Astro wraps those pages with `src/layouts/BaseLayout.astro` at build time. The layout imports the shared navigation and footer from `src/components/Navigation.astro` and `src/components/Footer.astro`. To reproduce the check, edit the footer and run `npm run build`. Refresh Home (`/`), Projects (`/projects.html`), and Contact (`/contact.html`) in the local preview to see the edit on all three pages.

## Experiments

The Experiments page contains course demos for native HTML, form validation, and a Web Component that loads a random dog photo. The Contact page provides direct ways to reach me.
