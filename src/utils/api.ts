/**
 * API URL helper for both full-stack deployments (Node backend at same origin)
 * and static deployments (e.g. GitHub Pages, optionally pointing to a hosted
 * backend via VITE_API_BASE_URL).
 */

const RAW_BASE = (import.meta.env.VITE_API_BASE_URL || "").trim().replace(/\/+$/, "");

let staticHostDetected = false;

export function apiUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return RAW_BASE ? `${RAW_BASE}${normalized}` : normalized;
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
