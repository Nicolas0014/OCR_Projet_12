// @vitest-environment node
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { cacheTag } from "next/cache";
import {
  PROPERTIES_TAG,
  getProperties,
  getPropertyBySlug,
  type PropertyDetail,
  type PropertySummary,
} from "@/lib/properties";

// Fournis par Next.js, indisponibles sous Vitest.
vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ cacheLife: vi.fn(), cacheTag: vi.fn() }));

const summary: PropertySummary = {
  id: "c67ab8a7",
  slug: "appartement-cosy",
  title: "Appartement cosy",
  description: null,
  cover: null,
  location: "Ile de France - Paris 17e",
  price_per_night: 182,
  rating_avg: 5,
  ratings_count: 0,
  host: { id: 1, name: "Nathalie Jean", picture: null },
};
const detail: PropertyDetail = {
  ...summary,
  pictures: ["https://example.com/1.jpg"],
  equipments: ["WIFI"],
  tags: ["Montmartre"],
};

const LIST_URL = "http://api.test/api/properties";
const DETAIL_URL = `${LIST_URL}/c67ab8a7`;
const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  vi.stubEnv("API_URL", "http://api.test");
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  fetchMock.mockReset();
  vi.mocked(cacheTag).mockClear();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

test("getProperties renvoie la liste des logements", async () => {
  fetchMock.mockResolvedValueOnce(Response.json([summary]));

  await expect(getProperties()).resolves.toEqual([summary]);
  expect(fetchMock).toHaveBeenCalledExactlyOnceWith(
    LIST_URL,
    expect.anything(),
  );
});

test("getPropertyBySlug lit le détail avec l'id trouvé dans la liste", async () => {
  fetchMock
    .mockResolvedValueOnce(Response.json([summary]))
    .mockResolvedValueOnce(Response.json(detail));

  await expect(getPropertyBySlug("appartement-cosy")).resolves.toEqual(detail);
  expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
    LIST_URL,
    DETAIL_URL,
  ]);
});

test("getPropertyBySlug renvoie null pour un slug inconnu, sans lire de détail", async () => {
  fetchMock.mockResolvedValueOnce(Response.json([summary]));

  await expect(getPropertyBySlug("inconnu")).resolves.toBeNull();
  expect(fetchMock).toHaveBeenCalledTimes(1);
});

test("getPropertyBySlug renvoie null si le détail répond 404", async () => {
  fetchMock
    .mockResolvedValueOnce(Response.json([summary]))
    .mockResolvedValueOnce(
      Response.json({ error: "Property not found" }, { status: 404 }),
    );

  await expect(getPropertyBySlug("appartement-cosy")).resolves.toBeNull();
  expect(fetchMock).toHaveBeenCalledTimes(2);
});

test("encode l'id dans l'adresse du détail", async () => {
  fetchMock
    .mockResolvedValueOnce(Response.json([{ ...summary, id: "a/b" }]))
    .mockResolvedValueOnce(Response.json({ ...detail, id: "a/b" }));

  await getPropertyBySlug("appartement-cosy");

  expect(fetchMock).toHaveBeenLastCalledWith(
    `${LIST_URL}/a%2Fb`,
    expect.anything(),
  );
});

test("une erreur de la liste remonte", async () => {
  fetchMock.mockResolvedValueOnce(Response.json({}, { status: 503 }));

  await expect(getProperties()).rejects.toThrow();
});

test("une erreur du détail autre que 404 remonte au lieu de devenir null", async () => {
  fetchMock
    .mockResolvedValueOnce(Response.json([summary]))
    .mockResolvedValueOnce(Response.json({}, { status: 503 }));

  await expect(getPropertyBySlug("appartement-cosy")).rejects.toThrow();
});

test("la liste et le détail portent l'étiquette de cache des logements", async () => {
  fetchMock
    .mockResolvedValueOnce(Response.json([summary]))
    .mockResolvedValueOnce(Response.json(detail));

  await getPropertyBySlug("appartement-cosy");

  // Un appel pour la liste, un autre pour le détail.
  expect(vi.mocked(cacheTag).mock.calls).toEqual([
    [PROPERTIES_TAG],
    [PROPERTIES_TAG],
  ]);
});
