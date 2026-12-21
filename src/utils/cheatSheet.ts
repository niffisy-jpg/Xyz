import type { LessonSection, Topic } from '../types/study';

export interface CheatSheetFormula {
  title: string;
  formula: string;
  notes: string[];
  variables: NonNullable<LessonSection['formulaVars']>;
}

function formulaKey(formula: string): string {
  return formula.trim().replace(/\s+/g, ' ').toLocaleLowerCase();
}

function addNote(target: string[], note?: string): void {
  const clean = note?.trim();
  if (clean && !target.includes(clean)) target.push(clean);
}

function mergeVariables(target: CheatSheetFormula['variables'], incoming: CheatSheetFormula['variables'] = []): void {
  for (const variable of incoming) {
    const duplicate = target.some((item) =>
      item.symbol === variable.symbol && item.meaning === variable.meaning && item.unit === variable.unit,
    );
    if (!duplicate) target.push(variable);
  }
}

/** Consolidates exact repeated equations on the summary page while retaining every distinct note/variable. */
export function collectCheatSheetFormulas(
  topic: Topic,
  subjectId?: string,
): CheatSheetFormula[] {
  const formulas: CheatSheetFormula[] = [];
  const byKey = new Map<string, CheatSheetFormula>();

  const add = (
    title: string,
    formula: string,
    note?: string,
    variables: CheatSheetFormula['variables'] = [],
  ) => {
    const key = formulaKey(formula);
    if (!key) return;
    let item = byKey.get(key);
    if (!item) {
      item = { title, formula: formula.trim(), notes: [], variables: [] };
      byKey.set(key, item);
      formulas.push(item);
    } else if (title && !item.title.includes(title)) {
      item.title = `${item.title} · ${title}`;
    }
    addNote(item.notes, note);
    mergeVariables(item.variables, variables);
  };

  for (const shortcut of topic.shortcuts ?? []) {
    add(shortcut.title, shortcut.formula, shortcut.note);
  }
  for (const section of topic.sections) {
    if (section.formula) add(section.heading, section.formula, section.formulaNote, section.formulaVars);
  }

  if (subjectId === 'math-stats' && topic.id === 'math-mean-grouped') {
    const codingFormula = formulas.find((item) => /coding/i.test(item.title) || /Σf.?d/i.test(item.formula));
    if (codingFormula) {
      addNote(
        codingFormula.notes,
        'ใช้ Coding เมื่อชั้นกว้างเท่ากัน และกำหนด d ตามลำดับชั้น (เมื่อตารางเรียงค่าน้อยอยู่บน–มากอยู่ล่าง)',
      );
    }
  }

  return formulas;
}

export function collectCheatSheetTraps(topic: Topic): LessonSection[] {
  return topic.sections.filter((section) =>
    section.callout?.kind === 'warning' || section.callout?.kind === 'exam',
  );
}
