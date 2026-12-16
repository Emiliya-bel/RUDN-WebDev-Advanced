import type { Request, Response, NextFunction } from "express";

export function validateHideDone(req: Request, res: Response, next: NextFunction) {
  const value = req.query.hideDone;

  if (value === undefined) {
    return next();
  }

  if (value !== "true" && value !== "false") {
    res.status(400).json({ error: "hideDone must be 'true' or 'false'" });
    return;
  }

  next();
}