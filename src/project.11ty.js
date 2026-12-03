import { escapeHtml } from "./_includes/base.11ty.js";

export default class ProjectPage {
  data() {
    return {
      layout: "base.11ty.js",
      pageId: "project-detail",
      bodyClass: "portfolio-page",
      pagination: {
        data: "projects",
        size: 1,
        alias: "project",
      },
      permalink: ({ project }) => `/projects/${project.slug}/`,
      eleventyComputed: {
        title: ({ project }) => `${project.title} | Hieu Le`,
        description: ({ project }) => project.summary,
      },
    };
  }

  render({ project }) {
    const title = escapeHtml(project.title);
    const technologies = project.technologies
      .map((technology) => `<li>${escapeHtml(technology)}</li>`)
      .join("\n        ");

    return `<article class="project-detail" aria-labelledby="project-title">
  <header class="project-detail-heading">
    <a class="text-link" href="/projects/"><span aria-hidden="true">←</span> All projects</a>
    <h1 id="project-title">${title}</h1>
    <p class="project-kind">${escapeHtml(project.kind)}</p>
  </header>
  <div class="project-layout">
    <div class="project-copy">
      <p class="project-question">${escapeHtml(project.question)}</p>
      <p>${escapeHtml(project.overview)}</p>
      <h2>Inside the build</h2>
      <p>${escapeHtml(project.contribution)}</p>
      <ul class="stack-tags" aria-label="${title} technologies">
        ${technologies}
      </ul>
      <a class="text-link" href="${escapeHtml(project.link.url)}">${escapeHtml(project.link.label)} <span aria-hidden="true">↗</span></a>
    </div>
    <div class="project-visual ${escapeHtml(project.visual.className)}">
      <span class="visual-label">${escapeHtml(project.visual.label)}</span>
      <div class="project-art" aria-hidden="true"></div>
    </div>
  </div>
</article>
`;
  }
}
