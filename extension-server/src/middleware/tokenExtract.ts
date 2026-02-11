import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export const tokenExtractor = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const auth = req.headers.authorization;

  if (!auth || !auth.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = auth.split(" ")[1];

  const decoded = jwt.verify(token!, process.env.JWT_SECRET!);

  // Type guard
  if (typeof decoded !== "object" || !("id" in decoded)) {
    return res.status(401).json({ msg: "Invalid token payload" });
  }

  // attach id
  req.userId = decoded.id as string;

  next();
};
