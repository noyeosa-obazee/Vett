import express from "express";
import User from "../models/User.js";

const router = express.Router();

const VALID_SKILLS = [
  "logic",
  "quantitative",
  "verbal",
  "analytical",
  "problem_solving",
  "computational_thinking",
  "communication",
  "critical_thinking",
];

// GET /api/leaderboard?skill=xp (or any valid skill name)
router.get("/", async (req, res, next) => {
  try {
    const { skill } = req.query;
    const sortField = VALID_SKILLS.includes(skill)
      ? { [`skillRatings.${skill}`]: -1, xp: -1 }
      : { xp: -1, level: -1 };

    const leaders = await User.find()
      .select(
        "username xp level currentStreak totalTestsCompleted skillRatings",
      )
      .sort(sortField)
      .limit(20);

    res.json({ leaders });
  } catch (err) {
    next(err);
  }
});

export default router;
