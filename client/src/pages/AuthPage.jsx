import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  ShieldCheck,
  Sparkles,
  Timer,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { soundFx } from "../utils/soundFx";

export default function AuthPage() {
  const { login, register } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      if (isRegister) {
        await register(username, email, password);
      } else {
        await login(email, password);
      }
      soundFx.victory();
    } catch (err) {
      setError(
        err.response?.data?.message || "Authentication failed. Try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-73px)] max-w-6xl items-center px-4 py-10">
      <div className="grid w-full gap-10 lg:grid-cols-2 lg:items-center">
        {/* Left Hero */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-300">
            <Sparkles className="h-3.5 w-3.5" /> Free • Challenging • Gamified
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl leading-tight">
            Sharpen Your Mind.{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">
              Beat Any Aptitude Test.
            </span>
          </h1>

          <p className="text-base text-slate-400 leading-relaxed max-w-xl">
            Vett trains you across Logic, Quantitative, Verbal, Analytical,
            Problem Solving, Computational Thinking, Communication, and Critical
            Thinking—with real Elo ratings, strict timers, and zero paywalls.
          </p>

          <div className="grid gap-3 sm:grid-cols-2 pt-2">
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <Timer className="h-5 w-5 text-amber-400 mb-2" />
              <h3 className="text-sm font-bold text-white">
                Real Exam Pressure
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Timed countdown rings, one-shot listening briefings, and
                partial-credit multi-select.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <BrainCircuit className="h-5 w-5 text-cyan-400 mb-2" />
              <h3 className="text-sm font-bold text-white">Elo Skill Radar</h3>
              <p className="text-xs text-slate-400 mt-1">
                Track dynamic mastery across all 8 cognitive domains and climb
                the leaderboard.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Auth Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8 shadow-2xl shadow-black/50 backdrop-blur"
        >
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-6 w-6 text-cyan-400" />
              <h2 className="text-xl font-bold text-white">
                {isRegister ? "Create Player Profile" : "Enter the Arena"}
              </h2>
            </div>
          </div>

          {error && (
            <div className="mb-4 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-xs font-medium text-rose-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Username
                </label>
                <input
                  type="text"
                  required
                  minLength={3}
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="noyeosa_dev"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-400 focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400">
                Password
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-indigo-400 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-indigo-500/25 hover:brightness-110 disabled:opacity-50 transition"
            >
              {submitting
                ? "Connecting..."
                : isRegister
                  ? "Create Account & Play"
                  : "Sign In & Play"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-5 text-center text-xs text-slate-400">
            {isRegister ? "Already have an account?" : "New to Vett?"}{" "}
            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
              }}
              className="font-semibold text-cyan-400 hover:underline"
            >
              {isRegister ? "Sign in" : "Create free account"}
            </button>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
