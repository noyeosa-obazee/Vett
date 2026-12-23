import mongoose from "mongoose";

const answerRecordSchema = new mongoose.Schema(
  {
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Question",
      required: true,
    },
    selectedOptionIds: { type: [String], default: [] },
    scoreEarned: { type: Number, default: 0 },
    timeSpentSeconds: { type: Number, default: 0 },
  },
  { _id: false },
);

const testSessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    mode: {
      type: String,
      enum: ["blitz", "dojo", "exam_sim"],
      required: true,
    },
    categories: { type: [String], default: [] },
    questionIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Question" }],
    timeLimitSeconds: { type: Number, default: 600 },
    answers: { type: [answerRecordSchema], default: [] },
    totalScorePercent: { type: Number, default: 0 },
    xpEarned: { type: Number, default: 0 },
    maxCombo: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["in_progress", "completed"],
      default: "in_progress",
    },
    startedAt: { type: Date, default: Date.now },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true },
);

testSessionSchema.index({ userId: 1, createdAt: -1 });

export default mongoose.model("TestSession", testSessionSchema);
