import type { Question, WeaknessReport } from '../types/study';

/**
 * Build a focused set without changing the existing question bank or saved quiz schema.
 * Wrong questions are always prioritised, followed by questions in the learner's
 * lowest-accuracy attempted topics. Unattempted questions fill the set if needed.
 */
export function buildWeaknessDrillQuestions(
  questionBank: Question[],
  report: Pick<WeaknessReport, 'wrongQuestionIds' | 'topicStats' | 'weakTopics'>,
  limit = 20,
): Question[] {
  const target = Math.max(0, Math.min(Math.floor(limit), questionBank.length));
  if (target === 0) return [];

  const byId = new Map(questionBank.map((question) => [question.id, question]));
  const rankedTopics = [...report.topicStats]
    .filter((topic) => topic.attempts > 0)
    .sort((a, b) => a.accuracy - b.accuracy || a.masteryScore - b.masteryScore);
  const rankByTopic = new Map(rankedTopics.map((topic, index) => [topic.topicId, index]));
  const selected: Question[] = [];
  const selectedIds = new Set<string>();

  const add = (question?: Question) => {
    if (!question || selectedIds.has(question.id) || selected.length >= target) return;
    selected.push(question);
    selectedIds.add(question.id);
  };

  // First revisit active errors, prioritising errors from weaker topics.
  const wrongQuestions = report.wrongQuestionIds
    .map((id) => byId.get(id))
    .filter((question): question is Question => Boolean(question))
    .sort((a, b) =>
      (rankByTopic.get(a.topicId) ?? Number.MAX_SAFE_INTEGER) -
      (rankByTopic.get(b.topicId) ?? Number.MAX_SAFE_INTEGER),
    );
  wrongQuestions.forEach(add);

  // Then sample across the weakest previously attempted topics, not just one topic.
  const topicGroups = new Map<string, Question[]>();
  for (const question of questionBank) {
    const group = topicGroups.get(question.topicId) ?? [];
    group.push(question);
    topicGroups.set(question.topicId, group);
  }
  const focusTopics = report.weakTopics.length > 0
    ? [...report.weakTopics].sort((a, b) => a.accuracy - b.accuracy || a.masteryScore - b.masteryScore)
    : rankedTopics;
  const addTopicRounds = (topics: typeof rankedTopics) => {
    const groups = topics.map((topic) => topicGroups.get(topic.topicId) ?? []);
    const maxTopicSize = Math.max(0, ...groups.map((group) => group.length));
    for (let index = 0; index < maxTopicSize && selected.length < target; index += 1) {
      for (const candidates of groups) {
        add(candidates[index]);
        if (selected.length >= target) break;
      }
    }
  };

  // Focus on topics below the existing mastery threshold first (rotate to cover more than one).
  addTopicRounds(focusTopics);
  // If the weak pool is smaller than the requested drill, use the remaining lowest accuracies.
  if (selected.length < target) addTopicRounds(rankedTopics);

  // Complete a fixed-size drill when history is sparse, rotating across topics instead of
  // letting the source-array order produce a single-subject practice set.
  const allTopicGroups = [...topicGroups.values()];
  const maxBankTopicSize = Math.max(0, ...allTopicGroups.map((group) => group.length));
  for (let index = 0; index < maxBankTopicSize && selected.length < target; index += 1) {
    for (const candidates of allTopicGroups) {
      add(candidates[index]);
      if (selected.length >= target) break;
    }
  }

  return selected;
}
