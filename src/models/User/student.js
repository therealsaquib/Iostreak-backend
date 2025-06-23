import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    college: { type: String, required: true, trim: true },
    degree: { type: String, trim: true },
    major: { type: String, trim: true },
    graduationYear: { type: Number },
    semester: { type: Number },
    skills: [{ type: String, trim: true }],
    position: { type: String, trim: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const Student = mongoose.model("Student", studentSchema);
export default Student;
