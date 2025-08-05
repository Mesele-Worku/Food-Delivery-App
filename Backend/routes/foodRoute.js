import express from "express";
import {
  addFood,
  listFood,
  removeFood,
} from "../controllers/foodController.js";
import multer from "multer";

const foodRoute = express.Router();

// Image storage Enginee
const storage = multer.diskStorage({
  destination: "uploads",
  filename: (req, file, cb) => {
    return cb(null, `${Date.now()}${file.originalname}`);
  },
});
// using an image storage engine create a middlware activated when the new food item is added
const upload = multer({ storage: storage });

// A route to add food item to DB
foodRoute.post("/add", upload.single("image"), addFood);
foodRoute.get("/list", listFood);
foodRoute.post("/remove", removeFood);
// Export the router
export default foodRoute;
