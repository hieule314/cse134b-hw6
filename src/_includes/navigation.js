export default function navigation(pageId) {
  const currentPage = (id) => id === pageId ? ' aria-current="page"' : "";

  return `<header class="site-explorer">
  <div class="explorer-brand">
    <p class="site-name">
      <a href="/" aria-label="Hieu Le">
        <img class="brand-avatar" src="/assets/images/hieu-avatar.png" width="44" height="44" alt="" />
        <span class="brand-name"><span class="straight-h">H</span>ieu Le<span class="brand-dot" aria-hidden="true">.</span></span>
      </a>
    </p>
  </div>
  <details class="explorer-panel" open>
    <summary class="explorer-title" aria-label="Site explorer"><span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span> EXPLORER</summary>
    <nav aria-label="Main navigation" class="explorer-tree">
      <details class="explorer-folder" open>
        <summary>portfolio/</summary>
        <ul>
          <li><a href="/" aria-label="index.html (Home)"${currentPage("index")}><span class="file-icon" aria-hidden="true">&lt;&gt;</span>index.html</a></li>
          <li><a href="${pageId === "index" ? "#about" : "/#about"}" aria-label="about.html (About me)"><span class="file-icon" aria-hidden="true">&lt;&gt;</span>about.html</a></li>
          <li><a href="${pageId === "index" ? "#selected-work" : "/#selected-work"}" aria-label="projects.html (Selected Work)"><span class="file-icon" aria-hidden="true">&lt;&gt;</span>projects.html</a></li>
          <li><a href="/contact.html"${currentPage("contact")}><span class="file-icon" aria-hidden="true">&lt;&gt;</span>contact.html</a></li>
        </ul>
      </details>
      <details class="explorer-folder" open>
        <summary>coursework/</summary>
        <ul>
          <li><a href="/experiments.html"${currentPage("experiments")}><span class="file-icon" aria-hidden="true">&lt;&gt;</span>experiments.html</a></li>
        </ul>
      </details>
    </nav>
  </details>
  <div class="explorer-bottom">
    <button class="theme-toggle button-secondary" type="button" hidden>Switch to dark theme</button>
    <p class="explorer-social"><a href="https://github.com/hieule314">GitHub <span aria-hidden="true">↗</span></a><a href="https://www.linkedin.com/in/hieule314/">LinkedIn <span aria-hidden="true">↗</span></a></p>
  </div>
</header>`;
}
