/**
 * Server-side client for the AbodeFlex REST API (the same one Abode Academy uses).
 *
 * ACADEMY_API_BASE_URL — e.g. https://<host>/api/v1 (no trailing slash needed).
 * ACADEMY_SERVER_KEY   — only for server-to-server calls that return private data
 *                        (referrer profile lookup). Never expose either to the browser.
 */

export type AcademyUserProfile = {
  email: string
  phone: string | null
  first_name: string
  last_name: string
  username: string
}

// Search is public, so the backend masks the email (t***@gmail.com) and never returns a phone.
export type AcademyUserSearchResult = {
  username: string
  first_name: string
  last_name: string
  email: string | null
  phone: null
}

type RestEnvelope<T> = {
  success?: boolean
  data?: T
  message?: string | string[]
}

const ACADEMY_SERVER_KEY_HEADER = "x-academy-key"
const REQUEST_TIMEOUT_MS = 8000

function getBaseUrl(): string {
  const base = process.env.ACADEMY_API_BASE_URL
  if (!base) {
    throw new Error("Missing ACADEMY_API_BASE_URL (e.g. https://<host>/api/v1).")
  }
  return base.replace(/\/+$/, "")
}

export class AcademyApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message)
  }
}

async function restRequest<T>(
  path: string,
  init: { method: "GET" | "POST"; body?: unknown; serverKey?: boolean },
): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json" }

  if (init.serverKey) {
    const key = process.env.ACADEMY_SERVER_KEY
    if (!key) {
      throw new Error("Missing ACADEMY_SERVER_KEY.")
    }
    headers[ACADEMY_SERVER_KEY_HEADER] = key
  }

  const response = await fetch(`${getBaseUrl()}${path}`, {
    method: init.method,
    headers,
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
    cache: "no-store",
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  })

  const result = (await response.json().catch(() => null)) as RestEnvelope<T> | null

  if (!response.ok) {
    const message = Array.isArray(result?.message) ? result.message[0] : result?.message
    throw new AcademyApiError(message || `Request failed with status ${response.status}`, response.status)
  }

  if (!result || result.data === undefined) {
    throw new Error("Empty REST response data")
  }

  return result.data
}

export async function searchAcademyUsers(query: string): Promise<AcademyUserSearchResult[]> {
  return restRequest<AcademyUserSearchResult[]>(`/academy/users/search?query=${encodeURIComponent(query)}`, {
    method: "GET",
  })
}

export async function getAcademyUserProfile(username: string): Promise<AcademyUserProfile | null> {
  try {
    return await restRequest<AcademyUserProfile>(`/academy/users/${encodeURIComponent(username)}`, {
      method: "GET",
      serverKey: true,
    })
  } catch (error) {
    if (error instanceof AcademyApiError && error.status === 404) {
      return null
    }
    throw error
  }
}
