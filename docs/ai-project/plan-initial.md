# Plan initial - Kasa

État : **VALIDÉ le 29/12/2026**, avec les recommandations C1 à C12 et un dépôt unique ; sprint 1 en premier.
Date de l'analyse : 29/12/2026.

## 1. Sources analysées

| Source | État |
|---|---|
| Consigne | Transcrite dans `docs/consigne.md` |
| Backlog Notion | Lu ; sprint relevé fiche par fiche (les vues « Sprint 1 » et « Sprint 2 » publiques affichent toutes deux les 12 stories) |
| Fiche d'autoévaluation (PDF) | Lue |
| Maquettes Figma | Consultables dans le navigateur ; accès refusé au connecteur Figma |
| Backend `dev-react-P12` | Code lu, API lancée et interrogée |
| Cours et supports pédagogiques | Non fournis |

## 2. Exigences

### Sprint 1 (obligatoire)

| ID | Story | Points à respecter |
|---|---|---|
| S1-1 | Afficher les logements | Cartes avec image, titre, prix, cœur ; `alt` |
| S1-2 | Ajouter aux favoris | Cœur rouge, présence dans « Vos favoris », Context + localStorage, tests unitaires |
| S1-3 | Naviguer vers un logement | Clic sur une carte vers le détail |
| S1-4 | Détails d'une propriété | Photos, description, équipements, prix ; carrousel en boucle, hauteur fixe, images centrées et coupées, clavier, pas de flèches s'il n'y a qu'une image ; collapses animés ; tests unitaires |
| S1-5 | Contacter l'hôte | « Envoyer un message » renvoie vers la messagerie ; bouton accessible |
| S1-6 | Se connecter | Formulaire fonctionnel, message si identifiants invalides, mot de passe sécurisé |

### Sprint 2 (optionnel)

| ID | Story | Points à respecter |
|---|---|---|
| S2-1 | Afficher les favoris | Liste, retrait, stockage persistant |
| S2-2 | S'inscrire | Validation, email de confirmation, RGPD |
| S2-3 | Ajouter une propriété | Titre, description, localisation, prix, photos, équipements obligatoires et validés |
| S2-4 | Ajouter des photos | Bouton fonctionnel, aperçu, limite de taille |
| S2-5 | Sélectionner des équipements | Cases à cocher, liste prédéfinie, enregistrement |
| S2-6 | Envoyer un message | Champ, envoi, historique ; modification du backend nécessaire |

### Exigences transverses

| ID | Exigence | Source |
|---|---|---|
| T-1 | Next.js et React, rendu serveur autant que possible | Consigne, Notion |
| T-2 | `next/image`, chargement paresseux, loader ou skeleton | Consigne, Notion |
| T-3 | Metadata dynamiques, slug, sitemap, Schema.org | Consigne, Notion |
| T-4 | Lighthouse vert (performance, SEO, accessibilité ; « tous les scores » selon Notion) | Notion, autoévaluation |
| T-5 | WCAG 2.1 AA ; WAVE sans erreur ni erreur de contraste | Notion, autoévaluation |
| T-6 | Desktop, tablette et mobile | Notion |
| T-7 | JSDoc et/ou Storybook ; logique complexe commentée | Consigne, autoévaluation |
| T-8 | README : description, prérequis, installation, lancement | Autoévaluation |
| T-9 | Site visible en ligne | Consigne |
| T-10 | Conformité à la maquette | Consigne, autoévaluation |

## 3. Constats sur l'existant

### Frontend

Next.js 16.5.3, React 19.3.1, TypeScript, Tailwind CSS 4, ESLint, App Router. Lint, typage et build vérifiés sans erreur. Contenu : modèle par défaut uniquement.

### Backend

Express 5, SQLite, JWT. 20 logements ; 99 images distinctes, toutes accessibles. Deux logements n'ont qu'une image : `cheap-chambre-paris-20` et `magnifique-appartement-rivoli`.

- Le détail se demande par `id` ; demander un `slug` renvoie 404.
- Aucun en-tête CORS : un navigateur ne peut pas appeler l'API depuis une autre origine.
- Port 3000 par défaut, comme Next.js.
- Le premier démarrage a mis environ deux minutes à remplir la base sur ce poste ; l'API répond 503 pendant ce temps.
- Les hôtes de démonstration n'ont ni email ni mot de passe : aucun compte utilisable n'existe au départ.
- `data/kasa.sqlite3` n'est pas ignoré par Git.

### Sécurité du backend (lecture du code, non exploité)

| Constat | Emplacement |
|---|---|
| Tout `owner` peut modifier ou supprimer le logement d'un autre ; `getPropertyOwnerId` existe mais n'est pas utilisé | `routes/api.js`, `controllers/propertiesController.js` |
| Une note peut être postée sans connexion au nom de n'importe quel `user_id` | `routes/api.js`, `services/ratingsService.js` |
| Un `client` peut se donner le rôle `owner` | `services/usersService.js` |
| L'upload vérifie le type déclaré par le client mais garde l'extension d'origine : un fichier HTML pourrait être servi | `controllers/uploadsController.js` |
| Secret JWT par défaut écrit dans le code | `services/authService.js`, `middlewares/auth.js` |
| Le jeton de réinitialisation est renvoyé dans la réponse hors production | `services/authService.js` |
| 21 vulnérabilités de dépendances signalées par `npm audit` (2 critiques, 13 élevées) | `package-lock.json` |

### Maquettes

19 écrans : accueil, logement, ajout de propriété, à propos, 404, connexion, inscription, favoris (1440 px et 390 px), messagerie (1059 x 814 en desktop, liste et détail en mobile). Aucune maquette tablette.

Largeurs lues : accueil desktop 1440, logement mobile 390, favoris mobile 390, messagerie mobile détail 390, messagerie desktop 1059. Les autres sont déduites de l'aperçu et seront mesurées au lot 0.

## 4. Contradictions et options

| N° | Contradiction | Options | Recommandation |
|---|---|---|---|
| C1 | « Vos favoris » est requis au sprint 1, la page favoris est au sprint 2 | Attendre / avancer la page | Avancer S2-1 |
| C2 | Le bouton de contact doit mener à la messagerie, classée au sprint 2 | Page d'attente / messagerie complète | Page d'accueil de messagerie simple, puis S2-6 |
| C3 | La maquette montre une mosaïque ; Notion exige un carrousel | Mosaïque + visionneuse / grande image = carrousel | Grande image = carrousel, vignettes pour naviguer |
| C4 | Le détail doit afficher le prix ; la maquette ne le montre pas | Suivre Notion / suivre la maquette | Afficher le prix, écart visuel documenté |
| C5 | Notion exige des collapses ; la maquette montre des blocs ouverts | Fermés / ouverts par défaut | Ouverts par défaut, refermables |
| C6 | Page de connexion au sprint 1, inscription au sprint 2, aucun compte de démonstration | Compte de test / avancer l'inscription | Compte de démonstration créé par script local, sans secret dans Git |
| C7 | L'inscription demande nom et prénom, sans rôle ; l'API attend `name` et un `role` | Assembler le nom / modifier la base | Assembler ; choix du rôle à trancher avec le lot 8 |
| C8 | Email de confirmation exigé, aucun envoi dans l'API | Service email / simulation signalée | À trancher avant le lot 8 |
| C9 | L'ajout demande un code postal, absent de l'API | Intégrer à la localisation / nouveau champ | Intégrer à la localisation |
| C10 | Tablette exigée sans maquette | Comportement déduit | Vérification fonctionnelle, sans score visuel |
| C11 | La maquette montre 12 cartes, l'API en renvoie 20 | - | Comparaison visuelle avec un jeu de données calé sur la maquette |
| C12 | « À propos » et 404 sont maquettés mais absents du backlog | Les faire / les ignorer | Les faire : le menu pointe vers « À propos » |

## 5. Architecture cible

```
Navigateur
   |  HTML déjà rendu, puis interactions (carrousel, cœurs, formulaires)
   v
Next.js (kasa_front/)
   |- Composants serveur : pages, SEO, lecture des logements
   |- Composants client  : carrousel, collapse, favoris, menu mobile
   |- Session            : cookie httpOnly contenant le JWT
   |  appels de serveur à serveur
   v
Express (dev-react-P12/)  ->  SQLite
```

Organisation du dépôt proposée :

```
OCR_Projet_12/
  kasa_front/       application Next.js
  dev-react-P12/    backend, historique d'origine conservé
  docs/             consigne et mémoire du projet
```

## 6. Décisions techniques à comprendre

| N° | Décision proposée | Raison | Principale alternative |
|---|---|---|---|
| D1 | Un seul dépôt pour front, back et docs | Un lien unique à rendre, versions cohérentes | Deux dépôts |
| D2 | Le navigateur ne parle qu'à Next.js | Pas de CORS, API et jeton protégés | Appels directs à Express |
| D3 | Pages rendues par le serveur, interactivité isolée | SEO et performance | Application entièrement côté client |
| D4 | JWT dans un cookie `httpOnly` | Illisible par un script injecté | localStorage |
| D5 | Favoris dans Context + localStorage | Exigé par Notion ; fonctionne sans compte | Favoris de l'API |
| D6 | URL par slug, résolu en `id` côté Next.js | SEO, backend inchangé | Nouvelle route Express |
| D7 | Vitest + Testing Library, Playwright | Tests unitaires rapides, puis parcours réels et captures | Jest, Cypress |
| D8 | Front sur Vercel, backend sur un hébergeur Node | La connexion a besoin d'une vraie API | Données simulées, autorisées par la consigne |

## 7. Lots

Contrôles communs à chaque lot : lint, typage, tests, build, relecture aveugle (3 passes au plus). État de tous les lots : **NON COMMENCÉ**.

| Lot | Objectif | Exigences | Fichiers estimés | Dépend de | Critères et tests |
|---|---|---|---|---|---|
| 0 | Socle : Git, outils de test, port, variables d'environnement, export des maquettes | T-1 | racine, configs `kasa_front/` | Validation, accès GitHub et Figma | Une commande par contrôle, toutes réussies |
| 1 | Service API et types | S1-1, T-1 | `kasa_front/lib/` | 0 | 20 logements lus ; API arrêtée et slug inconnu gérés ; tests unitaires |
| 2 | Charte, header, menu mobile, footer, 404, à propos | T-6, T-10 | `app/layout`, `components/layout/`, `app/a-propos` | 0 | Navigation clavier ; rendu à 390, 768 et 1440 px |
| 3 | Accueil et cartes | S1-1, S1-3, T-2 | `app/page`, `components/property/` | 1, 2 | 20 cartes, liens valides, skeleton, console sans avertissement |
| 4 | Page logement, carrousel, collapse, contact | S1-4, S1-5, T-3 | `app/logements/[slug]`, `components/carousel/` | 1, 2 | Boucle, clavier, cas d'une seule image, 404 ; tests unitaires |
| 5 | Favoris et page favoris | S1-2, S2-1 | `context/`, `app/favoris` | 3 | Persistance après rechargement, stockage corrompu géré ; tests unitaires |
| 6 | Connexion et session | S1-6 | `app/connexion`, `lib/session` | 1, 2 | Succès, échec, déconnexion ; cookie `httpOnly` |
| 7 | SEO, accessibilité, performance, documentation | T-2 à T-5, T-7, T-8 | sitemap, metadata, README | 3 à 6 | Lighthouse 90+ ; aucune erreur WAVE |
| 8 | Sprint 2 : inscription | S2-2 | `app/inscription` | 6 | Validation, email déjà utilisé, consentement |
| 9 | Sprint 2 : ajout de propriété, photos, équipements | S2-3 à S2-5 | `app/ajouter`, corrections backend | 6 | Rôle vérifié, types et tailles refusés, logement visible |
| 10 | Sprint 2 : messagerie | S2-6 | `app/messagerie`, tables et routes backend | 6 | Accès limité aux participants, historique conservé |
| 11 | Mise en ligne et audits finaux | T-9, T-10 | configuration | 7, puis 8 à 10 si retenus | Site en ligne, écart visuel < 5 %, audit de sécurité traité |

### Parallélisation

- Lots 1 et 2 ensemble.
- Lots 3, 4 et 6 ensemble, une fois l'interface de la carte et du bouton favori fixée.
- Lots 5 puis 7 seuls : ils touchent des fichiers communs.
- Lots 8, 9 et 10 : frontends en parallèle, modifications du backend une à la fois.

## 8. Mesure visuelle proposée

Capture Playwright pleine page aux dimensions de la maquette, comparée avec `pixelmatch` (seuil 0,1, anticrénelage ignoré). Score = pixels différents / pixels totaux. Hauteurs différentes : la zone manquante compte comme différente. Prix, collapses et flèches de carrousel ne sont pas masqués ; leur effet est signalé.

## 9. Risques

| Risque | Conséquence | Réponse |
|---|---|---|
| Maquettes non exportables par le connecteur | Mesure des 5 % impossible | Copie du fichier dans le compte Figma ou export PNG |
| Exigences contraires à la maquette (C3 à C5) | Page logement au-dessus de 5 % | Écart mesuré et signalé, jamais masqué |
| SQLite sur un hébergement sans disque durable | Données perdues au redémarrage | Choix de l'hébergeur avant le lot 11 |
| Failles du backend | Exposition une fois en ligne | Correction avant publication |
| Next.js 16 très récent | Habitudes et tutoriels obsolètes | Lire la documentation fournie dans le paquet installé |
| Couleurs de la maquette insuffisamment contrastées | Conflit entre T-5 et T-10 | Mesurer au lot 2 ; l'accessibilité prime |
