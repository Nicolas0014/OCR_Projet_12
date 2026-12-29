import { expect, test } from "@playwright/test";

test("l'en-tête mène à la page À propos", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Navigation principale" })
    .getByRole("link", { name: "À propos" })
    .click();

  await expect(page).toHaveURL("/a-propos");
  await expect(page).toHaveTitle("À propos | Kasa");
  await expect(
    page.getByRole("heading", { level: 1, name: "À propos" }),
  ).toBeVisible();
});

test("une adresse inconnue affiche la page 404 avec le bon statut", async ({
  page,
}) => {
  for (const address of ["/page-inconnue", "/inconnue/sur/plusieurs/niveaux"]) {
    const response = await page.goto(address);

    expect(response?.status()).toBe(404);
    await expect(page).toHaveTitle("Page introuvable | Kasa");
    await expect(
      page.getByRole("heading", { level: 1, name: "404" }),
    ).toBeVisible();
  }

  await page.getByRole("main").getByRole("link", { name: "Accueil" }).click();
  await expect(page).toHaveURL("/");
});

// À retirer au fil des lots, quand la page est créée : 4 et 10, 5, 9.
for (const address of ["/messagerie", "/favoris", "/ajouter-un-logement"]) {
  test(`${address}, pas encore créée, répond 404`, async ({ page }) => {
    const response = await page.goto(address);

    expect(response?.status()).toBe(404);
  });
}

test("le lien d'évitement, premier au clavier, mène au contenu", async ({
  page,
}) => {
  await page.goto("/a-propos");
  await page.keyboard.press("Tab");

  const skipLink = page.getByRole("link", {
    name: "Aller au contenu principal",
  });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});

test("le survol d'un lien de l'en-tête ne décale pas ses voisins", async ({
  page,
}) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Navigation principale" });
  const neighbour = nav.getByRole("link", { name: "À propos" });
  const before = await neighbour.boundingBox();

  await nav.getByRole("link", { name: "Accueil", exact: true }).hover();

  expect(await neighbour.boundingBox()).toEqual(before);
});

test("aucune page ne défile horizontalement", async ({ page }) => {
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    for (const address of ["/", "/a-propos", "/page-inconnue"]) {
      await page.goto(address);
      const contentWidth = await page.evaluate(
        () => document.documentElement.scrollWidth,
      );
      expect(contentWidth, `${address} à ${width} px`).toBe(width);
    }
  }
});
