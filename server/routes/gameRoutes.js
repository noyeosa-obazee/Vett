import express from "express";
import Question from "../models/Question.js";
import TestSession from "../models/TestSession.js";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";
import {
  calculateLevelFromXp,
  calculateSessionResults,
} from "../services/scoringService.js";

const router = express.Router();

// GET /api/game/categories - Dynamic counts for the lobby UI
router.get("/categories", async (req, res, next) => {
  try {
    const counts = await Question.aggregate([
      {
        $group: {
          _id: "$category",
          count: { $sum: 1 },
          avgDifficulty: { $avg: "$difficulty" },
        },
      },
      { $sort: { _id: 1 } },
    ]);
    res.json({ categories: counts });
  } catch (err) {
    next(err);
  }
});

// POST /api/game/start - Starts a secure session (answers stripped!)
router.post("/start", protect, async (req, res, next) => {
  try {
    const {
      mode = "dojo",
      categories = [],
      count = 8,
      difficulty = null,
    } = req.body;

    const matchStage = {};
    if (Array.isArray(categories) && categories.length > 0) {
      matchStage.category = { $in: categories };
    }
    if (difficulty && Number(difficulty) >= 1 && Number(difficulty) <= 5) {
      matchStage.difficulty = Number(difficulty);
    }

    const safeCount = Math.min(Math.max(Number(count) || 8, 1), 30);

    const sampledQuestions = await Question.aggregate([
      { $match: matchStage },
      { $sample: { size: safeCount } },
    ]);

    if (sampledQuestions.length === 0) {
      return res.status(404).json({
        message:
          "No questions match those filters yet. Try a broader selection.",
      });
    }

    const totalRecommendedTime = sampledQuestions.reduce(
      (sum, q) => sum + (q.recommendedSeconds || 45),
      0,
    );

    const timeLimitSeconds =
      mode === "blitz"
        ? 90
        : mode === "exam_sim"
          ? totalRecommendedTime
          : totalRecommendedTime + 120;

    const session = await TestSession.create({
      userId: req.user._id,
      mode,
      categories: [...new Set(sampledQuestions.map((q) => q.category))],
      questionIds: sampledQuestions.map((q) => q._id),
      timeLimitSeconds,
    });

    // Strip answers & explanations before sending to client!
    const clientQuestions = sampledQuestions.map((q) => ({
      _id: q._id,
      category: q.category,
      subSkill: q.subSkill,
      type: q.type,
      difficulty: q.difficulty,
      recommendedSeconds: q.recommendedSeconds,
      prompt: q.prompt,
      codeSnippet: q.codeSnippet,
      audioScript: q.audioScript,
      dataTable: q.dataTable,
      options: q.options.map((o) => ({ id: o.id, text: o.text })),
    }));

    res.status(201).json({
      sessionId: session._id,
      mode: session.mode,
      timeLimitSeconds: session.timeLimitSeconds,
      questions: clientQuestions,
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/game/:sessionId/submit - Server-side grading + XP + Streak + Rating
router.post("/:sessionId/submit", protect, async (req, res, next) => {
  try {
    const { answers = [] } = req.body;
    const session = await TestSession.findById(req.params.sessionId);

    if (!session) {
      return res.status(404).json({ message: "Session not found." });
    }
    if (String(session.userId) !== String(req.user._id)) {
      return res.status(403).json({ message: "Forbidden." });
    }
    if (session.status === "completed") {
      return res.status(400).json({ message: "Session already submitted." });
    }

    const questionsRaw = await Question.find({
      _id: { $in: session.questionIds },
    });
    const qMap = new Map(questionsRaw.map((q) => [String(q._id), q]));
    const orderedQuestions = session.questionIds
      .map((id) => qMap.get(String(id)))
      .filter(Boolean);

    const results = calculateSessionResults(
      orderedQuestions,
      answers,
      req.user,
    );

    // Update session record
    session.answers = results.detailedResults.map((r) => ({
      questionId: r.questionId,
      selectedOptionIds: r.selectedOptionIds,
      scoreEarned: r.scoreEarned,
      timeSpentSeconds: r.timeSpentSeconds,
    }));
    session.totalScorePercent = results.totalScorePercent;
    session.xpEarned = results.xpEarned;
    session.maxCombo = results.maxCombo;
    session.status = "completed";
    session.completedAt = new Date();
    await session.save();

    // Update User streak, XP, level, and skill ratings
    const user = await User.findById(req.user._id);
    const todayStr = new Date().toISOString().slice(0, 10);
    const lastStr = user.lastPlayedDate
      ? user.lastPlayedDate.toISOString().slice(0, 10)
      : null;

    if (lastStr !== todayStr) {
      const yesterdayStr = new Date(Date.now() - 86400000)
        .toISOString()
        .slice(0, 10);
      user.currentStreak =
        lastStr === yesterdayStr ? user.currentStreak + 1 : 1;
      user.bestStreak = Math.max(user.bestStreak, user.currentStreak);
      user.lastPlayedDate = new Date();
    }

    user.xp += results.xpEarned;
    user.level = calculateLevelFromXp(user.xp);
    user.totalTestsCompleted += 1;
    user.skillRatings = results.ratingUpdates;
    await user.save();

    res.json({
      sessionId: session._id,
      mode: session.mode,
      totalScorePercent: results.totalScorePercent,
      xpEarned: results.xpEarned,
      maxCombo: results.maxCombo,
      categoryStats: results.categoryStats,
      ratingDeltas: results.ratingDeltas,
      detailedResults: results.detailedResults,
      user: {
        id: user._id,
        username: user.username,
        xp: user.xp,
        level: user.level,
        currentStreak: user.currentStreak,
        bestStreak: user.bestStreak,
        totalTestsCompleted: user.totalTestsCompleted,
        skillRatings: user.skillRatings,
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/game/history - User's recent sessions
router.get("/history", protect, async (req, res, next) => {
  try {
    const sessions = await TestSession.find({
      userId: req.user._id,
      status: "completed",
    })
      .select(
        "mode categories totalScorePercent xpEarned maxCombo completedAt questionIds",
      )
      .sort({ completedAt: -1 })
      .limit(15);

    res.json({ history: sessions });
  } catch (err) {
    next(err);
  }
});

export default router;
