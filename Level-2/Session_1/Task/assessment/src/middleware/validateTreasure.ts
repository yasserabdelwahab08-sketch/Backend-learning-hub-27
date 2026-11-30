import { Request, Response, NextFunction } from "express";
import { Treasure } from "../models/treasure.model";

export const validateTreasure = (req: Request, res: Response, next: NextFunction): void => {

  const { name, category, value } = req.body;
  if (!value || !category || !name || !(typeof name == 'string') || !(typeof category == 'string') || !(typeof value == 'number')) {
    res.status(400).json({ message: 'Email, password and name are required' });
  }
  const tres = await Treasure.findOne({ name, category, value })
  if (!(tres)) {
    res.status(400).json({ message: "Invalid treasure data" });
  }
  next();
};
