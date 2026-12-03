export default function footer(pageId) {
  const isProjectPage = pageId === "projects" || pageId === "project-detail";
  const resumeLink = isProjectPage ? "" : `
  <a href="/assets/documents/hieu-le-resume.pdf">Resume (PDF)</a>`;
  const backLink = pageId === "index" || isProjectPage ? "" : `
  <a href="#main-content">Back to main content</a>`;

  return `<footer>
  <p>&copy; Hieu Le</p>${resumeLink}${backLink}
</footer>`;
}
