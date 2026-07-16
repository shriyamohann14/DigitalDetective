import { env } from "./env";

/**
 * RS256 JWT configuration. See 06-Authentication.md §2 for the algorithm choice rationale.
 */
export const jwtConfig = {
  algorithm: "RS256" as const,
  privateKey: env.JWT_PRIVATE_KEY.replace(/\\n/g, "\n"),
  publicKey: env.JWT_PUBLIC_KEY.replace(/\\n/g, "\n"),
  accessTokenTtlSeconds: env.JWT_ACCESS_TOKEN_TTL_MIN * 60,
  refreshTokenTtlSeconds: env.JWT_REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60,
  refreshCookieName: env.REFRESH_COOKIE_NAME,
};
