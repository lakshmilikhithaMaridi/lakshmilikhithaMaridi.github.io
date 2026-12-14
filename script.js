const username = "lakshmilikhithaMaridi";
const projectGrid = document.querySelector("#project-grid");

function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function projectCard(repo, index) {
  const description = repo.description || "A project I'm exploring and building.";
  const language = repo.language || "Explore";
  return `<article class="project-card">
    <span class="project-number">${String(index + 1).padStart(2, "0")}</span>
    <div class="project-card-body"><p class="project-kicker">${escapeHtml(repo.fork ? "COMMUNITY PROJECT" : "FROM GITHUB")}</p>
      <h3>${escapeHtml(repo.name.replace(/[-_]/g, " "))}</h3>
      <p class="project-description">${escapeHtml(description)}</p>
      <span class="project-language">${escapeHtml(language)}</span>
    </div>
    <a class="project-arrow" href="${escapeHtml(repo.html_url)}" target="_blank" rel="noreferrer" aria-label="View ${escapeHtml(repo.name)} on GitHub">-></a>
  </article>`;
}

async function loadProjects() {
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=4`);
    if (!response.ok) throw new Error("GitHub projects could not be loaded.");
    const repositories = (await response.json())
      .filter((repo) => !repo.archived)
      .slice(0, 3);
    if (!repositories.length) throw new Error("No public projects are available yet.");
    projectGrid.innerHTML = repositories.map(projectCard).join("") + `
      <article class="project-card project-note"><span class="note-icon" aria-hidden="true">*</span><div><p class="project-kicker">MORE TO COME</p><h3>Every project<br>starts somewhere.</h3><p class="project-description">I'm adding new work as I learn. Check back to see what's next.</p></div><a class="text-link" href="https://github.com/${username}" target="_blank" rel="noreferrer">Find me on GitHub <span aria-hidden="true">-></span></a></article>`;
  } catch {
    projectGrid.innerHTML = `<p class="project-error">Projects couldn't load right now. You can still <a href="https://github.com/${username}?tab=repositories" target="_blank" rel="noreferrer"><strong>explore my repositories on GitHub -></strong></a>.</p>
      <article class="project-card project-note"><span class="note-icon" aria-hidden="true">*</span><div><p class="project-kicker">MORE TO COME</p><h3>Every project<br>starts somewhere.</h3><p class="project-description">I'm adding new work as I learn. Check back to see what's next.</p></div><a class="text-link" href="https://github.com/${username}" target="_blank" rel="noreferrer">Find me on GitHub <span aria-hidden="true">-></span></a></article>`;
  }
}

document.querySelector("#year").textContent = new Date().getFullYear();
loadProjects();

