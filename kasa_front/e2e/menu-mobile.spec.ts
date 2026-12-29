import { expect, test, type Page } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 } });

const openButton = (page: Page) =>
  page.getByRole("button", { name: "Ouvrir le menu" });
const menu = (page: Page) => page.getByRole("dialog", { name: "Menu" });

/** Ouvre le menu, en réessayant tant que React n'a pas pris la page en main. */
async function openMenu(page: Page) {
  await page.goto("/a-propos");
  await expect(async () => {
    await openButton(page).click({ timeout: 1000 });
    await expect(menu(page)).toBeVisible({ timeout: 1000 });
  }).toPass({ timeout: 10_000 });
}

test("le bouton de fermeture et Échap ferment le menu et rendent le focus", async ({
  page,
}) => {
  await openMenu(page);
  await menu(page).getByRole("button", { name: "Fermer le menu" }).click();
  await expect(menu(page)).toBeHidden();
  await expect(openButton(page)).toBeFocused();

  await openButton(page).click();
  await expect(menu(page)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu(page)).toBeHidden();
  await expect(openButton(page)).toBeFocused();
  await expect(openButton(page)).toHaveAttribute("aria-expanded", "false");
});

test("un lien du menu change de page et ferme le menu", async ({ page }) => {
  await openMenu(page);
  await menu(page).getByRole("link", { name: "Accueil", exact: true }).click();

  await expect(page).toHaveURL("/");
  await expect(menu(page)).toBeHidden();
});

test("la page derrière le menu ne défile pas et reste hors du clavier", async ({
  page,
}) => {
  await openMenu(page);

  await page.mouse.move(195, 700);
  await page.mouse.wheel(0, 600);
  // Laisse au défilement, asynchrone, le temps de se produire.
  await page.waitForTimeout(300);
  expect(await page.evaluate(() => window.scrollY)).toBe(0);

  // Plus de tabulations que d'éléments dans le menu : le focus en ferait le tour.
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press("Tab");
    const isOutside = await page.evaluate(() => {
      const active = document.activeElement;
      return active !== document.body && !active?.closest("dialog");
    });
    expect(isOutside).toBe(false);
  }

  await page.keyboard.press("Escape");
  await page.mouse.wheel(0, 600);
  await expect
    .poll(() => page.evaluate(() => window.scrollY))
    .toBeGreaterThan(0);
});

test("élargir la fenêtre ferme le menu et libère la page", async ({ page }) => {
  await openMenu(page);
  await page.setViewportSize({ width: 1440, height: 900 });

  await page
    .getByRole("navigation", { name: "Navigation principale" })
    .getByRole("link", { name: "Accueil", exact: true })
    .click();
  await expect(page).toHaveURL("/");
});

test("le bouton Précédent du navigateur ferme le menu", async ({ page }) => {
  await openMenu(page);
  // Navigation interne : l'en-tête, donc le menu, reste en place.
  await menu(page).getByRole("link", { name: "Accueil", exact: true }).click();
  await expect(page).toHaveURL("/");
  await openButton(page).click();
  await expect(menu(page)).toBeVisible();

  await page.goBack();

  await expect(page).toHaveURL("/a-propos");
  await expect(menu(page)).toBeHidden();
});
