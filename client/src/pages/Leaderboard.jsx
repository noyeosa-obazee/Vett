import { useEffect, useState } from "react";
import { Flame, Medal, Trophy } from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../hooks/useAuth";
import { SKILL_KEYS, SKILLS_META } from "../utils/skillsMeta";

export default function Leaderboard() {
  const { user } = useAuth();
  const [skill, setSkill] = useState("xp");
  const [loadedSkill, setLoadedSkill] = useState("");
  const [leaders, setLeaders] = useState([]);

  const loading = loadedSkill !== skill;

  useEffect(() => {
    let active = true;
    api
      .get(`/leaderboard?skill=${skill}`)
      .then((res) => {
        if (active) setLeaders(res.data.leaders || []);
      })
      .catch(() => {
        if (active) setLeaders([]);
      })
      .finally(() => {
        if (active) setLoadedSkill(skill);
      });

    return () => {
      active = false;
    };
  }, [skill]);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400">
            <Trophy className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-white">
              Vett Leaderboard
            </h1>
            <p className="text-xs text-slate-400">
              Top thinkers ranked by overall XP or individual skill Elo.
            </p>
          </div>
        </div>

        <select
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
          className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-white focus:border-cyan-400 focus:outline-none"
        >
          <option value="xp">Overall XP Ranking</option>
          {SKILL_KEYS.map((k) => (
            <option key={k} value={k}>
              {SKILLS_META[k].label} Elo
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/75">
        {loading ? (
          <div className="p-10 text-center text-sm text-slate-400">
            Loading rankings...
          </div>
        ) : leaders.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-400">
            No ranked players yet. Complete a session to claim #1!
          </div>
        ) : (
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 bg-slate-950/60 text-xs uppercase text-slate-400">
              <tr>
                <th className="px-4 py-3.5">Rank</th>
                <th className="px-4 py-3.5">Player</th>
                <th className="px-4 py-3.5">Level</th>
                <th className="px-4 py-3.5 hidden sm:table-cell">Streak</th>
                <th className="px-4 py-3.5 text-right">
                  {skill === "xp"
                    ? "Total XP"
                    : `${SKILLS_META[skill]?.short} Elo`}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {leaders.map((player, idx) => {
                const isMe = String(player._id) === String(user?.id);
                const scoreVal =
                  skill === "xp"
                    ? `${player.xp} XP`
                    : `${player.skillRatings?.[skill] ?? 1000} Elo`;

                return (
                  <tr
                    key={player._id}
                    className={
                      isMe
                        ? "bg-indigo-500/10"
                        : "hover:bg-slate-800/40 transition"
                    }
                  >
                    <td className="px-4 py-3.5 font-mono font-bold">
                      {idx < 3 ? (
                        <span
                          className={`inline-flex items-center gap-1 ${
                            idx === 0
                              ? "text-amber-400"
                              : idx === 1
                                ? "text-slate-300"
                                : "text-orange-400"
                          }`}
                        >
                          <Medal className="h-4 w-4" /> #{idx + 1}
                        </span>
                      ) : (
                        <span className="text-slate-500">#{idx + 1}</span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-white">
                      {player.username}{" "}
                      {isMe && (
                        <span className="ml-1.5 rounded bg-cyan-500/20 px-1.5 py-0.5 text-[10px] font-bold text-cyan-300">
                          YOU
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-xs text-indigo-300">
                      LVL {player.level}
                    </td>
                    <td className="px-4 py-3.5 hidden sm:table-cell font-mono text-xs text-amber-400">
                      <span className="inline-flex items-center gap-1">
                        <Flame className="h-3.5 w-3.5 fill-amber-400" />
                        {player.currentStreak}d
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono font-bold text-cyan-300">
                      {scoreVal}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
