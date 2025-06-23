import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Login Route with Email, Password, and College
router.post("/login", async (req, res) => {
  try {
    const { college, email, password } = req.body;

    if (!college || !email || !password) {
      return res.status(400).json({ success: false, msg: "All fields are required." });
    }

    const user = await User.findOne({ email, college });
    if (!user) {
      return res.status(400).json({ success: false, msg: "Invalid credentials." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, msg: "Invalid credentials." });
    }

    const token = jwt.sign({ id: user.id, isAdmin: user.isAdmin }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.json({
      success: true,
      user: { id: user.id, name: user.name, isAdmin: user.isAdmin },
      token,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ success: false, msg: "Server error. Please try again later." });
  }
});

// Get Session Data
router.get("/session", (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ msg: "No active session" });
  }
  res.json(req.session.user);
});

// Logout Route (Destroy Session)
router.post("/logout", (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).json({ msg: "Logout failed" });
    res.json({ msg: "Logged out successfully" });
  });
});

// Protected Profile Route
router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
});

// Get Users Route
router.get("/users", async (req, res) => {
  try {
    const users = await User.find().select("-password"); // Exclude passwords
    res.json(users);
  } catch (error) {
    res.status(500).json({ msg: "Failed to fetch users" });
  }
});

// Route to fetch distinct college names
router.get("/colleges", async (req, res) => {
  try {
    const colleges = await User.distinct("college");
    res.json({ success: true, colleges });
  } catch (error) {
    console.error("Error fetching colleges:", error);
    res.status(500).json({ success: false, message: "Failed to fetch colleges" });
  }
});

export default router;
