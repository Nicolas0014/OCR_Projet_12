// @vitest-environment node
import { PNG } from "pngjs";
import { expect, test } from "vitest";
import { comparer } from "@/visuel/comparer";

function imageUnie(width: number, height: number, gris: number): PNG {
  const image = new PNG({ width, height });
  for (let i = 0; i < image.data.length; i += 4) {
    image.data.set([gris, gris, gris, 255], i);
  }
  return image;
}

test("deux images identiques ont un écart nul", () => {
  expect(comparer(imageUnie(10, 10, 255), imageUnie(10, 10, 255)).ecart).toBe(
    0,
  );
});

test("deux images opposées ont un écart total", () => {
  expect(comparer(imageUnie(10, 10, 255), imageUnie(10, 10, 0)).ecart).toBe(1);
});

test("une zone présente d'un seul côté compte comme différente", () => {
  const { ecart, difference } = comparer(
    imageUnie(10, 8, 255),
    imageUnie(10, 10, 255),
  );

  expect(ecart).toBeCloseTo(0.2);
  expect(difference.height).toBe(10);
});

test("deux largeurs différentes : la bande en trop compte comme différente", () => {
  const { ecart, difference } = comparer(
    imageUnie(10, 10, 255),
    imageUnie(8, 10, 255),
  );

  expect(ecart).toBeCloseTo(0.2);
  expect(difference.width).toBe(10);
});

test("largeur et hauteur différentes : la surface couvre les deux images", () => {
  // Zone commune de 8 x 8 dans une surface de 10 x 10.
  const { ecart } = comparer(imageUnie(10, 8, 255), imageUnie(8, 10, 255));

  expect(ecart).toBeCloseTo(0.36);
});

test("l'anticrénelage est ignoré, pas un vrai changement de même ampleur", () => {
  /** Diagonale entre noir et blanc, lissée par des pixels du gris donné. */
  function diagonale(gris: number): PNG {
    const image = imageUnie(20, 20, 255);
    for (let y = 0; y < 20; y++) {
      for (let x = 0; x <= y; x++) {
        const valeur = x === y ? gris : 0;
        image.data.set([valeur, valeur, valeur, 255], (y * 20 + x) * 4);
      }
    }
    return image;
  }

  expect(comparer(diagonale(90), diagonale(180)).ecart).toBe(0);
  expect(comparer(imageUnie(20, 20, 90), imageUnie(20, 20, 180)).ecart).toBe(1);
});
