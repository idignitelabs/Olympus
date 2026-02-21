import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getRateLimitConfig } from "./rate-limit";

/**
 * Apply rate limiting to an API route handler.
 * Returns a 429 response if rate limit exceeded, or null if allowed.
 */
export function applyRateLimit(request: NextRequest): NextResponse | null {
  const pathname = new URL(request.url).pathname;
  const method = request.method;

  const config = getRateLimitConfig(method, pathname);
  if (!config) return null; // No rate limiting for this route

  // Use IP + pathname as the rate limit key
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const key = `${ip}:${pathname}`;

  const result = checkRateLimit(key, config);

  if (!result.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: "Too many requests. Please try again later.",
        retryAfter: result.retryAfterSeconds,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(result.retryAfterSeconds),
          "X-RateLimit-Limit": String(config.limit),
          "X-RateLimit-Remaining": "0",
          "X-RateLimit-Reset": new Date(result.resetAt).toISOString(),
        },
      }
    );
  }

  return null;
}
