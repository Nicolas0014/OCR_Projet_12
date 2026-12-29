import { expect, test } from "@playwright/test";

test("l'accueil s'affiche en français avec son titre", async ({ page }) => {
  const response = await page.goto("/");

  expect(response?.status()).toBe(200);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page).toHaveTitle("Kasa");
  await expect(
    page.getByRole("heading", { level: 1, name: "Kasa" }),
  ).toBeVisible();
});
