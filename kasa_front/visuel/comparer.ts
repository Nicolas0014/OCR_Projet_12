import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

/** Copie la zone commune aux deux images, à partir du coin supérieur gauche. */
function rogner(image: PNG, width: number, height: number): PNG {
  const zone = new PNG({ width, height });
  PNG.bitblt(image, zone, 0, 0, width, height, 0, 0);
  return zone;
}

/**
 * Compare deux images. L'écart est la part de pixels différents dans une surface
 * couvrant les deux tailles ; une zone présente d'un seul côté est différente.
 */
export function comparer(attendue: PNG, obtenue: PNG) {
  const largeurCommune = Math.min(attendue.width, obtenue.width);
  const hauteurCommune = Math.min(attendue.height, obtenue.height);
  const width = Math.max(attendue.width, obtenue.width);
  const height = Math.max(attendue.height, obtenue.height);

  const diffCommune = new PNG({
    width: largeurCommune,
    height: hauteurCommune,
  });
  const pixelsCommuns = pixelmatch(
    rogner(attendue, largeurCommune, hauteurCommune).data,
    rogner(obtenue, largeurCommune, hauteurCommune).data,
    diffCommune.data,
    largeurCommune,
    hauteurCommune,
    { threshold: 0.1, includeAA: false },
  );

  // Fond rouge : ce que la zone commune ne recouvre pas apparaît comme différent.
  const difference = new PNG({ width, height });
  for (let i = 0; i < difference.data.length; i += 4) {
    difference.data.set([255, 0, 0, 255], i);
  }
  PNG.bitblt(
    diffCommune,
    difference,
    0,
    0,
    largeurCommune,
    hauteurCommune,
    0,
    0,
  );

  const surface = width * height;
  const horsCommun = surface - largeurCommune * hauteurCommune;
  return { ecart: (pixelsCommuns + horsCommun) / surface, difference };
}
