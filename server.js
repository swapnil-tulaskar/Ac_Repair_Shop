import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import morgan from "morgan";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// Import routes
import authRoutes from "./routes/auth.routes.js";
import repairRoutes from "./routes/repair.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import technicianRoutes from "./routes/technician.routes.js";

// Use routes
app.use("/api/auth", authRoutes);
app.use("/api/repair", repairRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/technician", technicianRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("API Running - Admin & Technician Separated");
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(5000, () => {
      console.log("🚀 Server running on port 5000");
    });
  })
  .catch(err => console.log("❌ MongoDB Error:", err));