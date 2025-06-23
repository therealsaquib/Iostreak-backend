import express from "express";
import Question from "../models/User/question.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Get all questions
router.get("/", authMiddleware, async (req, res) => {
  try {
    const questions = await Question.find().sort({ createdAt: -1 });
    res.json({ success: true, questions });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching questions" });
  }
});

// Add new question
router.post("/", authMiddleware, async (req, res) => {
  try {
    const question = new Question(req.body);
    await question.save();
    res.json({ success: true, question });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error saving question" });
  }
});

// Delete question
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const question = await Question.findByIdAndDelete(req.params.id);
    if (!question) {
      return res.status(404).json({ success: false, message: "Question not found" });
    }
    res.json({ success: true, message: "Question deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error deleting question" });
  }
});

export default router;
