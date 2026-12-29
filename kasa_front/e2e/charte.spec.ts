import { expect, test, type Page } from "@playwright/test";

const PRIMARY = "rgb(153, 51, 26)";
const PRIMARY_DARK = "rgb(132, 44, 22)";

for (const name of ["Accueil", "À propos"]) {
  test(`le lien « ${name} » passe en gras et rouge au survol`, async ({
    page,
  }) => {
    await page.goto("/");
    const link = page
      .getByRole("navigation", { name: "Navigation principale" })
      .getByRole("link", { name, exact: true });
    // Le lien superpose son texte normal et sa version grasse.
    const [normal, bold] = [
      link.locator("span").nth(0),
      link.locator("span").nth(1),
    ];
    await expect(normal).toHaveCSS("opacity", "1");
    await expect(normal).toHaveCSS("font-weight", "400");
    await expect(bold).toHaveCSS("opacity", "0");

    await link.hover();

    await expect(normal).toHaveCSS("opacity", "0");
    await expect(bold).toHaveCSS("opacity", "1");
    await expect(bold).toHaveText(name);
    await expect(bold).toHaveCSS("font-weight", "700");
    await expect(bold).toHaveCSS("color", PRIMARY);
  });
}

/** Parcourt la page au clavier et renvoie le contour de chaque élément atteint. */
async function readOutlines(page: Page) {
  const outlines: string[] = [];
  for (let i = 0; i < 30; i++) {
    await page.keyboard.press("Tab");
    const outline = await page.evaluate(() => {
      const active = document.activeElement;
      if (!active || active === document.body) return null;
      const { outlineStyle, outlineWidth, outlineColor } =
        getComputedStyle(active);
      return `${outlineStyle} ${outlineWidth} ${outlineColor}`;
    });
    if (!outline) break;
    outlines.push(outline);
  }
  return outlines;
}

test("chaque élément atteint au clavier a un contour visible", async ({
  page,
}) => {
  await page.goto("/page-inconnue");
  const desktop = await readOutlines(page);
  // Lien d'évitement, 6 liens d'en-tête, 2 boutons.
  expect(desktop).toEqual(Array(9).fill(`solid 2px ${PRIMARY}`));

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/page-inconnue");
  const mobile = await readOutlines(page);
  // Lien d'évitement, logo, bouton du menu, 2 boutons.
  expect(mobile).toEqual(Array(5).fill(`solid 2px ${PRIMARY}`));
});

test("le bouton d'action devient rouge foncé au survol et au focus", async ({
  page,
}) => {
  await page.goto("/page-inconnue");
  const button = page.getByRole("main").getByRole("link", { name: "Accueil" });
  await expect(button).toHaveCSS("background-color", PRIMARY);

  await button.hover();
  await expect(button).toHaveCSS("background-color", PRIMARY_DARK);

  await page.mouse.move(0, 0);
  await expect(button).toHaveCSS("background-color", PRIMARY);

  await page.keyboard.press("Tab");
  await button.focus();
  await expect(button).toHaveCSS("background-color", PRIMARY_DARK);
});

test("le pied de page est en bas de la fenêtre sur une page courte", async ({
  page,
}) => {
  for (const viewport of [
    { width: 1440, height: 1024 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/");
    const box = await page.getByRole("contentinfo").boundingBox();

    expect(box!.y + box!.height).toBeCloseTo(viewport.height, 0);
  }
});

test("la page 404 garde ses marges sur les petites fenêtres", async ({
  page,
}) => {
  for (const viewport of [
    { width: 320, height: 480 },
    { width: 844, height: 390 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/page-inconnue");
    const main = page.getByRole("main");
    const header = (await page.getByRole("banner").boundingBox())!;
    const title = (await main.getByRole("heading").boundingBox())!;
    const text = (await main.getByText("Il semble que").boundingBox())!;
    const button = (await main
      .getByRole("link", { name: "Logements" })
      .boundingBox())!;
    const footer = (await page.getByRole("contentinfo").boundingBox())!;

    expect(title.y - (header.y + header.height)).toBeGreaterThanOrEqual(39);
    expect(footer.y - (button.y + button.height)).toBeGreaterThanOrEqual(39);
    expect(text.x).toBeGreaterThanOrEqual(24);
    expect(viewport.width - (text.x + text.width)).toBeGreaterThanOrEqual(24);
  }
});
