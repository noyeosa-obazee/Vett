import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Flag } from "lucide-react";
import api from "../api/axios";
import { useAuth } from "../hooks/useAuth";
import QuestionCard from "../components/QuestionCard";
import TimerRing from "../components/TimerRing";
import { soundFx } from "../utils/soundFx";

export default function Arena() {
  const { sessionId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { updateUser } = useAuth();

  const sessionData = location.state?.sessionData;
  const questions = useMemo(() => sessionData?.questions || [], [sessionData]);
  const mode = sessionData?.mode || "dojo";
  const totalSeconds = sessionData?.timeLimitSeconds || 600;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answersMap, setAnswersMap] = useState({});
  const [timeSpentMap, setTimeSpentMap] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const questionStartRef = useRef(null);
  const hasSubmittedRef = useRef(false);
  const latestDataRef = useRef({
    answersMap: {},
    timeSpentMap: {},
    currentIndex: 0,
  });

  useEffect(() => {
    latestDataRef.current = { answersMap, timeSpentMap, currentIndex };
  }, [answersMap, timeSpentMap, currentIndex]);

  useEffect(() => {
    questionStartRef.current = Date.now();
  }, [currentIndex]);

  useEffect(() => {
    if (!sessionData || questions.length === 0) {
      navigate("/", { replace: true });
    }
  }, [sessionData, questions.length, navigate]);

  const recordCurrentQuestionTime = useCallback(() => {
    const q = questions[latestDataRef.current.currentIndex];
    if (!q) return latestDataRef.current.timeSpentMap;
    const now = Date.now();
    const elapsed = questionStartRef.current
      ? Math.max(1, Math.round((now - questionStartRef.current) / 1000))
      : 1;
    questionStartRef.current = now;
    const updated = {
      ...latestDataRef.current.timeSpentMap,
      [q._id]: (latestDataRef.current.timeSpentMap[q._id] || 0) + elapsed,
    };
    setTimeSpentMap(updated);
    return updated;
  }, [questions]);

  const handleSubmit = useCallback(async () => {
    if (hasSubmittedRef.current || questions.length === 0) return;
    hasSubmittedRef.current = true;
    setIsSubmitting(true);

    const finalTimeMap = recordCurrentQuestionTime();
    const finalAnswersMap = latestDataRef.current.answersMap;

    const payload = {
      answers: questions.map((q) => ({
        questionId: q._id,
        selectedOptionIds: finalAnswersMap[q._id] || [],
        timeSpentSeconds: finalTimeMap[q._id] || 0,
      })),
    };

    try {
      const res = await api.post(`/game/${sessionId}/submit`, payload);
      updateUser(res.data.user);
      if (res.data.totalScorePercent >= 70) soundFx.victory();
      else soundFx.complete();

      navigate(`/results/${sessionId}`, {
        replace: true,
        state: { results: res.data },
      });
    } catch (err) {
      hasSubmittedRef.current = false;
      setIsSubmitting(false);
      alert(err.response?.data?.message || "Failed to submit session.");
    }
  }, [questions, sessionId, navigate, updateUser, recordCurrentQuestionTime]);

  useEffect(() => {
    if (!sessionData) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [sessionData, handleSubmit]);

  const currentQuestion = questions[currentIndex];

  const handleToggleOption = useCallback(
    (optionId) => {
      if (!currentQuestion) return;
      soundFx.select();
      setAnswersMap((prev) => {
        const existing = prev[currentQuestion._id] || [];
        if (currentQuestion.type === "multi_select") {
          const next = existing.includes(optionId)
            ? existing.filter((id) => id !== optionId)
            : [...existing, optionId];
          return { ...prev, [currentQuestion._id]: next };
        }
        return { ...prev, [currentQuestion._id]: [optionId] };
      });
    },
    [currentQuestion],
  );

  const goToQuestion = useCallback(
    (idx) => {
      if (idx < 0 || idx >= questions.length) return;
      recordCurrentQuestionTime();
      soundFx.next();
      setCurrentIndex(idx);
    },
    [questions.length, recordCurrentQuestionTime],
  );

  useEffect(() => {
    function onKeyDown(e) {
      if (!currentQuestion || isSubmitting) return;
      const key = e.key.toUpperCase();
      const numMap = { 1: "A", 2: "B", 3: "C", 4: "D" };
      const mapped = numMap[key] || key;

      if (["A", "B", "C", "D"].includes(mapped)) {
        const exists = currentQuestion.options.some((o) => o.id === mapped);
        if (exists) handleToggleOption(mapped);
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (currentIndex < questions.length - 1) {
          goToQuestion(currentIndex + 1);
        } else {
          handleSubmit();
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    currentQuestion,
    currentIndex,
    questions.length,
    isSubmitting,
    handleToggleOption,
    handleSubmit,
    goToQuestion,
  ]);

  if (!currentQuestion) return null;

  const isStrictMode = mode === "exam_sim" || mode === "blitz";
  const selectedIds = answersMap[currentQuestion._id] || [];

  return (
    <div className="mx-auto max-w-4xl px-4 py-6">
      <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900/80 px-5 py-3">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
            {mode === "blitz"
              ? "⚡ Arcade Blitz"
              : mode === "exam_sim"
                ? "🎯 Exam Simulator"
                : "🥋 Skill Dojo"}
          </span>
          <p className="mt-0.5 text-sm font-bold text-white">
            Question {currentIndex + 1}{" "}
            <span className="text-slate-500">/ {questions.length}</span>
          </p>
        </div>

        <div className="hidden sm:flex flex-wrap items-center gap-1.5 max-w-md justify-center">
          {questions.map((q, idx) => {
            const answered = (answersMap[q._id] || []).length > 0;
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={q._id}
                type="button"
                disabled={isStrictMode}
                onClick={() => !isStrictMode && goToQuestion(idx)}
                className={`h-2.5 w-6 rounded-full transition ${
                  isCurrent
                    ? "bg-cyan-400 scale-110"
                    : answered
                      ? "bg-indigo-500"
                      : "bg-slate-700"
                } ${isStrictMode ? "cursor-default" : "hover:opacity-80"}`}
              />
            );
          })}
        </div>

        <TimerRing secondsLeft={secondsLeft} totalSeconds={totalSeconds} />
      </div>

      <QuestionCard
        question={currentQuestion}
        selectedIds={selectedIds}
        onToggleOption={handleToggleOption}
      />

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {!isStrictMode && currentIndex > 0 && (
            <button
              type="button"
              onClick={() => goToQuestion(currentIndex - 1)}
              className="flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-300 hover:bg-slate-800 transition"
            >
              <ArrowLeft className="h-4 w-4" /> Previous
            </button>
          )}
          <span className="hidden md:inline text-xs text-slate-500 font-mono">
            Tip: Press A–D (or 1–4) & Enter
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-1.5 rounded-xl border border-slate-800 px-3.5 py-2.5 text-xs font-semibold text-slate-400 hover:border-rose-500/40 hover:text-rose-300 transition"
          >
            <Flag className="h-3.5 w-3.5" /> Quit
          </button>

          {currentIndex < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => goToQuestion(currentIndex + 1)}
              className="flex items-center gap-2 rounded-xl bg-indigo-500 px-6 py-2.5 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 hover:bg-indigo-400 transition"
            >
              Next <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleSubmit}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 hover:brightness-110 disabled:opacity-50 transition"
            >
              <CheckCircle2 className="h-4 w-4" />
              {isSubmitting ? "Grading..." : "Submit Assessment"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
