import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 3,
      maxlength: 24,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    passwordHash: { type: String, required: true },
    xp: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    currentStreak: { type: Number, default: 0 },
    bestStreak: { type: Number, default: 0 },
    lastPlayedDate: { type: Date, default: null },
    totalTestsCompleted: { type: Number, default: 0 },
    skillRatings: {
      logic: { type: Number, default: 1000 },
      quantitative: { type: Number, default: 1000 },
      verbal: { type: Number, default: 1000 },
      analytical: { type: Number, default: 1000 },
      problem_solving: { type: Number, default: 1000 },
      computational_thinking: { type: Number, default: 1000 },
      communication: { type: Number, default: 1000 },
      critical_thinking: { type: Number, default: 1000 },
    },
  },
  { timestamps: true },
);

export default mongoose.model("User", userSchema);
