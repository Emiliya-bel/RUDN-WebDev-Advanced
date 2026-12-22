import crypto from "node:crypto";
import type { UserRole } from "./types/user.ts";

const SECRET = process.env.JWT_SECRET || "dev-secret";

export type TokenPayload = {
  sub: string;
  role: UserRole;
};

export function createToken(userId: string, role: UserRole): string {
  const payload = Buffer.from(
    JSON.stringify({ sub: String(userId), role })
  ).toString("base64url");
  const sig = crypto.createHmac("sha256", SECRET).update(payload).digest("base64url");
  return payload + "." + sig;
}

export function readToken(token: string): TokenPayload {
  const parts = token.split(".");
  if (parts.length !== 2) throw new Error("Invalid token");
  const [payload, sig] = parts;
  const expected = crypto.createHmac("sha256", SECRET).update(payload).digest("base64url");
  if (sig !== expected) throw new Error("Invalid signature");
  return JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
}