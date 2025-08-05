import express from "express";
import {
  listAllOrders,
  placeOrder,
  updateStatus,
  userOrders,
  verifyOrder,
} from "../controllers/orderController.js";
import authMiddleWare from "../middlewares/auth.js";

const orderRoute = express.Router();

orderRoute.post("/place", authMiddleWare, placeOrder);
orderRoute.post("/verify", verifyOrder);
orderRoute.get("/userOrders", authMiddleWare, userOrders);
orderRoute.get("/listOrders", listAllOrders);
orderRoute.post("/status", updateStatus);

export default orderRoute;
