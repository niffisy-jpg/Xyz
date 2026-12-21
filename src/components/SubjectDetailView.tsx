import { useState } from 'react';
import { ArrowLeft, CheckCircle2, Circle, Lightbulb, Play, StickyNote, AlertCircle, BookMarked, Zap, Eye, EyeOff, RotateCcw, Compass, Smile } from 'lucide-react';
import type { StudentProfile, Subject } from '../types/study';
import { getFormulaLegend } from '../data/formulaLegends';
import { findMatchingQuizDraft } from '../utils/storage';
import { TopicDiagrams } from './LessonDiagram';

interface SubjectDetailViewProps {
  subjects: Subject[];
  selectedSubjectId: string;
  selectedTopicId: string;
  profile: StudentProfile;
  onSelectSubject: (subjectId: string) => void;
  onSelectTopic: (topicId: string) => void;
  onToggleReadTopic: (topicId: string) => void;
  onStartQuiz: (subjectId: string, topicId?: string, restart?: boolean) => void;
  onUpdateNote: (topicId: string, note: string) => void;
  onBackDashboard: () => void;
}

export function SubjectDetailView({
  subjects,
  selectedSubjectId,
  selectedTopicId,
  profile,
  onSelectSubject,
  onSelectTopic,
  onToggleReadTopic,
  onStartQuiz,
  onUpdateNote,
  onBackDashboard,
}: SubjectDetailViewProps) {
  const [noteOpen, setNoteOpen] = useState(false);
  const [hiddenExamples, setHiddenExamples] = useState<Record<string, boolean>>({});

  const subject = subjects.find((s) => s.id === selectedSubjectId) ?? subjects[0];
  const topic = subject.topics.find((t) => t.id === selectedTopicId) ?? subject.topics[0];
  const isRead = profile.readTopicIds.includes(topic.id);
  const topicQuestions = subject.questions.filter((q) => q.topicId === topic.id);
  const subjectDraft = findMatchingQuizDraft(profile, subject.id, undefined, 'practice');
  const subjectDraftAnswered = subjectDraft ? Object.keys(subjectDraft.answers).length : 0;
  const activeTopicDraft = findMatchingQuizDraft(profile, subject.id, topic.id, 'practice');
  const activeTopicDraftAnswered = activeTopicDraft ? Object.keys(activeTopicDraft.answers).length : 0;

  // Per-topic accuracy for sidebar display
  const getTopicStats = (tId: string) => {
    const atts = profile.attempts.filter((a) => a.topicId === tId);
    if (atts.length === 0) return null;
    const correct = atts.filter((a) => a.isCorrect).length;
    return { count: atts.length, pct: Math.round((correct / atts.length) * 100) };
  };

  return (
    <div className="space-y-5">
      {/* Subject Selector Strip */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBackDashboard}
          className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          กลับหน้าภาพรวม
        </button>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 hide-scrollbar sm:flex-wrap sm:overflow-visible sm:pb-0">
          {subjects.map((s) => {
            const active = s.id === subject.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onSelectSubject(s.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'border-[#16324f] bg-[#16324f] text-white'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                {s.shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Subject Header */}
      <section className="rounded-2xl border border-slate-200 bg-white px-6 py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-mono font-semibold" style={{ color: subject.accentColor }}>
              {subject.code} · ห้อง {subject.rooms}
              {subject.teacher ? ` · ${subject.teacher}` : ''}
            </p>
            <h1 className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">{subject.name}</h1>
            {subject.blueprint.note && (
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{subject.blueprint.note}</p>
            )}
            {subject.externalNote && (
              <p className="mt-1 text-xs font-medium text-amber-800">{subject.externalNote}</p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onStartQuiz(subject.id)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#16324f] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0e2238] whitespace-nowrap shrink-0"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              {subjectDraft
                ? `ทำโจทย์รวมต่อ (${subjectDraftAnswered}/${subjectDraft.questionIds.length} ข้อ)`
                : `ทำโจทย์รวมทั้งวิชา (${subject.questions.length} ข้อ)`}
            </button>
            {subjectDraft && (
              <button
                type="button"
                onClick={() => onStartQuiz(subject.id, undefined, true)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0"
                title="ล้างชุดที่ทำค้างไว้แล้วเริ่มทำโจทย์รวมทั้งวิชาใหม่"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                เริ่มใหม่
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Main Split: Topic Index + Lesson Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Sidebar Topics */}
        <aside className="lg:col-span-4 xl:col-span-3 space-y-2">
          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <p className="px-2 pb-2 text-xs font-semibold text-slate-500">
              หัวข้อย่อย ({subject.topics.length} บท)
            </p>
            <ul className="space-y-1">
              {subject.topics.map((t) => {
                const active = t.id === topic.id;
                const tRead = profile.readTopicIds.includes(t.id);
                const tStat = getTopicStats(t.id);
                const tDraft = findMatchingQuizDraft(profile, subject.id, t.id, 'practice');
                const tDraftAnswered = tDraft ? Object.keys(tDraft.answers).length : 0;
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      onClick={() => onSelectTopic(t.id)}
                      className={`flex w-full items-start gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors ${
                        active ? 'bg-slate-100 text-[#16324f]' : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {tRead ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
                      )}
                      <span className="min-w-0 flex-1">
                        <span className={`block text-xs leading-snug ${active ? 'font-bold' : 'font-medium'}`}>
                          {t.title}
                        </span>
                        {tDraft && (
                          <span className="mt-0.5 block text-[11px] font-semibold text-amber-800 tabular-nums">
                            ทำค้าง {tDraftAnswered}/{tDraft.questionIds.length} ข้อ
                          </span>
                        )}
                        <span className="mt-0.5 block text-[11px] text-slate-400 tabular-nums">
                          {tStat ? `แม่นยำ ${tStat.pct}% (${tStat.count} ครั้ง)` : t.sourceTag === 'external' ? 'เนื้อหาเสริมภายนอก' : 'จากไฟล์ประกอบ'}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* Lesson Content */}
        <article className="lesson-reading lg:col-span-8 xl:col-span-9 space-y-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6">
            {/* Topic Title Bar */}
            <div className="border-b border-slate-100 pb-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-medium text-slate-500">
                  {topic.sourceTag === 'external'
                    ? 'บทเรียนละเอียด Zero to Hero จากแหล่งความรู้นอกไฟล์'
                    : topic.sourceTag === 'mixed'
                      ? 'บทเรียนละเอียด Zero to Hero สังเคราะห์จากผังสอบ + เสริมเนื้อหา'
                      : 'บทเรียนละเอียด Zero to Hero จากเอกสารประกอบการเรียนห้อง 603'}
                  {topic.examWeightLabel ? ` · ${topic.examWeightLabel}` : ''}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleReadTopic(topic.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      isRead
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {isRead ? 'อ่านจบแล้ว' : 'ทำเครื่องหมายอ่านจบ'}
                  </button>
                  {topicQuestions.length > 0 && (
                    <>
                      <button
                        type="button"
                        onClick={() => onStartQuiz(subject.id, topic.id)}
                        id={`topic-quiz-${topic.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#be185d] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#9d174d] whitespace-nowrap shrink-0 transition-colors"
                      >
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        {activeTopicDraft
                          ? `ทำต่อ (${activeTopicDraftAnswered}/${activeTopicDraft.questionIds.length} ข้อ)`
                          : `ฝึกหัวข้อนี้ (${topicQuestions.length} ข้อ)`}
                      </button>
                      {activeTopicDraft && (
                        <button
                          type="button"
                          onClick={() => onStartQuiz(subject.id, topic.id, true)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 transition-colors"
                          title="ล้างคำตอบที่ค้างไว้ของหัวข้อนี้แล้วเริ่มใหม่"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          เริ่มใหม่
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
              <h2 className="mt-2.5 text-xl font-bold text-slate-900 sm:text-2xl">{topic.title}</h2>
              <p className="mt-1 text-sm text-slate-500">{topic.subtitle}</p>
            </div>

            {/* Zero to Hero Intro */}
            <div className="rounded-xl border border-slate-200 border-l-4 border-l-[#16324f] bg-slate-50 p-4">
              <p className="text-xs font-bold text-[#16324f] flex items-center gap-1.5">
                <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                ปูพื้นฐานแบบ Zero to Hero
              </p>
              <p className="lesson-copy mt-1.5 text-[15px] leading-[1.85] text-slate-700">{topic.zeroToHeroIntro}</p>
            </div>

            <nav aria-label={`สารบัญย่อย ${topic.title}`} className="rounded-xl border border-slate-200 bg-white px-3 py-3">
              <p className="mb-2 text-xs font-bold text-slate-700">ข้ามไปยังหัวข้อ</p>
              <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
                {topic.sections.map((section, index) => (
                  <a
                    key={`${section.heading}-${index}`}
                    href={`#lesson-section-${topic.id}-${index}`}
                    className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#16324f] hover:text-[#16324f]"
                  >
                    {section.heading}
                  </a>
                ))}
                {topic.workedExamples && topic.workedExamples.length > 0 && (
                  <a href={`#topic-examples-${topic.id}`} className="shrink-0 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900">
                    ตัวอย่างทำโจทย์
                  </a>
                )}
                {topicQuestions.length > 0 && (
                  <a href={`#topic-quiz-${topic.id}`} className="shrink-0 rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-900">
                    ไปฝึก {topicQuestions.length} ข้อ
                  </a>
                )}
              </div>
            </nav>

            {/* Sections */}
            <div className="divide-y divide-slate-100">
              {topic.sections.map((sec, sIdx) => (
                <section id={`lesson-section-${topic.id}-${sIdx}`} key={sIdx} className={`scroll-mt-28 space-y-3.5 ${sIdx === 0 ? 'pb-6' : 'py-6'} ${sIdx === topic.sections.length - 1 ? 'pb-0' : ''}`}>
                  <h3 className="text-base sm:text-[17px] font-bold text-slate-900 leading-snug">{sec.heading}</h3>
                  {(sec.body ?? []).map((para, pIdx) => (
                    <p key={pIdx} className="lesson-copy max-w-[75ch] text-[15px] leading-[1.85] text-slate-700 whitespace-pre-line">
                      {para}
                    </p>
                  ))}

                  {sec.bullets && (
                    <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx}>{b}</li>
                      ))}
                    </ul>
                  )}

                  {sec.formula && (() => {
                    const vars = sec.formulaVars ?? getFormulaLegend(topic.id, sIdx, sec.formula);
                    return (
                      <div className="rounded-xl border border-sky-200 border-l-4 border-l-sky-600 bg-sky-50/70 px-4 py-3.5 space-y-2.5">
                        <p className="text-[10px] font-bold uppercase tracking-wide text-sky-800">สูตร / ความสัมพันธ์</p>
                        <p className="math-formula text-sm sm:text-[15px] font-semibold text-[#16324f] break-words">
                          {sec.formula}
                        </p>
                        {sec.formulaNote && (
                          <p className="text-sm leading-relaxed text-slate-700">{sec.formulaNote}</p>
                        )}
                        {vars && vars.length > 0 && (
                          <div className="border-t border-slate-200/80 pt-2.5">
                            <p className="mb-1.5 text-[11px] font-bold text-sky-900">ความหมายตัวแปร</p>
                            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                              {vars.map((v, vIdx) => (
                                <div key={vIdx} className="flex items-start gap-2 text-sm leading-relaxed">
                                  <span className="math-formula shrink-0 rounded border border-sky-200 bg-white px-1.5 py-0.5 font-mono text-[11px] font-semibold text-sky-900">
                                    {v.symbol}
                                  </span>
                                  <span className="text-slate-700 pt-0.5">
                                    {v.meaning}
                                    {v.unit ? <span className="ml-1 text-slate-400">({v.unit})</span> : null}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {sec.table && (
                    <div className="overflow-x-auto rounded-xl border border-slate-200">
                      {sec.table.title && (
                        <div className="border-b border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-slate-700">
                          {sec.table.title}
                        </div>
                      )}
                      <table className="w-full text-left text-xs sm:text-sm border-collapse">
                        <thead>
                          <tr className="border-b border-slate-200 bg-slate-50/70">
                            {sec.table.headers.map((h, hIdx) => (
                              <th key={hIdx} className="px-3.5 py-2.5 font-semibold text-slate-700 whitespace-nowrap">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="hover:bg-slate-50/50">
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className="px-3.5 py-2.5 text-slate-700 align-top tabular-nums">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.image && (
                    <figure className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
                      <img
                        src={sec.image.src}
                        alt={sec.image.alt}
                        loading="lazy"
                        className="w-full max-h-[380px] object-contain mx-auto bg-white"
                      />
                      {sec.image.caption && (
                        <figcaption className="border-t border-slate-200/80 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600">
                          {sec.image.caption}
                        </figcaption>
                      )}
                    </figure>
                  )}

                  {sec.images && sec.images.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {sec.images.map((img, iIdx) => (
                        <figure key={iIdx} className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50 flex flex-col">
                          <div className="flex-1 flex items-center justify-center bg-white p-2">
                            <img
                              src={img.src}
                              alt={img.alt}
                              loading="lazy"
                              className="w-full h-48 sm:h-52 object-contain"
                            />
                          </div>
                          {img.caption && (
                            <figcaption className="border-t border-slate-200/80 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700 bg-slate-50">
                              {img.caption}
                            </figcaption>
                          )}
                        </figure>
                      ))}
                    </div>
                  )}

                  {sec.origin && (
                    <div className="rounded-xl border border-indigo-200 border-l-4 border-l-indigo-600 bg-indigo-50/45 p-4 space-y-2.5">
                      <p className="text-xs sm:text-sm font-bold text-indigo-950 flex items-center gap-1.5">
                        <Compass className="h-4 w-4 shrink-0 text-indigo-700" aria-hidden="true" />
                        {sec.origin.title ?? 'ที่มาของสูตร — ทำไมถึงหน้าตาแบบนี้?'}
                      </p>
                      <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm leading-relaxed text-slate-800">
                        {sec.origin.steps.map((step, stIdx) => (
                          <li key={stIdx}>{step}</li>
                        ))}
                      </ol>
                      {sec.origin.insight && (
                        <p className="rounded-lg bg-white/80 border border-indigo-100 px-3 py-2 text-xs sm:text-[13px] font-medium text-indigo-950 leading-relaxed">
                          เข้าใจแก่นแท้: {sec.origin.insight}
                        </p>
                      )}
                    </div>
                  )}

                  {sec.callout && (
                    <div
                      className={`rounded-xl border p-4 text-xs sm:text-sm leading-relaxed ${
                        sec.callout.kind === 'warning'
                          ? 'border-rose-200 border-l-4 border-l-rose-600 bg-rose-50/60 text-rose-950'
                          : sec.callout.kind === 'exam'
                            ? 'border-rose-200 border-l-4 border-l-rose-600 bg-rose-50/60 text-rose-950'
                            : sec.callout.kind === 'origin'
                              ? 'border-indigo-200 border-l-4 border-l-indigo-600 bg-indigo-50/55 text-indigo-950'
                              : sec.callout.kind === 'fun'
                                ? 'border-emerald-200 border-l-4 border-l-emerald-600 bg-emerald-50/55 text-emerald-950'
                                : 'border-amber-200 border-l-4 border-l-amber-500 bg-amber-50/60 text-amber-950'
                      }`}
                    >
                      <p className="font-bold flex items-center gap-1.5">
                        {sec.callout.kind === 'origin' ? (
                          <Compass className="h-4 w-4 shrink-0 text-indigo-700" aria-hidden="true" />
                        ) : sec.callout.kind === 'fun' ? (
                          <Smile className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                        ) : (
                          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        )}
                        {sec.callout.title}
                      </p>
                      <p className="mt-1.5 whitespace-pre-line">{sec.callout.content}</p>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Educational SVG Diagrams */}
            <TopicDiagrams topicId={topic.id} />

            {/* Shortcuts / Formula Cheat-Sheet */}
            {topic.shortcuts && topic.shortcuts.length > 0 && (
              <section className="space-y-3 border-t border-slate-100 pt-6">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Zap className="h-4 w-4 text-[#16324f]" aria-hidden="true" />
                  สูตรลัด & คีย์ลัดทำข้อสอบไว
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {topic.shortcuts.map((sc, idx) => (
                    <div key={idx} className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                      <p className="text-xs font-bold text-[#16324f]">{sc.title}</p>
                      <p className="math-formula mt-1.5 text-sm font-semibold text-slate-900 break-words">
                        {sc.formula}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{sc.note}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Memory Tricks */}
            {topic.memoryTricks.length > 0 && (
              <section className="space-y-3 border-t border-slate-100 pt-6">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-amber-600" aria-hidden="true" />
                  ทริคจำเข้าห้องสอบ
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {topic.memoryTricks.map((tr, idx) => (
                    <div key={idx} className="rounded-xl border border-amber-200 border-l-4 border-l-amber-500 bg-amber-50/60 p-4">
                      <p className="text-xs font-bold text-amber-900">{tr.title}</p>
                      <p className="mt-1 text-sm font-semibold text-slate-900">{tr.phrase}</p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">{tr.explanation}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Worked Examples */}
            {topic.workedExamples && topic.workedExamples.length > 0 && (() => {
              const examples = topic.workedExamples;
              const allHidden = examples.every((_, idx) => Boolean(hiddenExamples[`${topic.id}-${idx}`]));
              const toggleAll = () => {
                setHiddenExamples((prev) => {
                  const next = { ...prev };
                  const target = !allHidden;
                  examples.forEach((_, idx) => {
                    next[`${topic.id}-${idx}`] = target;
                  });
                  return next;
                });
              };
              const toggleOne = (key: string) => {
                setHiddenExamples((prev) => ({ ...prev, [key]: !prev[key] }));
              };
              return (
                <section id={`topic-examples-${topic.id}`} className="scroll-mt-28 space-y-3 border-t border-slate-100 pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900 tabular-nums">
                      ตัวอย่างโจทย์ครบทุกแนวพร้อมวิธีทำทีละขั้น ({examples.length} ตัวอย่าง)
                    </h3>
                    <button
                      type="button"
                      onClick={toggleAll}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 transition-colors"
                    >
                      {allHidden ? (
                        <>
                          <Eye className="h-3.5 w-3.5 text-[#16324f]" aria-hidden="true" />
                          เปิดเฉลยทั้งหมด
                        </>
                      ) : (
                        <>
                          <EyeOff className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                          ซ่อนวิธีทำไว้ลองคิดเอง
                        </>
                      )}
                    </button>
                  </div>
                  <div className="space-y-3">
                    {examples.map((ex, idx) => {
                      const exKey = `${topic.id}-${idx}`;
                      const isHidden = Boolean(hiddenExamples[exKey]);
                      return (
                        <div key={exKey} className="rounded-xl border border-emerald-200 border-l-4 border-l-emerald-600 bg-emerald-50/40 p-4 space-y-2.5">
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                            <p className="text-sm font-semibold leading-relaxed text-slate-900">
                              <span className="text-[#16324f] tabular-nums">ตัวอย่างที่ {idx + 1}:</span> {ex.problem}
                            </p>
                            <button
                              type="button"
                              onClick={() => toggleOne(exKey)}
                              className="inline-flex w-fit items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-600 hover:bg-slate-100 hover:text-slate-900 whitespace-nowrap shrink-0 transition-colors"
                            >
                              {isHidden ? (
                                <>
                                  <Eye className="h-3 w-3 text-[#16324f]" aria-hidden="true" />
                                  ดูวิธีทำ
                                </>
                              ) : (
                                <>
                                  <EyeOff className="h-3 w-3 text-slate-400" aria-hidden="true" />
                                  ซ่อนวิธีทำ
                                </>
                              )}
                            </button>
                          </div>
                          {isHidden ? (
                            <p className="rounded-lg border border-dashed border-slate-300 bg-white/70 px-3 py-2 text-xs text-slate-500">
                              ลองคิดคำตอบด้วยตัวเองก่อน แล้วกด “ดูวิธีทำ” เพื่อตรวจแนวคิดทีละขั้น
                            </p>
                          ) : (
                            <div className="space-y-2">
                              <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm leading-relaxed text-slate-700 tabular-nums">
                                {ex.steps.map((st, sIdx) => (
                                  <li key={sIdx}>{st}</li>
                                ))}
                              </ol>
                              <p className="text-xs sm:text-sm font-bold text-emerald-800 pt-1">คำตอบ: {ex.answer}</p>
                              {ex.trapWarning && (
                                <p className="text-xs leading-relaxed text-[#be185d]">ข้อควรระวัง: {ex.trapWarning}</p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })()}

            {/* Personal Note Accordion */}
            <section className="border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={() => setNoteOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900"
              >
                <StickyNote className="h-4 w-4 text-[#16324f]" aria-hidden="true" />
                {noteOpen ? 'ซ่อนโน้ตส่วนตัวของหัวข้อนี้' : 'จดโน้ตส่วนตัว / สูตรที่ยังพลาดในหัวข้อนี้'}
              </button>
              {noteOpen && (
                <textarea
                  value={profile.notes[topic.id] ?? ''}
                  onChange={(e) => onUpdateNote(topic.id, e.target.value)}
                  rows={3}
                  placeholder="พิมพ์โน้ตช่วยจำสำหรับตัวเอง (บันทึกอัตโนมัติในโปรไฟล์นี้)..."
                  className="mt-2.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#16324f] focus:outline-none focus:ring-1 focus:ring-[#16324f]"
                />
              )}
            </section>
          </div>
        </article>
      </div>
    </div>
  );
}
