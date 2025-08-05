import express from "express";
import authMiddleWare from "../middlewares/auth.js";
import {
  addToCart,
  removeFromCart,
  getCart,
} from "../controllers/cartController.js";

const cartRoute = express.Router();

cartRoute.post("/add", authMiddleWare, addToCart);
cartRoute.post("/remove", authMiddleWare, removeFromCart);
cartRoute.get("/get", authMiddleWare, getCart);

export default cartRoute;
