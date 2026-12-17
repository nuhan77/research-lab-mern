import type { NextFunction, Request, RequestHandler, Response } from "express";

/**
 * Central error type. Carries an HTTP status and, when present,
 * a machine-readable `code` and field-level `details`.
 */
export class ApiError extends Error {
  status: number;
  code?: string;
  details?: unknown;

  constructor(status: number, message: string, code?: string, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }

  static badRequest(message = "Bad request", code?: string, details?: unknown) {
    return new ApiError(400, message, code, details);
  }
  static unauthorized(message = "Unauthorized", code = "unauthorized") {
    return new ApiError(401, message, code);
  }
  static forbidden(message = "Forbidden", code = "forbidden") {
    return new ApiError(403, message, code);
  }
  static notFound(message = "Not found", code = "not_found") {
    return new ApiError(404, message, code);
  }
  static conflict(message = "Conflict", code = "conflict") {
    return new ApiError(409, message, code);
  }
}

/** Wrap async route handlers so rejections reach the error middleware. */
export function asyncHandler(
  fn: (req: Request, res: Response, next: NextFunction) => Promise<unknown>
): RequestHandler {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
