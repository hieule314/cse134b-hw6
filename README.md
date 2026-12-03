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

Eleventy uses `src/_includes/base.11ty.js` to wrap the portfolio pages at build time. The layout imports the shared navigation and footer from `src/_includes/navigation.js` and `src/_includes/footer.js`. To reproduce the check, edit the copyright text in `footer.js`, run `npm run build`, and refresh `/`, `/projects/watchtower/`, and `/contact/` in the local preview. All three use the same footer include. [Deployed home](https://hieule-cse134b-hw6.netlify.app/) · [Deployed WatchTower page](https://hieule-cse134b-hw6.netlify.app/projects/watchtower/) · [Deployed Contact page](https://hieule-cse134b-hw6.netlify.app/contact/)

## Project collection rebuild check

`src/_data/projects.json` holds the title, summary, and details for each project. `src/projects.html` uses that data to generate the index at `/projects/`. `src/project.11ty.js` generates a detail page for each entry at `/projects/<slug>/`, with a link back to the index. [Deployed project index](https://hieule-cse134b-hw6.netlify.app/projects/)

I first built and opened WatchTower and Reg2Schedg from the project index. I then added Splitr in `projects.json` and rebuilt. Splitr appeared in the index and got its own page with the same templates. The direct URL and the index and return links all worked with JavaScript disabled. [Deployed Splitr page](https://hieule-cse134b-hw6.netlify.app/projects/splitr/)

To reproduce the check in a copy of the repo, start with the first two entries in `projects.json` and build to a fresh output directory. Then restore the Splitr entry in that file and run `npm run build`. Refresh `/projects/` and open the Splitr link.

## Portfolio Walkthrough

### 1. Visitor task and design decisions

The site is for recruiters and developers who are interested on viewing what I built. A visitor looking for a code sample can scroll to Selected Work on the homepage or open `projects.html` in the Explorer and follow **Compare project code** from the project index. The comparison sits below **Browse projects** on the homepage, where visitors are deciding which project to explore. Select **Load language comparison**, scan the two leading languages per project, then follow a **View … on GitHub** link to the code. **Show full breakdown** expands the list. [Deployed homepage](https://hieule-cse134b-hw6.netlify.app/) · [Project index](https://hieule-cse134b-hw6.netlify.app/projects/) · [Compare project code](https://hieule-cse134b-hw6.netlify.app/#code-comparison)

Eleventy renders the shared layout and navigation, the project index, and one static HTML page per project into `_site/`. The browser receives the project summaries and repository links in that HTML. When the visitor loads the comparison, the custom element requests language byte counts from GitHub, turns those counts into percentages, and updates the lists in place. The checkbox sets the component’s observed `view` attribute, and `localStorage` remembers the selected view. [Shared layout](src/_includes/base.11ty.js) · [Homepage template](src/index.html) · [Project index template](src/projects.html) · [Project data](src/_data/projects.json) · [Detail template](src/project.11ty.js) · [Web Component](project-code-comparison.js)

### 2. Testing and failure recovery

On the deployed site, pressing **Enter** on **Load language comparison** loaded data for all three projects and announced “Language comparison loaded.” I used **Space** to select the full breakdown and confirmed that the checkbox and view were restored after a reload. I then blocked the GitHub requests in the browser after the page loaded. The widget displayed “Couldn’t load data from GitHub. Try again or open the repositories below.” After I unblocked the requests, **Try again** loaded the comparison without a page reload. When I blocked a refresh after a successful request, the previous results stayed visible and the status explained that they came from the last successful comparison. `fetchLanguages()` checks `response.ok` and validates the data. The request handler updates the status and button on failure. [Deployed component](https://hieule-cse134b-hw6.netlify.app/#code-comparison) · [Request and retry code](project-code-comparison.js)

With JavaScript disabled, the project index, Splitr detail page, link back to the index, and Contact navigation are all usable. The comparison shows its `<noscript>` message and keeps all three ordinary GitHub links available. [Homepage fallback markup](src/index.html) · [Deployed Splitr page](https://hieule-cse134b-hw6.netlify.app/projects/splitr/) · [Deployed Contact page](https://hieule-cse134b-hw6.netlify.app/contact/)

### 3. Option A — Static rendering

The Splitr page becomes HTML when `npm run build` runs. Eleventy reads the Splitr entry from `src/_data/projects.json` and passes it to `src/project.11ty.js`, which writes `_site/projects/splitr/index.html` through the shared layout. I opened `/projects/splitr/` directly with JavaScript disabled and could still read the title, project overview, what I built, and technology list. The repository link and **All projects** link were also usable. [Project data](src/_data/projects.json) · [Detail template](src/project.11ty.js) · [Deployed Splitr page](https://hieule-cse134b-hw6.netlify.app/projects/splitr/)

### 4. Option A — The API is frequently unavailable

I would let the comparison fall back to the last complete set of results from the same repositories, with a **Last fetched** timestamp. Currently the component can keep the last successful comparison for the current page. In `project-code-comparison.js`, I would save the validated comparison, repository IDs, and fetch time to `localStorage` after a successful request. On failure, the component would use the current page’s results first, then check for a saved comparison of the same repositories from the past 24 hours. The status would say that GitHub is unavailable and show when the displayed data was fetched. If there were no usable saved results, the repository links and **Try again** would still give the visitor a way forward. [Current comparison component](project-code-comparison.js) · [Repository links and status markup](src/index.html)

The tradeoff is that saved data may be out of date and adds storage and validation code. I would test a success followed by reload and a blocked request, then confirm the saved result is labeled with its original fetch time. I would also test expired data, corrupt storage, and an unavailable `localStorage`. A successful retry should replace the saved values and timestamp.

### 5. Evaluate an AI code review

I shared `fetchLanguages()` with ChatGPT. The review noted that the function checks the HTTP response and validates the language byte counts before using them. It recommended extracting the validation and share calculation into a pure `processLanguages(data)` helper. The excerpt supports that recommendation because the same function currently makes the request, checks the payload, and returns the sorted shares. [Reviewed excerpt](project-code-comparison.js#L6-L30)

![ChatGPT’s full maintainability review of fetchLanguages, including the proposed helper, tradeoff, and tests](docs/fetch-languages-ai-review.png)

I would adopt the extraction as a small refactor with tests. The helper would let me test GitHub’s response shapes with plain data, and the extra function would give readers another place to look. I’d keep the HTTP status check and JSON parsing in `fetchLanguages()` and keep the caller’s error handling intact. Before making the change, I’d establish that `{ CSS: 250, JavaScript: 750 }` returns JavaScript first with a `0.75` share and CSS second with a `0.25` share. I’d also test that empty data and invalid byte counts are rejected. In the browser, I’d simulate an HTTP error and then use **Try again** to verify that the failure message and retry still work. [Request and retry handler](project-code-comparison.js#L82-L108)

## Experiments

The Experiments page contains course demos for native HTML, form validation, and a Web Component that loads a random dog photo. The Contact page provides direct ways to reach me.
