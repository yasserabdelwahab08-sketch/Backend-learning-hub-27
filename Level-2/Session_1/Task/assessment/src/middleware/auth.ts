import { Request, Response, NextFunction } from "express";
import { TokenPayload } from "../utils/token";
import jwt from 'jsonwebtoken';
export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {


  try {
    const header = req.headers.authorization;
    const token = header?.startsWith("Bearer ") ? header.slice(7) : undefined;

    if (!token) {
      res.status(401).json({ message: "No token provided" });
      return;
    }

    const payload = jwt.verify(token, process.env.JWT_SECRET as string) as TokenPayload;
    req.user = payload;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid or expired token" });
  }

};

// BONUS
export const requireRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {

    try {
      const header = req.headers.authorization;
      const token = header?.startsWith("Bearer ") ? header.slice(7) : undefined;

      if (!token) {
        res.status(401).json({ message: "No token provided" });
        return;
      }
      const payload = jwt.verify(token, process.env.JWT_SECRET as string) as TokenPayload;
      if (payload.role != role) {
        res.status(403).json({ message: "Forbidden" });
      }
      next();
    } catch (error) {
      res.status(401).json({ message: "Invalid or expired token" });
    }

  };
};
