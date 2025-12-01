// backend/controllers/cartController.js
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";

export const getCart = async (req, res, next) => {
    try {
        const cart = await Cart.findOne({ user: req.user.id }).populate("items.product");
        res.json(cart || { user: req.user.id, items: [] });
    } catch (error) {
        next(error);
    }
};

export const addToCart = async (req, res, next) => {
    try {
        const { productId, size, qty } = req.body;

        const product = await Product.findById(productId);
        if (!product) return res.status(404).json({ message: "Product not found" });

        let cart = await Cart.findOne({ user: req.user.id });
        if (!cart) cart = await Cart.create({ user: req.user.id, items: [] });

        const existingItem = cart.items.find(
            (item) => item.product.toString() === productId && item.size === size
        );

        if (existingItem) {
            existingItem.qty += qty;
        } else {
            cart.items.push({ product: productId, size, qty });
        }

        await cart.save();
        await cart.populate("items.product");
        res.json(cart);
    } catch (error) {
        next(error);
    }
};

export const updateCartItem = async (req, res, next) => {
    try {
        const { productId, size, qty } = req.body;

        let cart = await Cart.findOne({ user: req.user.id });
        if (!cart) return res.status(404).json({ message: "Cart not found" });

        const item = cart.items.find(
            (i) => i.product.toString() === productId && i.size === size
        );
        if (!item) return res.status(404).json({ message: "Item not found in cart" });

        item.qty = qty;
        if (item.qty <= 0) {
            cart.items = cart.items.filter(
                (i) => !(i.product.toString() === productId && i.size === size)
            );
        }

        await cart.save();
        await cart.populate("items.product");
        res.json(cart);
    } catch (error) {
        next(error);
    }
};

export const removeCartItem = async (req, res, next) => {
    try {
        const { productId, size } = req.body;

        let cart = await Cart.findOne({ user: req.user.id });
        if (!cart) return res.status(404).json({ message: "Cart not found" });

        cart.items = cart.items.filter(
            (i) => !(i.product.toString() === productId && i.size === size)
        );

        await cart.save();
        await cart.populate("items.product");
        res.json(cart);
    } catch (error) {
        next(error);
    }
};

/**
 * Optional: merge guest cart on login
 * body: items: [{ productId, size, qty }]
 */
export const mergeCart = async (req, res, next) => {
    try {
        const { items } = req.body;
        let cart = await Cart.findOne({ user: req.user.id });
        if (!cart) cart = await Cart.create({ user: req.user.id, items: [] });

        items.forEach(({ productId, size, qty }) => {
            const existingItem = cart.items.find(
                (i) => i.product.toString() === productId && i.size === size
            );
            if (existingItem) existingItem.qty += qty;
            else cart.items.push({ product: productId, size, qty });
        });

        await cart.save();
        await cart.populate("items.product");
        res.json(cart);
    } catch (error) {
        next(error);
    }
};
