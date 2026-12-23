import { useEffect } from "react";
import { soundFx } from "../utils/soundFx";

export default function TimerRing({ secondsLeft, totalSeconds }) {
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const progress =
    totalSeconds > 0 ? Math.max(0, secondsLeft / totalSeconds) : 0;
  const offset = circumference * (1 - progress);

  const isCritical = secondsLeft <= 10;
  const isWarning = secondsLeft <= 30 && secondsLeft > 10;

  useEffect(() => {
    if (secondsLeft > 0 && secondsLeft <= 10) {
      soundFx.tickWarning();
    }
  }, [secondsLeft]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formatted = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

  const strokeColor = isCritical
    ? "#fb7185"
    : isWarning
      ? "#fbbf24"
      : "#22d3ee";

  return (
    <div
      className={`relative flex items-center justify-center ${
        isCritical ? "animate-pulse" : ""
      }`}
    >
      <svg className="h-16 w-16 -rotate-90" viewBox="0 0 64 64">
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="#1e293b"
          strokeWidth="5"
        />
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 0.5s linear, stroke 0.3s ease",
          }}
        />
      </svg>
      <span
        className={`absolute font-mono text-xs font-bold ${
          isCritical
            ? "text-rose-400"
            : isWarning
              ? "text-amber-300"
              : "text-cyan-300"
        }`}
      >
        {formatted}
      </span>
    </div>
  );
}
