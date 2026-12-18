(() => {
  const data = window.PORTFOLIO;
  const byId = id => document.getElementById(id);
  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const arrow = (symbol = "→") => {
    const node = el("span", "", symbol);
    node.setAttribute("aria-hidden", "true");
    return node;
  };
  document.querySelectorAll("[data-bind]").forEach(node => {
    if (data[node.dataset.bind]) node.textContent = data[node.dataset.bind];
  });
  document.title = `${data.name} — Engineering Portfolio`;
  document.querySelector(".brand").setAttribute("aria-label", `${data.name}, home`);
  document.querySelector(".about-intro").textContent = data.about;
  document.querySelectorAll('a[href="https://github.com/yalin01"]').forEach(a => a.href = data.github);

  const experience = byId("experience-list");
  data.experience.forEach(item => {
    const row = el("article", "experience-item");
    const detail = el("div");
    detail.append(el("h3", "", item.name), el("p", "", item.description));
    row.append(el("div", "experience-type", item.type), detail, el("span", "experience-tag", item.tag));
    experience.append(row);
  });
  const education = byId("education-list");
  data.education.forEach(item => {
    const row = el("div", "education-item");
    const detail = el("div");
    detail.append(el("strong", "", item.name), el("p", "", item.degree));
    row.append(el("span", "school-mark", item.mark), detail);
    education.append(row);
  });

  const grid = byId("project-grid"), more = byId("more-projects"), dialog = byId("project-dialog");
  let filter = "All", expanded = false, lastOpener = null;
  function renderProjects() {
    grid.replaceChildren();
    const matches = data.projects.filter(p => filter === "All" || p.categories.includes(filter));
    const featured = matches.filter(p => p.featured);
    const visible = filter === "All" && !expanded && featured.length ? featured : matches;
    visible.forEach((project, index) => {
      const card = el("article", "project-card");
      card.style.setProperty("--card-order", Math.min(index, 5));
      const art = el("div", "project-art");
      art.innerHTML = window.portfolioArt(project.art, `card-${index}`);
      const body = el("div", "project-body");
      const category = el("div", "project-category");
      category.append(el("i"), document.createTextNode(project.category));
      const detail = el("button", "project-detail", "Project details");
      detail.type = "button";
      detail.setAttribute("aria-label", `Project details: ${project.title}`);
      detail.append(arrow());
      detail.addEventListener("click", () => openProject(project, detail));
      const actions = el("div", "project-actions");
      actions.append(detail);
      if (project.game) {
        const play = el("a", "play-link", "Play game");
        play.href = project.game;
        play.append(arrow("↗"));
        actions.append(play);
      }
      body.append(category, el("h3", "", project.title), el("p", "", project.summary), actions);
      card.append(art, body);
      grid.append(card);
      if (data.motion && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        art.addEventListener("pointermove", e => {
          const r = art.getBoundingClientRect();
          art.style.setProperty("--art-x", `${((e.clientX-r.left)/r.width-.5)*9}px`);
          art.style.setProperty("--art-y", `${((e.clientY-r.top)/r.height-.5)*7}px`);
        });
        art.addEventListener("pointerleave", () => {
          art.style.setProperty("--art-x", "0px");
          art.style.setProperty("--art-y", "0px");
        });
      }
    });
    const hasMore = filter === "All" && featured.length > 0 && featured.length < matches.length;
    more.parentElement.hidden = !hasMore;
    more.setAttribute("aria-expanded", String(expanded));
    more.replaceChildren(document.createTextNode(expanded ? "Show featured projects" : "View all projects"), arrow(expanded ? "↑" : "↓"));
  }
  function openProject(project, opener) {
    lastOpener = opener;
    byId("dialog-art").innerHTML = window.portfolioArt(project.art, "dialog");
    byId("dialog-category").textContent = project.category.toUpperCase() + " / PROJECT";
    byId("dialog-title").textContent = project.title;
    byId("dialog-description").textContent = project.description;
    byId("dialog-points").replaceChildren(...project.contributions.map(p => el("li", "", p)));
    byId("dialog-tags").replaceChildren(...project.tools.map(t => el("span", "", t)));
    const link = byId("dialog-link");
    link.replaceChildren();
    if (project.game) {
      const play = el("a", "button button-dark", "Play ANT PICNIC");
      play.href = project.game;
      play.append(arrow("↗"));
      link.append(play);
    }
    if (project.repo) {
      const a = el("a", "button button-dark dialog-repo", "GitHub repository");
      a.href = project.repo;
      a.target = "_blank";
      a.rel = "noreferrer";
      a.append(arrow("↗"));
      link.append(a);
      if (project.repoNote) link.append(el("p", "repo-note", project.repoNote));
    }
    dialog.showModal();
    document.body.classList.add("dialog-open");
    dialog.querySelector(".dialog-close").focus();
  }
  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
    lastOpener?.focus();
    lastOpener = null;
  });
  document.querySelectorAll(".filter").forEach(button => button.addEventListener("click", () => {
    filter = button.dataset.filter;
    expanded = false;
    document.querySelectorAll(".filter").forEach(b => {
      b.classList.toggle("active", b === button);
      b.setAttribute("aria-pressed", String(b === button));
    });
    renderProjects();
  }));
  more.addEventListener("click", () => {
    expanded = !expanded;
    renderProjects();
    if (!expanded) byId("work").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  });
  const menu = document.querySelector(".menu-toggle"), nav = byId("site-nav");
  function closeMenu() {
    menu.setAttribute("aria-expanded", "false");
    nav.classList.remove("open");
  }
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") !== "true";
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  });
  nav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
  document.addEventListener("click", e => { if (!nav.contains(e.target) && !menu.contains(e.target)) closeMenu(); });
  renderProjects();
})();
