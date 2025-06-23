import express from "express";
import cors from "cors"; // Import the cors middleware
import mongoose from "mongoose";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js"; // Import the auth routes
import studentRoutes from "./routes/students.js"; // Import student routes
import questionRoutes from "./routes/questions.js"; // Import question routes

dotenv.config({ path: "./.env" });

const app = express();

// Enable CORS
app.use(cors({ origin: "http://localhost:3000" })); // Allow requests from the frontend

// Middleware to parse JSON
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI, {
    dbName: process.env.DB_NAME, // Use dbName option for cleaner connection
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("MongoDB connected!");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
    process.exit(1); // Exit process if connection fails
  });

// Define routes
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Use the auth routes
app.use("/api/auth", authRoutes);

// Use student routes
app.use("/api/students", studentRoutes);

// Use the question routes
app.use("/api/questions", questionRoutes);

// Start the server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}).on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use. Please use a different port.`);
    process.exit(1); // Exit process if port is in use
  } else {
    console.error("Server error:", err);
  }
});
