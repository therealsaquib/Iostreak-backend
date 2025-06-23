const express = require('express');
const router = express.Router();

// In-memory contests data (replace with DB in production)
let contests = [
  {
    id: 1,
    name: "LeetCode Weekly Contest",
    description: "A weekly contest with LeetCode-style problems.",
    status: "Upcoming",
    type: "LeetCode",
    startTime: "2024-06-30T18:00:00Z",
    duration: "90 min",
    participants: 120,
    trending: true,
    hackathon: false,
    problems: ["Two Sum", "Valid Parentheses"],
  },
  {
    id: 2,
    name: "Hackathon: AI Sprint",
    description: "Build innovative AI solutions in this hackathon.",
    status: "Active",
    type: "Hackathon",
    startTime: "2024-06-25T10:00:00Z",
    duration: "48 hr",
    participants: 45,
    trending: true,
    hackathon: true,
    problems: ["Team Formation for Hackathon", "Hackathon Project Showcase"],
  },
  {
    id: 3,
    name: "Trending Coding Challenge",
    description: "Solve trending problems and climb the leaderboard.",
    status: "Upcoming",
    type: "Trending",
    startTime: "2024-07-05T15:00:00Z",
    duration: "60 min",
    participants: 80,
    trending: true,
    hackathon: false,
    problems: ["Longest Substring Without Repeating Characters"],
  },
];

// GET all contests
router.get('/', (req, res) => {
  res.json(contests);
});

// GET a single contest by id
router.get('/:id', (req, res) => {
  const contest = contests.find(c => c.id === Number(req.params.id));
  if (!contest) return res.status(404).json({ error: "Contest not found" });
  res.json(contest);
});

// CREATE a new contest
router.post('/', (req, res) => {
  const newContest = { ...req.body, id: contests.length ? contests[contests.length - 1].id + 1 : 1 };
  contests.push(newContest);
  res.status(201).json(newContest);
});

// UPDATE a contest
router.put('/:id', (req, res) => {
  const idx = contests.findIndex(c => c.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Contest not found" });
  contests[idx] = { ...contests[idx], ...req.body };
  res.json(contests[idx]);
});

// DELETE a contest
router.delete('/:id', (req, res) => {
  const idx = contests.findIndex(c => c.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Contest not found" });
  const deleted = contests.splice(idx, 1);
  res.json(deleted[0]);
});

module.exports = router;
