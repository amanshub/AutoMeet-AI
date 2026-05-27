import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import appointmentRoutes from "./routes/appointments.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;
const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/automeetai";
const allowedOrigin = process.env.CLIENT_URL || "*";

app.use(cors({ origin: allowedOrigin }));
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "AutoMeet AI API is running" });
});

app.use("/api", appointmentRoutes);

app.listen(port, () => {
  console.log(`AutoMeet AI server running on port ${port}`);
});

mongoose
  .connect(mongoUri, { serverSelectionTimeoutMS: 2000 })
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((error) => {
    console.warn(`MongoDB unavailable: ${error.message}`);
    console.warn("Using in-memory demo appointments for this session");
  });
