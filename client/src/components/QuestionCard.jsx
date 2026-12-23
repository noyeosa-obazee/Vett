import { motion } from "framer-motion";
import { CheckSquare, CircleDot, Star } from "lucide-react";
import { SKILLS_META } from "../utils/skillsMeta";
import AudioPrompt from "./AudioPrompt";

export default function QuestionCard({
  question,
  selectedIds = [],
  onToggleOption,
}) {
  const meta = SKILLS_META[question.category] || {
    label: question.category,
    badgeClass: "bg-slate-800 text-slate-300 border-slate-700",
  };
  const isMulti = question.type === "multi_select";

  return (
    <motion.div
      key={question._id}
      initial={{ opacity: 0, y: 14, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.25 }}
      className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5 sm:p-7 shadow-2xl shadow-black/40 backdrop-blur"
    >
      {/* Metadata Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${meta.badgeClass}`}
          >
            {meta.label}
          </span>
          <span className="rounded-full border border-slate-700 bg-slate-800/80 px-3 py-0.5 text-xs text-slate-300">
            {question.subSkill}
          </span>
          {isMulti && (
            <span className="rounded-full border border-amber-500/40 bg-amber-500/15 px-2.5 py-0.5 text-xs font-bold text-amber-300">
              MULTI-SELECT (Partial Credit)
            </span>
          )}
        </div>

        <div
          className="flex items-center gap-1"
          title={`Difficulty ${question.difficulty}/5`}
        >
          {[1, 2, 3, 4, 5].map((lvl) => (
            <Star
              key={lvl}
              className={`h-3.5 w-3.5 ${
                lvl <= question.difficulty
                  ? "fill-amber-400 text-amber-400"
                  : "text-slate-700"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Prompt */}
      <p className="whitespace-pre-line text-base sm:text-lg font-medium leading-relaxed text-slate-100">
        {question.prompt}
      </p>

      {/* Audio Listening Briefing */}
      {question.type === "audio_once" && question.audioScript && (
        <AudioPrompt
          key={question._id}
          script={question.audioScript}
          questionId={question._id}
        />
      )}

      {/* Pseudocode Block */}
      {question.codeSnippet && (
        <pre className="my-4 overflow-x-auto rounded-xl border border-cyan-500/20 bg-[#050811] p-4 font-mono text-sm leading-relaxed text-cyan-200">
          <code>{question.codeSnippet}</code>
        </pre>
      )}

      {/* Data Table */}
      {question.dataTable && question.dataTable.headers?.length > 0 && (
        <div className="my-4 overflow-x-auto rounded-xl border border-slate-800">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-800/80 text-xs uppercase text-slate-300">
              <tr>
                {question.dataTable.headers.map((h, i) => (
                  <th key={i} className="px-4 py-2.5 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70 bg-slate-950/50">
              {question.dataTable.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-slate-900/50">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className="px-4 py-2.5 font-mono text-xs sm:text-sm text-slate-200"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Answer Options */}
      <div className="mt-6 grid gap-3">
        {question.options.map((opt) => {
          const isSelected = selectedIds.includes(opt.id);
          return (
            <motion.button
              key={opt.id}
              type="button"
              whileTap={{ scale: 0.99 }}
              onClick={() => onToggleOption(opt.id)}
              className={`group flex w-full items-center gap-3.5 rounded-xl border p-4 text-left transition ${
                isSelected
                  ? "border-indigo-400 bg-indigo-500/15 shadow-md shadow-indigo-500/10"
                  : "border-slate-800 bg-slate-950/60 hover:border-slate-600 hover:bg-slate-900"
              }`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold border transition ${
                  isSelected
                    ? "border-indigo-400 bg-indigo-500 text-white"
                    : "border-slate-700 bg-slate-900 text-slate-400 group-hover:border-slate-500"
                }`}
              >
                {opt.id}
              </span>
              <span className="flex-1 text-sm sm:text-base text-slate-100">
                {opt.text}
              </span>
              {isMulti ? (
                <CheckSquare
                  className={`h-5 w-5 shrink-0 ${
                    isSelected ? "text-indigo-400" : "text-slate-700"
                  }`}
                />
              ) : (
                <CircleDot
                  className={`h-5 w-5 shrink-0 ${
                    isSelected ? "text-indigo-400" : "text-slate-700"
                  }`}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}
