import express from "express";
import cors from "cors";
import "dotenv/config";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoute.js";
import productRouter from "./routes/productRoute.js";

// Initialize express app
const app = express();
const PORT = process.env.PORT || 4000;

// Connect to MongoDB
connectDB().then(() => console.log("MongoDB connected successfully"))
           .catch((err) => {
             console.error("MongoDB connection failed:", err);
             process.exit(1); // Exit the app if DB fails
           });

// Connect to Cloudinary
connectCloudinary();

// Middleware
app.use(cors());
app.use(express.json()); // to parse JSON requests

// Routes
app.use("/api/user", userRouter);
app.use("/api/product", productRouter);

// Health check route
app.get("/", (req, res) => {
  res.send("✅ API is running...");
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running at http://localhost:${PORT}`);
});