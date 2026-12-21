import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SUBJECTS } from '../data';
import type { Topic } from '../types/study';
import { collectCheatSheetFormulas, collectCheatSheetTraps } from './cheatSheet';

describe('Cheat Sheet content', () => {
  it('prints an identical equation once while preserving its distinct notes and variables', () => {
    const baseTopic = SUBJECTS.find((subject) => subject.id === 'math-stats')!.topics[0];
    const topic: Topic = {
      ...baseTopic,
      shortcuts: [
        { title: 'วิธี A', formula: 'E = mc²', note: 'อธิบายหนึ่ง' },
        { title: 'วิธี B', formula: 'E   = mc²', note: 'อธิบายสอง' },
      ],
      sections: [
        ...baseTopic.sections,
        {
          heading: 'ความหมาย',
          formula: 'E = mc²',
          formulaNote: 'อธิบายสาม',
          formulaVars: [{ symbol: 'E', meaning: 'พลังงาน', unit: 'J' }],
        },
      ],
    };

    const entries = collectCheatSheetFormulas(topic);
    const matching = entries.filter((entry) => entry.formula.replace(/\s+/g, '') === 'E=mc²');
    assert.equal(matching.length, 1);
    assert.deepEqual(matching[0].notes, ['อธิบายหนึ่ง', 'อธิบายสอง', 'อธิบายสาม']);
    assert.deepEqual(matching[0].variables, [{ symbol: 'E', meaning: 'พลังงาน', unit: 'J' }]);
  });

  it('adds the requested table-order condition to Coding only in the quick sheet', () => {
    const topic = SUBJECTS.find((subject) => subject.id === 'math-stats')!.topics.find((item) => item.id === 'math-mean-grouped');
    assert.ok(topic);
    const coding = collectCheatSheetFormulas(topic, 'math-stats').find((item) => /coding/i.test(item.title));
    assert.ok(coding);
    assert.ok(coding.notes.some((note) => note.includes('(เมื่อตารางเรียงค่าน้อยอยู่บน–มากอยู่ล่าง)')));
    assert.ok(topic.shortcuts?.some((shortcut) => !shortcut.note.includes('(เมื่อตารางเรียงค่าน้อยอยู่บน–มากอยู่ล่าง)')));
  });

  it('keeps exam traps categorized as the red warning type', () => {
    const topic = SUBJECTS.find((subject) => subject.id === 'chem-electro')!.topics[0];
    const traps = collectCheatSheetTraps(topic);
    assert.ok(traps.every((section) => section.callout?.kind === 'warning' || section.callout?.kind === 'exam'));
  });
});
