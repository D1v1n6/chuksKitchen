import { Router } from "express";
import {
  createOrder,
  getOrders,
  getOrder,
} from "../controllers/orderController";
import { auth } from "../middlewares/authMiddleware";

const router = Router();

router.post("/", auth, createOrder);
router.get("/", auth, getOrders);
router.get("/:orderId", auth, getOrder);

export default router;
