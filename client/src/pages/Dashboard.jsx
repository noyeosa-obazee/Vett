import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Award,
  Flame,
  Gamepad2,
  Play,
  ShieldAlert,
  Sliders,
  Zap,
} from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../hooks/useAuth";
import SkillRadar from "../components/SkillRadar";
import { SKILL_KEYS, SKILLS_META } from "../utils/skillsMeta";
import { soundFx } from "../utils/soundFx";

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [categoryCounts, setCategoryCounts] = useState({});
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [difficulty, setDifficulty] = useState("all");
  const [questionCount, setQuestionCount] = useState(8);
  const [startingMode, setStartingMode] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/game/categories")
      .then((res) => {
        const map = {};
        for (const item of res.data.categories) {
          map[item._id] = item.count;
        }
        setCategoryCounts(map);
      })
      .catch(() => {});
  }, []);

  function toggleSkill(key) {
    soundFx.select();
    setSelectedSkills((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key],
    );
  }

  async function launchGame(mode) {
    setError("");
    setStartingMode(mode);
    soundFx.next();

    try {
      const payload = {
        mode,
        categories: mode === "blitz" ? [] : selectedSkills,
        count: mode === "blitz" ? 16 : mode === "exam_sim" ? 16 : questionCount,
        difficulty:
          mode === "dojo" && difficulty !== "all" ? Number(difficulty) : null,
      };

      const res = await api.post("/game/start", payload);
      navigate(`/arena/${res.data.sessionId}`, {
        state: { sessionData: res.data },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not start game session. Check server.",
      );
      setStartingMode(null);
    }
  }

  // XP level math matching backend scoringService.js
  const currentLevelFloorXp = 50 * Math.pow(user.level - 1, 2);
  const nextLevelXp = 50 * Math.pow(user.level, 2);
  const xpProgressPct = Math.min(
    100,
    Math.max(
      0,
      Math.round(
        ((user.xp - currentLevelFloorXp) /
          (nextLevelXp - currentLevelFloorXp)) *
          100,
      ),
    ),
  );

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-8">
      {/* Top Player HUD + Skill Radar */}
      <div className="grid gap-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/75 p-6 lg:col-span-7"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                {/* <p className="text-xs font-semibold tracking-widest text-cyan-400">
                  Candidate Profile
                </p> */}
                <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-white">
                  Welcome back, {user.username}
                </h1>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/15 px-3.5 py-2">
                <Award className="h-5 w-5 text-indigo-300" />
                <span className="font-mono text-sm font-bold text-indigo-200">
                  LEVEL {user.level}
                </span>
              </div>
            </div>

            {/* XP Progress Bar */}
            <div className="mt-6">
              <div className="mb-1.5 flex justify-between text-xs font-mono">
                <span className="text-slate-300 font-semibold">
                  {user.xp} XP
                </span>
                <span className="text-slate-500">
                  Next Level: {nextLevelXp} XP
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 transition-all duration-500"
                  style={{ width: `${xpProgressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
              <p className="text-xs text-slate-400">Daily Streak</p>
              <p className="mt-1 flex items-center gap-1.5 font-mono text-xl font-bold text-amber-400">
                <Flame className="h-5 w-5 fill-amber-400" />
                {user.currentStreak}d
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
              <p className="text-xs text-slate-400">Best Streak</p>
              <p className="mt-1 font-mono text-xl font-bold text-slate-100">
                {user.bestStreak}d
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-3.5">
              <p className="text-xs text-slate-400">Sessions</p>
              <p className="mt-1 font-mono text-xl font-bold text-cyan-300">
                {user.totalTestsCompleted}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Radar Chart Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5 lg:col-span-5"
        >
          <div className="mb-1 flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-300">
              Cognitive Elo Radar
            </h2>
            <span className="font-mono text-xs text-slate-500">Base: 1000</span>
          </div>
          <SkillRadar skillRatings={user.skillRatings} />
        </motion.div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      {/* 3 Game Modes */}
      <div className="grid gap-4 md:grid-cols-3">
        {/* Arcade Blitz */}
        <div className="flex flex-col justify-between rounded-2xl border border-amber-500/30 bg-gradient-to-b from-amber-500/10 to-slate-900/80 p-5">
          <div>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
              <Zap className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Arcade Blitz</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              90-second high-pressure survival across all 8 skills. Chain
              consecutive hits for up to 3x XP multipliers!
            </p>
          </div>
          <button
            onClick={() => launchGame("blitz")}
            disabled={startingMode !== null}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-300 disabled:opacity-50 transition"
          >
            <Play className="h-4 w-4 fill-slate-950" />
            {startingMode === "blitz" ? "Loading Arena..." : "Start 90s Blitz"}
          </button>
        </div>

        {/* Exam Simulator */}
        <div className="flex flex-col justify-between rounded-2xl border border-rose-500/30 bg-gradient-to-b from-rose-500/10 to-slate-900/80 p-5">
          <div>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/20 text-rose-300">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Exam Simulator</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Strict TestGorilla-style simulation. Forward-only navigation,
              tight time limit, auto-submit on 00:00.
            </p>
          </div>
          <button
            onClick={() => launchGame("exam_sim")}
            disabled={startingMode !== null}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-rose-400 disabled:opacity-50 transition"
          >
            <Play className="h-4 w-4 fill-white" />
            {startingMode === "exam_sim"
              ? "Initializing..."
              : "Launch Exam Sim"}
          </button>
        </div>

        {/* Skill Dojo */}
        <div className="flex flex-col justify-between rounded-2xl border border-cyan-500/30 bg-gradient-to-b from-cyan-500/10 to-slate-900/80 p-5">
          <div>
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300">
              <Gamepad2 className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold text-white">Skill Dojo</h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Target weak categories below, choose difficulty & length, and
              review freely with extra time buffer.
            </p>
          </div>
          <button
            onClick={() => launchGame("dojo")}
            disabled={startingMode !== null}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-400 px-4 py-2.5 text-sm font-bold text-slate-950 hover:brightness-110 disabled:opacity-50 transition"
          >
            <Play className="h-4 w-4 fill-slate-950" />
            {startingMode === "dojo"
              ? "Entering Dojo..."
              : `Train (${selectedSkills.length || "All"} Skills)`}
          </button>
        </div>
      </div>

      {/* Dojo / Filter Selector */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sliders className="h-5 w-5 text-cyan-400" />
            <div>
              <h2 className="text-base font-bold text-white">
                Customize Skill Focus
              </h2>
              <p className="text-xs text-slate-400">
                Click cards to filter Skill Dojo or Exam Sim (leave none
                selected for all 8 skills).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200 focus:border-cyan-400 focus:outline-none"
            >
              <option value="all">Difficulty: All Tiers</option>
              <option value="1">Tier 1 (Warmup)</option>
              <option value="2">Tier 2 (Standard)</option>
              <option value="3">Tier 3 (Challenging)</option>
              <option value="4">Tier 4 (Hard)</option>
              <option value="5">Tier 5 (Boss)</option>
            </select>

            <select
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs font-medium text-slate-200 focus:border-cyan-400 focus:outline-none"
            >
              <option value={4}>4 Questions</option>
              <option value={8}>8 Questions</option>
              <option value={12}>12 Questions</option>
              <option value={16}>16 Questions</option>
            </select>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SKILL_KEYS.map((key) => {
            const meta = SKILLS_META[key];
            const active = selectedSkills.includes(key);
            const rating = user.skillRatings?.[key] ?? 1000;
            const qCount = categoryCounts[key] ?? 0;

            return (
              <button
                key={key}
                type="button"
                onClick={() => toggleSkill(key)}
                className={`flex flex-col justify-between rounded-xl border p-4 text-left transition ${
                  active
                    ? "border-cyan-400 bg-cyan-500/10 shadow-md shadow-cyan-500/10"
                    : "border-slate-800 bg-slate-950/50 hover:border-slate-700"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${meta.badgeClass}`}
                    >
                      {meta.short}
                    </span>
                    <span className="font-mono text-xs font-bold text-slate-300">
                      {rating} Elo
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs text-slate-400 leading-relaxed">
                    {meta.description}
                  </p>
                </div>
                <p className="mt-3 font-mono text-[11px] text-slate-500">
                  {qCount} questions available
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
