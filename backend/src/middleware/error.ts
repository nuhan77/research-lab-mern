import type { NextFunction, Request, Response } from "express";
import mongoose from "mongoose";
import { ZodError } from "zod";
import { ApiError } from "../utils/errors";
import { env } from "../config/env";

export interface ErrorBody {
  error: {
    message: string;
    code?: string;
    details?: unknown;
  };
}

/** 404 for unknown routes (mounted after all real routes). */
export function notFoundHandler(req: Request, res: Response) {
  const body: ErrorBody = {
    error: { message: `Route ${req.method} ${req.path} not found`, code: "not_found" },
  };
  res.status(404).json(body);
}

/** Central error handler: maps known errors to stable responses. */
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  let status = 500;
  let code = "internal_error";
  let message = "Internal server error";
  let details: unknown;

  if (err instanceof ApiError) {
    status = err.status;
    code = err.code ?? "error";
    message = err.message;
    details = err.details;
  } else if (err instanceof ZodError) {
    status = 400;
    code = "validation_failed";
    message = "Validation failed";
    details = err.issues.map((i) => ({ path: i.path.join("."), message: i.message }));
  } else if (err instanceof mongoose.Error.ValidationError) {
    status = 400;
    code = "validation_failed";
    message = "Validation failed";
    details = Object.values(err.errors).map((e) => ({
      path: e.path,
      message: e.message ?? "invalid value",
    }));
  } else if (err instanceof mongoose.Error.CastError) {
    status = 400;
    code = "invalid_id";
    message = `Invalid value for ${err.path}`;
  } else if (
    typeof err === "object" &&
    err &&
    (err as { code?: number }).code === 11000
  ) {
    status = 409;
    code = "duplicate";
    message = "Resource already exists";
  } else if (err instanceof Error) {
    // Unexpected: log the real message, return a generic body.
    message = env.nodeEnv === "production" ? "Internal server error" : err.message;
  }

  if (status >= 500) {
    console.error("[error]", err);
  }

  res.status(status).json({
    error: { message, code, ...(details ? { details } : {}) },
  } as ErrorBody);
}
