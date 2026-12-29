# Lot 2 : charte et mise en page

But : poser les éléments communs à toutes les pages (couleurs, police, en-tête, menu mobile, pied de page) et livrer les pages « À propos » et 404.

Références : `docs/maquette/*.png` (largeur 1440 et 390). Fichiers de la maquette : `kasa_front/public/icons` (à ne pas modifier) et `kasa_front/public/images` (photos converties en JPEG pour le poids).

## Charte

| Élément | Valeur |
|---|---|
| Rouge principal / rouge foncé | `#99331a` / `#842c16` |
| Fond de page | `#fffbf9` |
| Noir / blanc | `#0d0d0d` / `#ffffff` |
| Gris clair / gris foncé | `#f5f5f5` / `#565656` |
| Police | Inter 400, 500, 700, 900, hébergée par le site ; interligne 1,426 |

Pas de thème sombre : la maquette n'en a pas.

## En-tête à partir de 1024 px

- À 40 px du haut, centré, 782 x 56 px, fond blanc, coins 10 px, ombre `0 4px 4px #b6b6b60d`, marges internes 8 px / 100 px, contenu large de 582 px réparti aux extrémités.
- Gauche (espacement 28 px, texte 14 px) : Accueil, À propos. Survol : gras et rouge principal, sans décaler les voisins.
- Centre : `logo-kasa.svg`, 113,285 x 40,054 px, lien vers l'accueil.
- Droite (espacement 28 px) : « +Ajouter un logement » en rouge ; groupe de 60 px centré, espacement 8 px : cœur (boîte de 16 px, dessin 10,6 x 9,916 px centré), séparateur vertical de 5 px, message (16 px).

## En-tête sous 1024 px

- Pleine largeur, sans marge au-dessus, défile avec la page, fond blanc, marge interne 16 px, hauteur 85,36 px : `logo-picto.svg` (46,042 x 53,362 px) à gauche, bouton `menu-ouvrir.svg` (45,881 px) à droite.
- Ouvert : panneau blanc plein écran, marge interne 16 px, picto et bouton `menu-fermer.svg` sur la première ligne ; 40 px plus bas, liens de 24 px (Accueil, À propos, Messagerie, Favoris) espacés de 28 px, séparés par un trait gris clair de 1 px qui n'occupe pas de hauteur ; 40 px plus bas, bouton « Ajouter un logement ».

Comportement : ouverture et fermeture au bouton, fermeture par Échap et au clic sur un lien, page derrière non défilable et inaccessible au clavier, focus rendu au bouton d'ouverture, état annoncé aux lecteurs d'écran.

## Destinations

| Lien | Adresse | Existe après ce lot |
|---|---|---|
| Accueil | `/` | oui |
| À propos | `/a-propos` | oui |
| Logements (page 404) | `/#logements` | l'ancre arrive au lot 3 |
| Favoris | `/favoris` | non, lot 5 |
| Messagerie | `/messagerie` | non, lot 4 puis 10 |
| Ajouter un logement | `/ajouter-un-logement` | non, lot 9 |

Les adresses à venir affichent la page 404 en attendant.

## Bouton d'action

Fond rouge principal, texte blanc 14 px en 500, coins 10 px, marges internes 8 px / 32 px ; survol et focus : rouge foncé. Le focus clavier doit rester visible partout.

## Pied de page

Pleine largeur, fond blanc, bordure haute 1 px gris clair, marges internes 8 px / 40 px, hauteur 69,36 px : picto à gauche, « © 2025 Kasa. All rights reserved » à droite (12 px, 500, gris foncé). Collé en bas de la fenêtre quand la page est courte.

## Page « À propos »

Textes exacts :

- Titre : « À propos »
- « Chez Kasa, nous croyons que chaque voyage mérite un lieu unique où se sentir bien. »
- « Depuis notre création, nous mettons en relation des voyageurs en quête d’authenticité avec des hôtes passionnés qui aiment partager leur région et leurs bonnes adresses. »
- « Notre mission est simple : »
- Liste numérotée : « Offrir une plateforme fiable et simple d’utilisation », « Proposer des hébergements variés et de qualité », « Favoriser des échanges humains et chaleureux entre hôtes et voyageurs »
- « Que vous cherchiez un appartement cosy en centre-ville, une maison en bord de mer ou un chalet à la montagne, Kasa vous accompagne pour que chaque séjour devienne un souvenir inoubliable. »

1440 px : blocs séparés de 40 px ; textes d'introduction sur 742 px, centrés ; titre 32 px gras rouge, 8 px au-dessus du texte de 14 px ; une ligne vide entre paragraphes et entre éléments de liste. Photo `maison-bois` : cadre 1115 x 458 px, coins 20 px, image de 1152 x 648 px centrée. Puis bloc de 1116 px : texte à gauche centré en hauteur (espacement 16 px, intertitre 18 px gras rouge, conclusion 18 px en 500 rouge), 16 px, photo `maison-pignon` dans un cadre 494 x 458 px, image de 814 x 458 px centrée. Pied de page 40 px plus bas.

390 px : 40 px sous l'en-tête ; introduction avec 24 px de marge latérale ; photo `maison-bois` 342 x 458 px (image de 814 x 458 px centrée), 40 px sous le texte ; 51 px plus bas, marge latérale 16 px, intertitre, liste, photo `maison-pignon` 358 x 458 px, conclusion, espacés de 16 px ; 80 px puis 40 px avant le pied de page.

## Page 404

Statut HTTP 404. Bloc de 342 px : « 404 » (100 px, 900, rouge), texte « Il semble que la page que vous cherchez ait pris des vacances… ou n’ait jamais existé. » (14 px, bloc titre + texte haut de 183 px), 40 px, deux boutons de 200 px espacés de 14 px dans un bloc haut de 120 px : Accueil, Logements. Le haut du bloc est à 353,84 px pour une fenêtre de 1440 x 1024 et à 258,36 px pour 390 x 844.

## Comparaison à la maquette (fixée avant le développement)

- Chromium, échelle 1, site construit, animations coupées, capture de la page entière.
- Fenêtres : À propos 1440 x 900 et 390 x 844 ; 404 1440 x 1024 et 390 x 844 ; menu ouvert 390 x 844.
- `pixelmatch`, seuil 0,1, anticrénelage ignoré. Écart = pixels différents / surface de la plus grande des deux tailles ; toute zone présente d'un seul côté compte comme différente.
- Objectif : moins de 5 % pour chaque écran. Aucune zone masquée.

### Contrôle complémentaire des positions (ajouté après la première relecture)

La relecture a montré que l'écart global peut rester sous 5 % même si les textes disparaissent : le fond occupe presque toute la surface. L'objectif de 5 % est conservé, et un second contrôle s'y ajoute. Pour chaque écran comparé, les éléments principaux (titres, textes, photos, boutons, liens, logos, pied de page) doivent être visibles, avec une position et des dimensions à 2 px au plus des valeurs relevées dans la maquette. Pour un texte, on contrôle le haut et la hauteur de son bloc, pas la largeur des lettres. Un écran n'est conforme que si les deux contrôles passent.

## Contrôles attendus

- Tests unitaires : en-tête (liens et adresses), menu mobile (tous les comportements ci-dessus), pied de page, 404, À propos.
- Tests navigateur : navigation vers À propos, adresse inconnue en 404, menu mobile, absence de défilement horizontal à 320, 390, 768, 1024 et 1440 px.
- `npm run check:all` réussi.

## Écarts et choix

- La maquette n'a pas d'entrée « Se connecter » dans ses menus : emplacement à décider au lot 6.
- Les liens vers Favoris, Messagerie et Ajouter un logement provoquent des erreurs 404 dans la console (préchargement de Next.js) jusqu'aux lots 4, 5 et 9. Accepté.
- README du site : rédigé au lot 7.
- Pas de maquette tablette : vérification fonctionnelle seulement.
