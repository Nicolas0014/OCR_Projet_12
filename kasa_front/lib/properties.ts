import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { ApiError, apiGet } from "@/lib/api-client";

export type Host = {
  id: number;
  name: string;
  picture: string | null;
};

/** Logement tel que renvoyé par la liste `GET /api/properties`. */
export type PropertySummary = {
  id: string;
  slug: string;
  title: string;
  description: string | null;
  cover: string | null;
  location: string | null;
  price_per_night: number;
  rating_avg: number | null;
  ratings_count: number | null;
  host: Host;
};

/** Logement complet, tel que renvoyé par `GET /api/properties/{id}`. */
export type PropertyDetail = PropertySummary & {
  pictures: string[];
  equipments: string[];
  tags: string[];
};

/** Étiquette de cache à invalider après l'ajout ou la modification d'un logement. */
export const PROPERTIES_TAG = "properties";

/**
 * Renvoie tous les logements, triés par titre.
 * Mis en cache : revalidé côté serveur après 1 min, expiré après 1 h ; le
 * navigateur peut garder ses données jusqu'à 5 min. Une erreur n'est pas gardée.
 */
export async function getProperties(): Promise<PropertySummary[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag(PROPERTIES_TAG);

  return apiGet<PropertySummary[]>("/api/properties");
}

async function getPropertyById(id: string): Promise<PropertyDetail | null> {
  "use cache";
  cacheLife("minutes");
  cacheTag(PROPERTIES_TAG);

  // Le 404 est traité ici : hors de `use cache`, l'erreur perd son `status`.
  try {
    return await apiGet<PropertyDetail>(
      `/api/properties/${encodeURIComponent(id)}`,
    );
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

/**
 * Renvoie le détail d'un logement à partir de son slug, ou `null` s'il n'existe pas.
 * L'API ne cherche que par `id` : celui-ci est d'abord retrouvé dans la liste.
 */
export async function getPropertyBySlug(
  slug: string,
): Promise<PropertyDetail | null> {
  const properties = await getProperties();
  const property = properties.find((item) => item.slug === slug);
  return property ? getPropertyById(property.id) : null;
}
