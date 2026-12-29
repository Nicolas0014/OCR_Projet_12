import type { Locator, Page } from "@playwright/test";

/**
 * Élément contrôlé. Coordonnées en px depuis le coin supérieur gauche de l'écran.
 * Pour un texte, seuls `y` et `h` sont donnés : la largeur dépend des lettres.
 */
export type Repere = {
  nom: string;
  /** Si plusieurs éléments répondent, leur zone englobante est comparée. */
  cible: (page: Page) => Locator;
  x?: number;
  y: number;
  l?: number;
  h: number;
};

const TOLERANCE = 2;

/** Exécuté dans la page : zone réellement visible et défauts de visibilité. */
function examiner(elements: Element[]) {
  const defauts = new Set<string>();
  const pinceau = Object.assign(document.createElement("canvas"), {
    width: 1,
    height: 1,
  }).getContext("2d", { willReadFrequently: true })!;

  /** Luminance (WCAG) des couleurs superposées, de la plus basse à la plus haute. */
  function luminance(couleurs: string[]) {
    for (const couleur of ["white", ...couleurs]) {
      pinceau.fillStyle = couleur;
      pinceau.fillRect(0, 0, 1, 1);
    }
    const [r, g, b] = [...pinceau.getImageData(0, 0, 1, 1).data].map((v) => {
      const c = v / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function ancetres(element: Element) {
    const liste: Element[] = [];
    for (let e: Element | null = element; e; e = e.parentElement) liste.push(e);
    return liste;
  }

  function verifierRendu(element: Element) {
    if (!element.checkVisibility({ visibilityProperty: true })) {
      defauts.add("masqué");
    }
    const opacite = ancetres(element).reduce(
      (total, e) => total * Number(getComputedStyle(e).opacity),
      1,
    );
    if (opacite < 0.5) defauts.add(`opacité ${opacite}`);
  }

  function verifierTexte(element: Element) {
    const fonds = ancetres(element)
      .map((e) => getComputedStyle(e).backgroundColor)
      .reverse();
    const fond = luminance(fonds);
    const texte = luminance([
      ...fonds,
      getComputedStyle(element).webkitTextFillColor,
    ]);
    const contraste =
      (Math.max(fond, texte) + 0.05) / (Math.min(fond, texte) + 0.05);
    if (contraste < 3) defauts.add(`contraste ${contraste.toFixed(2)}`);
  }

  const zones = elements.map((element) => {
    element.scrollIntoView({ block: "center" });

    verifierRendu(element);
    const textes = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    while (textes.nextNode()) {
      const parent = textes.currentNode.parentElement!;
      const estIgnore =
        !textes.currentNode.textContent?.trim() ||
        parent.closest("[aria-hidden=true]") ||
        // Variante d'une autre largeur d'écran (`display: none`).
        !parent.checkVisibility();
      if (estIgnore) continue;
      verifierRendu(parent);
      verifierTexte(parent);
    }

    // Une photo plus grande que son cadre n'est visible que dans celui-ci.
    let { left, top, right, bottom } = element.getBoundingClientRect();
    for (const parent of ancetres(element).slice(1)) {
      if (parent === document.body || parent === document.documentElement)
        break;
      if (getComputedStyle(parent).overflow === "visible") continue;
      const cadre = parent.getBoundingClientRect();
      left = Math.max(left, cadre.left);
      top = Math.max(top, cadre.top);
      right = Math.min(right, cadre.right);
      bottom = Math.min(bottom, cadre.bottom);
    }
    if (right <= left || bottom <= top) defauts.add("taille nulle");

    const dessus = document.elementFromPoint(
      (left + right) / 2,
      (top + bottom) / 2,
    );
    if (!element.contains(dessus)) defauts.add("recouvert ou hors de l'écran");

    return {
      left: left + scrollX,
      top: top + scrollY,
      right: right + scrollX,
      bottom: bottom + scrollY,
    };
  });

  const x = Math.min(...zones.map((zone) => zone.left));
  const y = Math.min(...zones.map((zone) => zone.top));
  return {
    defauts: [...defauts],
    zone: {
      x,
      y,
      l: Math.max(...zones.map((zone) => zone.right)) - x,
      h: Math.max(...zones.map((zone) => zone.bottom)) - y,
    },
  };
}

/** Renvoie une ligne par défaut : élément absent, invisible ou mal placé. */
export async function controlerPositions(
  page: Page,
  reperes: Repere[],
): Promise<string[]> {
  const problemes: string[] = [];
  for (const repere of reperes) {
    const cible = repere.cible(page);
    if ((await cible.count()) === 0) {
      problemes.push(`${repere.nom} : introuvable`);
      continue;
    }
    const { defauts, zone } = await cible.evaluateAll(examiner);
    problemes.push(...defauts.map((defaut) => `${repere.nom} : ${defaut}`));
    for (const cote of ["x", "y", "l", "h"] as const) {
      const attendu = repere[cote];
      if (attendu === undefined) continue;
      if (Math.abs(zone[cote] - attendu) > TOLERANCE) {
        problemes.push(
          `${repere.nom} : ${cote} = ${zone[cote].toFixed(1)}, attendu ${attendu}`,
        );
      }
    }
  }
  return problemes;
}
