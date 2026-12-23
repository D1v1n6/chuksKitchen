import { Router } from "express";
import { getSpecials } from "../controllers/specialController";

const router = Router();

router.get("/", getSpecials);

export default router;