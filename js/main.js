document.getElementById("year").textContent = new Date().getFullYear();
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };

const mg = document.getElementById("member-grid");
MEMBERS.forEach(m => {
  const c = el("article", "card");
  c.append(el("h3", "", m.name), el("p", "tags", m.role), el("p", "", m.bio));
  mg.appendChild(c);
});

const pg = document.getElementById("project-grid");
PROJECTS.forEach(p => {
  const c = el("article", "card");
  const h = el("h3"); const a = el("a", "", p.title);
  a.href = p.url; a.target = "_blank"; a.rel = "noopener"; h.appendChild(a);
  c.append(h, el("p", "", p.description), el("p", "tags", "By " + p.owner + " | " + p.tags.join(" / ")));
  pg.appendChild(c);
});

const sw = document.getElementById("skills-wrap");
MEMBERS.forEach(m => {
  sw.appendChild(el("h3", "", m.name));
  const ul = el("ul", "skills");
  m.skills.forEach(s => ul.appendChild(el("li", "", s)));
  sw.appendChild(ul);
});

const cg = document.getElementById("contact-grid");
MEMBERS.forEach(m => {
  const c = el("article", "card");
  c.appendChild(el("h3", "", m.name));
  if (m.email) { const p = el("p"); const a = el("a", "", m.email); a.href = "mailto:" + m.email; p.appendChild(a); c.appendChild(p); }
  if (m.github) { const p = el("p"); const a = el("a", "", "GitHub"); a.href = m.github; p.appendChild(a); c.appendChild(p); }
  cg.appendChild(c);
});

const root = document.documentElement;
const saved = localStorage.getItem("theme");
if (saved) root.dataset.theme = saved;
document.getElementById("theme-toggle").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next; localStorage.setItem("theme", next);
});
