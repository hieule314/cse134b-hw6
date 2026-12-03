# Hieu Le Portfolio · CSE 134B HW6

## Build and preview

Tested with Node.js 24.4.0. From the repository root, run:

```sh
npm ci
npm run build
npm run preview
```

Eleventy writes the full static site to `_site/`. Open [the local preview](http://localhost:8080/) and use the shared navigation to visit Home, Projects, Contact, and Experiments.

## Shared layout rebuild check

Each page keeps its main content in an HTML file under `src/`. Eleventy uses the JavaScript layout in `src/_includes/base.11ty.js` to wrap those pages at build time. The layout imports the shared navigation and footer from `src/_includes/navigation.js` and `src/_includes/footer.js`. To reproduce the check, edit the footer, run `npm run build`, and refresh the Home (`/`), Projects (`/projects.html`), and Contact (`/contact.html`) pages. All three use the same footer include.

## Experiments

The Experiments page contains course demos for native HTML, form validation, and a Web Component that loads a random dog photo. The Contact page provides direct ways to reach me.
