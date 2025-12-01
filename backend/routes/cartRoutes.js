// backend/routes/cartRoutes.js
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
    getCart,
    addToCart,
    updateCartItem,
    removeCartItem,
    mergeCart,
} from "../controllers/cartController.js";

const router = express.Router();

router.use(protect); // all routes below require login

router.get("/", getCart);
router.post("/add", addToCart);
router.put("/update", updateCartItem);
router.delete("/remove", removeCartItem);
router.post("/merge", mergeCart); // when user logs in, send guest cart here

export default router;
