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

Eleventy uses `src/_includes/base.11ty.js` to wrap the portfolio pages at build time. The layout imports the shared navigation and footer from `src/_includes/navigation.js` and `src/_includes/footer.js`. To reproduce the check, edit the copyright text in `footer.js`, run `npm run build`, and refresh [Home](http://localhost:8080/), [WatchTower](http://localhost:8080/projects/watchtower/), and [Contact](http://localhost:8080/contact.html). All three use the same footer include.

## Project collection rebuild check

`src/_data/projects.json` holds the title, summary, and details for each project. The [Selected Work index](http://localhost:8080/#selected-work) uses that data in `src/index.html`. `src/project.11ty.js` generates a detail page for each entry at `/projects/<slug>/`, with a link back to Selected Work.

I first built and opened WatchTower and Reg2Schedg from Selected Work. I then added Splitr in `projects.json` and rebuilt. Splitr appeared in the index and at [its own URL](http://localhost:8080/projects/splitr/) with the same templates. I opened that URL directly and followed the index and return links with JavaScript disabled.

To reproduce the check in a copy of the repo, start with the first two entries in `projects.json` and build to a fresh output directory. Then restore the Splitr entry in that file and run `npm run build`. Refresh Selected Work and open the Splitr link.

## Experiments

The Experiments page contains course demos for native HTML, form validation, and a Web Component that loads a random dog photo. The Contact page provides direct ways to reach me.
