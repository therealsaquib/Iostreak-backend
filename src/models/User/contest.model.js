import mongoose from "mongoose";

const contestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String },
    status: { type: String, enum: ["Active", "Upcoming", "Past"], default: "Upcoming" },
    type: { type: String, enum: ["LeetCode", "Hackathon", "Trending"], required: true },
    startTime: { type: Date, required: true },
    duration: { type: String, required: true },
    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    trending: { type: Boolean, default: false },
    hackathon: { type: Boolean, default: false },
    problems: [{ type: mongoose.Schema.Types.ObjectId, ref: "Question" }],
  },
  { timestamps: true }
);

const Contest = mongoose.model("Contest", contestSchema);
export default Contest;
