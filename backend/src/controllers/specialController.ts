import { Request, Response } from "express";
import Special from "../models/Special";

export const getSpecials = async (_req: Request, res: Response) => {
  try {
    const specials = await Special.find({
      endsAt: { $gt: new Date() },
    }).populate("product");
    res.status(200).json(specials);
  } catch (error) {
    console.error("Error fetching specials:", error);
    res.status(500).json({ message: "Error fetching specials" });
  }
};
