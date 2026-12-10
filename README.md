# Portfolio — Kevin Kamdem

Portfolio professionnel statique de Kevin Kamdem, aspirant Cloud Engineer et développeur informatique.

## Aperçu

Le site présente :

- l'identité professionnelle ;
- une présentation des objectifs d'apprentissage ;
- les compétences acquises, en cours d'apprentissage et à explorer ;
- les projets réalisés ou à venir ;
- les formations et certifications lorsque les informations seront disponibles ;
- les moyens de contact.

## Technologies

- HTML5 sémantique
- CSS3
- JavaScript vanilla
- Git et GitHub
- GitHub Pages

## Structure

```text
portfolio-kevin/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   └── icons/
├── README.md
├── .gitignore
└── LICENSE
```

## Utilisation locale

Ouvrir le dossier `portfolio-kevin` dans VS Code puis lancer un serveur local :

```powershell
cd portfolio-kevin
python -m http.server 8000
```

Puis visiter `http://localhost:8000`.

## Personnalisation

- Modifier les informations principales dans `index.html`.
- Ajuster les couleurs et l'apparence dans `css/style.css`.
- Ajouter ou modifier les compétences, projets et certifications dans les tableaux JavaScript de `js/script.js`.
- Ajouter une adresse e-mail réelle dans les sections correspondantes lorsque celle-ci sera confirmée.
- Ajouter des liens LinkedIn uniquement lorsqu'ils auront été fournis.

## Formulaire de contact

Le formulaire est une interface de démonstration. Aucun backend ou service tiers n'est configuré. Il ne prétend pas envoyer de messages avant cette configuration.

## Déploiement GitHub Pages

1. Créer un repository GitHub vide.
2. Initialiser et publier le projet :

```powershell
git init
git add .
git commit -m "Initial commit: portfolio structure"
git branch -M main
git remote add origin https://github.com/galileekamdem/NOM-DU-REPOSITORY.git
git push -u origin main
```

3. Dans GitHub, ouvrir **Settings > Pages**.
4. Sélectionner **Deploy from a branch**.
5. Choisir `main` et `/ (root)`.
6. Attendre la génération du site.

L'URL aura généralement la forme :
`https://galileekamdem.github.io/NOM-DU-REPOSITORY/`

Ce dépôt peut utiliser GitHub Actions : le workflow `.github/workflows/deploy.yml` publie automatiquement le contenu statique sur GitHub Pages lors d'un push sur `main`.

## Auteur

**Kevin Maruis Kamdem** — connu professionnellement sous le nom de **Kevin Kamdem**.

- GitHub : https://github.com/galileekamdem
- LinkedIn : https://www.linkedin.com/in/kevin-maruis-kamdem/
