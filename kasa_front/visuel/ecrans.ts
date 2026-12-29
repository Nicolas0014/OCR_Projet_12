import type { Page } from "@playwright/test";
import type { Repere } from "./positions";

/** Écran comparé à une capture de docs/maquette. */
export type Ecran = {
  /** Nom du fichier de la maquette, sans extension. */
  maquette: string;
  adresse: string;
  largeur: number;
  hauteur: number;
  /** Bouton à activer avant la capture. */
  bouton?: string;
  /** Éléments principaux, avec leurs valeurs dans la maquette. */
  reperes: Repere[];
};

type Zone = Pick<Repere, "x" | "y" | "l" | "h">;
type Role = Parameters<Page["getByRole"]>[0];

/** Repère désigné par son rôle et son nom, cherché dans une région de la page. */
function repere(
  region: "banner" | "main" | "contentinfo" | "dialog",
  role: Role,
  name: string,
  zone: Zone,
): Repere {
  return {
    nom: `${role} « ${name} »`,
    cible: (page) =>
      page.getByRole(region).getByRole(role, { name, exact: true }),
    ...zone,
  };
}

/** Repère désigné par le début de son texte. */
function texte(debut: RegExp, zone: Zone): Repere {
  return {
    nom: `texte ${debut}`,
    cible: (page) => page.getByRole("main").getByText(debut),
    ...zone,
  };
}

// Cadre : positions-lot-2.txt. Contenu : calculé d'après le cahier du lot 2,
// sauf l'abscisse du logo, relevée sur la capture de la maquette.
const EN_TETE_ORDINATEUR: Repere[] = [
  repere("banner", "navigation", "Navigation principale", {
    x: 329,
    y: 40,
    l: 782,
    h: 56.1,
  }),
  repere("banner", "link", "Accueil", { y: 58, h: 20 }),
  repere("banner", "link", "À propos", { y: 58, h: 20 }),
  repere("banner", "img", "Kasa, accueil", {
    x: 616,
    y: 48,
    l: 113.3,
    h: 40.1,
  }),
  repere("banner", "link", "+Ajouter un logement", { y: 58, h: 20 }),
  repere("banner", "img", "Favoris", { x: 959.7, y: 63, l: 10.6, h: 9.9 }),
  repere("banner", "img", "Messagerie", { x: 989, y: 60, l: 16, h: 16 }),
];

const EN_TETE_MOBILE: Repere[] = [
  {
    nom: "en-tête",
    cible: (page) => page.getByRole("banner"),
    x: 0,
    y: 0,
    l: 390,
    h: 85.4,
  },
  repere("banner", "img", "Kasa, accueil", { x: 16, y: 16, l: 46, h: 53.4 }),
  repere("banner", "button", "Ouvrir le menu", {
    x: 328.1,
    y: 19.7,
    l: 45.9,
    h: 45.9,
  }),
];

/** Le pied de page est le même partout : seuls son haut et sa largeur changent. */
function piedDePage(y: number, l: number): Repere[] {
  return [
    {
      nom: "pied de page",
      cible: (page) => page.getByRole("contentinfo"),
      x: 0,
      y,
      l,
      h: 69.4,
    },
    repere("contentinfo", "img", "Kasa", { x: 40, y: y + 8, l: 46, h: 53.4 }),
    {
      nom: "mention de droits",
      cible: (page) => page.getByRole("contentinfo").getByText("© 2025 Kasa."),
      y: y + 26.1,
      h: 17,
    },
  ];
}

const PHOTO_BOIS =
  "Maison en bois entourée d’arbres, éclairée par le soleil couchant";
const PHOTO_PIGNON =
  "Maison à pignon vitré et cheminée en pierre, fenêtres éclairées au crépuscule";

/** Une entrée par écran : c'est ici que les lots suivants ajoutent les leurs. */
export const ECRANS: Ecran[] = [
  {
    maquette: "a-propos-1440",
    adresse: "/a-propos",
    largeur: 1440,
    hauteur: 900,
    reperes: [
      ...EN_TETE_ORDINATEUR,
      repere("main", "heading", "À propos", { y: 136.1, h: 46 }),
      texte(/^(Chez Kasa|Depuis notre création)/, { y: 190.1, h: 80 }),
      repere("main", "img", PHOTO_BOIS, {
        x: 162.5,
        y: 310.1,
        l: 1115,
        h: 458,
      }),
      repere("main", "heading", "Notre mission est simple :", {
        y: 919.1,
        h: 26,
      }),
      texte(/^(Offrir|Proposer|Favoriser)/, { y: 961.1, h: 100 }),
      texte(/^Que vous cherchiez/, { y: 1077.1, h: 78 }),
      repere("main", "img", PHOTO_PIGNON, { x: 784, y: 808.1, l: 494, h: 458 }),
      ...piedDePage(1306.1, 1440),
    ],
  },
  {
    maquette: "a-propos-390",
    adresse: "/a-propos",
    largeur: 390,
    hauteur: 844,
    reperes: [
      ...EN_TETE_MOBILE,
      repere("main", "heading", "À propos", { y: 125.4, h: 46 }),
      texte(/^(Chez Kasa|Depuis notre création)/, { y: 179.4, h: 140 }),
      repere("main", "img", PHOTO_BOIS, { x: 24, y: 359.4, l: 342, h: 458 }),
      repere("main", "heading", "Notre mission est simple :", {
        y: 868.4,
        h: 26,
      }),
      texte(/^(Offrir|Proposer|Favoriser)/, { y: 910.4, h: 120 }),
      repere("main", "img", PHOTO_PIGNON, { x: 16, y: 1046.4, l: 358, h: 458 }),
      texte(/^Que vous cherchiez/, { y: 1520.4, h: 130 }),
      ...piedDePage(1770.4, 390),
    ],
  },
  {
    maquette: "404-1440",
    adresse: "/page-inconnue",
    largeur: 1440,
    hauteur: 1024,
    reperes: [
      ...EN_TETE_ORDINATEUR,
      repere("main", "heading", "404", { y: 353.8, h: 143 }),
      texte(/^Il semble que/, { y: 496.8, h: 40 }),
      repere("main", "link", "Accueil", { x: 620, y: 576.8, l: 200, h: 36 }),
      repere("main", "link", "Logements", { x: 620, y: 626.8, l: 200, h: 36 }),
      ...piedDePage(954.6, 1440),
    ],
  },
  {
    maquette: "404-390",
    adresse: "/page-inconnue",
    largeur: 390,
    hauteur: 844,
    reperes: [
      ...EN_TETE_MOBILE,
      repere("main", "heading", "404", { y: 258.4, h: 143 }),
      texte(/^Il semble que/, { y: 401.4, h: 40 }),
      repere("main", "link", "Accueil", { x: 95, y: 481.4, l: 200, h: 36 }),
      repere("main", "link", "Logements", { x: 95, y: 531.4, l: 200, h: 36 }),
      ...piedDePage(774.4, 390),
    ],
  },
  {
    maquette: "menu-ouvert-390",
    adresse: "/page-inconnue",
    largeur: 390,
    hauteur: 844,
    bouton: "Ouvrir le menu",
    // Valeurs calculées d'après le cahier du lot 2.
    reperes: [
      {
        nom: "panneau du menu",
        cible: (page) => page.getByRole("dialog"),
        x: 0,
        y: 0,
        l: 390,
        h: 844,
      },
      repere("dialog", "img", "Kasa, accueil", {
        x: 16,
        y: 16,
        l: 46,
        h: 53.4,
      }),
      repere("dialog", "button", "Fermer le menu", {
        x: 328.1,
        y: 16,
        l: 45.9,
        h: 45.9,
      }),
      repere("dialog", "link", "Accueil", { y: 109.4, h: 34 }),
      repere("dialog", "link", "À propos", { y: 199.4, h: 34 }),
      repere("dialog", "link", "Messagerie", { y: 289.4, h: 34 }),
      repere("dialog", "link", "Favoris", { y: 379.4, h: 34 }),
      repere("dialog", "link", "Ajouter un logement", {
        x: 16,
        y: 453.4,
        l: 200,
        h: 36,
      }),
    ],
  },
];
