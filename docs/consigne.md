# Consigne du devoir

> Option B - Mission (cas fictif) - Développez une plateforme de réservation avec React
>
> Transcription de l'énoncé OpenClassrooms fourni. Seule la mise en forme a été ajoutée ; les titres d'étapes marqués « (titre ajouté) » ne figurent pas dans le texte transmis.

## Journal de l'IA (27/05/2026)

Nous mettons à votre disposition un [modèle — lien absent du texte transmis] que vous pouvez dupliquer et personnaliser avec un compte Notion gratuit.

Il vous servira à documenter vos usages de l'IA projet par projet : ce que vous avez demandé, ce que l'outil a produit, ce que vous en avez fait, et comment vous l'avez vérifié.

L'objectif : utiliser l'IA de façon réfléchie et garder une trace claire de votre démarche, pour vous et pour votre mentor / évaluateur.

Nous aimerions beaucoup vos retours pour améliorer ce modèle : vous pouvez compléter [lien absent du texte transmis].

## Comment allez-vous procéder ?

Cette mission suit un scénario de projet professionnel. Vous pouvez suivre les étapes pour vous aider à réaliser vos livrables.

Avant de démarrer, nous vous conseillons de :

- lire toute la mission et ses documents liés ;
- prendre des notes sur ce que vous avez compris ;
- consulter les étapes pour vous guider ;
- préparer une liste de questions pour votre première session de mentorat.

## Prêt à mener la mission ?

Vous êtes développeur front-end freelance pour Kasa, une entreprise de location d'appartements et de maisons entre particuliers.

Avec plus de 500 nouvelles annonces chaque jour, Kasa fait partie des leaders du marché en France.

L'occasion parfaite pour vous d'ajouter une belle référence à votre portfolio de freelance !

Le site de Kasa a été conçu il y a plus de 10 ans en ASP.NET, avec un code devenu difficile à maintenir. Laura, la CTO, a décidé de lancer une refonte complète en JavaScript moderne, avec un back-end en Express.js déjà disponible et documenté, et un front-end en Next.js.

Un nouveau design a également été créé par un designer de chez Kasa.

**Votre mission : développer la nouvelle interface, branchée sur l'API, avec un code optimisé pour la performance, l'accessibilité et le SEO.**

## Mail de Laura

**Objet :** Brief refonte site Kasa
**De :** Laura
**À :** Moi

Hello,

Bienvenue dans l'aventure Kasa !

Je suis ravie de t'accueillir sur ce projet stratégique pour nous. Notre objectif est clair : moderniser totalement notre plateforme afin de rester compétitifs et d'améliorer l'expérience de nos utilisateurs.

Voici la situation :

- Nous avons finalisé la mise en place d'une API Express.js, déjà documentée, qui gère les utilisateurs et les propriétés - le code est en pièce jointe.
- L'API prend en charge trois rôles : Owner (propriétaire), Client (utilisateur qui consulte et réserve), et Admin.
- Nous avons des maquettes prêtes sur Figma, avec un design pensé pour être clair, moderne et accessible - disponible en pièce jointe.

Le développement s'organise en deux sprints :

- La priorité est le sprint 1, sur lequel tu dois te concentrer pour l'instant.
- S'il te reste du temps, tu peux commencer le sprint 2 qui n'est pas prio pour l'instant.

L'ensemble des tâches ont déjà été découpées sur le sprint backlog en pièce jointe, sur lequel tu trouveras également des contraintes et détails techniques à respecter.

Bonne chance,

Laura
CTO, Kasa

Pièces jointes :

- [Code du back-end](https://github.com/OpenClassrooms-Student-Center/dev-react-P12)
- [Maquettes de l'application](https://www.figma.com/design/UEw5iG40U3V0NeqBr91rd9/KASA-NEW?t=mCFOXmLy3OOMsN9x-0)
- [Product Backlog](https://www.notion.so/openclassrooms/Product-Backlog-Kasa-25d484f1fa6180c7924beb3ae178fa58)

Ça y est, vous avez toutes les informations nécessaires, vous pouvez démarrer votre développement ! Vous pouvez suivre les étapes ci-dessous.

## Étapes

### Étape 1 - Connexion à l'API (titre ajouté)

Lancez le backend et mettez en place la communication avec l'API pour récupérer les données des propriétés depuis le backend.

**Résultat attendu**

- Une connexion à l'API depuis le projet Next qui permet de récupérer les données des propriétés.
- Les données des propriétés affichées en console ou dans une page temporaire.

**Recommandations**

- Pensez dès le départ à la manière dont vous développerez votre service pour communiquer avec l'API.

**Ressources** : [documentation Next.js](https://nextjs.org/docs) sur la récupération de données avec Next.

### Étape 2 - Mise en page globale (titre ajouté)

Dans cette étape vous commencerez à intégrer le design du projet existant sur Figma, avec les principaux composants d'interface qui seront réutilisés.

**Résultat attendu**

- La mise en page globale des éléments comme les header et footer est correcte sur tous les types de supports.
- Les styles généraux sont conformes à la maquette.

**Recommandations**

- Pensez dès le départ à bien analyser les composants qui sont réutilisables ainsi que les composants qui doivent être considérés comme clients ou serveur.

**Ressources** : [documentation Next.js](https://nextjs.org/docs) sur les layout des pages avec Next.

### Étape 3 - Liste des propriétés (titre ajouté)

Dans cette étape vous commencerez à travailler avec du contenu dynamique venant de l'API, vous mettrez en place la liste des propriétés.

**Résultat attendu**

- La page d'accueil doit s'afficher avec toutes les propriétés ;
- La page doit être responsive.

**Recommandations**

- Pensez à optimiser les images avec `next/image`.
- Pensez à gérer l'état de chargement avec un loader ou skeleton.

**Points de vigilance**

- Vérifiez qu'il n'y ait pas de warning au chargement des propriétés.

**Ressources** : [documentation Next.js](https://nextjs.org/docs) sur les layout des pages avec Next.

### Étape 4 - Détail d'une propriété (titre ajouté)

Maintenant nous allons ajouter une nouvelle page : le détail d'une propriété qui permettra de voir l'ensemble de ses informations.

**Résultat attendu**

- La page de détail de la propriété avec un carrousel dynamique.
- La page doit être optimisée pour le SEO.
- Le carrousel dynamique doit intégrer des tests unitaires.

**Recommandations**

- Pensez à utiliser le slug pour les propriétés.
- Utilisez `generateMetadata` pour créer un SEO dynamique.

**Points de vigilance**

- Veuillez respecter les règles d'affichage du carrousel, en particulier le cas où il n'y a qu'une image.

**Ressources** : [documentation Next.js](https://nextjs.org/docs) sur l'optimisation du site pour le SEO.

### Étape 5 - Favoris (titre ajouté)

Maintenant que nous avons la structure complète de notre site, il est temps d'y ajouter une feature importante : les favoris.

**Résultat attendu**

- Il est possible d'ajouter des favoris.
- Lorsque l'on quitte le site et que l'on revient plus tard, les favoris que l'on avait sélectionnés s'affichent à nouveau comme tels.
- La fonctionnalité des favoris est testée avec des tests unitaires.

**Recommandations**

- Utilisez `localStorage` pour faire persister vos choix.

**Ressources** : [documentation Next.js](https://nextjs.org/docs/app/getting-started/images) sur les images.

### Étape 6 - SEO (titre ajouté)

Afin de pouvoir donner toutes ses chances à la plateforme, il va être important d'optimiser le SEO.

**Résultat attendu**

- un sitemap est disponible sur votre site ;
- les pages doivent être rendues autant que possible côté serveur ;
- les microdonnées basées sur schema.org sont utilisées ;
- les résultats Lighthouse sont au vert.

**Recommandations**

- Vérifiez Lighthouse et suivez les recommandations d'optimisations ;
- Testez vos microdonnées avec [les tests des résultats enrichis Google](https://search.google.com/test/rich-results).

**Ressources**

- [Documentation Next.js](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap) sur les sitemaps.
- Le site Schema.org pour les structures de données.

### Étape 7 - Accessibilité (titre ajouté)

**Résultat attendu**

- Le site ne comporte pas d'erreur d'accessibilité.

**Recommandations**

- Vérifiez Lighthouse ou Wave et suivez les recommandations. Vous pouvez également vous aider de AChecker.
- Utilisez un outil comme Wave pour vérifier l'accessibilité et corrigez si besoin.

### Étape 8 - Documentation du code (titre ajouté)

**Résultat attendu**

- Le code du site est documenté.

**Recommandations**

- Utilisez JSDoc et/ou Storybook pour votre documentation.

**Ressources**

- [Documentation JSDoc](https://jsdoc.app/) ;
- Site officiel de [Storybook](https://storybook.js.org/), outils de documentation pour les composants UI.

### Étape 9 - Mise en ligne (titre ajouté)

**Résultat attendu**

- Votre site est visible en ligne.

**Recommandations**

- Si vous ne souhaitez pas publier le back-end de l'application sur un serveur en ligne il vous faudra faire un mock des données si vous désirez que votre site soit visible sans que vous soyez obligé de lancer votre serveur local.
- Vous pouvez utiliser Vercel pour le déploiement, ou tout autre outil adapté à votre projet.

**Ressources** : [documentation Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs) pour déployer un site Next.js.

## Avant de rendre

Pour vérifier que vous n'avez rien oublié dans la réalisation de votre exercice, téléchargez et complétez [la fiche d'autoévaluation](https://course.oc-static.com/projects/2288_Dev_React/P12/Dev+React+P12+-+Cas+fictif+-+Fiche+d%27auto-e%CC%81valuation.pdf).

Parlez-en avec votre mentor durant votre dernière session de mentorat.
