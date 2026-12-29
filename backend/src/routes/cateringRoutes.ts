import {Router} from "express";
import { getCateringPackages } from "../controllers/cateringController";

const router = Router();

router.get("/", getCateringPackages);

export default router;