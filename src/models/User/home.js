import mongoose from "mongoose";

const homeSchema = new mongoose.Schema(
  {
    welcomeMessage: { type: String, default: "Welcome to the platform!" },
    announcements: [{ type: String }],
    featuredContests: [{ type: mongoose.Schema.Types.ObjectId, ref: "Contest" }],
    trendingProblems: [{ type: mongoose.Schema.Types.ObjectId, ref: "Question" }],
  },
  { timestamps: true }
);

const Home = mongoose.model("Home", homeSchema);
export default Home;
