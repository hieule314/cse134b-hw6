import navigation from "./navigation.js";
import footer from "./footer.js";

export function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export default function base({ title, description, scripts = [], bodyClass, mainClass, pageId, content }) {
  const scriptTags = scripts
    .map((script) => `    <script src="${escapeHtml(script)}" defer></script>\n`)
    .join("");

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content="${escapeHtml(description)}" />
    <title>${escapeHtml(title)}</title>
    <link rel="icon" href="/assets/images/favicon-hieu.png" type="image/png" sizes="64x64" />
    <link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png" />
    <link rel="stylesheet" href="/styles.css" />
    <script src="/theme.js" defer></script>
    <script src="/portfolio.js" defer></script>
${scriptTags}  </head>
  <body${bodyClass ? ` class="${escapeHtml(bodyClass)}"` : ""}>
    <a class="skip-link" href="#main-content">Skip to main content</a>
    ${navigation(pageId)}
    <main id="main-content"${mainClass ? ` class="${escapeHtml(mainClass)}"` : ""} tabindex="-1">
${content}    </main>
    ${footer(pageId)}
  </body>
</html>
`;
}
