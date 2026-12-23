import { useEffect, useState } from "react";
import { Calendar, Flame, History as HistoryIcon } from "lucide-react";
import api from "../api/axios";
import { SKILLS_META } from "../utils/skillsMeta";

export default function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/game/history")
      .then((res) => setHistory(res.data.history || []))
      .catch(() => setHistory([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
          <HistoryIcon className="h-6 w-6" />
        </div>
        <div>
          <h1 className="text-2xl font-extrabold text-white">
            Session History
          </h1>
          <p className="text-xs text-slate-400">
            Your last 15 completed Vett assessments.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-10 text-center text-sm text-slate-400">
          Loading history...
        </div>
      ) : history.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-10 text-center text-sm text-slate-400">
          No completed sessions yet. Head to the Arena to play your first round!
        </div>
      ) : (
        <div className="grid gap-3">
          {history.map((item) => (
            <div
              key={item._id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/75 p-5"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-slate-800 px-2.5 py-0.5 font-mono text-xs font-bold uppercase text-cyan-300">
                    {item.mode.replace("_", " ")}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-slate-500">
                    <Calendar className="h-3.5 w-3.5" />
                    {new Date(item.completedAt).toLocaleString()}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {item.categories.map((c) => (
                    <span
                      key={c}
                      className="rounded border border-slate-800 bg-slate-950 px-2 py-0.5 text-[11px] text-slate-300"
                    >
                      {SKILLS_META[c]?.short || c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-5 font-mono">
                <div className="text-right">
                  <p className="text-[11px] text-slate-500">COMBO</p>
                  <p className="flex items-center gap-1 text-sm font-bold text-amber-400">
                    <Flame className="h-3.5 w-3.5 fill-amber-400" />
                    {item.maxCombo}x
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] text-slate-500">XP</p>
                  <p className="text-sm font-bold text-indigo-300">
                    +{item.xpEarned}
                  </p>
                </div>
                <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-2 text-right">
                  <p className="text-lg font-extrabold text-white">
                    {item.totalScorePercent}%
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
