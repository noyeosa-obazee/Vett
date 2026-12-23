export function gradeQuestion(question, selectedOptionIds = []) {
  const correctIds = question.options
    .filter((opt) => opt.isCorrect)
    .map((opt) => opt.id);

  if (question.type !== "multi_select") {
    const isExact =
      selectedOptionIds.length === 1 &&
      correctIds.includes(selectedOptionIds[0]);
    return isExact ? 1 : 0;
  }

  // Multi-select partial credit: penalizes selecting wrong options
  const uniqueSelected = [...new Set(selectedOptionIds)];
  let hits = 0;
  let misses = 0;

  for (const id of uniqueSelected) {
    if (correctIds.includes(id)) hits++;
    else misses++;
  }

  const raw = (hits - misses) / correctIds.length;
  return Math.max(0, Number(raw.toFixed(2)));
}

export function calculateLevelFromXp(xp) {
  return Math.floor(Math.sqrt(xp / 50)) + 1;
}

export function calculateSessionResults(questions, submittedAnswers, user) {
  const answerMap = new Map(
    submittedAnswers.map((a) => [String(a.questionId), a]),
  );

  let totalPoints = 0;
  let combo = 0;
  let maxCombo = 0;
  let xpEarned = 0;

  const categoryStats = {};
  const ratingUpdates = { ...user.skillRatings.toObject() };
  const ratingDeltas = {};
  const detailedResults = [];

  for (const q of questions) {
    const sub = answerMap.get(String(q._id)) || {
      selectedOptionIds: [],
      timeSpentSeconds: 0,
    };

    const score = gradeQuestion(q, sub.selectedOptionIds);
    totalPoints += score;

    // Combo & XP math
    if (score === 1) {
      combo++;
      maxCombo = Math.max(maxCombo, combo);
      const speedBonus =
        sub.timeSpentSeconds <= q.recommendedSeconds * 0.6 ? 15 : 0;
      const multiplier = Math.min(3, 1 + Math.floor(combo / 3) * 0.5);
      xpEarned += Math.round((25 * q.difficulty + speedBonus) * multiplier);
    } else {
      combo = 0;
      xpEarned += Math.round(score * 10);
    }

    // Elo Skill Rating adjustment
    const currentRating = ratingUpdates[q.category] ?? 1000;
    const targetRating = 900 + q.difficulty * 100; // Diff 1=1000 ... Diff 5=1400
    const expected =
      1 / (1 + Math.pow(10, (targetRating - currentRating) / 400));
    const delta = Math.round(24 * (score - expected));
    ratingUpdates[q.category] = Math.max(
      500,
      Math.min(2500, currentRating + delta),
    );
    ratingDeltas[q.category] = (ratingDeltas[q.category] || 0) + delta;

    // Category aggregation
    if (!categoryStats[q.category]) {
      categoryStats[q.category] = { earned: 0, possible: 0 };
    }
    categoryStats[q.category].earned += score;
    categoryStats[q.category].possible += 1;

    detailedResults.push({
      questionId: q._id,
      prompt: q.prompt,
      codeSnippet: q.codeSnippet,
      dataTable: q.dataTable,
      category: q.category,
      subSkill: q.subSkill,
      type: q.type,
      difficulty: q.difficulty,
      options: q.options,
      selectedOptionIds: sub.selectedOptionIds,
      correctOptionIds: q.options.filter((o) => o.isCorrect).map((o) => o.id),
      scoreEarned: score,
      timeSpentSeconds: sub.timeSpentSeconds,
      explanation: q.explanation,
    });
  }

  const totalScorePercent = questions.length
    ? Math.round((totalPoints / questions.length) * 100)
    : 0;

  return {
    totalScorePercent,
    xpEarned,
    maxCombo,
    categoryStats,
    ratingUpdates,
    ratingDeltas,
    detailedResults,
  };
}
