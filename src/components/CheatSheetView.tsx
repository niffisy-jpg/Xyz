import { ArrowRight, BookOpen, Printer, Sparkles } from 'lucide-react';
import type { Subject } from '../types/study';
import { collectCheatSheetFormulas, collectCheatSheetTraps } from '../utils/cheatSheet';

interface CheatSheetViewProps {
  subjects: Subject[];
  onOpenTopic: (subjectId: string, topicId: string) => void;
}

export function CheatSheetView({ subjects, onOpenTopic }: CheatSheetViewProps) {
  return (
    <div className="print-sheet mx-auto max-w-5xl space-y-6">
      <section className="no-print rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              รวมสูตร · ตัวแปร · ทริคจำ · จุดหลอกข้อสอบ
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">Cheat Sheet สรุปด่วนคืนก่อนสอบ</h1>
            <p className="mt-1 max-w-3xl text-sm leading-relaxed text-slate-600">
              ฉบับย่อที่ดึงจากบทเรียนทุกวิชา ไม่แทนการทำความเข้าใจหรืออ่านคำอธิบายเต็ม กดพิมพ์เพื่อบันทึกเป็น PDF ได้
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#16324f] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0e2238]"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            พิมพ์ / Save PDF
          </button>
        </div>
      </section>

      {subjects.map((subject) => (
        <section key={subject.id} className="cheat-subject rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
          <header className="mb-4 flex flex-wrap items-start justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <p className="text-xs font-semibold" style={{ color: subject.accentColor }}>
                {subject.code} · {subject.shortName}
              </p>
              <h2 className="text-xl font-bold text-slate-900">{subject.name}</h2>
            </div>
            <span className="text-xs text-slate-500">{subject.topics.length} หัวข้อย่อย</span>
          </header>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {subject.topics.map((topic) => {
              const formulas = collectCheatSheetFormulas(topic, subject.id);
              const traps = collectCheatSheetTraps(topic);
              return (
                <article key={topic.id} className="cheat-topic rounded-xl border border-slate-200 p-4">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <h3 className="text-sm font-bold leading-relaxed text-slate-900">{topic.title}</h3>
                    <button
                      type="button"
                      onClick={() => onOpenTopic(subject.id, topic.id)}
                      className="no-print inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#16324f] hover:underline"
                      aria-label={`เปิดบทเรียน ${topic.title}`}
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="sr-only">เปิดบทเรียน</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {formulas.map((item, index) => (
                    <div key={`${item.formula}-${index}`} className="cheat-formula mt-2 rounded-lg border border-sky-200 bg-sky-50/80 px-3 py-2">
                      <p className="text-[10px] font-bold uppercase tracking-wide text-sky-800">สูตร / ความสัมพันธ์</p>
                      <p className="text-xs font-bold text-sky-950">{item.title}</p>
                      <p className="math-formula break-words text-sm font-semibold text-slate-900">{item.formula}</p>
                      {item.notes.map((note, noteIndex) => (
                        <p key={noteIndex} className="text-xs leading-relaxed text-slate-700">{note}</p>
                      ))}
                      {item.variables.length > 0 && (
                        <div className="mt-1 border-t border-sky-200 pt-1.5">
                          <p className="text-[10px] font-bold text-sky-900">ความหมายตัวแปร</p>
                          <ul className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-700">
                            {item.variables.map((variable, varIndex) => (
                              <li key={`${variable.symbol}-${varIndex}`}>
                                <strong>{variable.symbol}</strong> = {variable.meaning}{variable.unit ? ` (${variable.unit})` : ''}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ))}

                  {topic.memoryTricks.length > 0 && (
                    <div className="mt-2 space-y-1.5">
                      {topic.memoryTricks.map((trick, index) => (
                        <p key={`${trick.title}-${index}`} className="cheat-trick rounded-lg border-l-4 border-amber-500 bg-amber-50 px-3 py-2 text-xs leading-relaxed text-amber-950">
                          <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-wide text-amber-800">ทริคจำ</span>
                          <strong>{trick.phrase}</strong> <span className="text-slate-700">— {trick.explanation}</span>
                        </p>
                      ))}
                    </div>
                  )}

                  {traps.map((section, index) => (
                    <p key={`${section.heading}-${index}`} className="cheat-trap mt-2 rounded-lg border-l-4 border-rose-600 border-y border-r border-rose-200 bg-rose-50 px-3 py-2 text-xs leading-relaxed text-rose-950">
                      <span className="mb-0.5 block text-[10px] font-bold uppercase tracking-wide text-rose-800">กับดักข้อสอบ</span>
                      <strong>{section.callout?.title ?? section.heading}:</strong> {section.callout?.content}
                    </p>
                  ))}
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
