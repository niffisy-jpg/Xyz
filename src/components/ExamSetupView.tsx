import { useState } from 'react';
import { ClipboardCheck, AlertTriangle, Shuffle, Play } from 'lucide-react';
import type { Subject, WeaknessReport } from '../types/study';

interface ExamSetupViewProps {
  subjects: Subject[];
  report: WeaknessReport;
  onStartExam: (config: {
    title: string;
    subjectId: string | 'mixed';
    mode: 'exam' | 'practice' | 'retry';
    questionIds?: string[];
    questionCount?: number;
    durationMinutes: number;
    shuffle: boolean;
  }) => void;
}

export function ExamSetupView({ subjects, report, onStartExam }: ExamSetupViewProps) {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('math-stats');
  const [mode, setMode] = useState<'exam' | 'practice'>('exam');
  const [shuffle, setShuffle] = useState(true);
  const [selectedCount, setSelectedCount] = useState<number | 'all'>(40);

  const chosenSubject = subjects.find((s) => s.id === selectedSubjectId) ?? subjects[0];
  const mathSubject = subjects.find((s) => s.id === 'math-stats');
  const actualCount =
    selectedCount === 'all'
      ? chosenSubject.questions.length
      : Math.min(selectedCount, chosenSubject.questions.length);

  const countOptions: { id: number | 'all'; label: string }[] = [
    { id: 30, label: '30 ข้อ' },
    { id: 35, label: '35 ข้อ' },
    { id: 40, label: '40 ข้อ' },
    { id: 'all', label: `ทั้งหมด (${chosenSubject.questions.length})` },
  ];

  const estimatedMinutes = Math.max(
    chosenSubject.blueprint.durationMinutes,
    Math.round(actualCount * 1.25),
  );

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <p className="text-xs font-semibold text-[#be185d]">จำลองห้องสอบกลางภาค ม.6/603</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">สนามสอบจำลองชุดใหญ่ (30–40+ ข้อต่อวิชา)</h1>
        <p className="mt-1 text-sm text-slate-600">
          ทุกวิชามีคลังข้อสอบครบทุกประเด็นย่อย เลือกสอบจับเวลาจริง 30 / 35 / 40 ข้อ หรือจัดเต็มครบทั้งคลังของวิชานั้นได้ทันที
        </p>

        {/* Quick smart drills */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold text-[#be185d] flex items-center gap-1.5">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                ซ่อมข้อที่เคยทำผิด
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900 tabular-nums">
                {report.wrongQuestionIds.length} ข้อที่ค้างอยู่
              </p>
              <p className="mt-0.5 text-xs text-slate-500">รวมทุกข้อที่คุณยังตอบผิดล่าสุดจากทุกวิชา</p>
            </div>
            <button
              type="button"
              disabled={report.wrongQuestionIds.length === 0}
              onClick={() =>
                onStartExam({
                  title: 'ซ่อมข้อที่เคยทำผิด (ทุกวิชา)',
                  subjectId: 'mixed',
                  mode: 'retry',
                  questionIds: report.wrongQuestionIds,
                  durationMinutes: Math.max(15, report.wrongQuestionIds.length * 2),
                  shuffle: false,
                })
              }
              className="mt-4 w-full rounded-lg bg-[#be185d] px-3 py-2 text-xs font-semibold text-white hover:bg-[#9d174d] disabled:opacity-40"
            >
              เริ่มซ่อมข้อผิด
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold text-[#16324f] flex items-center gap-1.5">
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                Full Mock รวม 11 วิชา 603
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900">40 ข้อ · 50 นาที</p>
              <p className="mt-0.5 text-xs text-slate-500">สุ่มรวมจากคลัง {report.totalQuestionsInBank} ข้อ ครบทั้ง 11 วิชา</p>
            </div>
            <button
              type="button"
              onClick={() =>
                onStartExam({
                  title: 'Full Mock รวม 11 วิชา ห้อง 603 (40 ข้อ)',
                  subjectId: 'mixed',
                  mode: 'exam',
                  questionCount: 40,
                  durationMinutes: 50,
                  shuffle: true,
                })
              }
              className="mt-4 w-full rounded-lg bg-[#16324f] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0e2238]"
            >
              เริ่มสอบรวม 40 ข้อ
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold text-emerald-800 flex items-center gap-1.5">
                <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
                จัดเต็มคณิตสถิติ (ค33214)
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900 tabular-nums">
                ครบทั้ง {mathSubject?.questions.length ?? 0} ข้อ · 80 นาที
              </p>
              <p className="mt-0.5 text-xs text-slate-500">x̄, Q/D/P, ตารางความถี่, s², s, C.V. และ Z-score</p>
            </div>
            <button
              type="button"
              onClick={() =>
                onStartExam({
                  title: 'สอบจำลองเต็มชุด ค33214 คณิตสถิติ',
                  subjectId: 'math-stats',
                  mode: 'exam',
                  questionCount: mathSubject?.questions.length ?? 40,
                  durationMinutes: 80,
                  shuffle: false,
                })
              }
              className="mt-4 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              ลุยคณิตสถิติ {mathSubject?.questions.length ?? 0} ข้อ
            </button>
          </div>
        </div>
      </section>

      {/* Custom Single Subject Exam Builder */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
        <h2 className="text-base font-bold text-slate-900">เลือกรายวิชาเพื่อสอบจำลอง (30–40+ ข้อทุกวิชา)</h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {subjects.map((s) => {
            const active = s.id === selectedSubjectId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedSubjectId(s.id)}
                className={`rounded-xl border p-4 text-left transition-colors ${
                  active ? 'border-[#16324f] bg-slate-50' : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <p className="text-xs font-mono font-semibold" style={{ color: s.accentColor }}>
                  {s.code}
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900">{s.shortName}</p>
                <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                  คลัง {s.questions.length} ข้อ · {s.topics.length} หัวข้อย่อย
                </p>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-4 border-t border-slate-100 pt-5">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-slate-700">จำนวนข้อสอบจำลอง:</span>
              {countOptions.map((opt) => (
                <button
                  key={String(opt.id)}
                  type="button"
                  onClick={() => setSelectedCount(opt.id)}
                  className={`rounded-md border px-3 py-1.5 font-semibold tabular-nums ${
                    selectedCount === opt.id
                      ? 'border-[#be185d] bg-[#be185d] text-white'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-slate-700">โหมด:</span>
                <button
                  type="button"
                  onClick={() => setMode('exam')}
                  className={`rounded-md border px-3 py-1.5 font-semibold ${
                    mode === 'exam' ? 'border-[#16324f] bg-[#16324f] text-white' : 'border-slate-200 text-slate-600'
                  }`}
                >
                  จับเวลาจริง (เฉลยตอนส่ง)
                </button>
                <button
                  type="button"
                  onClick={() => setMode('practice')}
                  className={`rounded-md border px-3 py-1.5 font-semibold ${
                    mode === 'practice' ? 'border-[#16324f] bg-[#16324f] text-white' : 'border-slate-200 text-slate-600'
                  }`}
                >
                  ฝึกเฉลยทีละข้อ
                </button>
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={shuffle}
                  onChange={(e) => setShuffle(e.target.checked)}
                  className="rounded border-slate-300"
                />
                สลับลำดับข้อ
              </label>
            </div>

            <button
              type="button"
              onClick={() =>
                onStartExam({
                  title: `${mode === 'exam' ? 'สอบจำลอง' : 'ฝึกโจทย์'} ${chosenSubject.code} ${chosenSubject.shortName} (${actualCount} ข้อ)`,
                  subjectId: chosenSubject.id,
                  mode,
                  questionCount: actualCount,
                  durationMinutes: estimatedMinutes,
                  shuffle,
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#16324f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0e2238] whitespace-nowrap shrink-0 tabular-nums"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              เริ่มทำข้อสอบ ({actualCount} ข้อ · {estimatedMinutes} นาที)
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
