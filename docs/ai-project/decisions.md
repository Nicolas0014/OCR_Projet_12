# Décisions techniques

Les décisions D1 à D8 sont listées dans `plan-initial.md` (section 6). Ce journal détaille celles qui sont déjà appliquées.

## D1 - Un seul dépôt

- **Décision** : `kasa_front/`, `dev-react-P12/` et `docs/` dans le même dépôt.
- **Mise à jour du 29/12/2026** : `frontend/` renommé en `kasa_front/` à la demande de l'étudiant. Les commits antérieurs gardent l'ancien nom.
- **Raison** : un seul lien à rendre, et des versions toujours cohérentes entre le site et l'API.
- **Alternative** : deux dépôts, utile si deux équipes travaillaient séparément.
- **Impact** : les 9 commits d'origine du backend sont conservés ; l'envoi vers le dépôt OpenClassrooms est désactivé.
- **À retenir** : « Un dépôt, un historique, un lien. »

## D2 - Next.js est le seul interlocuteur de l'API

- **Décision** : les composants serveur appellent Express ; le navigateur ne l'appelle jamais.
- **Raison** : l'API n'autorise pas les appels venant d'un autre site (pas de CORS), et son adresse reste privée.
- **Alternative** : appels directs depuis le navigateur, avec CORS à ouvrir sur l'API.
- **Impact** : code de lecture marqué « réservé au serveur » dans `kasa_front/lib/`.
- **À retenir** : « Next.js est le guichet unique entre le visiteur et l'API. »

## D6 - Adresses par slug

- **Décision** : l'adresse utilise `appartement-cosy` ; Next.js retrouve l'identifiant `c67ab8a7` dans la liste, puis demande le détail.
- **Raison** : adresse lisible, meilleure pour le référencement, sans modifier le backend.
- **Alternative** : ajouter une recherche par slug dans Express.
- **Impact** : un slug inconnu mène à une page 404.
- **À retenir** : « L'adresse est faite pour les humains, l'identifiant pour la base. »

## D7 - Deux niveaux de tests

- **Décision** : Vitest pour les fonctions et composants, Playwright pour le site construit dans un vrai navigateur.
- **Raison** : rapidité d'un côté, preuve de fonctionnement de l'autre. Vitest ne prend pas en charge les composants serveur asynchrones.
- **Alternative** : Jest et Cypress.
- **Impact** : `npm run check:all` exécute tout. Vitest 4 et jsdom 29 sont retenus car les versions suivantes excluent Node 25.
- **À retenir** : « Les pièces séparément, puis la voiture sur la route. »

## D9 - Cache court des logements

- **Décision** : Next.js garde les réponses de l'API en mémoire. Côté serveur, elles sont rafraîchies à la première visite après une minute ; le navigateur peut garder les siennes jusqu'à cinq minutes.
- **Raison** : pages rapides et moins d'appels à l'API.
- **Alternative** : interroger l'API à chaque visite (plus lent) ou garder plus longtemps (données périmées).
- **Impact** : une erreur n'est pas conservée. En revanche, l'API doit être allumée pendant la construction du site si une page prérendue lit les logements.
- **À retenir** : « On relit l'API au plus une fois par minute environ, pas à chaque visiteur. »

## D10 - Deux contrôles de conformité à la maquette

- **Décision** : moins de 5 % de pixels différents, et chaque élément principal visible à 2 px près de sa place dans Figma.
- **Raison** : la relecture du lot 2 a montré qu'une page sans aucun texte passait sous les 5 %.
- **Alternative** : baisser le seuil, sans effet, car la page sans texte obtenait un meilleur score que la vraie.
- **Impact** : les deux contrôles doivent réussir pour chaque écran.
- **À retenir** : « Un pourcentage global peut être bon alors qu'il manque du contenu. »
