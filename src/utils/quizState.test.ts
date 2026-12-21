import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { clearSingleQuestionState, hasMeaningfulDraftContent } from './quizState';

describe('quizState helpers', () => {
  it('clears only the target question answer, hint, openHint, and timeSpent while keeping others and flags', () => {
    const res = clearSingleQuestionState(
      {
        answers: { q1: 2, q2: 0 },
        flagged: { q1: true, q2: false },
        hintsUsed: { q1: true, q2: true },
        openHints: { q1: true, q2: true },
        timeSpentMap: { q1: 15, q2: 22 },
        currentIdx: 1,
      },
      'q1',
    );

    assert.equal(res.changed, true);
    assert.deepEqual(res.answers, { q2: 0 });
    assert.deepEqual(res.hintsUsed, { q2: true });
    assert.deepEqual(res.openHints, { q2: true });
    assert.deepEqual(res.timeSpentMap, { q2: 22 });
    assert.equal(res.hasContent, true);
  });

  it('reports hasContent=false when resetting the only answered question at index 0 with no flags or hints', () => {
    const res = clearSingleQuestionState(
      {
        answers: { q1: 1 },
        flagged: {},
        hintsUsed: { q1: true },
        openHints: { q1: true },
        timeSpentMap: { q1: 9 },
        currentIdx: 0,
      },
      'q1',
    );

    assert.equal(res.changed, true);
    assert.deepEqual(res.answers, {});
    assert.deepEqual(res.hintsUsed, {});
    assert.deepEqual(res.openHints, {});
    assert.deepEqual(res.timeSpentMap, {});
    assert.equal(res.hasContent, false);
  });

  it('is a no-op when target question has no saved state', () => {
    const input = {
      answers: { q2: 3 },
      flagged: {},
      hintsUsed: {},
      openHints: {},
      timeSpentMap: {},
      currentIdx: 0,
    };
    const res = clearSingleQuestionState(input, 'q1');
    assert.equal(res.changed, false);
    assert.deepEqual(res.answers, { q2: 3 });
    assert.equal(res.hasContent, true);
  });

  it('detects meaningful draft content accurately', () => {
    assert.equal(hasMeaningfulDraftContent({}, {}, {}, 0), false);
    assert.equal(hasMeaningfulDraftContent({ q1: 0 }, {}, {}, 0), true);
    assert.equal(hasMeaningfulDraftContent({}, { q1: true }, {}, 0), true);
    assert.equal(hasMeaningfulDraftContent({}, {}, { q1: true }, 0), true);
    assert.equal(hasMeaningfulDraftContent({}, {}, {}, 1), true);
  });
});
