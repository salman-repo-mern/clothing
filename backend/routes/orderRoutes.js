// backend/routes/orderRoutes.js
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { createOrder, getMyOrders, getOrderById } from "../controllers/orderController.js";

const router = express.Router();

router.use(protect);

router.post("/", createOrder);       // POST /api/orders
router.get("/", getMyOrders);        // GET /api/orders
router.get("/:id", getOrderById);    // GET /api/orders/:id

export default router;
