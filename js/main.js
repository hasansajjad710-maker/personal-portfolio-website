document.getElementById("year").textContent = new Date().getFullYear();

const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};
const initials = name => {
  const w = name.trim().split(/\s+/);
  return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : "")).toUpperCase();
};
const mono = (name, large) => {
  const m = el("span", "mono" + (large ? " mono-lg" : ""), initials(name));
  m.setAttribute("aria-hidden", "true");
  return m;
};
const link = (text, href, external) => {
  const a = el("a", "", text);
  a.href = href;
  if (external) { a.target = "_blank"; a.rel = "noopener"; }
  return a;
};

// Hero: member chips
const crew = document.getElementById("crew");
MEMBERS.forEach(m => {
  const li = el("li");
  li.append(mono(m.name), el("span", "", m.name));
  crew.appendChild(li);
});

// Hero: repository button (uses the first project's URL from data.js)
const repo = document.getElementById("repo-link");
if (PROJECTS.length && PROJECTS[0].url) {
  repo.href = PROJECTS[0].url;
  repo.hidden = false;
}

// About: member cards
const mg = document.getElementById("member-grid");
MEMBERS.forEach(m => {
  const c = el("article", "person");
  c.append(mono(m.name, true), el("h3", "", m.name), el("p", "", m.role || "First-semester student"));
  if (m.bio) c.appendChild(el("p", "bio", m.bio));
  mg.appendChild(c);
});

// Projects
const pg = document.getElementById("project-grid");
PROJECTS.forEach(p => {
  const c = el("article", "project");
  const text = el("div");
  const h = el("h3");
  h.appendChild(link(p.title, p.url, true));
  const tags = el("ul", "tags");
  p.tags.forEach(t => tags.appendChild(el("li", "", t)));
  const by = el("p", "by", "By " + (p.owners || p.owner || ""));
  const btn = link("View the repository", p.url, true);
  btn.className = "btn";
  text.append(h, el("p", "", p.description), tags, by, btn);

  const prev = el("div", "preview");
  prev.setAttribute("aria-hidden", "true");
  const bar = el("div", "preview-bar");
  bar.append(el("span"), el("span"), el("span"));
  prev.append(bar, el("div", "preview-body"));

  c.append(text, prev);
  pg.appendChild(c);
});

// Skills
const sw = document.getElementById("skills-wrap");
MEMBERS.forEach(m => {
  const row = el("div", "skill-row");
  const who = el("div", "skill-who");
  who.append(mono(m.name), el("h3", "", m.name));
  const ul = el("ul", "skills");
  m.skills.forEach(s => ul.appendChild(el("li", "", s)));
  row.append(who, ul);
  sw.appendChild(row);
});

// Contact
const cg = document.getElementById("contact-grid");
MEMBERS.forEach(m => {
  const c = el("article", "contact-row");
  const info = el("div", "contact-info");
  info.appendChild(el("h3", "", m.name));
  if (m.email) info.appendChild(link(m.email, "mailto:" + m.email));
  if (m.github) info.appendChild(link("GitHub", m.github, true));
  c.append(mono(m.name), info);
  cg.appendChild(c);
});

// Theme toggle (dark = dusk is the default)
const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");
const paint = () => {
  const dark = root.dataset.theme !== "light";
  toggle.textContent = dark ? "\u2606" : "\u263E";
  toggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = dark ? "#170a22" : "#fff4f0";
};
toggle.addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
  paint();
});
paint();

// Highlight the nav link of the section on screen
const links = [...document.querySelectorAll(".nav nav a")];
const sections = links.map(a => document.querySelector(a.getAttribute("href")));
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => s && io.observe(s));
}
