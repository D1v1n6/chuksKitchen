import { Router } from "express";
import { createOrder } from "../controllers/orderController";
import { auth } from "../middlewares/authMiddleware";

const router = Router();

router.post("/", auth, createOrder);

export default router