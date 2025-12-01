// backend/controllers/orderController.js
import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import User from "../models/User.js";
import Product from "../models/Product.js";
import sendOrderEmail from "../utils/sendEmail.js";

export const createOrder = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const cart = await Cart.findOne({ user: userId }).populate("items.product");

        if (!cart || cart.items.length === 0)
            return res.status(400).json({ message: "Cart is empty" });

        // Optional: validate stock
        for (const item of cart.items) {
            if (item.qty > item.product.stock) {
                return res
                    .status(400)
                    .json({ message: `Insufficient stock for ${item.product.name}` });
            }
        }

        const orderItems = cart.items.map((item) => ({
            product: item.product._id,
            name: item.product.name,
            size: item.size,
            qty: item.qty,
            price: item.product.price,
        }));

        const totalPrice = orderItems.reduce(
            (sum, i) => sum + i.price * i.qty,
            0
        );

        const order = await Order.create({
            user: userId,
            items: orderItems,
            totalPrice,
        });

        // Decrease stock
        for (const item of cart.items) {
            const p = await Product.findById(item.product._id);
            p.stock -= item.qty;
            await p.save();
        }

        // Clear cart
        cart.items = [];
        await cart.save();

        const user = await User.findById(userId);
        await sendOrderEmail(order, user);

        res.status(201).json(order);
    } catch (error) {
        next(error);
    }
};

export const getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        next(error);
    }
};

export const getOrderById = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id).populate("items.product");
        if (!order) return res.status(404).json({ message: "Order not found" });
        if (order.user.toString() !== req.user.id)
            return res.status(403).json({ message: "Not authorized" });

        res.json(order);
    } catch (error) {
        next(error);
    }
};
