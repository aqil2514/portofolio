/**
 * Errors from these statuses come from our own OpenRouter account (bad or
 * missing key, no credit, blocked), so every other model would fail the same
 * way. Anything else (429, 404, a provider's 400 "Provider returned error",
 * 5xx, timeouts, network errors) belongs to one model or provider, so the
 * next model in the list is worth trying.
 */
const ACCOUNT_ERROR_STATUSES = new Set([401, 402, 403]);

export function shouldTryNextModel(err: unknown): boolean {
  const status = (err as { statusCode?: unknown } | null)?.statusCode;
  if (typeof status !== "number") return true;
  return !ACCOUNT_ERROR_STATUSES.has(status);
}

export function describeModelError(err: unknown): string {
  const status = (err as { statusCode?: unknown } | null)?.statusCode;
  const message = err instanceof Error ? err.message : String(err);
  return typeof status === "number" ? `${status} ${message}` : message;
}
