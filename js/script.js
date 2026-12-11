"use strict";

const skills = [
  { category: "AWS Cloud", items: ["EC2","S3","VPC","IAM","Lambda","API Gateway","DynamoDB","RDS","CloudFormation","CDK","ECS","EKS","SQS","SNS","Kinesis","QuickSight"].map(name => ({ name, status: "learning" })) },
  { category: "DevOps & Infrastructure as Code", items: ["Terraform","CloudFormation","GitHub Actions","AWS CodePipeline","Docker","Kubernetes","Vagrant"].map(name => ({ name, status: "learning" })) },
  { category: "Programming", items: ["Python","Bash","JavaScript","TypeScript"].map(name => ({ name, status: "learning" })) },
  { category: "Backend Development", items: ["Django","Django Ninja","FastAPI","Express.js"].map(name => ({ name, status: "exploring" })) },
  { category: "Frontend Development", items: ["React.js","React Router v7","Vite","ShadCN UI"].map(name => ({ name, status: "exploring" })) },
  { category: "Data Engineering & Analytics", items: ["AWS Athena","AWS Glue","AWS SageMaker","Amazon QuickSight"].map(name => ({ name, status: "learning" })) },
  { category: "Version Control", items: ["Git","GitHub"].map(name => ({ name, status: "learning" })) }
];

const projects = [
  { name:"Data Engineering on AWS", status:"Projet documenté", description:"Pipeline serverless d'ingestion, de transformation, de catalogage et d'analyse de données.", architecture:"CSV vers S3, déclenchement EventBridge, traitement Lambda, catalogage Glue puis requêtes Athena.", technologies:["S3","Lambda","EventBridge","Glue","Athena","Python"], repository:"https://github.com/galileekamdem/data_Ingineer", initial:"DE" },
  { name:"Real-Time Clickstream Analytics", status:"Projet documenté", description:"Architecture de traitement et d'analyse de données comportementales en temps réel.", architecture:"API Gateway reçoit les événements, Kinesis transporte les flux, Lambda transforme les données, S3 les conserve et Athena/QuickSight les analysent.", technologies:["Kinesis","Lambda","S3","Athena","QuickSight","Python"], repository:"https://github.com/galileekamdem/Real-Time-Clickstream-Analytics-Serverless-Architecture", initial:"RT" },
  { name:"AWS Employee Directory — High Availability", status:"Projet documenté", description:"Architecture AWS conçue pour la haute disponibilité, la résilience et la montée en charge.", architecture:"ALB, groupes Auto Scaling, EC2 sur plusieurs zones, DynamoDB et surveillance CloudWatch.", technologies:["EC2","ALB","Auto Scaling","VPC","DynamoDB","IAM","CloudWatch","SNS","CloudFormation"], repository:"https://github.com/galileekamdem/Configurer-la-haute-disponibilit-pour-votre-App", initial:"HA" },
  { name:"AWS VPC Networking", status:"Projet documenté", description:"Infrastructure réseau AWS avec séparation des sous-réseaux publics et privés.", architecture:"VPC /16, sous-réseau public avec Internet Gateway, sous-réseau privé avec NAT Gateway et tables de routage.", technologies:["VPC","Subnets","Internet Gateway","NAT Gateway","Route Tables"], repository:"https://github.com/galileekamdem/cr-ation-d-un-VPC-et-2-sous-r-seaux-public-priv-IGW-et-NAT-Gateway", initial:"VPC" },
  { name:"AWS Application Security", status:"Laboratoire pratique", description:"Laboratoire de sécurisation d'une application à travers plusieurs services AWS.", architecture:"WordPress sur EC2 derrière un ALB avec RDS, WAF, Secrets Manager, Inspector, Security Hub et AWS Config.", technologies:["EC2","CloudFormation","WAF","Secrets Manager","Inspector","IAM","Config","Security Hub"], repository:"https://github.com/galileekamdem/S-curiser-une-application-avec-plusieurs-services-AWS", initial:"SEC" },
  { name:"S3 Static Website Hosting with CloudFront", status:"Laboratoire pratique", description:"Hébergement d'un site web statique avec Amazon S3 et CloudFront.", architecture:"Création du bucket, configuration statique, synchronisation des fichiers et distribution CloudFront.", technologies:["S3","CloudFront","IAM","Terraform","AWS CLI"], repository:"https://github.com/galileekamdem/AWS_S3_Static_Website_Hosting_with_CloudFront", initial:"CDN" },
  {
    name:"Start Your Docker Journey",
    status:"Travaux pratiques",
    description:"Laboratoire autour des fondamentaux de Docker.",
    architecture:"Travaux pratiques issus du parcours d'introduction à Docker.",
    technologies:["Docker"],
    repository:"https://github.com/galileekamdem/Start-your-docker-journey",
    initial:"DOCK"
  },
   {
    name:"Product Management REST API",
    status:"API déployée — Live",
    description:"Conception et déploiement d'une API REST permettant de créer, consulter, modifier, rechercher et supprimer des produits.",
    architecture:"Architecture backend modulaire avec FastAPI, SQLAlchemy, SQLite, validation Pydantic, tests automatisés Pytest et déploiement cloud sur Render.",
    technologies:["Python 3.12","FastAPI","SQLAlchemy","SQLite","Pydantic","Pytest","GitHub","Render"],
    repository:"https://github.com/galileekamdem/product-management-api",
    demo:"https://product-management-api-69fg.onrender.com/docs",
    initial:"API"
  }
];

const certifications = [
  { name:"AWS Cloud Technical Essentials", organization:"Amazon Web Services", date:"Date non confirmée", description:"Certification à afficher avec le lien de vérification après confirmation.", verification:null },
  { name:"AWS Educate — Introduction to Generative AI", organization:"AWS Educate", date:"Date non confirmée", description:"Certification à afficher avec le lien de vérification après confirmation.", verification:null },
  { name:"Passeport Numérique — 10.000 Codeurs", organization:"10.000 Codeurs", date:"Date non confirmée", description:"Certification à afficher avec le lien de vérification après confirmation.", verification:null }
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
  const grid = document.getElementById("skills-grid");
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
        <p class="project-architecture">${escapeHtml(project.architecture || "")}</p>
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
document.documentElement.classList.add("js-ready");
setupRevealAnimations();
setupBackToTop();
setupContactForm();

const year = document.getElementById("current-year");
if (year) year.textContent = String(new Date().getFullYear());
