import { Request, Response, NextFunction } from "express";

export const logger = (req: Request, res: Response, next: NextFunction): void => {
  console.log(`method : ${Request.method}, url : ${Request.url},iso timestamp : ${Request.timestamp}`);
  next();
};
