import { Router } from "express";
import {
  getCart,
  addToCart,
  updateCartItem,
  deleteCartItem,
  clearCart
} from "../controllers/cartController";
import { auth } from "../middlewares/authMiddleware";

const router = Router();

router.get("/", auth, getCart);
router.post("/", auth, addToCart);
router.patch("/:itemId", auth, updateCartItem);
router.delete("/:itemId", auth, deleteCartItem);
router.delete("/", auth, clearCart);

export default router;
