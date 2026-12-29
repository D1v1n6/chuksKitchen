import { Request, Response } from "express";
import CateringPackage from "../models/CateringPackage";

export const getCateringPackages = async (_req: Request, res: Response) => {
  try {
    const packages = await CateringPackage.find({ available: true });

    res.status(200).json(packages);
  } catch (error) {
    console.error("Error fetching catering packages:", error);
    return res.status(500).json({
      message: "Error fetching catering packages",
    });
  }
};
