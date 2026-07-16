/**
 * Every thrown error in the app extends AppError so error.middleware.ts
 * can map it to a consistent envelope (04-Backend-Architecture.md §5.2).
 */
export abstract class AppError extends Error {
  abstract readonly statusCode: number;
  abstract readonly code: string;
  readonly fields?: Record<string, string>;

  constructor(message: string, fields?: Record<string, string>) {
    super(message);
    this.name = this.constructor.name;
    this.fields = fields;
    Error.captureStackTrace?.(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  readonly statusCode = 422;
  readonly code = "VALIDATION_ERROR";
}

export class AuthError extends AppError {
  readonly statusCode = 401;
  readonly code = "AUTH_ERROR";
}

export class ForbiddenError extends AppError {
  readonly statusCode = 403;
  readonly code = "FORBIDDEN";
}

export class NotFoundError extends AppError {
  readonly statusCode = 404;
  readonly code = "NOT_FOUND";
}

export class ConflictError extends AppError {
  readonly statusCode = 409;
  readonly code = "CONFLICT";
}

export class TooManyRequestsError extends AppError {
  readonly statusCode = 429;
  readonly code = "RATE_LIMITED";
}

export class EngineConfigError extends AppError {
  readonly statusCode = 500;
  readonly code = "ENGINE_CONFIG_ERROR";
}
