import "server-only";

const TIMEOUT_MS = 5000;

/**
 * Échec d'un appel à l'API Kasa.
 * - `unreachable` : aucune réponse exploitable (réseau coupé, délai dépassé) ;
 * - `http` : l'API a répondu avec un code d'erreur, disponible dans `status`.
 *
 * Quand l'erreur sort d'une fonction `use cache`, Next.js ne conserve ni la
 * classe, ni `kind`, ni `status`, et remplace aussi le message en production :
 * ne tester ces champs qu'à l'intérieur.
 */
export class ApiError extends Error {
  readonly kind: "unreachable" | "http";
  readonly status?: number;

  constructor(
    message: string,
    options: { kind: "unreachable" | "http"; status?: number; cause?: unknown },
  ) {
    super(message, { cause: options.cause });
    this.name = "ApiError";
    this.kind = options.kind;
    this.status = options.status;
  }
}

/**
 * Lit une ressource JSON de l'API Kasa, côté serveur uniquement.
 * @param path Chemin commençant par `/`, par exemple `/api/properties`.
 * @throws {ApiError} si l'API est injoignable ou répond en erreur.
 */
export async function apiGet<T>(path: string): Promise<T> {
  const baseUrl = process.env.API_URL;
  if (!baseUrl) {
    throw new Error(
      "Variable d'environnement API_URL absente : copier .env.example en .env.local.",
    );
  }
  const url = `${baseUrl.replace(/\/+$/, "")}${path}`;

  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) {
      throw new ApiError(`L'API a répondu ${response.status} pour ${url}`, {
        kind: "http",
        status: response.status,
      });
    }
    return (await response.json()) as T;
  } catch (error) {
    // Un JSON invalide (SyntaxError) n'est pas un problème de réseau.
    if (error instanceof ApiError || error instanceof SyntaxError) throw error;
    const timedOut = error instanceof Error && error.name === "TimeoutError";
    throw new ApiError(
      timedOut
        ? `L'API n'a pas répondu en ${TIMEOUT_MS} ms : ${url}`
        : `API injoignable : ${url}`,
      { kind: "unreachable", cause: error },
    );
  }
}
