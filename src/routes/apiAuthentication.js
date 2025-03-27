const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Register Route
router.post("/register", async (req, res) => {
    try {
        const { name, college, email, password } = req.body;

        let user = await User.findOne({ email, college });
        if (user) return res.status(400).json({ msg: "User already exists" });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = new User({ name, college, email, password: hashedPassword });
        await user.save();

        res.status(201).json({ msg: "User registered successfully" });
    } catch (error) {
        res.status(500).json({ msg: "Server error" });
    }
});

// Login Route with College Name, Email, and Password
router.post("/login", async (req, res) => {
    try {
        const { college, email, password } = req.body;

        let user = await User.findOne({ email, college });
        if (!user) return res.status(400).json({ msg: "Invalid credentials" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ msg: "Invalid credentials" });

        // Generate JWT Token (Permanent Token)
        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "7d" });

        // Store user session
        req.session.user = { id: user.id, name: user.name, college: user.college, email: user.email };

        res.json({ token, msg: "Login successful" });
    } catch (error) {
        res.status(500).json({ msg: "Server error" });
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

module.exports = router;
