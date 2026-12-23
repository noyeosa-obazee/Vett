import { useEffect, useState } from "react";
import { Headphones, Lock, Play } from "lucide-react";

export default function AudioPrompt({ script }) {
  const [status, setStatus] = useState("ready"); // "ready" | "playing" | "played"

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function handlePlayOnce() {
    if (status !== "ready" || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(script);
    utterance.rate = 1.02;
    utterance.pitch = 1.0;

    utterance.onstart = () => setStatus("playing");
    utterance.onend = () => setStatus("played");
    utterance.onerror = () => setStatus("played");

    window.speechSynthesis.speak(utterance);
  }

  return (
    <div className="my-4 rounded-xl border border-rose-500/30 bg-rose-950/20 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-500/20 text-rose-300">
            <Headphones className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">
              One-Shot Voice Briefing
            </p>
            <p className="text-xs text-slate-400">
              Audio plays{" "}
              <span className="text-rose-300 font-semibold">only once</span>.
              Listen closely before answering.
            </p>
          </div>
        </div>

        {status === "ready" && (
          <button
            type="button"
            onClick={handlePlayOnce}
            className="flex items-center gap-2 rounded-lg bg-rose-500 px-4 py-2 text-sm font-bold text-white shadow-lg shadow-rose-500/25 hover:bg-rose-400 transition"
          >
            <Play className="h-4 w-4 fill-white" /> Play Briefing
          </button>
        )}

        {status === "playing" && (
          <div className="flex items-center gap-2 rounded-lg border border-rose-400/40 bg-rose-500/15 px-4 py-2 text-sm font-semibold text-rose-200">
            <span className="flex gap-1">
              <span className="h-3 w-1 animate-bounce bg-rose-400 rounded-full" />
              <span className="h-3 w-1 animate-bounce bg-rose-400 rounded-full [animation-delay:0.15s]" />
              <span className="h-3 w-1 animate-bounce bg-rose-400 rounded-full [animation-delay:0.3s]" />
            </span>
            Playing Audio...
          </div>
        )}

        {status === "played" && (
          <div className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-2 text-xs font-semibold text-slate-400">
            <Lock className="h-3.5 w-3.5" /> Briefing Locked (Played)
          </div>
        )}
      </div>

      {!("speechSynthesis" in window) && (
        <p className="mt-3 text-xs text-amber-300">
          Browser Speech API unavailable—transcript fallback: {script}
        </p>
      )}
    </div>
  );
}
