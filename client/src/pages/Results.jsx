import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Flame,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";
import { SKILLS_META } from "../utils/skillsMeta";

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const results = location.state?.results;
  const [filter, setFilter] = useState("all"); // "all" | "missed"

  useEffect(() => {
    if (!results) {
      navigate("/", { replace: true });
      return;
    }
    if (results.totalScorePercent >= 70) {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 },
      });
    }
  }, [results, navigate]);

  if (!results) return null;

  const {
    totalScorePercent,
    xpEarned,
    maxCombo,
    categoryStats,
    ratingDeltas,
    detailedResults,
  } = results;

  const filteredQuestions =
    filter === "missed"
      ? detailedResults.filter((r) => r.scoreEarned < 1)
      : detailedResults;

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8">
      {/* Top Score Celebration Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/60 p-6 sm:p-8 shadow-2xl"
      >
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-400">
              Assessment Complete
            </span>
            <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold text-white">
              {totalScorePercent >= 80
                ? "Outstanding Performance!"
                : totalScorePercent >= 60
                  ? "Solid Effort — Keep Pushing!"
                  : "Tough Round — Review & Replay!"}
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Inspect your Elo shifts and every missed explanation below.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/10 px-6 py-4 text-center">
              <p className="text-xs font-semibold text-cyan-300">SCORE</p>
              <p className="font-mono text-4xl font-extrabold text-white">
                {totalScorePercent}%
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
            <p className="text-xs text-slate-400">XP Earned</p>
            <p className="mt-1 font-mono text-xl font-bold text-indigo-300">
              +{xpEarned} XP
            </p>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
            <p className="text-xs text-slate-400">Max Combo</p>
            <p className="mt-1 flex items-center gap-1 font-mono text-xl font-bold text-amber-400">
              <Flame className="h-4 w-4 fill-amber-400" /> {maxCombo}x
            </p>
          </div>
          <div className="col-span-2 rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
            <p className="text-xs text-slate-400">Elo Rating Shifts</p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {Object.entries(ratingDeltas || {}).map(([cat, delta]) => (
                <span
                  key={cat}
                  className={`rounded-md px-2 py-0.5 font-mono text-xs font-bold ${
                    delta >= 0
                      ? "bg-emerald-500/15 text-emerald-300"
                      : "bg-rose-500/15 text-rose-300"
                  }`}
                >
                  {SKILLS_META[cat]?.short || cat}:{" "}
                  {delta >= 0 ? `+${delta}` : delta}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Category Bars */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {Object.entries(categoryStats || {}).map(([cat, stat]) => {
            const pct = Math.round((stat.earned / stat.possible) * 100);
            const meta = SKILLS_META[cat];
            return (
              <div
                key={cat}
                className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-3"
              >
                <div className="mb-1.5 flex justify-between text-xs">
                  <span className="font-semibold text-slate-200">
                    {meta?.label || cat}
                  </span>
                  <span className="font-mono text-slate-400">
                    {stat.earned}/{stat.possible} ({pct}%)
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: meta?.color || "#22d3ee",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 hover:brightness-110 transition"
          >
            <RotateCcw className="h-4 w-4" /> Play Another Round
          </Link>
          <Link
            to="/leaderboard"
            className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-800 transition"
          >
            <Trophy className="h-4 w-4 text-amber-400" /> View Leaderboard
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </motion.div>

      {/* Mistake Replay & Explanations */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-white">
            Question Breakdown & Explanations
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filter === "all"
                  ? "bg-indigo-500 text-white"
                  : "bg-slate-900 text-slate-400 border border-slate-800"
              }`}
            >
              All ({detailedResults.length})
            </button>
            <button
              onClick={() => setFilter("missed")}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                filter === "missed"
                  ? "bg-rose-500 text-white"
                  : "bg-slate-900 text-slate-400 border border-slate-800"
              }`}
            >
              Missed / Partial (
              {detailedResults.filter((r) => r.scoreEarned < 1).length})
            </button>
          </div>
        </div>

        {filteredQuestions.map((item, idx) => {
          const isPerfect = item.scoreEarned === 1;
          const isPartial = item.scoreEarned > 0 && item.scoreEarned < 1;

          return (
            <div
              key={item.questionId}
              className={`rounded-2xl border p-5 ${
                isPerfect
                  ? "border-emerald-500/30 bg-slate-900/70"
                  : isPartial
                    ? "border-amber-500/30 bg-slate-900/70"
                    : "border-rose-500/30 bg-slate-900/70"
              }`}
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {isPerfect ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  ) : (
                    <XCircle
                      className={`h-5 w-5 ${
                        isPartial ? "text-amber-400" : "text-rose-400"
                      }`}
                    />
                  )}
                  <span className="text-xs font-bold uppercase text-slate-300">
                    Q{idx + 1} • {SKILLS_META[item.category]?.short} (
                    {item.subSkill})
                  </span>
                </div>

                <div className="flex items-center gap-3 font-mono text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {item.timeSpentSeconds}s
                  </span>
                  <span
                    className={`font-bold ${
                      isPerfect
                        ? "text-emerald-300"
                        : isPartial
                          ? "text-amber-300"
                          : "text-rose-300"
                    }`}
                  >
                    {Math.round(item.scoreEarned * 100)}% credit
                  </span>
                </div>
              </div>

              <p className="whitespace-pre-line text-sm font-medium text-slate-100">
                {item.prompt}
              </p>

              <div className="mt-3 grid gap-1.5 text-xs">
                {item.options.map((opt) => {
                  const wasSelected = item.selectedOptionIds.includes(opt.id);
                  const isCorrect = item.correctOptionIds.includes(opt.id);

                  return (
                    <div
                      key={opt.id}
                      className={`flex items-center justify-between rounded-lg border px-3 py-2 ${
                        isCorrect
                          ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                          : wasSelected
                            ? "border-rose-500/40 bg-rose-500/10 text-rose-200"
                            : "border-slate-800 bg-slate-950/50 text-slate-400"
                      }`}
                    >
                      <span>
                        <strong className="font-mono mr-2">{opt.id}.</strong>
                        {opt.text}
                      </span>
                      <span className="font-mono text-[11px] font-bold">
                        {isCorrect && wasSelected
                          ? "✓ YOUR PICK"
                          : isCorrect
                            ? "✓ CORRECT"
                            : wasSelected
                              ? "✗ YOUR PICK"
                              : ""}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 rounded-xl border border-indigo-500/20 bg-indigo-950/20 p-3 text-xs leading-relaxed text-indigo-200">
                <strong className="text-indigo-300">Explanation:</strong>{" "}
                {item.explanation}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
