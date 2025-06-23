import mongoose from "mongoose";

// Clean and error-free schema for Questions
const questionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      required: true,
    },
    tags: [
      {
        type: String,
        trim: true,
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    options: [
      {
        type: String,
        trim: true,
      },
    ],
    correctOption: {
      type: String,
      trim: true,
    },
    language: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
);

// Create and export the model
const Question = mongoose.model("Question", questionSchema);
export default Question;
