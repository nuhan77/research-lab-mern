import type { JwtPayload } from "../services/auth.service";

declare global {
  namespace Express {
    interface Request {
      /** Populated by the auth middleware on protected routes. */
      user?: JwtPayload & { passwordHash?: string };
    }
  }
}

export {};
