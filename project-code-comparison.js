"use strict";

const viewPreferenceKey = "hw6-project-code-comparison-view";
const percent = new Intl.NumberFormat("en", { style: "percent", maximumFractionDigits: 1 });

async function fetchLanguages(repository, signal) {
  const path = repository.split("/").map(encodeURIComponent).join("/");
  const response = await fetch(`https://api.github.com/repos/${path}/languages`, {
    signal,
    cache: "no-cache",
  });
  if (!response.ok) throw new Error(`GitHub returned HTTP ${response.status}`);

  const data = await response.json();
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Expected a GitHub language breakdown");
  }

  const languages = Object.entries(data);
  if (!languages.every(([name, bytes]) => name.trim() && Number.isSafeInteger(bytes) && bytes > 0)) {
    throw new Error("Expected positive code byte counts");
  }

  const total = languages.reduce((sum, [, bytes]) => sum + bytes, 0);
  if (!Number.isSafeInteger(total) || total === 0) throw new Error("No usable language data");

  return languages
    .sort((first, second) => second[1] - first[1])
    .map(([name, bytes]) => ({ name, share: bytes / total }));
}

class ProjectCodeComparison extends HTMLElement {
  static observedAttributes = ["view"];

  #button;
  #status;
  #note;
  #projects;
  #results;

  connectedCallback() {
    if (this.#button) return;

    this.#status = this.querySelector('[role="status"]');
    this.#note = this.querySelector(".code-comparison-note");
    this.#projects = Array.from(this.querySelectorAll("[data-repository]"), (card) => ({
      repository: card.dataset.repository,
      list: card.querySelector(".code-comparison-languages"),
    }));
    this.#button = this.querySelector("button");
    this.#button.addEventListener("click", () => this.#loadComparison());
    this.#button.hidden = false;
  }

  attributeChangedCallback() {
    this.#renderLanguages();
  }

  #renderLanguages() {
    if (!this.#results) return;

    const showFullBreakdown = this.getAttribute("view") === "full";
    for (const [index, project] of this.#projects.entries()) {
      const languages = this.#results[index];
      const visibleLanguages = showFullBreakdown ? languages : languages.slice(0, 2);
      const rows = visibleLanguages.map(({ name, share }) => {
        const row = document.createElement("li");
        const language = document.createElement("span");
        const value = document.createElement("span");
        language.textContent = name;
        value.textContent = percent.format(share);
        row.style.setProperty("--language-width", `${share * 100}%`);
        row.append(language, value);
        return row;
      });

      project.list.replaceChildren(...rows);
      project.list.hidden = false;
    }
  }

  async #loadComparison() {
    if (this.#button.getAttribute("aria-disabled") === "true") return;

    this.#button.setAttribute("aria-disabled", "true");
    this.#status.textContent = "Loading language data from GitHub…";
    const request = new AbortController();
    const timeout = setTimeout(() => request.abort(), 8000);

    try {
      this.#results = await Promise.all(this.#projects.map(({ repository }) =>
        fetchLanguages(repository, request.signal)
      ));
      this.#renderLanguages();
      this.#note.hidden = false;
      this.#button.textContent = "Refresh comparison";
      this.#status.textContent = "Language comparison loaded.";
    } catch {
      this.#button.textContent = "Try again";
      this.#status.textContent = this.#results
        ? "Couldn’t refresh data from GitHub. Showing the last successful comparison."
        : "Couldn’t load data from GitHub. Try again or open the repositories below.";
    } finally {
      clearTimeout(timeout);
      request.abort();
      this.#button.removeAttribute("aria-disabled");
    }
  }
}

customElements.define("project-code-comparison", ProjectCodeComparison);

const comparison = document.querySelector("#project-code-comparison");
const fullBreakdown = document.querySelector("#code-comparison-full");

function applyComparisonView(view) {
  comparison.setAttribute("view", view);
  fullBreakdown.checked = view === "full";
}

let savedView = "summary";
try {
  const preference = localStorage.getItem(viewPreferenceKey);
  if (preference === "summary" || preference === "full") savedView = preference;
} catch {
  // The summary view works when storage is unavailable.
}
applyComparisonView(savedView);

fullBreakdown.addEventListener("change", () => {
  const view = fullBreakdown.checked ? "full" : "summary";
  applyComparisonView(view);
  try {
    localStorage.setItem(viewPreferenceKey, view);
  } catch {
    // The selected view still works for this page.
  }
});
fullBreakdown.closest("label").hidden = false;
