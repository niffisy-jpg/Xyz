import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import type { Question, WeaknessReport } from '../types/study';
import { buildWeaknessDrillQuestions } from './weaknessDrill';

const questions: Question[] = Array.from({ length: 30 }, (_, index) => {
  const topicId = index < 10 ? 'weak-topic' : index < 20 ? 'middle-topic' : 'strong-topic';
  return {
    id: `q-${index}`,
    subjectId: 'subject',
    topicId,
    difficulty: 'standard',
    prompt: `Question ${index}`,
    options: ['A', 'B', 'C', 'D'],
    correctIndex: 0,
    explanation: ['Because it is correct.'],
  };
});

const topicStats = [
  { topicId: 'weak-topic', attempts: 2, accuracy: 0, masteryScore: 0, status: 'weak' },
  { topicId: 'middle-topic', attempts: 2, accuracy: 50, masteryScore: 30, status: 'weak' },
  { topicId: 'strong-topic', attempts: 2, accuracy: 100, masteryScore: 100, status: 'strong' },
] as WeaknessReport['topicStats'];

describe('Weakness Drill selection', () => {
  it('prioritises latest wrong questions, then samples weak topics, and returns unique questions', () => {
    const drill = buildWeaknessDrillQuestions(questions, {
      wrongQuestionIds: ['q-14', 'q-2'],
      topicStats,
      weakTopics: topicStats.slice(0, 2),
    });

    assert.equal(drill.length, 20);
    assert.equal(new Set(drill.map((question) => question.id)).size, 20);
    assert.deepEqual(drill.slice(0, 2).map((question) => question.id), ['q-2', 'q-14']);
    assert.deepEqual(drill.slice(2, 6).map((question) => question.id), ['q-0', 'q-10', 'q-1', 'q-11']);
  });

  it('fills a 20-question set for a fresh profile and safely caps small banks', () => {
    const freshDrill = buildWeaknessDrillQuestions(questions, { wrongQuestionIds: [], topicStats: [], weakTopics: [] });
    assert.equal(freshDrill.length, 20);
    assert.deepEqual(freshDrill.slice(0, 6).map((q) => q.id), ['q-0', 'q-10', 'q-20', 'q-1', 'q-11', 'q-21']);
    assert.deepEqual(buildWeaknessDrillQuestions(questions.slice(0, 3), { wrongQuestionIds: [], topicStats: [], weakTopics: [] }, 20).map((q) => q.id), ['q-0', 'q-1', 'q-2']);
    assert.deepEqual(buildWeaknessDrillQuestions(questions, { wrongQuestionIds: [], topicStats: [], weakTopics: [] }, 0), []);
  });
});
