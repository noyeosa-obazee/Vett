import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { SKILL_KEYS, SKILLS_META } from "../utils/skillsMeta";

export default function SkillRadar({ skillRatings = {} }) {
  const data = SKILL_KEYS.map((key) => ({
    skill: SKILLS_META[key].short,
    rating: skillRatings[key] ?? 1000,
    fullMark: 1600,
  }));

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="72%" data={data}>
          <PolarGrid stroke="#1e293b" />
          <PolarAngleAxis
            dataKey="skill"
            tick={{ fill: "#94a3b8", fontSize: 11, fontWeight: 600 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[800, 1500]}
            tick={false}
            axisLine={false}
          />
          <Radar
            name="Elo Rating"
            dataKey="rating"
            stroke="#22d3ee"
            strokeWidth={2}
            fill="#6366f1"
            fillOpacity={0.35}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0f172a",
              borderColor: "#334155",
              borderRadius: "0.75rem",
              color: "#f8fafc",
              fontSize: "12px",
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
