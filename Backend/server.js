import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import foodRoute from "./routes/foodRoute.js";
import userRoute from "./routes/userRoute.js";
import "dotenv/config"; // to allow all files under backend to access env file
import cartRoute from "./routes/cartRoute.js";
import orderRoute from "./routes/orderRoute.js";
// app config
const app = express();
const PORT = 7000;

//Middlewares
app.use(express.json());
app.use(cors());

// DB Connection
connectDB();

// API Endpoints
app.use("/api/food", foodRoute);
app.use("/images", express.static("uploads")); //to show uploaded image on frontend we will mount the uploads folder on images endpoint
app.use("/api/user", userRoute);
app.use("/api/cart", cartRoute);
app.use("/api/order", orderRoute);

// An endpoint to check the server is working
app.get("/", (req, res) => {
  res.send("API is Runnig");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
