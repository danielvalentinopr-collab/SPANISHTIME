/**
 * API requests are served by the same Cloudflare Worker as the frontend.
 * Keep requests same-origin so no Railway URL or public API base is required.
 */

let staticHostDetected = false;

export function apiUrl(path: string): string {
  return path.startsWith("/") ? path : `/${path}`;
}

export function isBackendLikelyUnavailable(): boolean {
  return staticHostDetected;
}

export function markBackendUnavailable(): void {
  staticHostDetected = true;
}

export function markBackendAvailable(): void {
  staticHostDetected = false;
}

export function isStaticHostErrorResponse(res: Response): boolean {
  const ct = (res.headers.get("content-type") || "").toLowerCase();
  if (res.status === 404 || res.status === 405) return true;
  if (res.ok && ct && !ct.includes("application/json")) return true;
  return false;
}
