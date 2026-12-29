# Procédures

Prérequis : Node `^22.18.0 || >=24.0.0` et npm.

## Installation

Depuis la racine :

- `npm --prefix dev-react-P12 ci`
- `npm --prefix kasa_front ci`
- `cd kasa_front && npx playwright install chromium` (tests dans le navigateur)
- Copier `kasa_front/.env.example` en `kasa_front/.env.local`

## Lancement

- API : `npm run dev:back`, puis http://localhost:4000/docs.html
- Site : `npm run dev:front`, puis http://localhost:3000

Au premier démarrage, l'API remplit sa base et répond 503 pendant ce temps (environ deux minutes sur le poste de développement).

## Contrôles

- `npm run check` : lint, typage, tests unitaires, build
- `npm run check:all` : lint, typage, tests unitaires, build, tests dans le navigateur (port 3000 libre)
- `npm --prefix kasa_front run test:visuel` : écart avec la maquette et position des éléments (images dans `kasa_front/visuel/resultats`)
