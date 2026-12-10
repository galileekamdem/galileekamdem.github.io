"use strict";

const skills = [
  {
    category: "Programming",
    items: [
      { name: "HTML5", status: "learning" },
      { name: "CSS3", status: "learning" },
      { name: "JavaScript", status: "learning" },
      { name: "Python", status: "exploring" }
    ]
  },
  {
    category: "Cloud Computing",
    items: [
      { name: "Cloud concepts", status: "learning" },
      { name: "Networking fundamentals", status: "learning" },
      { name: "Linux", status: "learning" },
      { name: "AWS", status: "exploring" }
    ]
  },
  {
    category: "Operating Systems",
    items: [
      { name: "Windows", status: "acquired" },
      { name: "Linux", status: "learning" }
    ]
  },
  {
    category: "DevOps & Tools",
    items: [
      { name: "VS Code", status: "learning" },
      { name: "Git", status: "learning" },
      { name: "GitHub", status: "learning" }
    ]
  }
];

const projects = [
  {
    name: "Portfolio personnel",
    status: "Projet en cours",
    description: "Site portfolio personnel conçu en HTML, CSS et JavaScript pour présenter mon parcours et mes compétences.",
    technologies: ["HTML5", "CSS3", "JavaScript"],
    repository: null,
    demo: null,
    initial: "KK"
  },
  {
    name: "Projet Cloud",
    status: "À venir",
    description: "Projet provisoire dédié à la mise en pratique des concepts Cloud. Le dépôt sera ajouté lorsqu’il sera confirmé.",
    technologies: ["Cloud", "À définir"],
    repository: null,
    demo: null,
    initial: "C"
  },
  {
    name: "Projet logiciel",
    status: "À venir",
    description: "Projet provisoire de développement logiciel. Les technologies et fonctionnalités seront renseignées lors de sa création.",
    technologies: ["À définir"],
    repository: null,
    demo: null,
    initial: "DEV"
  }
];

const certifications = [
  {
    name: "Formation à renseigner",
    organization: "Organisme à renseigner",
    date: "Date à renseigner",
    description: "Informations provisoires — aucun diplôme ou certification non confirmé.",
    verification: null
  }
];

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderSkills() {
  const grid = document.queryElementById("skills-grid");
  if (!grid) return;

  grid.innerHTML = skills.map(category => `
    <article class="skill-card reveal">
      <h3>${escapeHtml(category.category)}</h3>
      <div class="skill-badges">
        ${category.items.map(item => `
          <span class="skill-badge ${escapeHtml(item.status)}" title="${escapeHtml(item.status)}">
            <i aria-hidden="true"></i>${escapeHtml(item.name)}
          </span>
        `).join("")}
      </div>
    </article>
  `).join("");
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  grid.innerHTML = projects.map(project => `
    <article class="project-card reveal">
      <div class="project-preview" aria-hidden="true"><span>${escapeHtml(project.initial)}</span></div>
      <div class="project-body">
        <p class="project-status">${escapeHtml(project.status)}</p>
        <h3>${escapeHtml(project.name)}</h3>
        <p>${escapeHtml(project.description)}</p>
        <div class="project-tags">
          ${project.technologies.map(tech => `<span>${escapeHtml(tech)}</span>`).join("")}
        </div>
        <div class="project-links">
          ${project.repository
            ? `<a class="project-link" href="${escapeHtml(project.repository)}" target="_blank" rel="noopener noreferrer">Repository ↗</a>`
            : `<span class="project-link disabled">Repository à venir</span>`}
          ${project.demo
            ? `<a class="project-link" href="${escapeHtml(project.demo)}" target="_blank" rel="noopener noreferrer">Démo ↗</a>`
            : `<span class="project-link disabled">Démo à venir</span>`}
        </div>
      </div>
    </article>
  `).join("");
}

function renderCertifications() {
  const list = document.getElementById("certifications-list");
  if (!list) return;

  list.innerHTML = certifications.map(cert => `
    <article class="certification-item reveal">
      <h3>${escapeHtml(cert.name)} <span class="placeholder-label">(provisoire)</span></h3>
      <p>${escapeHtml(cert.organization)} · ${escapeHtml(cert.description)}</p>
      ${cert.verification
        ? `<a class="certification-date" href="${escapeHtml(cert.verification)}" target="_blank" rel="noopener noreferrer">${escapeHtml(cert.date)} ↗</a>`
        : `<span class="certification-date">${escapeHtml(cert.date)}</span>`}
    </article>
  `).join("");
}

function setupNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-links");
  const links = [...document.querySelectorAll(".nav-link")];
  const sections = [...document.querySelectorAll("main section[id]")];
  const header = document.querySelector(".site-header");

  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("open");
      toggle.classList.toggle("active", isOpen);
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
      document.body.classList.toggle("menu-open", isOpen);
    });

    links.forEach(link => link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Ouvrir le menu");
      document.body.classList.remove("menu-open");
    }));
  }

  const updateScrollState = () => {
    if (header) header.classList.toggle("scrolled", window.scrollY > 16);

    let currentId = "";
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 180) currentId = section.id;
    });
    links.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });
  };

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();
}

function setupRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach(element => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  elements.forEach(element => observer.observe(element));
}

function setupBackToTop() {
  const button = document.querySelector(".back-to-top");
  if (!button) return;

  window.addEventListener("scroll", () => {
    button.classList.toggle("visible", window.scrollY > 560);
  }, { passive: true });
  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function setupContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.checkValidity()) {
      status.textContent = "Veuillez renseigner votre nom, votre adresse e-mail valide et votre message.";
      form.reportValidity();
      return;
    }

    status.textContent = "Interface de démonstration : aucun service d’envoi n’est configuré. Renseignez une adresse e-mail ou connectez un service de formulaires pour activer l’envoi.";
  });
}

renderSkills();
renderProjects();
renderCertifications();
setupNavigation();
setupRevealAnimations();
setupBackToTop();
setupContactForm();

const year = document.getElementById("current-year");
if (year) year.textContent = String(new Date().getFullYear());
