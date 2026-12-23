import mongoose from "mongoose";

const optionSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    text: { type: String, required: true },
    isCorrect: { type: Boolean, required: true, default: false },
  },
  { _id: false },
);

const dataTableSchema = new mongoose.Schema(
  {
    headers: { type: [String], default: [] },
    rows: { type: [[String]], default: [] },
  },
  { _id: false },
);

const questionSchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
      enum: [
        "logic",
        "quantitative",
        "verbal",
        "analytical",
        "problem_solving",
        "computational_thinking",
        "communication",
        "critical_thinking",
      ],
    },
    subSkill: { type: String, required: true },
    type: {
      type: String,
      enum: ["single_select", "multi_select", "audio_once"],
      default: "single_select",
    },
    difficulty: { type: Number, min: 1, max: 5, default: 3 },
    recommendedSeconds: { type: Number, default: 45 },
    prompt: { type: String, required: true },
    codeSnippet: { type: String, default: null },
    audioScript: { type: String, default: null },
    dataTable: { type: dataTableSchema, default: undefined },
    options: { type: [optionSchema], required: true },
    explanation: { type: String, required: true },
  },
  { timestamps: true },
);

questionSchema.index({ category: 1, difficulty: 1 });

export default mongoose.model("Question", questionSchema);
