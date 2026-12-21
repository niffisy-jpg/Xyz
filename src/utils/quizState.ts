export interface SingleQuestionResetInput {
  answers: Record<string, number>;
  flagged: Record<string, boolean>;
  hintsUsed: Record<string, boolean>;
  openHints: Record<string, boolean>;
  timeSpentMap: Record<string, number>;
  currentIdx: number;
}

export interface SingleQuestionResetResult {
  changed: boolean;
  answers: Record<string, number>;
  hintsUsed: Record<string, boolean>;
  openHints: Record<string, boolean>;
  timeSpentMap: Record<string, number>;
  hasContent: boolean;
}

export function hasMeaningfulDraftContent(
  answers: Record<string, number>,
  flagged: Record<string, boolean>,
  hintsUsed: Record<string, boolean>,
  currentIdx: number,
): boolean {
  return (
    Object.keys(answers).length > 0 ||
    Object.keys(flagged).length > 0 ||
    Object.keys(hintsUsed).length > 0 ||
    currentIdx > 0
  );
}

/**
 * Clears state for a single question so the student can retry it cleanly
 * without affecting other questions, flags, or bookmarks.
 */
export function clearSingleQuestionState(
  input: SingleQuestionResetInput,
  questionId: string,
): SingleQuestionResetResult {
  const hasAnswer = input.answers[questionId] !== undefined;
  const hasHint = Boolean(input.hintsUsed[questionId]) || Boolean(input.openHints[questionId]);
  const hasTime = input.timeSpentMap[questionId] !== undefined;

  if (!hasAnswer && !hasHint && !hasTime) {
    return {
      changed: false,
      answers: input.answers,
      hintsUsed: input.hintsUsed,
      openHints: input.openHints,
      timeSpentMap: input.timeSpentMap,
      hasContent: hasMeaningfulDraftContent(input.answers, input.flagged, input.hintsUsed, input.currentIdx),
    };
  }

  const nextAnswers = { ...input.answers };
  delete nextAnswers[questionId];

  const nextHintsUsed = { ...input.hintsUsed };
  delete nextHintsUsed[questionId];

  const nextOpenHints = { ...input.openHints };
  delete nextOpenHints[questionId];

  const nextTimeSpentMap = { ...input.timeSpentMap };
  delete nextTimeSpentMap[questionId];

  return {
    changed: true,
    answers: nextAnswers,
    hintsUsed: nextHintsUsed,
    openHints: nextOpenHints,
    timeSpentMap: nextTimeSpentMap,
    hasContent: hasMeaningfulDraftContent(nextAnswers, input.flagged, nextHintsUsed, input.currentIdx),
  };
}
