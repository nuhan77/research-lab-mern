import type { NextFunction, Request, Response } from "express";
import type { ZodTypeAny } from "zod";

/**
 * Validates req.body (and optionally req.query / req.params) against a
 * Zod schema. On success the parsed (and coerced) value replaces the
 * original so downstream code sees validated data.
 */
export function validate(schemas: {
  body?: ZodTypeAny;
  query?: ZodTypeAny;
  params?: ZodTypeAny;
}) {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      if (schemas.params) req.params = schemas.params.parse(req.params) as never;
      if (schemas.query) req.query = schemas.query.parse(req.query) as never;
      if (schemas.body) req.body = schemas.body.parse(req.body) as never;
      next();
    } catch (err) {
      next(err); // ZodError is handled by the central error handler.
    }
  };
}
