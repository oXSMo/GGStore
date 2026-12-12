import express from "express";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

import productRoutes from "./routes/product.route.js";
import orderRoutes from "./routes/order.route.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use("/api/orders", orderRoutes);
app.use("/api/products", productRoutes);

const port = process.env.PORT || 5000;

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
  connectDB();
});