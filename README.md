# Progresy

> Vos projets ne meurent pas. Ils attendent.

**Progresy** est une application web qui aide à **reprendre les projets déjà commencés** plutôt qu'à en démarrer de nouveaux.

Ce n'est ni un Notion, ni un Trello, ni un GitHub. Ces outils servent à **gérer** un projet actif. Progresy s'attaque au moment d'après : celui où le projet est en pause depuis trois mois, où on n'ose plus l'ouvrir, où on ne sait plus par où le reprendre.

L'application poursuit deux objectifs :

1. **Redonner envie de reprendre.** Rendre visible le chemin déjà parcouru, valoriser l'effort investi, et réduire la reprise à une seule prochaine étape, la plus petite possible.
2. **Ne rien laisser se perdre.** Si un projet est définitivement abandonné par son auteur, il peut être transmis : quelqu'un d'autre le reprend comme point de départ au lieu de repartir de zéro.

Projet développé dans le cadre de l'événement **DevHunt**.

## Stack technique

| Domaine        | Choix                                    |
| -------------- | ---------------------------------------- |
| Build          | Vite 8                                   |
| UI             | React 19                                 |
| Routing        | React Router 7                           |
| Données        | TanStack Query 5 + Axios                 |
| Styles         | Tailwind CSS 4 (config CSS-first)        |
| Composants     | shadcn (style `base-nova`) sur Base UI   |
| Animations     | Framer Motion                            |
| Icônes         | Lucide                                   |
| Qualité        | ESLint 10 (flat config)                  |
| Tests          | Vitest + Testing Library                 |

## Démarrage

```bash
npm install
npm run dev
```

L'application démarre sur http://localhost:5173.

## Scripts

| Commande             | Effet                                                    |
| -------------------- | -------------------------------------------------------- |
| `npm run dev`        | Serveur de développement avec HMR                        |
| `npm run build`      | Build de production dans `dist/`                         |
| `npm run preview`    | Sert le build de production en local                     |
| `npm run lint`       | Analyse ESLint                                           |
| `npm run lint:fix`   | Analyse ESLint avec correction automatique               |
| `npm test`           | Tests unitaires et d'intégration (Vitest)                |
| `npm run test:watch` | Tests en mode surveillance                               |
| `npm run test:smoke` | Rend chaque page côté serveur pour détecter les erreurs  |
| `npm run test:api`   | Vérifie la couche API simulée de bout en bout            |

## Pages

| Route          | Contenu                                                          |
| -------------- | ---------------------------------------------------------------- |
| `/`            | Landing : le positionnement du produit en sept sections           |
| `/dashboard`   | Tableau de bord : projets triés du plus froid au plus chaud       |
| `/mes-projets` | Tous les projets, filtrables par température, avec transmission   |
| `/projets`     | Projets ouverts par d'autres, disponibles à la reprise            |
| `*`            | Page 404                                                          |

## Organisation du code

```
src/
├── api/
│   ├── client.js    Instance Axios : token, gestion d'erreurs lisibles
│   ├── endpoints.js Contrat d'API — sert de spécification au backend
│   ├── index.js     Surface d'appel utilisée par les hooks
│   └── mock/        Backend simulé (données, handlers, adaptateur Axios)
├── assets/          Images et ressources statiques
├── components/
│   ├── brand/       Logo
│   ├── common/      États de chargement, d'erreur et vides
│   ├── landing/     Sections de la page d'accueil
│   ├── layout/      Navbar, footer, coquille applicative
│   ├── projects/    Carte projet
│   ├── theme/       Thème clair/sombre
│   └── ui/          Composants shadcn (primitives réutilisables)
├── config/
│   └── site.js      Identité du produit — le nom se change ici, une seule fois
├── hooks/
│   └── useProjects.js  Requêtes et mutations TanStack Query
├── lib/
│   ├── heat.js      Modèle de chaleur d'un projet
│   └── utils.js     Utilitaires transverses (cn)
├── pages/           Une page par route
├── test/            Configuration et utilitaires de test
├── App.jsx          Déclaration des routes
├── index.css        Thème Tailwind v4 : couleurs, rayons, typographie
└── main.jsx         Point d'entrée + providers (Query, Router)
```

## Données

Aucun backend n'existe encore. Les requêtes sont interceptées par un backend
simulé qui tient son état en mémoire pendant la session : cocher une étape
augmente réellement la progression et réchauffe le projet.

Le remplacement par une vraie API ne demande aucune modification des composants
ni des hooks :

```bash
cp .env.example .env
# puis dans .env :
VITE_API_URL=https://api.exemple.com
VITE_USE_MOCKS=false
```

Les routes attendues sont décrites dans `src/api/endpoints.js`, qui fait office
de contrat pour le backend.

## Conventions

**Thème.** Tailwind v4 se configure en CSS, pas en JavaScript : il n'y a pas de `tailwind.config.js`. Les couleurs, rayons et polices sont déclarés dans `src/index.css` via `@theme inline`, en `oklch`. Le mode sombre passe par la classe `.dark` sur `<html>`.

**Couleur de marque.** Violet, repris du dégradé de `src/assets/hero.png`.

**Échelle de chaleur.** Les variables `--heat-cold` → `--heat-hot` expriment visuellement l'activité d'un projet, du dormant (bleu froid) à l'actif (orange chaud). C'est le langage visuel central du produit.

**Alias d'import.** `@/` pointe vers `src/` (déclaré dans `vite.config.js` et `jsconfig.json`).

**Composants shadcn.** Les objets `cva` sont placés dans un fichier `*-variants.js` séparé du composant, pour que le Fast Refresh de Vite continue de fonctionner.
