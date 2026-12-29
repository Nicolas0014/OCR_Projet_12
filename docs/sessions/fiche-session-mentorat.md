# Fiche de session - API Kasa

## 1. Ce que le projet attend

Créer le nouveau site Kasa en Next.js, branché sur une API Express déjà fournie, en suivant la maquette Figma. Priorités : performance, accessibilité, référencement.

**Sprint 1 (obligatoire)** : liste des logements, favoris, accès au détail, page logement avec carrousel, bouton de contact, connexion.

**Sprint 2 (optionnel)** : page favoris, inscription, ajout d'un logement avec photos et équipements, messagerie.

**À rendre**

| Livrable | Ce qui sera vérifié |
|---|---|
| Lien du dépôt GitHub | Tests du carrousel et des favoris, code documenté, Lighthouse vert, WAVE sans erreur |
| README | Description, prérequis, installation, lancement |
| Lien du site en ligne | Visible et conforme à la maquette |
| Fiche d'autoévaluation | Complétée |

## 2. Démarrer le backend

Depuis le dossier `dev-react-P12` : `npm start`, puis ouvrir http://localhost:3000/docs.html

Au tout premier lancement, la base se remplit : compter environ deux minutes sur ce poste. Avant la fin, l'API répond « Database not ready ».

## 3. Comprendre Swagger

Swagger est le mode d'emploi interactif de l'API : il liste chaque adresse, ce qu'elle attend et ce qu'elle renvoie, et permet de l'essayer.

![Vue d'ensemble de Swagger](captures/1-swagger-vue-ensemble.jpg)

- **GET** lit, **POST** crée ou envoie, **PATCH** modifie, **DELETE** supprime.
- **Cadenas** : il faut être connecté. Le jeton obtenu à la connexion se colle dans « Authorize ».
- **« Try it out » puis « Execute »** : envoie une vraie requête.
- **Codes** : 200 réussi, 201 créé, 400 demande incorrecte, 401 non connecté ou mauvais identifiants, 403 droits insuffisants, 404 introuvable.

## 4. Les API que le site utilisera

| API | Rôle sur le site | Sprint | Connexion |
|---|---|---|---|
| `GET /api/properties` | Accueil : les 20 logements | 1 | Non |
| `GET /api/properties/{id}` | Page logement | 1 | Non |
| `POST /auth/login` | Connexion | 1 | Non |
| `POST /auth/register` | Inscription | 2 | Non |
| `POST /api/uploads/image` | Envoi d'une photo | 2 | Propriétaire ou admin |
| `POST /api/properties` | Ajout d'un logement | 2 | Propriétaire ou admin |

### Liste des logements

Renvoie de quoi afficher les cartes : titre, image, lieu, prix, hôte.

![Réponse 200 de la liste](captures/2-liste-logements.jpg)

### Détail d'un logement

Renvoie la même chose, plus toutes les photos, les équipements et les catégories.

![Réponse 200 du détail](captures/3-detail-logement.jpg)

### Connexion

On envoie un email et un mot de passe. Si c'est bon, l'API renvoie un jeton, sorte de badge à présenter ensuite. Sinon, elle répond 401, comme ici avec un compte inexistant.

![Réponse 401 de la connexion](captures/4-connexion-refusee.jpg)

## 5. Trois points à savoir expliquer

1. **Favoris** : l'API sait les gérer, mais seulement pour un utilisateur connecté. Le backlog demande de les garder dans le navigateur (`localStorage`), donc le site n'utilisera pas ces API.
2. **Slug** : la consigne conseille des adresses lisibles (`appartement-cosy`), mais l'API cherche par identifiant (`c67ab8a7`). Next.js fera la correspondance grâce à la liste, qui contient les deux.
3. **Messagerie** : aucune API n'existe. Il faudra l'ajouter au backend au sprint 2.

## 6. Questions pour le mentor

- La maquette montre une mosaïque de photos, le backlog demande un carrousel : le mélange des deux convient-il ?
- La page « Vos favoris » est citée au sprint 1 mais classée au sprint 2 : est-elle attendue ?
- L'API n'envoie pas l'email de confirmation d'inscription : une simulation signalée suffit-elle ?
