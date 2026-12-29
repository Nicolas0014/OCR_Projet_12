// @vitest-environment node
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { apiGet } from "@/lib/api-client";

// Fourni par Next.js, indisponible sous Vitest.
vi.mock("server-only", () => ({}));

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  vi.stubEnv("API_URL", "http://api.test");
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  fetchMock.mockReset();
  vi.restoreAllMocks();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

test("renvoie le JSON de la réponse", async () => {
  fetchMock.mockResolvedValueOnce(Response.json({ ok: true }));

  await expect(apiGet("/api/test")).resolves.toEqual({ ok: true });
  expect(fetchMock).toHaveBeenCalledExactlyOnceWith(
    "http://api.test/api/test",
    expect.anything(),
  );
});

test("accepte une barre finale dans API_URL", async () => {
  vi.stubEnv("API_URL", "http://api.test/");
  fetchMock.mockResolvedValueOnce(Response.json({}));

  await apiGet("/api/test");

  expect(fetchMock).toHaveBeenCalledExactlyOnceWith(
    "http://api.test/api/test",
    expect.anything(),
  );
});

test("une réponse 503 donne une erreur HTTP avec son code", async () => {
  fetchMock.mockResolvedValueOnce(
    Response.json({ error: "Database not ready" }, { status: 503 }),
  );

  await expect(apiGet("/api/test")).rejects.toMatchObject({
    name: "ApiError",
    kind: "http",
    status: 503,
  });
});

test("un réseau coupé donne une erreur « API injoignable »", async () => {
  fetchMock.mockRejectedValueOnce(new TypeError("fetch failed"));

  await expect(apiGet("/api/test")).rejects.toMatchObject({
    name: "ApiError",
    kind: "unreachable",
    message: expect.stringContaining("injoignable"),
  });
});

test("un délai dépassé interrompt la requête", async () => {
  const realTimeout = AbortSignal.timeout.bind(AbortSignal);
  const timeout = vi
    .spyOn(AbortSignal, "timeout")
    .mockImplementation(() => realTimeout(10));
  // Ne répond jamais : seul le signal transmis à fetch peut terminer l'appel.
  fetchMock.mockImplementationOnce(
    (_url, init) =>
      new Promise((_resolve, reject) => {
        const signal = init?.signal;
        signal?.addEventListener("abort", () => reject(signal.reason));
      }),
  );

  await expect(apiGet("/api/test")).rejects.toMatchObject({
    kind: "unreachable",
    message: expect.stringContaining("5000 ms"),
  });
  expect(timeout).toHaveBeenCalledExactlyOnceWith(5000);
});

test("un JSON invalide remonte sans passer pour une API injoignable", async () => {
  fetchMock.mockResolvedValueOnce(new Response("<html>"));

  await expect(apiGet("/api/test")).rejects.toBeInstanceOf(SyntaxError);
});

test("API_URL absente donne une erreur explicite, sans appel réseau", async () => {
  vi.stubEnv("API_URL", undefined);

  await expect(apiGet("/api/test")).rejects.toThrow("API_URL");
  expect(fetchMock).not.toHaveBeenCalled();
});
