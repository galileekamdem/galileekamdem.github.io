# Portfolio — Kevin Kamdem

Portfolio professionnel statique de Kevin Kamdem, aspirant Cloud Engineer et développeur informatique.

## Aperçu

Le site présente :
- Mon identité professionnelle.
- Mes objectifs d'apprentissage.
- Mes compétences acquises et en cours d'apprentissage.
- Mes projets réalisés.
- Mes formations et certifications.
- Mes moyens de contact.

## Technologies

- HTML5
- CSS3
- JavaScript
- Git et GitHub
- GitHub Pages

## Structure du projet

```text
portfolio-kevin/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   ├── icons/
│   └── documents/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── README.md
├── .gitignore
├── .nojekyll
└── LICENSE
```

## Utilisation locale

Depuis le dossier du projet, lancer :

```bash
python -m http.server 8000
```

Puis ouvrir : http://localhost:8000

## Personnalisation

- Modifier les informations dans `index.html`.
- Modifier le style dans `css/style.css`.
- Modifier les interactions dans `js/script.js`.
- Ajouter les images et documents dans `assets/`.

## Formulaire de contact

Le formulaire est une interface de démonstration. Aucun backend ou service tiers n'est configuré pour l'envoi réel des messages.

## Déploiement GitHub Pages

Le projet utilise GitHub Actions pour automatiser le déploiement.

Le workflow se trouve dans :

`.github/workflows/deploy.yml`

Chaque push sur la branche `main` déclenche le processus de déploiement.

URL du portfolio :

https://galileekamdem.github.io/

## Auteur

**Kevin Maruis Kamdem**

- GitHub : https://github.com/galileekamdem
- LinkedIn : https://www.linkedin.com/in/kevin-maruis-kamdem