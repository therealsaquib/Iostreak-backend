import express from "express";
import StudentForm from "../models/studentform.models.js"; // Import the student model

const router = express.Router();

// GET route to fetch all students
router.get("/", async (req, res) => {
  try {
    const students = await StudentForm.find();
    res.json(students);
  } catch (error) {
    console.error("Error fetching students:", error);
    res.status(500).json({ message: "Failed to fetch students" });
  }
});

export default router;
