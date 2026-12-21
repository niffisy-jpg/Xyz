import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { SUBJECTS, getAllQuestions } from '../data';
import {
  exportStateJson,
  parseImportedState,
  sanitizeQuizDraft,
  createNewProfile,
  formatSavedTime,
  getQuizDraftKey,
  getSortedQuizDrafts,
  findMatchingQuizDraft,
  upsertQuizDraft,
  removeQuizDraft,
} from './storage';
import { getQuestionHint } from './hintHelper';
import { getFormulaLegend } from '../data/formulaLegends';

describe('Quiz draft persistence & file backup (.json)', () => {
  it('sanitizes valid drafts and strips invalid answers/indices', () => {
    const clean = sanitizeQuizDraft({
      id: 'draft_1',
      title: 'ฝึกโจทย์คณิตสถิติ',
      subjectId: 'math-stats',
      mode: 'exam',
      questionIds: ['q1', 'q2', 'q3'],
      durationMinutes: 20,
      currentIdx: 99,
      answers: { q1: 2, q2: 9, q3: -1 },
      flagged: { q2: true, q3: false },
      hintsUsed: { q1: true },
      timeLeftSec: 450.4,
      timeSpentMap: { q1: 12.6, q2: -5 },
      sessionStart: 1000,
      updatedAt: 2000,
    });
    assert.ok(clean);
    assert.equal(clean.currentIdx, 2);
    assert.deepEqual(clean.answers, { q1: 2 });
    assert.deepEqual(clean.flagged, { q2: true });
    assert.deepEqual(clean.hintsUsed, { q1: true });
    assert.equal(clean.timeLeftSec, 450);
    assert.deepEqual(clean.timeSpentMap, { q1: 13 });
  });

  it('rejects malformed drafts cleanly', () => {
    assert.equal(sanitizeQuizDraft(null), null);
    assert.equal(sanitizeQuizDraft({}), null);
    assert.equal(sanitizeQuizDraft({ id: 'd', title: 't', subjectId: 's', questionIds: [] }), null);
  });

  it('round-trips exported JSON backup including activeQuizDraft and remains backward-compatible', () => {
    const profile = createNewProfile('นักเรียนทดสอบ', '12');
    profile.activeQuizDraft = {
      id: 'draft_rt',
      title: 'สอบจำลองฟิสิกส์',
      subjectId: 'physics-atomic',
      mode: 'exam',
      questionIds: ['p1', 'p2'],
      durationMinutes: 40,
      currentIdx: 1,
      answers: { p1: 3 },
      flagged: { p2: true },
      hintsUsed: { p1: true },
      timeLeftSec: 1200,
      timeSpentMap: { p1: 30 },
      sessionStart: 1700000000000,
      updatedAt: 1700000030000,
    };
    const state = {
      version: 1,
      activeProfileId: profile.id,
      profiles: [profile],
    };

    const json = exportStateJson(state);
    const parsedMeta = JSON.parse(json) as { exportedAt?: string; app?: string };
    assert.ok(parsedMeta.exportedAt);
    assert.equal(parsedMeta.app, 'm603-midterm-study-studio');

    const restored = parseImportedState(json);
    assert.ok(restored);
    assert.equal(restored.profiles[0].activeQuizDraft?.id, 'draft_rt');
    assert.deepEqual(restored.profiles[0].activeQuizDraft?.answers, { p1: 3 });
    assert.deepEqual(restored.profiles[0].activeQuizDraft?.hintsUsed, { p1: true });
    assert.equal(restored.profiles[0].activeQuizDraft?.timeLeftSec, 1200);

    // Legacy backup without activeQuizDraft or lastSavedAt
    const legacy = JSON.stringify({
      version: 1,
      activeProfileId: 'stu_legacy',
      profiles: [{ id: 'stu_legacy', name: 'เก่า', createdAt: 1, targetScorePct: 80, attempts: [], sessions: [], readTopicIds: [], bookmarkedQuestionIds: [], knownFlashcardIds: [], notes: {} }],
    });
    const parsedLegacy = parseImportedState(legacy);
    assert.ok(parsedLegacy);
    assert.equal(parsedLegacy.profiles[0].activeQuizDraft, null);
    assert.equal(parseImportedState('not-json'), null);
  });

  it('keeps independent auto-saved drafts per topic, subject, and exam mode', () => {
    let profile = createNewProfile('นักเรียนทดสอบหลายหัวข้อ', '5');
    const draftTopicA = {
      id: 'd_topic_a',
      title: 'คณิตสถิติ · ค่าเฉลี่ยเลขคณิต',
      subjectId: 'math-stats',
      topicId: 'math-mean',
      mode: 'practice' as const,
      questionIds: ['m1', 'm2', 'm3'],
      durationMinutes: 10,
      currentIdx: 1,
      answers: { m1: 0 },
      flagged: {},
      hintsUsed: { m1: true },
      timeLeftSec: 540,
      timeSpentMap: { m1: 12 },
      sessionStart: 1000,
      updatedAt: 2000,
    };
    const draftTopicB = {
      ...draftTopicA,
      id: 'd_topic_b',
      title: 'คณิตสถิติ · ตำแหน่งข้อมูล',
      topicId: 'math-position',
      questionIds: ['p1', 'p2', 'p3'],
      answers: { p1: 2, p2: 1 },
      updatedAt: 3000,
    };
    const draftExam = {
      ...draftTopicA,
      id: 'd_exam_phy',
      title: 'สอบจำลองฟิสิกส์อะตอม',
      subjectId: 'physics-atomic',
      topicId: undefined,
      mode: 'exam' as const,
      questionIds: ['ph1', 'ph2'],
      answers: { ph1: 3 },
      updatedAt: 4000,
    };

    assert.equal(getQuizDraftKey('math-stats', 'math-mean', 'practice'), 'topic:math-stats:math-mean');
    assert.equal(getQuizDraftKey('math-stats', undefined, 'practice'), 'subject:math-stats');
    assert.equal(getQuizDraftKey('physics-atomic', undefined, 'exam'), 'exam:physics-atomic');
    assert.equal(getQuizDraftKey('mixed', undefined, 'retry'), 'retry');

    profile = upsertQuizDraft(profile, draftTopicA);
    profile = upsertQuizDraft(profile, draftTopicB);
    profile = upsertQuizDraft(profile, draftExam);

    const allSorted = getSortedQuizDrafts(profile);
    assert.equal(allSorted.length, 3);
    assert.deepEqual(
      allSorted.map((d) => d.id),
      ['d_exam_phy', 'd_topic_b', 'd_topic_a'],
    );
    assert.equal(profile.activeQuizDraft?.id, 'd_exam_phy');
    assert.equal(findMatchingQuizDraft(profile, 'math-stats', 'math-mean', 'practice')?.id, 'd_topic_a');
    assert.equal(findMatchingQuizDraft(profile, 'math-stats', 'math-position', 'practice')?.id, 'd_topic_b');
    assert.equal(findMatchingQuizDraft(profile, 'math-stats', undefined, 'practice'), null);

    // JSON round-trip preserves all 3 drafts
    const restored = parseImportedState(
      exportStateJson({ version: 1, activeProfileId: profile.id, profiles: [profile] }),
    );
    assert.ok(restored);
    assert.equal(getSortedQuizDrafts(restored.profiles[0]).length, 3);
    assert.deepEqual(
      findMatchingQuizDraft(restored.profiles[0], 'math-stats', 'math-mean', 'practice')?.answers,
      { m1: 0 },
    );

    // Removing only the newest exam draft leaves both topic drafts intact and moves activeQuizDraft mirror to Topic B
    const afterRemoveExam = removeQuizDraft(profile, 'd_exam_phy');
    assert.equal(getSortedQuizDrafts(afterRemoveExam).length, 2);
    assert.equal(afterRemoveExam.activeQuizDraft?.id, 'd_topic_b');
    assert.equal(findMatchingQuizDraft(afterRemoveExam, 'math-stats', 'math-mean', 'practice')?.id, 'd_topic_a');

    // Removing Topic A by slot key keeps Topic B untouched
    const afterRemoveTopicA = removeQuizDraft(
      afterRemoveExam,
      getQuizDraftKey('math-stats', 'math-mean', 'practice'),
    );
    assert.equal(getSortedQuizDrafts(afterRemoveTopicA).length, 1);
    assert.equal(afterRemoveTopicA.activeQuizDraft?.id, 'd_topic_b');
  });

  it('migrates legacy single-slot activeQuizDraft backups into quizDrafts', () => {
    const legacySingle = JSON.stringify({
      version: 1,
      activeProfileId: 'stu_one_draft',
      profiles: [
        {
          id: 'stu_one_draft',
          name: 'เดิม',
          createdAt: 1,
          targetScorePct: 80,
          attempts: [],
          sessions: [],
          readTopicIds: [],
          bookmarkedQuestionIds: [],
          knownFlashcardIds: [],
          notes: {},
          activeQuizDraft: {
            id: 'legacy_d1',
            title: 'คณิตสถิติ · ค่าเฉลี่ย',
            subjectId: 'math-stats',
            topicId: 'math-mean',
            mode: 'practice',
            questionIds: ['m1', 'm2'],
            durationMinutes: 10,
            currentIdx: 1,
            answers: { m1: 2 },
            flagged: {},
            hintsUsed: {},
            timeLeftSec: 500,
            timeSpentMap: {},
            sessionStart: 100,
            updatedAt: 200,
          },
        },
      ],
    });
    const parsed = parseImportedState(legacySingle);
    assert.ok(parsed);
    const p = parsed.profiles[0];
    assert.equal(findMatchingQuizDraft(p, 'math-stats', 'math-mean', 'practice')?.id, 'legacy_d1');
    assert.equal(p.activeQuizDraft?.id, 'legacy_d1');
  });

  it('formats saved time safely', () => {
    assert.equal(formatSavedTime(undefined), '');
    assert.equal(formatSavedTime(NaN), '');
    const formatted = formatSavedTime(Date.now());
    assert.match(formatted, /\d{2}:\d{2}/);
  });
});

describe('Universal non-spoiler hints', () => {
  it('provides a meaningful, non-spoiler Thai hint for every single question in the bank', () => {
    const allQuestions = getAllQuestions();
    assert.ok(allQuestions.length >= 648, `Expected >=648 questions, got ${allQuestions.length}`);

    const topicMap = new Map(
      SUBJECTS.flatMap((s) => s.topics.map((t) => [t.id, t] as const)),
    );

    for (const q of allQuestions) {
      const topic = topicMap.get(q.topicId);
      const hint = getQuestionHint(q, topic);
      assert.ok(hint.length >= 12, `Hint too short for ${q.id}: "${hint}"`);
      assert.equal(hint.includes('เฉลยคือ'), false, `Hint leaked answer prefix for ${q.id}`);
      assert.equal(hint.includes('ตอบข้อ'), false, `Hint leaked answer option for ${q.id}`);
    }

    for (const subjId of ['math-stats', 'chem-electro']) {
      const subj = SUBJECTS.find((s) => s.id === subjId);
      assert.ok(subj);
      const hints = subj.questions.map((q) => getQuestionHint(q, topicMap.get(q.topicId)));
      const uniqueCount = new Set(hints).size;
      const ratio = uniqueCount / hints.length;
      assert.ok(
        ratio >= 0.9,
        `Expected >= 90% unique hints for ${subjId}, got ${uniqueCount}/${hints.length} (${Math.round(ratio * 100)}%)`,
      );
    }
  });
});

describe('Formula variable meaning legends', () => {
  it('covers every symbolic lesson formula with symbol and meaning', () => {
    const missing: string[] = [];
    for (const subj of SUBJECTS) {
      for (const topic of subj.topics) {
        topic.sections.forEach((sec, idx) => {
          if (!sec.formula) return;
          const legend = sec.formulaVars ?? getFormulaLegend(topic.id, idx, sec.formula);
          if (!legend || legend.length === 0) {
            missing.push(`${topic.id}:${idx} -> ${sec.formula}`);
            return;
          }
          for (const item of legend) {
            assert.ok(item.symbol.trim().length > 0, `Empty symbol in ${topic.id}:${idx}`);
            assert.ok(item.meaning.trim().length > 0, `Empty meaning in ${topic.id}:${idx}`);
          }
        });
      }
    }
    assert.deepEqual(missing, [], `Missing formula legends:\n${missing.join('\n')}`);
  });
});

describe('Lesson educational SVG diagrams coverage', () => {
  it('maps educational diagrams across key visual subjects', () => {
    const src = fs.readFileSync('src/components/LessonDiagram.tsx', 'utf8');
    const expectedTopics = [
      'math-mean',
      'math-mean-grouped',
      'math-position',
      'math-position-grouped',
      'math-variance-sd',
      'math-zscore',
      'phy-electron-millikan',
      'phy-rutherford-blackbody',
      'phy-bohr-series',
      'phy-fh-xray-photo',
      'phy-duality-quantum',
      'chem-redox-types',
      'chem-oa-ra-compare',
      'chem-galvanic',
      'chem-spontaneity-nernst',
      'chem-electrolysis-apps',
      'chem-plating-faraday',
      'chem-batteries-corrosion',
      'bio-taxonomy',
      'bio-plant',
      'bio-animal',
      'cs-data-science',
      'es-academic-structure',
      'es-sentence-errors',
      'cc-conditionals',
      'his-method-kingdoms',
      'thai-announcement',
    ];
    for (const id of expectedTopics) {
      assert.ok(src.includes(`'${id}':`), `LessonDiagram.tsx missing topic mapping for ${id}`);
    }
  });
});
