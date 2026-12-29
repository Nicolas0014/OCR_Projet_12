import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { PNG } from "pngjs";
import { comparer } from "./comparer";
import { ECRANS } from "./ecrans";
import { controlerPositions } from "./positions";

const ECART_MAXIMAL = 0.05;
const DOSSIER_MAQUETTE = path.resolve(__dirname, "../../docs/maquette");

for (const ecran of ECRANS) {
  test(ecran.maquette, async ({ page }, testInfo) => {
    await page.setViewportSize({ width: ecran.largeur, height: ecran.hauteur });
    await page.goto(ecran.adresse);

    if (ecran.bouton) {
      // Réessaie tant que React n'a pas pris la page en main.
      await expect(async () => {
        await page
          .getByRole("button", { name: ecran.bouton })
          .click({ timeout: 1000 });
        await expect(page.getByRole("dialog")).toBeVisible({ timeout: 1000 });
      }).toPass({ timeout: 10_000 });
    }

    // Amène chaque image à l'écran pour déclencher son chargement différé.
    for (const image of await page.locator("img:visible").all()) {
      await image.scrollIntoViewIfNeeded();
      await expect(image).toHaveJSProperty("complete", true);
      await expect(image).not.toHaveJSProperty("naturalWidth", 0);
    }
    await page.evaluate(() => document.fonts.ready);

    const problemes = await controlerPositions(page, ecran.reperes);
    await page.evaluate(() => window.scrollTo(0, 0));

    const capture = await page.screenshot({
      fullPage: true,
      animations: "disabled",
    });
    const maquette = readFileSync(
      path.join(DOSSIER_MAQUETTE, `${ecran.maquette}.png`),
    );
    const { ecart, difference } = comparer(
      PNG.sync.read(maquette),
      PNG.sync.read(capture),
    );

    const sortie = testInfo.project.outputDir;
    mkdirSync(sortie, { recursive: true });
    writeFileSync(path.join(sortie, `${ecran.maquette}.capture.png`), capture);
    writeFileSync(
      path.join(sortie, `${ecran.maquette}.difference.png`),
      PNG.sync.write(difference),
    );
    console.log(
      `${ecran.maquette} : ${(ecart * 100).toFixed(2)} % d'écart, ` +
        `${ecran.reperes.length} éléments contrôlés, ${problemes.length} défaut(s)`,
    );

    // Les deux contrôles sont toujours évalués : l'échec de l'un ne cache pas l'autre.
    expect.soft(ecart, "écart avec la maquette").toBeLessThan(ECART_MAXIMAL);
    expect.soft(problemes, "éléments absents ou mal placés").toEqual([]);
  });
}
