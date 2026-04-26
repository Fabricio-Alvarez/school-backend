import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "../utils/app-error";

export type AuthRequest = Request & {
  user?: { userId: string; username: string };
};

export function authMiddleware(req: AuthRequest, _res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    throw new AppError("Debe iniciar sesión para continuar.", 401);
  }

  const token = authHeader.split(" ")[1];
  try {
    const payload = jwt.verify(token, env.jwtSecret) as { userId: string; username: string };
    req.user = payload;
    next();
  } catch {
    throw new AppError("Debe iniciar sesión para continuar.", 401);
  }
}
