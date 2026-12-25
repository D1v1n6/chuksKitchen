import { Request, Response } from "express";
import Cart from "../models/Cart";
import Product from "../models/Product";

export const getCart = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;

    const cartInfo = await Cart.findOne({ user: userId }).populate(
      "items.product",
    );

    if (!cartInfo) {
      return res.status(200).json({ items: [] });
    }

    res.status(200).json(cartInfo);
  } catch (error) {
    res.status(500).json({ message: "Error fetching cart" });
  }
};

export const addToCart = async (req: Request, res: Response) => {
  // your code here
  try {
    const userId = req.userId;
    const { productId, variantId, quantity } = req.body;

    if (!quantity || quantity < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    const variant = product.variants.find(
      (variant) => variant.id === variantId,
    );

    if (!variant) {
      return res.status(404).json({ message: "Variant not found" });
    }

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      const newCart = new Cart({
        user: userId,
        items: [
          {
            product: productId,
            variantId,
            quantity,
          },
        ],
      });

      await newCart.save();

      return res.status(201).json(newCart);
    }

    const existingItem = cart.items.find(
      (item) =>
        item.product.toString() === productId && item.variantId === variantId,
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    }

    if (!existingItem) {
      cart.items.push({
        product: productId,
        variantId,
        quantity,
      });
    }

    await cart.save();

    return res.status(200).json(cart);
  } catch (error) {
    console.error("Error adding item to cart:", error);
    return res.status(500).json({ message: "Error adding item to cart" });
  }
};

export const updateCartItem = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const { itemId } = req.params;
    const { quantity } = req.body;

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart doesn't exist" });
    }

    const item = cart.items.find((item) => item._id.toString() === itemId);

    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    if (!quantity || quantity < 1) {
      return res.status(400).json({
        message: "Quantity must be at least 1",
      });
    }

    item.quantity = quantity;

    await cart.save();

    return res.status(200).json(cart);
  } catch (error) {
    console.error("Error updating cart item:", error);
    return res.status(500).json({ message: "Error updating cart item" });
  }
};

export const deleteCartItem = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const { itemId } = req.params;

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart doesn't exist" });
    }

    const item = cart.items.find((item) => item._id.toString() === itemId);

    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    cart.items.pull(item._id);

    await cart.save();

    return res.status(200).json(cart);
  } catch (error) {
    console.error("Error deleting cart item:", error);
    return res.status(500).json({ message: "Error deleting cart item" });
  }
};

export const clearCart = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart doesn't exist" });
    }
    
    cart.items.splice(0, cart.items.length);

    await cart.save();

    return res.status(200).json(cart);
  } catch (error) {
    console.error("Error clearing cart :", error);
    return res.status(500).json({ message: "Error clearing cart" });
  }
};
