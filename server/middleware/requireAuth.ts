
import type { Response, NextFunction } from "express";
import type { Request } from "express";
import { readToken } from "../token.ts";
import type { TokenPayload } from "../token.ts";

export type AuthedRequest = Request & {
  user?: TokenPayload;
  cookies: {
    token?: string;
  };
};

export function requireAuth(
  req: AuthedRequest,
  res: Response,
  next: NextFunction
) {
  const token = req.cookies?.token;

  if (!token) {
    res.status(401).json({ error: "Требуется вход" });
    return;
  }

  try {
    req.user = readToken(token);
    next();
  } catch {
    res.status(401).json({ error: "Неверный токен" });
  }
}

export function currentUser(req: AuthedRequest): TokenPayload {
  if (!req.user) {
    throw new Error("requireAuth не был подключён к этому маршруту");
  }

  return req.user;
}
