import { Request, Response } from "express";
import Order from "../models/Order";
import Cart from "../models/Cart";
import Product from "../models/Product";

export const createOrder = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;

    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart doesn't exist" });
    }

    if (cart.items.length === 0) {
      return res.status(400).json({ message: "Cart has no items" });
    }

    const orderItems = [];
    let subtotal = 0;

    for (const item of cart.items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      if (!product.available) {
        return res.status(400).json({ message: "Product is unavailable" });
      }

      const variant = product.variants.find(
        (variant) => variant.id === item.variantId,
      );

      if (!variant) {
        return res.status(404).json({ message: "Variant not found" });
      }

      orderItems.push({
        product: product._id,
        productName: product.name,
        variantId: variant.id,
        variantName: variant.name,
        price: variant.price,
        quantity: item.quantity,
      });

      subtotal += variant.price * item.quantity;
    }

    const { name, email, phone, address } = req.body;

    if (!name || !phone || !address) {
      return res.status(400).json({
        message: "Name, phone, and address are required",
      });
    }

    const { deliveryFee } = req.body;

    if (deliveryFee === undefined || deliveryFee < 0) {
      return res.status(400).json({
        message: "Invalid delivery fee",
      });
    }

    const totalAmount = subtotal + deliveryFee;

    const orderNumber = `CK-${Date.now()}`;

    const order = new Order({
      user: userId,
      items: orderItems,
      orderNumber,
      customer: {
        name,
        phone,
        email,
        address,
      },
      subtotal,
      deliveryFee,
      totalAmount,
    });

    await order.save();

    cart.items.splice(0, cart.items.length);
    await cart.save();

    return res.status(201).json({
      message: "Order created successfully",
      order,
    });
  } catch (error) {
    console.error("Error creating order:", error);
    return res.status(500).json({ message: "Error creating order" });
  }
};

export const getOrders = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;

    const orders = await Order.find({ user: userId });

    return res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    return res.status(500).json({ message: "Error fetching orders" });
  }
};

export const getOrder = async (req: Request, res: Response) => {
  try {
    const userId = req.userId;
    const { orderId } = req.params;

    const order = await Order.findOne({
      _id: orderId,
      user: userId,
    });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    return res.status(200).json(order);
  } catch (error) {
    console.error("Error fetching order:", error);
    return res.status(500).json({ message: "Error fetching order" });
  }
};
