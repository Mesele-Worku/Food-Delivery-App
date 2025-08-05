import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://meselew2112:0917852112@cluster0.cqp07y0.mongodb.net/food-delivery"
    )
    .then(() => console.log("DB Connected"));
};
