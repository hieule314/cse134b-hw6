export default function footer(pageId) {
  const links = pageId === "projects" ? "" : `
  <a href="/assets/documents/hieu-le-resume.pdf">Resume (PDF)</a>
  <a href="#main-content">Back to main content</a>`;

  return `<footer>
  <p>&copy; Hieu Le</p>${links}
</footer>`;
}
