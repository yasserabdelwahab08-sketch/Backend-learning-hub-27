import { Request, Response } from "express";
import { Treasure } from "../models/treasure.model";
import { FilterQuery } from "mongoose";
import { IUser } from "../models/user.model.js";

export const getAllTreasures = async (req: Request, res: Response): Promise<Response> => {
  const cat = req.query.category;
  const filter: FilterQuery<IUser> = { cat };
  const treasures = await Treasure.find(filter);

  return res.status(200).json({
    message: "request ok!",
    treasures
  });

  //  throw new Error("Not implemented");
};

export const createTreasure = async (req: Request, res: Response): Promise<Response> => {


  try {
    const { name, category, value, description } = req.body;
    const newTreasure = await Treasure.create({
      name, category, value, description
    });

    return res.status(201).json({
      message: "Treasure created successfully",
      data: newTreasure,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Server error'
    });
  }


};

// BONUS
export const getTreasureById = async (req: Request, res: Response): Promise<Response> => {
  const ID = req.query.id;
  const treasure = await Treasure.findById(ID);
  if (!treasure) {
    return res.status(404).json({ message: "Not found!" });
  }
  return res.status(200).json({
    treasure
  });

};
