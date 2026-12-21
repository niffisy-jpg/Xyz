import { useRef, useState } from 'react';
import {
  ArrowRight,
  AlertTriangle,
  Sparkles,
  Calculator,
  Filter,
  TrendingUp,
  Target,
  Download,
  Upload,
  Play,
  Trash2,
  Clock,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import type { StudentProfile, Subject, WeaknessReport } from '../types/study';
import { formatSavedTime, getSortedQuizDrafts, findMatchingQuizDraft } from '../utils/storage';

interface DashboardViewProps {
  profile: StudentProfile;
  subjects: Subject[];
  report: WeaknessReport;
  onOpenSubject: (subjectId: string, topicId?: string) => void;
  onStartQuiz: (subjectId: string, topicId?: string, restart?: boolean) => void;
  onOpenExam: () => void;
  onOpenTools: (tab?: 'stats' | 'physics' | 'flashcards') => void;
  onOpenAnalytics: () => void;
  onOpenExcluded: () => void;
  onLoadDemo: () => void;
  onResumeDraft?: (draftId?: string) => void;
  onDiscardDraft?: (draftId?: string) => void;
  onExportJson?: () => void;
  onImportJson?: (raw: string) => boolean;
  lastSavedAt?: number;
}

export function DashboardView({
  profile,
  subjects,
  report,
  onOpenSubject,
  onStartQuiz,
  onOpenExam,
  onOpenTools,
  onOpenAnalytics,
  onOpenExcluded,
  onLoadDemo,
  onResumeDraft,
  onDiscardDraft,
  onExportJson,
  onImportJson,
  lastSavedAt,
}: DashboardViewProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [backupFeedback, setBackupFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [showAllDrafts, setShowAllDrafts] = useState(false);

  const prioritySubjects = subjects.filter((s) => s.priority === 1);
  const otherExamSubjects = subjects.filter((s) => s.priority !== 1);

  const hasActivity = report.overallAttempts > 0;
  const maxSubjectBar = Math.max(100, ...report.subjectStats.map((s) => s.accuracy));
  const savedDrafts = getSortedQuizDrafts(profile);
  const draft = savedDrafts[0] ?? null;
  const otherDrafts = savedDrafts.slice(1);
  const draftAnsweredCount = draft ? Object.keys(draft.answers).length : 0;
  const savedTimeText = formatSavedTime(lastSavedAt ?? profile.lastSavedAt);

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onImportJson) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportJson(String(reader.result ?? ''));
      setBackupFeedback(
        ok
          ? { kind: 'ok', text: 'โหลดไฟล์เซฟสำเร็จแล้ว (รวมสถิติและโจทย์ที่ค้างอยู่)' }
          : { kind: 'err', text: 'ไฟล์เซฟไม่ถูกต้อง กรุณาเลือกไฟล์ .json ที่บันทึกจากระบบนี้' },
      );
      window.setTimeout(() => setBackupFeedback(null), 4000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const formatTimerShort = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-8">
      {/* Resume Saved Quiz Draft Banner */}
      {draft && onResumeDraft && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50/70 overflow-hidden">
          <div className="px-5 py-4 sm:px-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 space-y-1">
              <p className="text-xs font-bold text-amber-900 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ทำแบบทดสอบที่ค้างอยู่ต่อ · บันทึกอัตโนมัติ{formatSavedTime(draft.updatedAt) ? ` ${formatSavedTime(draft.updatedAt)}` : ''}
                </span>
                {savedDrafts.length > 1 && (
                  <span className="font-semibold text-amber-800 tabular-nums">
                    (บันทึกไว้ทั้งหมด {savedDrafts.length} ชุด)
                  </span>
                )}
              </p>
              <p className="text-sm font-bold text-slate-900 truncate">{draft.title}</p>
              <p className="text-xs text-slate-600 tabular-nums">
                {draft.mode === 'exam' ? 'โหมดสอบจำลองจับเวลา' : draft.mode === 'retry' ? 'โหมดแก้ข้อที่ผิด' : 'โหมดฝึกทีละข้อ'} · ตอบไปแล้ว {draftAnsweredCount} / {draft.questionIds.length} ข้อ
                {draft.mode === 'exam' ? ` · เหลือเวลา ${formatTimerShort(draft.timeLeftSec)}` : ''}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onResumeDraft(draft.id)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#16324f] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0e2238] whitespace-nowrap shrink-0"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ทำต่อ
              </button>
              {onDiscardDraft && (
                <button
                  type="button"
                  onClick={() => onDiscardDraft(draft.id)}
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 whitespace-nowrap shrink-0"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ลบทิ้ง
                </button>
              )}
              {otherDrafts.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAllDrafts((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-100/70 px-3 py-2 text-xs font-semibold text-amber-950 hover:bg-amber-100 whitespace-nowrap shrink-0 tabular-nums"
                  aria-expanded={showAllDrafts}
                >
                  {showAllDrafts ? (
                    <>
                      ซ่อนรายการอื่น
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      ดูอีก {otherDrafts.length} ชุดที่ค้างไว้
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {showAllDrafts && otherDrafts.length > 0 && (
            <div className="border-t border-amber-200/80 bg-white/60 divide-y divide-amber-200/60">
              {otherDrafts.map((item) => {
                const answered = Object.keys(item.answers).length;
                const savedAt = formatSavedTime(item.updatedAt);
                return (
                  <div
                    key={item.id}
                    className="flex flex-col gap-2 px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                  >
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 truncate">{item.title}</p>
                      <p className="text-[11px] text-slate-600 tabular-nums">
                        {item.mode === 'exam' ? 'โหมดสอบจำลอง' : item.mode === 'retry' ? 'โหมดแก้ข้อที่ผิด' : 'ฝึกแยกหัวข้อ'} · ตอบไปแล้ว {answered}/{item.questionIds.length} ข้อ
                        {savedAt ? ` · บันทึก ${savedAt}` : ''}
                        {item.mode === 'exam' ? ` · เหลือ ${formatTimerShort(item.timeLeftSec)}` : ''}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onResumeDraft(item.id)}
                        className="inline-flex items-center gap-1 rounded-md bg-[#16324f] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0e2238] whitespace-nowrap shrink-0"
                      >
                        <Play className="h-3 w-3" aria-hidden="true" />
                        ทำต่อ
                      </button>
                      {onDiscardDraft && (
                        <button
                          type="button"
                          onClick={() => onDiscardDraft(item.id)}
                          aria-label={`ลบชุด ${item.title}`}
                          className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 whitespace-nowrap shrink-0"
                        >
                          <Trash2 className="h-3 w-3" aria-hidden="true" />
                          ลบ
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Hero Banner */}
      <section className="rounded-2xl border border-slate-200 bg-white px-6 py-7 sm:px-8 sm:py-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#be185d]">
              ภาคเรียนที่ 2 / 2569 · เฉพาะรายวิชาห้อง 603 เท่านั้น
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl leading-snug">
              พร้อมสอบกลางภาค ม.6/603
              <br className="hidden sm:block" /> จากไม่รู้เรื่องสู่ทำข้อสอบได้จริง
            </h1>
            <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600">
              รวมครบทั้ง 11 วิชาที่สอบข้อเขียน (ตัดศิลปะและวิชาห้องอื่นออกแล้ว) เนื้อหาละเอียดแบบ Zero to Hero ไม่สรุปย่อ พร้อมสูตรลัดทุกหัวข้อ และคลังข้อสอบเฉลยละเอียด{' '}
              <span className="font-semibold text-slate-800">{report.totalQuestionsInBank} ข้อ</span>{' '}
              รองรับสอบจำลองวิชาละ 30–40+ ข้อ
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onOpenSubject('math-stats', 'math-mean')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#16324f] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0e2238] whitespace-nowrap shrink-0 transition-colors"
            >
              เริ่มติวคณิตสถิติ
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenExam}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 whitespace-nowrap shrink-0 transition-colors"
            >
              สอบจำลองจับเวลา
            </button>
          </div>
        </div>

        {/* Clean 4-column unboxed stat strip */}
        <div className="mt-7 grid grid-cols-2 gap-6 border-t border-slate-100 pt-6 sm:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500">ข้อสอบที่ฝึกไปแล้ว</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums font-display">
              {report.overallAttempts}
              <span className="ml-1 text-sm font-medium text-slate-500">ครั้ง</span>
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">ความแม่นยำรวม</p>
            <p className="mt-1 text-2xl font-bold tabular-nums font-display text-[#16324f]">
              {hasActivity ? `${report.overallAccuracy}%` : '—'}
              {hasActivity && (
                <span className="ml-1.5 text-xs font-medium text-slate-500">
                  / เป้า {profile.targetScorePct}%
                </span>
              )}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">บทเรียนที่อ่านแล้ว</p>
            <p className="mt-1 text-2xl font-bold text-slate-900 tabular-nums font-display">
              {report.totalTopicsRead}
              <span className="ml-1 text-sm font-medium text-slate-500">/ {report.totalTopics} บท</span>
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">ข้อที่ต้องกลับไปแก้</p>
            <p className={`mt-1 text-2xl font-bold tabular-nums font-display ${report.wrongQuestionIds.length > 0 ? 'text-[#be185d]' : 'text-slate-900'}`}>
              {report.wrongQuestionIds.length}
              <span className="ml-1 text-sm font-medium text-slate-500">ข้อ</span>
            </p>
          </div>
        </div>

        {/* Auto-save & File Backup Strip */}
        {(onExportJson || onImportJson) && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <div className="space-y-0.5">
              <p className="text-xs text-slate-500 tabular-nums">
                บันทึกอัตโนมัติบนเครื่องนี้{savedTimeText ? ` (ล่าสุด ${savedTimeText})` : ''} · เซฟเป็นไฟล์เก็บไว้ย้ายเครื่องได้
              </p>
              {backupFeedback && (
                <p
                  role="status"
                  className={`text-xs font-semibold ${backupFeedback.kind === 'ok' ? 'text-emerald-700' : 'text-rose-700'}`}
                >
                  {backupFeedback.text}
                </p>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {onExportJson && (
                <button
                  type="button"
                  onClick={() => {
                    onExportJson();
                    setBackupFeedback({ kind: 'ok', text: 'ดาวน์โหลดไฟล์เซฟ (.json) เรียบร้อยแล้ว' });
                    window.setTimeout(() => setBackupFeedback(null), 3500);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap shrink-0"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  เซฟเป็นไฟล์ (.json)
                </button>
              )}
              {onImportJson && (
                <>
                  <button
                    type="button"
                    onClick={() => fileRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    โหลดไฟล์เซฟ
                  </button>
                  <input
                    ref={fileRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportFile}
                    className="hidden"
                  />
                </>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Diagnostic Spotlight & Quick Tools */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Progress / Subject Accuracy Bar Chart */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-[#16324f]" aria-hidden="true" />
                ความแม่นยำรายวิชา (ห้อง 603)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                อัปเดตทันทีตามผลทำโจทย์ของ <span className="font-semibold text-slate-700">{profile.name}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenAnalytics}
              className="text-xs font-semibold text-[#16324f] hover:underline whitespace-nowrap shrink-0"
            >
              ดูวิเคราะห์ละเอียด →
            </button>
          </div>

          {!hasActivity ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <Target className="h-8 w-8 text-slate-300" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-slate-800">ยังไม่มีสถิติการทำข้อสอบของโปรไฟล์นี้</p>
              <p className="mt-1 max-w-sm text-xs text-slate-500">
                ลองทำแบบฝึกหัดสักชุด หรือโหลดข้อมูลตัวอย่างเพื่อดูตัวอย่างกราฟพัฒนาการและแผนวิเคราะห์จุดอ่อนจุดแข็ง
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onStartQuiz('math-stats')}
                  className="rounded-lg bg-[#16324f] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0e2238] whitespace-nowrap shrink-0"
                >
                  ฝึกโจทย์คณิตสถิติเลย
                </button>
                <button
                  type="button"
                  onClick={onLoadDemo}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  โหลดข้อมูลตัวอย่างดูกราฟ
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-4 space-y-2.5">
              {report.subjectStats.map((stat) => {
                const widthPct = stat.attempts > 0 ? Math.max(4, Math.round((stat.accuracy / maxSubjectBar) * 100)) : 0;
                const barColor =
                  stat.attempts === 0
                    ? 'bg-slate-200'
                    : stat.accuracy < 60
                      ? 'bg-[#be185d]'
                      : stat.accuracy < 80
                        ? 'bg-amber-600'
                        : 'bg-emerald-700';
                return (
                  <button
                    key={stat.subjectId}
                    type="button"
                    onClick={() => onOpenSubject(stat.subjectId)}
                    className="group flex w-full items-center gap-3 rounded-lg px-1.5 py-1 text-left hover:bg-slate-50 transition-colors"
                  >
                    <span className="w-28 sm:w-36 truncate text-xs font-medium text-slate-700 group-hover:text-slate-900">
                      {stat.shortName}
                    </span>
                    <div className="flex-1 h-2.5 rounded-full bg-slate-100 overflow-hidden">
                      <div className={`h-full rounded-full transition-all duration-500 ${barColor}`} style={{ width: `${widthPct}%` }} />
                    </div>
                    <span className="w-12 text-right text-xs font-semibold tabular-nums text-slate-800">
                      {stat.attempts > 0 ? `${stat.accuracy}%` : '—'}
                    </span>
                    <span className="hidden sm:inline w-16 text-right text-[11px] tabular-nums text-slate-400">
                      {stat.attempts} ข้อ
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Recommended Next Actions */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 flex-1">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 pb-3 border-b border-slate-100">
              <AlertTriangle className="h-4 w-4 text-[#be185d]" aria-hidden="true" />
              หัวข้อแนะนำให้ทบทวนก่อนสอบ
            </h2>
            <ul className="mt-4 divide-y divide-slate-100">
              {report.recommendations.map((rec) => (
                <li key={`${rec.subjectId}-${rec.topicId}`} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 leading-snug">{rec.title}</p>
                      <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">{rec.reason}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        rec.actionType === 'quiz'
                          ? onStartQuiz(rec.subjectId, rec.topicId)
                          : onOpenSubject(rec.subjectId, rec.topicId)
                      }
                      className="rounded-md border border-slate-200 px-2.5 py-1 text-xs font-semibold text-[#16324f] hover:bg-slate-50 whitespace-nowrap shrink-0"
                    >
                      {rec.actionType === 'quiz' ? 'ฝึกโจทย์' : 'อ่านสรุป'}
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onOpenTools('stats')}
              className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-[#16324f] transition-colors"
            >
              <Calculator className="h-5 w-5 text-[#16324f]" aria-hidden="true" />
              <span className="mt-2 text-sm font-bold text-slate-900">แล็บสถิติ</span>
              <span className="mt-0.5 text-xs text-slate-500">คิด x̄, Q, s, Z + Box plot</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenTools('flashcards')}
              className="flex flex-col items-start rounded-xl border border-slate-200 bg-white p-4 text-left hover:border-[#be185d] transition-colors"
            >
              <Sparkles className="h-5 w-5 text-[#be185d]" aria-hidden="true" />
              <span className="mt-2 text-sm font-bold text-slate-900">แฟลชการ์ดจำไว</span>
              <span className="mt-0.5 text-xs text-slate-500">ศัพท์ U7–9 • ราชาศัพท์</span>
            </button>
          </div>
        </div>
      </section>

      {/* Priority Core Subjects (Math, Aim High, Physics, Chem, Bio) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900">วิชาหลักที่ออกสอบเข้มข้น (Priority 1)</h2>
            <p className="text-xs text-slate-500">คณิตสถิติ, อังกฤษ Aim High 6 (U7–9), ฟิสิกส์อะตอม, เคมีไฟฟ้า และชีววิทยา</p>
          </div>
          <button
            type="button"
            onClick={onOpenExcluded}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 sm:hidden"
          >
            <Filter className="h-3.5 w-3.5" aria-hidden="true" />
            ดู 10 วิชาที่ตัดออก
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {prioritySubjects.map((subj) => {
            const stat = report.subjectStats.find((s) => s.subjectId === subj.id);
            const subjDraft = findMatchingQuizDraft(profile, subj.id, undefined, 'practice');
            const topicDraftCount = savedDrafts.filter((d) => d.subjectId === subj.id && d.topicId).length;
            return (
              <SubjectCard
                key={subj.id}
                subject={subj}
                readTopics={stat?.readTopics ?? 0}
                accuracy={stat?.attempts ? stat.accuracy : null}
                attempts={stat?.attempts ?? 0}
                subjectDraft={subjDraft}
                topicDraftCount={topicDraftCount}
                onOpen={() => onOpenSubject(subj.id)}
                onQuiz={() => onStartQuiz(subj.id)}
              />
            );
          })}
        </div>
      </section>

      {/* Remaining Exam Subjects */}
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">วิชาที่เหลือทั้งหมดของห้อง 603</h2>
          <p className="text-xs text-slate-500">วิทยาการคำนวณ, อังกฤษเพิ่มเติม 2 วิชา, ภาษาไทย, ประวัติศาสตร์ และสังคมศึกษา (ศาสนา)</p>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {otherExamSubjects.map((subj) => {
            const stat = report.subjectStats.find((s) => s.subjectId === subj.id);
            const subjDraft = findMatchingQuizDraft(profile, subj.id, undefined, 'practice');
            const topicDraftCount = savedDrafts.filter((d) => d.subjectId === subj.id && d.topicId).length;
            return (
              <SubjectCard
                key={subj.id}
                subject={subj}
                readTopics={stat?.readTopics ?? 0}
                accuracy={stat?.attempts ? stat.accuracy : null}
                attempts={stat?.attempts ?? 0}
                subjectDraft={subjDraft}
                topicDraftCount={topicDraftCount}
                onOpen={() => onOpenSubject(subj.id)}
                onQuiz={() => onStartQuiz(subj.id)}
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}

function SubjectCard({
  subject,
  readTopics,
  accuracy,
  attempts,
  subjectDraft,
  topicDraftCount,
  onOpen,
  onQuiz,
}: {
  subject: Subject;
  readTopics: number;
  accuracy: number | null;
  attempts: number;
  subjectDraft: ReturnType<typeof findMatchingQuizDraft>;
  topicDraftCount: number;
  onOpen: () => void;
  onQuiz: () => void;
}) {
  const subjDraftCount = subjectDraft ? Object.keys(subjectDraft.answers).length : 0;
  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 hover:border-slate-300 transition-colors">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-mono font-semibold" style={{ color: subject.accentColor }}>
            {subject.code}
          </span>
          <span className="text-[11px] font-medium text-slate-500 tabular-nums">
            {subject.blueprint.totalScore} คะแนน · {subject.questions.length} ข้อ
          </span>
        </div>
        <h3 className="mt-1.5 text-base font-bold text-slate-900 leading-snug">{subject.name}</h3>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 line-clamp-2">{subject.summary}</p>
        {subject.hasExternalSupplement && (
          <p className="mt-2 text-[11px] font-medium text-amber-800">
            เสริมเนื้อหา Zero to Hero ครบ (ไม่มี PDF ต้นฉบับ)
          </p>
        )}
        {(subjectDraft || topicDraftCount > 0) && (
          <p className="mt-2 text-[11px] font-semibold text-amber-800 tabular-nums">
            {subjectDraft && topicDraftCount > 0
              ? `ค้างรวม ${subjDraftCount}/${subjectDraft.questionIds.length} ข้อ · ค้างแยกบท ${topicDraftCount} หัวข้อ`
              : subjectDraft
                ? `ทำค้างรวม ${subjDraftCount}/${subjectDraft.questionIds.length} ข้อ`
                : `มีโจทย์แยกหัวข้อทำค้าง ${topicDraftCount} หัวข้อ`}
          </p>
        )}
      </div>

      <div className="mt-5 space-y-3 border-t border-slate-100 pt-3.5">
        <div className="flex items-center justify-between text-[11px] text-slate-500 tabular-nums">
          <span>
            บทเรียน {readTopics}/{subject.topics.length}
          </span>
          <span className={accuracy === null ? '' : accuracy < 60 ? 'font-semibold text-[#be185d]' : accuracy < 80 ? 'font-semibold text-amber-700' : 'font-semibold text-emerald-700'}>
            {accuracy === null ? 'ยังไม่เริ่มทำโจทย์' : `แม่นยำ ${accuracy}% (${attempts} ข้อ)`}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpen}
            className="flex-1 rounded-lg bg-[#16324f] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0e2238] whitespace-nowrap shrink-0 transition-colors"
          >
            อ่านบทเรียน + ทริคจำ
          </button>
          <button
            type="button"
            onClick={onQuiz}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0 transition-colors"
          >
            {subjectDraft ? 'ทำต่อ' : 'ฝึกโจทย์'}
          </button>
        </div>
      </div>
    </article>
  );
}
