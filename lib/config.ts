/**
 * Application & Backend API Configuration
 * Supports full runtime / build-time configurability via environment variables:
 * - BACKEND_API_URL (Server-side upstream URL, e.g. http://127.0.0.1:8000 or http://host.docker.internal:8000)
 * - NEXT_PUBLIC_API_URL (Public / Client base URL or fallback for BACKEND_API_URL)
 * - BACKEND_API_TOKEN (Server-to-server public deployment bearer key)
 * - NEXT_PUBLIC_DEPLOYMENT_CODE (Deployment code, defaults to 'xtrasure-isure-public')
 */

export const DEFAULT_BACKEND_URL = "http://127.0.0.1:8000";
export const DEFAULT_DEPLOYMENT_CODE = "xtrasure-isure-public";

/**
 * Normalizes and returns the server-side backend base URL.
 */
export function getBackendBaseUrl(): string {
  const raw =
    process.env.BACKEND_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    DEFAULT_BACKEND_URL;
  return raw.trim().replace(/\/+$/, "");
}

/**
 * Builds the full target URL for a Django public API endpoint.
 * Handles bases with or without '/api', '/api/v1', or trailing slashes.
 * Example endpoints: 'portal/', 'terms/', 'devices/', 'estimates/'
 */
export function buildBackendApiUrl(endpoint: string): string {
  const base = getBackendBaseUrl();
  const cleanEndpoint = endpoint.replace(/^\/+/, "");

  if (base.endsWith("/api/v1/public") || base.endsWith("/public")) {
    return `${base}/${cleanEndpoint}`;
  }
  if (base.endsWith("/api/v1")) {
    return `${base}/public/${cleanEndpoint}`;
  }
  if (base.endsWith("/api")) {
    return `${base}/v1/public/${cleanEndpoint}`;
  }
  return `${base}/api/v1/public/${cleanEndpoint}`;
}

/**
 * Returns standard server-side headers for authenticating with the backend.
 */
export function getBackendAuthHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  const token = process.env.BACKEND_API_TOKEN?.trim();
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
    headers["X-Public-Deployment-Key"] = token;
  }

  return headers;
}

/**
 * Returns the public deployment code configured in the environment.
 */
export function getDeploymentCode(): string {
  return (
    process.env.NEXT_PUBLIC_DEPLOYMENT_CODE?.trim() ||
    DEFAULT_DEPLOYMENT_CODE
  );
}

