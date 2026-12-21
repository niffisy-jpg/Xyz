import test from 'node:test';
import assert from 'node:assert/strict';
import { buildWeaknessReport, computeStreakDays } from './analytics';
import type { StudentProfile, Subject } from '../types/study';

const mockSubjects: Subject[] = [
  {
    id: 'math-stats',
    code: 'ค33214',
    name: 'คณิตศาสตร์สถิติ',
    shortName: 'คณิตสถิติ',
    group: 'math',
    rooms: '603',
    accentColor: '#16324f',
    priority: 1,
    summary: 'test',
    blueprint: { totalScore: 20, durationMinutes: 60 },
    topics: [
      {
        id: 't-mean',
        title: 'ค่าเฉลี่ย',
        subtitle: '',
        zeroToHeroIntro: '',
        sections: [],
        memoryTricks: [],
        sourceTag: 'pdf',
      },
      {
        id: 't-z',
        title: 'ค่ามาตรฐาน Z',
        subtitle: '',
        zeroToHeroIntro: '',
        sections: [],
        memoryTricks: [],
        sourceTag: 'pdf',
      },
    ],
    questions: [
      {
        id: 'q1',
        subjectId: 'math-stats',
        topicId: 't-mean',
        difficulty: 'zero',
        prompt: 'p1',
        options: ['a', 'b', 'c', 'd'],
        correctIndex: 0,
        explanation: ['e1'],
      },
      {
        id: 'q2',
        subjectId: 'math-stats',
        topicId: 't-z',
        difficulty: 'standard',
        prompt: 'p2',
        options: ['a', 'b', 'c', 'd'],
        correctIndex: 1,
        explanation: ['e2'],
      },
    ],
  },
];

test('buildWeaknessReport identifies weak topics, strong topics, and latest wrong questions', () => {
  const now = new Date('2026-12-18T12:00:00Z').getTime();
  const profile: StudentProfile = {
    id: 'p1',
    name: 'สมชาย',
    createdAt: now - 10_000,
    targetScorePct: 80,
    readTopicIds: ['t-mean'],
    bookmarkedQuestionIds: [],
    knownFlashcardIds: [],
    notes: {},
    sessions: [
      {
        id: 's1',
        title: 'ซ้อม 1',
        subjectId: 'math-stats',
        mode: 'practice',
        totalQuestions: 2,
        correctCount: 1,
        accuracy: 50,
        totalTimeSec: 40,
        timestamp: now - 3600_000,
      },
    ],
    attempts: [
      {
        id: 'a1',
        questionId: 'q1',
        subjectId: 'math-stats',
        topicId: 't-mean',
        selectedIndex: 0,
        correctIndex: 0,
        isCorrect: true,
        timeSpentSec: 15,
        timestamp: now - 3600_000,
        sessionId: 's1',
        mode: 'practice',
      },
      {
        id: 'a2',
        questionId: 'q2',
        subjectId: 'math-stats',
        topicId: 't-z',
        selectedIndex: 0,
        correctIndex: 1,
        isCorrect: false,
        timeSpentSec: 25,
        timestamp: now - 3500_000,
        sessionId: 's1',
        mode: 'practice',
      },
    ],
  };

  const report = buildWeaknessReport(profile, mockSubjects, now);
  assert.equal(report.overallAttempts, 2);
  assert.equal(report.overallCorrect, 1);
  assert.equal(report.overallAccuracy, 50);
  assert.deepEqual(report.wrongQuestionIds, ['q2']);
  assert.equal(report.weakTopics.length, 1);
  assert.equal(report.weakTopics[0].topicId, 't-z');
  assert.equal(report.strongTopics.length, 1);
  assert.equal(report.strongTopics[0].topicId, 't-mean');
  assert.equal(report.streakDays, 1);
});

test('computeStreakDays counts consecutive days accurately', () => {
  const now = new Date('2026-12-18T12:00:00Z').getTime();
  const day = 86_400_000;
  assert.equal(computeStreakDays([now, now - day, now - 2 * day], now), 3);
  assert.equal(computeStreakDays([now - day, now - 2 * day], now), 2);
  assert.equal(computeStreakDays([now - 3 * day], now), 0);
});
