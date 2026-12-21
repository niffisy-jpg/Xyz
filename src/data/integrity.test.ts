import test from 'node:test';
import assert from 'node:assert/strict';
import { SUBJECTS, EXAM_SUBJECTS, EXCLUDED_SUBJECTS } from './index';

test('all Room 603 exam subjects have valid structure, shortcuts, and unique IDs', () => {
  assert.equal(EXAM_SUBJECTS.length, 11);
  assert.equal(SUBJECTS.length, 11); // Art removed per user request
  assert.equal(EXCLUDED_SUBJECTS.length, 10); // 9 other rooms + Art ศ33101

  const subjectIds = new Set<string>();
  const topicIds = new Set<string>();
  const questionIds = new Set<string>();

  for (const subj of SUBJECTS) {
    assert.ok(!subjectIds.has(subj.id), `Duplicate subject id: ${subj.id}`);
    subjectIds.add(subj.id);
    assert.ok(subj.topics.length >= 2, `Subject ${subj.id} should have multiple topics`);
    assert.ok(
      subj.questions.length >= 36,
      `Subject ${subj.id} must have >= 36 questions for 30-40 mock exams, got ${subj.questions.length}`,
    );

    const localTopics = new Set<string>();
    for (const topic of subj.topics) {
      assert.ok(!topicIds.has(topic.id), `Duplicate topic id: ${topic.id}`);
      topicIds.add(topic.id);
      localTopics.add(topic.id);
      assert.ok(
        topic.shortcuts && topic.shortcuts.length >= 2,
        `Topic ${topic.id} in ${subj.id} must include >= 2 shortcuts (สูตรลัด)`,
      );
      assert.ok(
        topic.workedExamples && topic.workedExamples.length >= 3,
        `Topic ${topic.id} in ${subj.id} must include >= 3 workedExamples, got ${topic.workedExamples?.length ?? 0}`,
      );
      const seenProblems = new Set<string>();
      for (const ex of topic.workedExamples) {
        const key = ex.problem.trim();
        assert.ok(key.length > 0, `Topic ${topic.id} has workedExample with empty problem`);
        assert.ok(!seenProblems.has(key), `Topic ${topic.id} has duplicate workedExample problem: ${key.slice(0, 40)}`);
        seenProblems.add(key);
        assert.ok(ex.steps.length >= 1 && ex.steps.every((s) => s.trim().length > 0), `Topic ${topic.id} has workedExample with empty steps`);
        assert.ok(ex.answer.trim().length > 0, `Topic ${topic.id} has workedExample with empty answer`);
      }
      const tQuestions = subj.questions.filter((q) => q.topicId === topic.id);
      assert.ok(
        tQuestions.length >= 8,
        `Topic ${topic.id} in ${subj.id} should have >= 8 questions, got ${tQuestions.length}`,
      );
    }

    for (const q of subj.questions) {
      assert.ok(!questionIds.has(q.id), `Duplicate question id: ${q.id}`);
      questionIds.add(q.id);
      assert.equal(q.subjectId, subj.id, `Question ${q.id} subjectId mismatch`);
      assert.ok(localTopics.has(q.topicId), `Question ${q.id} references unknown topic ${q.topicId}`);
      assert.equal(q.options.length, 4, `Question ${q.id} must have 4 options`);
      assert.ok(q.correctIndex >= 0 && q.correctIndex <= 3, `Question ${q.id} invalid correctIndex`);
      assert.ok(q.explanation.length >= 1 && q.explanation[0].trim().length > 0, `Question ${q.id} missing explanation`);
      for (const opt of q.options) {
        assert.ok(opt.trim().length > 0, `Question ${q.id} has empty option`);
      }
    }
  }
});

test('mathStats has deep coverage >= 65 questions and covers all 8 core topics', () => {
  const math = SUBJECTS.find((s) => s.id === 'math-stats');
  assert.ok(math);
  assert.ok(math.questions.length >= 65, `Expected >= 65 math questions, got ${math.questions.length}`);
  assert.equal(math.topics.length, 8);
});

test('chemElectro has sheet-aligned + A-Level depth: 9 topics and >= 100 questions', () => {
  const chem = SUBJECTS.find((s) => s.id === 'chem-electro');
  assert.ok(chem);
  assert.equal(chem.topics.length, 9, `Expected 9 chem topics, got ${chem.topics.length}`);
  assert.ok(chem.questions.length >= 100, `Expected >= 100 chem questions, got ${chem.questions.length}`);
});

test('no raw Markdown or LaTeX syntax leaks into rendered subject strings', () => {
  const leaks: string[] = [];
  const scan = (value: unknown, label: string) => {
    if (typeof value === 'string') {
      const rawLatex = ['\\frac', '\\sqrt', '\\cdot', '\\begin', '\\end', '\\(', '\\['].some((token) => value.includes(token));
      if (value.includes('**') || value.includes('`') || rawLatex) {
        leaks.push(`${label}: ${value.slice(0, 80)}`);
      }
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((item, index) => scan(item, `${label}[${index}]`));
      return;
    }
    if (value && typeof value === 'object') {
      Object.entries(value).forEach(([key, item]) => scan(item, `${label}.${key}`));
    }
  };

  SUBJECTS.forEach((subject) => scan(subject, subject.id));
  assert.deepEqual(leaks, [], `Raw markup leaks found:\n${leaks.slice(0, 15).join('\n')}`);
});

test('engEssay covers all 4 midterm parts (>= 50 questions) and all 10 verbatim thesis examples', () => {
  const eng = SUBJECTS.find((s) => s.id === 'eng-essay');
  assert.ok(eng);
  assert.equal(eng.topics.length, 4, `Expected 4 eng-essay topics, got ${eng.topics.length}`);
  assert.ok(eng.questions.length >= 50, `Expected >= 50 eng-essay questions, got ${eng.questions.length}`);

  const serialized = JSON.stringify(eng.topics);
  const expectedThesisExamples = [
    'Schools should require students to store their phones during lessons because this policy promotes better concentration, greater participation, and healthier digital habits.',
    'Learning about global issues is valuable because it provides opportunities for understanding other cultures, evaluating information critically, and taking responsible action.',
    'Students should learn English to access more information, to communicate across cultures, and to prepare for future careers.',
    'Online learning should remain an option for secondary school students because it can be flexible, affordable, and accessible.',
    'Schools should include group projects in their courses because these projects develop communication skills, encourage cooperation, and build confidence.',
    'Outdoor learning should be part of the school curriculum because it encourages curiosity, it connects lessons with real-life experiences, and it promotes physical activity.',
    "Reading regularly should be part of students' daily routines because it can expand vocabulary, can improve writing, and can develop critical thinking.",
    'Students should reduce plastic waste by carrying reusable bags, using refillable bottles, and avoiding unnecessary packaging.',
    'Volunteering is a valuable experience that develops practical skills, that builds confidence, and that strengthens social responsibility.',
    'Students should consider cycling for short journeys because it can be cheaper, greener, and healthier.',
  ];
  for (const example of expectedThesisExamples) {
    assert.ok(serialized.includes(example), `Missing verbatim thesis statement: ${example}`);
  }
});

test('all referenced lesson and question images exist under public and use root-relative paths', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const imageRefs = SUBJECTS.flatMap((subject) => [
    ...subject.questions.flatMap((question) => question.image ? [question.image] : []),
    ...subject.topics.flatMap((topic) => topic.sections.flatMap((section) => [
      ...(section.image ? [section.image] : []),
      ...(section.images ?? []),
    ])),
  ]);

  for (const image of imageRefs) {
    assert.ok(image.src.startsWith('/'), `Image should use a root-relative URL: ${image.src}`);
    const diskPath = path.join(process.cwd(), 'public', image.src.slice(1));
    assert.ok(fs.existsSync(diskPath), `Missing referenced image: ${image.src}`);
    assert.ok(image.alt.trim().length > 0, `Missing image alt text: ${image.src}`);
  }
});

test('historyThai matches all 17 worksheet pages: 8 topics, >= 80 questions, and 6 verified photo questions', async () => {
  const fs = await import('node:fs');
  const path = await import('node:path');
  const his = SUBJECTS.find((s) => s.id === 'history-thai');
  assert.ok(his);
  assert.equal(his.topics.length, 8, `Expected 8 history topics, got ${his.topics.length}`);
  assert.ok(his.questions.length >= 80, `Expected >= 80 history questions, got ${his.questions.length}`);

  const photoQuestions = his.questions.filter((q) => Boolean(q.image?.src));
  assert.equal(photoQuestions.length, 6, `Expected 6 photo questions in History, got ${photoQuestions.length}`);

  for (const q of photoQuestions) {
    const src = q.image!.src;
    assert.ok(src.startsWith('/images/history/'), `Unexpected image path: ${src}`);
    const diskPath = path.join(process.cwd(), 'public', src.slice(1));
    assert.ok(fs.existsSync(diskPath), `Missing quiz image file on disk: ${diskPath}`);
    assert.ok(q.image!.alt.trim().length > 10, `Missing descriptive alt text for ${q.id}`);
  }

  for (const t of his.topics) {
    for (const sec of t.sections) {
      for (const img of [sec.image, ...(sec.images ?? [])]) {
        if (!img) continue;
        const diskPath = path.join(process.cwd(), 'public', img.src.slice(1));
        assert.ok(fs.existsSync(diskPath), `Missing lesson image file on disk: ${diskPath}`);
      }
    }
  }
});

