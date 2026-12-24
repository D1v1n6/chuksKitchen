import { Router } from "express";
import { getCart, addToCart } from "../controllers/cartController";
import { auth } from "../middlewares/authMiddleware";

const router = Router();

router.get("/", auth, getCart);
router.post("/", auth, addToCart);

export default router;
