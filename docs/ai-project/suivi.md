# Suivi du projet

## Lots

| Lot | État | Relecture | Preuve |
|---|---|---|---|
| 0 - Socle | VALIDÉ | 2 passes, 0 bloquant | `check:all` réussi ; commit `26410b5` |
| 1 - Service API | VALIDÉ | 2 passes, 0 bloquant | `check:all` réussi (16 tests unitaires, 1 test navigateur) ; lecture réelle de 20 logements |
| 2 - Charte et mise en page | VALIDÉ | 2 passes, 0 bloquant restant | 43 tests unitaires, 20 tests navigateur ; écart maquette de 0,22 à 3,26 % ; 62 éléments en place (`lots/lot-2.md`) |
| 3 à 11 | NON COMMENCÉ | - | - |

## Traçabilité

| Exigence | Lot | État | Vérification |
|---|---|---|---|
| S1-1 Afficher les logements | 1, 3 | EN COURS | Lecture de l'API faite, affichage à faire |
| S1-2 Ajouter aux favoris | 5 | NON COMMENCÉ | |
| S1-3 Naviguer vers un logement | 3 | NON COMMENCÉ | |
| S1-4 Détails d'une propriété | 1, 4 | EN COURS | Lecture de l'API faite, page à faire |
| S1-5 Contacter l'hôte | 4 | NON COMMENCÉ | |
| S1-6 Se connecter | 6 | NON COMMENCÉ | |
| S2-1 Afficher les favoris | 5 | NON COMMENCÉ | |
| S2-2 à S2-6 | 8, 9, 10 | NON COMMENCÉ | Sprint 2, optionnel |
| T-1 Next.js, rendu serveur | tous | EN COURS | |
| T-2 Images et chargement | 3, 4, 7 | NON COMMENCÉ | |
| T-3 SEO | 4, 7 | NON COMMENCÉ | |
| T-4 Lighthouse | 7, 11 | NON COMMENCÉ | |
| T-5 Accessibilité | 2 à 7 | EN COURS | Menu, clavier et focus testés sur les pages communes |
| T-6 Responsive | 2 à 7 | EN COURS | Pages communes sans débordement de 320 à 2560 px |
| T-7 Documentation du code | tous | EN COURS | |
| T-8 README | 7 | NON COMMENCÉ | Contenu préparé dans `procedures.md` |
| T-9 Site en ligne | 11 | NON COMMENCÉ | |
| T-10 Conformité à la maquette | 2, 11 | EN COURS | À propos, 404 et menu mobile mesurés |

## Points ouverts

| Sujet | À traiter |
|---|---|
| Dépôt GitHub | Relié et publié le 29/12/2026 : https://github.com/Nicolas0014/OCR_Projet_12 |
| Contrôle des positions : ne vérifie ni la position horizontale des textes, ni les couleurs, ni les icônes du menu | À renforcer avant l'audit visuel final (lot 11) |
| `test:visuel` n'est pas dans `check:all` | À lancer à part avant chaque validation |
| La maquette n'a pas de lien « Se connecter » | Emplacement à décider au lot 6 |
| Firefox, Safari et lecteur d'écran réel non testés | Lot 7 ou 11 |
| Hors du cache, une page ne distingue pas « API éteinte » de « API en erreur » | Lot 3 : un seul message « service indisponible » |
| L'API doit tourner pendant la construction du site | Lots 3 et 11 |
| Failles du backend (voir plan, section 3) | Avant la mise en ligne |
| Avertissement npm : `eslint-plugin-react` n'annonce pas ESLint 10 | Sans effet constaté |
