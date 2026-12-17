import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { env } from "../config/env";
import { Admin, type IAdmin, type AdminDoc } from "../models/Admin";

export interface JwtPayload {
  sub: string; // admin id
  role: IAdmin["role"];
  email: string;
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 10);
}

export function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export function signToken(payload: Omit<JwtPayload, "sub"> & { sub: string }): string {
  return jwt.sign(payload, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  } as jwt.SignOptions);
}

export function verifyToken(token: string): JwtPayload {
  return jwt.verify(token, env.jwtSecret) as JwtPayload;
}

/** Create a new admin user (password is hashed). */
export async function createAdmin(input: {
  name: string;
  email: string;
  password: string;
  role?: IAdmin["role"];
}): Promise<AdminDoc> {
  const exists = await Admin.findOne({ email: input.email.toLowerCase() });
  if (exists) {
    throw new Error("An admin with this email already exists");
  }
  const passwordHash = await hashPassword(input.password);
  const doc = await Admin.create({
    name: input.name,
    email: input.email.toLowerCase(),
    passwordHash,
    role: input.role ?? "admin",
  });
  return doc;
}

export type { IAdmin };
