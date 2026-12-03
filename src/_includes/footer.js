export default function footer(pageId) {
  const resumeLink = pageId === "projects" ? "" : `
  <a href="/assets/documents/hieu-le-resume.pdf">Resume (PDF)</a>`;
  const backLink = pageId === "index" || pageId === "projects" ? "" : `
  <a href="#main-content">Back to main content</a>`;

  return `<footer>
  <p>&copy; Hieu Le</p>${resumeLink}${backLink}
</footer>`;
}
