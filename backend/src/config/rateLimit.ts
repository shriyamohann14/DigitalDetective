/**
 * Per-route-group rate limit configs. Values match 10-Security-Architecture.md §6.
 * Consumed by middleware/rateLimit.middleware.ts, which builds an
 * express-rate-limit instance per entry and keys it as documented.
 */
export const rateLimitConfig = {
  login: { windowMs: 15 * 60 * 1000, max: 5, keyBy: "ip+email" as const },
  register: { windowMs: 60 * 60 * 1000, max: 10, keyBy: "ip" as const },
  refresh: { windowMs: 60 * 60 * 1000, max: 30, keyBy: "ip+session" as const },
  actionWrite: { windowMs: 60 * 1000, max: 60, keyBy: "user" as const },
  authenticatedWrite: { windowMs: 60 * 1000, max: 30, keyBy: "user" as const },
  authenticatedRead: { windowMs: 60 * 1000, max: 120, keyBy: "user" as const },
  publicRead: { windowMs: 60 * 1000, max: 60, keyBy: "ip" as const },
};

export type RateLimitKey = keyof typeof rateLimitConfig;
