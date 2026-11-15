import { createAdminClient } from "@/lib/supabase/admin"

/**
 * Login rate limit shared across serverless instances through the
 * consume_admin_login_attempt() Supabase function (see
 * supabase/migrations/002_admin_login_rate_limit.sql).
 *
 * Two buckets per attempt: one per IP, and one global cap that stops a
 * distributed guesser from walking the 4-digit PIN space with rotating IPs.
 * If Supabase is unreachable it falls back to an in-memory, per-instance limit.
 */

const WINDOW_SECONDS = 15 * 60
const MAX_ATTEMPTS_PER_IP = 5
const MAX_ATTEMPTS_GLOBAL = 30

type LimitResult = { ok: true } | { ok: false; retryAfterSec: number }

type Bucket = { count: number; resetAt: number }

const memoryAttempts = new Map<string, Bucket>()

function consumeInMemory(key: string, max: number): LimitResult {
  const now = Date.now()
  const current = memoryAttempts.get(key)

  if (!current || current.resetAt <= now) {
    memoryAttempts.set(key, { count: 1, resetAt: now + WINDOW_SECONDS * 1000 })
    return { ok: true }
  }

  if (current.count >= max) {
    return { ok: false, retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)) }
  }

  current.count += 1
  return { ok: true }
}

async function consumeBucket(key: string, max: number): Promise<LimitResult> {
  try {
    const { data, error } = await createAdminClient().rpc("consume_admin_login_attempt", {
      p_key: key,
      p_max: max,
      p_window_seconds: WINDOW_SECONDS,
    })
    const row = Array.isArray(data) ? data[0] : data
    if (error || !row) {
      throw error ?? new Error("Empty rate limit response")
    }
    return row.ok ? { ok: true } : { ok: false, retryAfterSec: row.retry_after }
  } catch (error) {
    console.error("[admin] Shared rate limit unavailable, using in-memory fallback:", error)
    return consumeInMemory(key, max)
  }
}

export async function consumeLoginAttempt(ip: string): Promise<LimitResult> {
  const perIp = await consumeBucket(`ip:${ip}`, MAX_ATTEMPTS_PER_IP)
  if (!perIp.ok) {
    return perIp
  }
  return consumeBucket("global", MAX_ATTEMPTS_GLOBAL)
}

export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")
  if (forwarded) {
    return forwarded.split(",")[0]!.trim()
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown"
}
