import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Flame,
  History,
  LogOut,
  ShieldCheck,
  Trophy,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { isMuted, setMuted } from "../utils/soundFx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [muted, setMutedState] = useState(isMuted());

  function toggleMute() {
    const next = !muted;
    setMuted(next);
    setMutedState(next);
  }

  const navLinkClass = (path) =>
    `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition ${
      location.pathname === path
        ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
        : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#070B14]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-400 shadow-lg shadow-indigo-500/25">
            <ShieldCheck className="h-5 w-5 text-slate-950" strokeWidth={2.5} />
          </div>
          <span className="text-xl font-extrabold tracking-tight text-white">
            Vett<span className="text-cyan-400">.</span>
          </span>
        </Link>

        {user && (
          <nav className="hidden md:flex items-center gap-2">
            <Link to="/" className={navLinkClass("/")}>
              <Zap className="h-4 w-4" /> Arena
            </Link>
            <Link to="/leaderboard" className={navLinkClass("/leaderboard")}>
              <Trophy className="h-4 w-4" /> Leaderboard
            </Link>
            <Link to="/history" className={navLinkClass("/history")}>
              <History className="h-4 w-4" /> History
            </Link>
          </nav>
        )}

        <div className="flex items-center gap-2.5">
          <button
            onClick={toggleMute}
            title={muted ? "Unmute SFX" : "Mute SFX"}
            className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 text-slate-400 hover:text-white transition"
          >
            {muted ? (
              <VolumeX className="h-4 w-4" />
            ) : (
              <Volume2 className="h-4 w-4" />
            )}
          </button>

          {user && (
            <>
              <div className="hidden sm:flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-xs font-mono">
                <span className="text-amber-400 flex items-center gap-1 font-bold">
                  <Flame className="h-3.5 w-3.5 fill-amber-400" />
                  {user.currentStreak}d
                </span>
                <span className="text-slate-700">|</span>
                <span className="text-cyan-300 font-bold">
                  LVL {user.level}
                </span>
                <span className="text-slate-700">|</span>
                <span className="text-indigo-300">{user.xp} XP</span>
              </div>

              <button
                onClick={logout}
                title="Sign out"
                className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-2 text-xs font-medium text-slate-400 hover:border-rose-500/40 hover:text-rose-300 transition"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile bottom-row nav */}
      {user && (
        <div className="flex md:hidden justify-around border-t border-slate-800/70 py-1.5 px-2">
          <Link to="/" className={navLinkClass("/")}>
            <Zap className="h-4 w-4" /> Arena
          </Link>
          <Link to="/leaderboard" className={navLinkClass("/leaderboard")}>
            <Trophy className="h-4 w-4" /> Ranks
          </Link>
          <Link to="/history" className={navLinkClass("/history")}>
            <History className="h-4 w-4" /> History
          </Link>
        </div>
      )}
    </header>
  );
}
