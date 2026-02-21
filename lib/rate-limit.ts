/**
 * In-memory rate limiter using a Map with TTL cleanup.
 * For production with multiple instances, replace with Redis.
 */

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

const store = new Map<string, RateLimitEntry>();

// Cleanup expired entries every 60 seconds
if (typeof setInterval !== "undefined") {
  setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of store) {
      if (entry.resetAt <= now) {
        store.delete(key);
      }
    }
  }, 60_000);
}

interface RateLimitConfig {
  limit: number;
  windowMs: number;
}

interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
  retryAfterSeconds: number;
}

export function checkRateLimit(
  key: string,
  config: RateLimitConfig
): RateLimitResult {
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || entry.resetAt <= now) {
    // New window
    store.set(key, { count: 1, resetAt: now + config.windowMs });
    return {
      allowed: true,
      remaining: config.limit - 1,
      resetAt: now + config.windowMs,
      retryAfterSeconds: 0,
    };
  }

  if (entry.count >= config.limit) {
    const retryAfterSeconds = Math.ceil((entry.resetAt - now) / 1000);
    return {
      allowed: false,
      remaining: 0,
      resetAt: entry.resetAt,
      retryAfterSeconds,
    };
  }

  entry.count++;
  return {
    allowed: true,
    remaining: config.limit - entry.count,
    resetAt: entry.resetAt,
    retryAfterSeconds: 0,
  };
}

// Pre-defined rate limit configs
export const RATE_LIMITS = {
  read: { limit: 100, windowMs: 60_000 },       // 100/min for GET
  write: { limit: 30, windowMs: 60_000 },        // 30/min for POST/PATCH/DELETE
  ai: { limit: 10, windowMs: 60_000 },           // 10/min for AI endpoints
  upload: { limit: 5, windowMs: 60_000 },         // 5/min for uploads
} as const;

/**
 * Get rate limit config based on request method and path
 */
export function getRateLimitConfig(
  method: string,
  pathname: string
): RateLimitConfig | null {
  // Skip rate limiting for cron jobs
  if (pathname.startsWith("/api/cron")) return null;

  // AI endpoints
  if (pathname.includes("/suggest") || pathname.includes("/insights") || pathname.includes("/forecast")) {
    return RATE_LIMITS.ai;
  }

  // Upload endpoints
  if (pathname.includes("/avatar") || pathname.includes("/upload")) {
    return RATE_LIMITS.upload;
  }

  // Write operations
  if (method === "POST" || method === "PATCH" || method === "PUT" || method === "DELETE") {
    return RATE_LIMITS.write;
  }

  // Read operations
  return RATE_LIMITS.read;
}
