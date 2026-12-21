import { useState } from 'react';
import { TrendingUp, AlertTriangle, CheckCircle2, Clock, RotateCcw, Sparkles } from 'lucide-react';
import type { Question, StudentProfile, WeaknessReport } from '../types/study';

interface AnalyticsViewProps {
  profile: StudentProfile;
  report: WeaknessReport;
  allQuestions: Question[];
  onStartRetry: (questionIds: string[], title: string) => void;
  onStartWeaknessDrill: () => void;
  onOpenTopic: (subjectId: string, topicId: string) => void;
  onLoadDemo: () => void;
  onOpenProfiles: () => void;
  getSubjectName: (subjectId: string) => string;
}

export function AnalyticsView({
  profile,
  report,
  allQuestions,
  onStartRetry,
  onStartWeaknessDrill,
  onOpenTopic,
  onLoadDemo,
  onOpenProfiles,
  getSubjectName,
}: AnalyticsViewProps) {
  const [filterMode, setFilterMode] = useState<'all' | 'weak' | 'strong'>('all');

  const hasAttempts = report.overallAttempts > 0;
  const wrongQuestions = allQuestions.filter((q) => report.wrongQuestionIds.includes(q.id));

  const visibleTopics = report.topicStats.filter((t) => {
    if (filterMode === 'weak') return t.status === 'weak' || (t.status === 'developing' && t.accuracy < 75);
    if (filterMode === 'strong') return t.status === 'strong';
    return true;
  });

  // Build SVG line chart path for sessionTrend
  const trendPoints = report.sessionTrend;
  const chartW = 560;
  const chartH = 170;
  const padL = 56;
  const padR = 24;
  const padY = 22;
  const usableW = chartW - padL - padR;
  const usableH = chartH - padY * 2;

  const polyline = trendPoints
    .map((pt, idx) => {
      const x = trendPoints.length === 1 ? padL + usableW / 2 : padL + (idx / (trendPoints.length - 1)) * usableW;
      const y = padY + (1 - pt.accuracy / 100) * usableH;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#16324f]">การวินิจฉัยผลการเรียนรายบุคคล</p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              สถิติและพัฒนาการของ {profile.name}
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              วิเคราะห์จุดอ่อน-จุดแข็งระดับหัวข้อย่อยจากประวัติการตอบจริง แยกเฉพาะโปรไฟล์นี้เท่านั้น
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              onClick={onStartWeaknessDrill}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#be185d] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#9d174d] whitespace-nowrap shrink-0"
              title="สร้างแบบฝึก 20 ข้อจากข้อที่ผิดและหัวข้อที่แม่นยำน้อยที่สุด"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              ซ่อมจุดอ่อน 20 ข้อ
            </button>
            <button
              type="button"
              onClick={onOpenProfiles}
              className="rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              สลับ / เพิ่มนักเรียน
            </button>
            {!hasAttempts && (
              <button
                type="button"
                onClick={onLoadDemo}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#16324f] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0e2238] whitespace-nowrap shrink-0"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                โหลดข้อมูลตัวอย่าง
              </button>
            )}
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-6 grid grid-cols-2 gap-5 border-t border-slate-100 pt-5 sm:grid-cols-4">
          <div>
            <p className="text-xs text-slate-500">ความแม่นยำรวม</p>
            <p className="mt-1 text-2xl font-bold font-display tabular-nums text-slate-900">
              {hasAttempts ? `${report.overallAccuracy}%` : '—'}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">ความครอบคลุมคลังข้อสอบ</p>
            <p className="mt-1 text-2xl font-bold font-display tabular-nums text-slate-900">
              {report.uniqueQuestionsAnswered}
              <span className="ml-1 text-xs font-medium text-slate-500">/ {report.totalQuestionsInBank} ข้อ</span>
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">เวลาเฉลี่ยต่อข้อ</p>
            <p className="mt-1 text-2xl font-bold font-display tabular-nums text-slate-900">
              {hasAttempts ? (
                <>
                  {report.avgTimeSec}
                  <span className="ml-1 text-xs font-medium text-slate-500">วินาที</span>
                </>
              ) : (
                '—'
              )}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">ฝึกต่อเนื่อง</p>
            <p className="mt-1 text-2xl font-bold font-display tabular-nums text-emerald-700">
              {report.streakDays}
              <span className="ml-1 text-xs font-medium text-slate-500">วัน</span>
            </p>
          </div>
        </div>
      </section>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Session Progression Line Chart */}
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[#16324f]" aria-hidden="true" />
            กราฟพัฒนาการคะแนนแต่ละครั้ง
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">แสดงร้อยละความแม่นยำย้อนหลังสูงสุด 12 รอบล่าสุด</p>

          {trendPoints.length === 0 ? (
            <div className="flex h-44 items-center justify-center text-xs text-slate-400">
              ทำแบบฝึกหัดอย่างน้อย 1 รอบเพื่อสร้างกราฟพัฒนาการ
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <svg viewBox={`0 0 ${chartW} ${chartH + 22}`} className="w-full min-w-[360px] h-auto" role="img" aria-label="กราฟพัฒนาการคะแนนแต่ละรอบ">
                {[0, 25, 50, 75, 100].map((v) => {
                  const y = padY + (1 - v / 100) * usableH;
                  return (
                    <g key={v}>
                      <line x1={padL - 8} y1={y} x2={chartW - padR + 8} y2={y} stroke="#e2e8f0" strokeDasharray={v === 80 ? undefined : '3 3'} />
                      <text x={padL - 14} y={y + 4} textAnchor="end" fontSize="10" fill="#64748b">
                        {v}%
                      </text>
                    </g>
                  );
                })}
                {/* Target line */}
                <line
                  x1={padL - 8}
                  y1={padY + (1 - profile.targetScorePct / 100) * usableH}
                  x2={chartW - padR + 8}
                  y2={padY + (1 - profile.targetScorePct / 100) * usableH}
                  stroke="#047857"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                {trendPoints.length > 1 && (
                  <polyline fill="none" stroke="#16324f" strokeWidth="2.5" points={polyline} />
                )}
                {trendPoints.map((pt, idx) => {
                  const x = trendPoints.length === 1 ? padL + usableW / 2 : padL + (idx / (trendPoints.length - 1)) * usableW;
                  const y = padY + (1 - pt.accuracy / 100) * usableH;
                  return (
                    <g key={idx}>
                      <circle cx={x} cy={y} r="4.5" fill={pt.accuracy >= 80 ? '#047857' : pt.accuracy >= 60 ? '#b45309' : '#be185d'} stroke="#fff" strokeWidth="1.5" />
                      <text x={x} y={y - 9} textAnchor="middle" fontSize="10" fontWeight="600" fill="#0f172a">
                        {pt.accuracy}%
                      </text>
                      <text x={x} y={chartH + 10} textAnchor="middle" fontSize="10" fill="#64748b">
                        {pt.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </section>

        {/* 7-Day Activity Bar Chart */}
        <section className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#16324f]" aria-hidden="true" />
            ปริมาณการฝึก 7 วันล่าสุด
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">จำนวนข้อที่ทำในแต่ละวัน</p>

          <div className="mt-6 flex h-40 items-end justify-between gap-2 px-1">
            {report.progressSeries.map((day) => {
              const maxDay = Math.max(5, ...report.progressSeries.map((d) => d.attempts));
              const hPct = day.attempts > 0 ? Math.max(12, Math.round((day.attempts / maxDay) * 100)) : 4;
              return (
                <div key={day.dateKey} className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
                  <span className="text-[11px] font-semibold tabular-nums text-slate-600">
                    {day.attempts > 0 ? day.attempts : ''}
                  </span>
                  <div
                    className={`w-full max-w-[34px] rounded-t-md transition-all duration-500 ${
                      day.attempts > 0 ? 'bg-[#16324f]' : 'bg-slate-100'
                    }`}
                    style={{ height: `${hPct}%` }}
                  />
                  <span className="text-[10px] text-slate-500 whitespace-nowrap">{day.label}</span>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Subtopic Weakness/Strength Matrix */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">ตารางวิเคราะห์จุดอ่อน – จุดแข็งรายหัวข้อย่อย</h2>
            <p className="text-xs text-slate-500">จัดเกณฑ์: อ่อน (&lt;60%) · กำลังพัฒนา (60–79%) · แข็งแรง (≥80%)</p>
          </div>
          <div className="flex items-center gap-1.5 text-xs">
            {(
              [
                ['all', 'ทั้งหมด'],
                ['weak', `จุดอ่อน (${report.weakTopics.length})`],
                ['strong', `จุดแข็ง (${report.strongTopics.length})`],
              ] as const
            ).map(([k, label]) => (
              <button
                key={k}
                type="button"
                onClick={() => setFilterMode(k)}
                className={`rounded-md border px-2.5 py-1 font-semibold whitespace-nowrap ${
                  filterMode === k ? 'border-[#16324f] bg-[#16324f] text-white' : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-4 py-2.5 font-semibold text-slate-700">วิชา</th>
                <th className="px-4 py-2.5 font-semibold text-slate-700">หัวข้อย่อย</th>
                <th className="px-4 py-2.5 font-semibold text-slate-700 text-right">ทำไปแล้ว</th>
                <th className="px-4 py-2.5 font-semibold text-slate-700 text-right">ความแม่นยำ</th>
                <th className="px-4 py-2.5 font-semibold text-slate-700">สถานะ</th>
                <th className="px-4 py-2.5 font-semibold text-slate-700 text-right">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              {visibleTopics.slice(0, 40).map((t) => (
                <tr key={`${t.subjectId}-${t.topicId}`} className="hover:bg-slate-50/70">
                  <td className="px-4 py-2.5 text-slate-600 whitespace-nowrap font-medium">{t.subjectShortName}</td>
                  <td className="px-4 py-2.5 text-slate-900 font-medium">{t.topicTitle}</td>
                  <td className="px-4 py-2.5 text-right text-slate-600">{t.attempts} ข้อ</td>
                  <td className="px-4 py-2.5 text-right font-semibold text-slate-900">
                    {t.attempts > 0 ? `${t.accuracy}%` : '—'}
                  </td>
                  <td className="px-4 py-2.5 whitespace-nowrap">
                    {t.status === 'unstarted' && <span className="text-slate-400">ยังไม่เริ่ม</span>}
                    {t.status === 'weak' && (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#be185d]">
                        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                        ต้องเร่งซ่อม
                      </span>
                    )}
                    {t.status === 'developing' && (
                      <span className="font-semibold text-amber-700">กำลังพัฒนา</span>
                    )}
                    {t.status === 'strong' && (
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        แข็งแรง
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2.5 text-right whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => onOpenTopic(t.subjectId, t.topicId)}
                      className="text-xs font-semibold text-[#16324f] hover:underline"
                    >
                      ทบทวน →
                    </button>
                  </td>
                </tr>
              ))}
              {visibleTopics.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-slate-400">
                    ยังไม่มีหัวข้อในกลุ่มนี้
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Wrong-Answer Notebook */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900">คลังข้อที่เคยทำผิด ({wrongQuestions.length} ข้อ)</h2>
            <p className="text-xs text-slate-500">รวมเฉพาะข้อที่คำตอบล่าสุดของคุณยังไม่ถูกต้อง เพื่อกลับมาทบทวนซ้ำจนแม่น</p>
          </div>
          {wrongQuestions.length > 0 && (
            <button
              type="button"
              onClick={() => onStartRetry(report.wrongQuestionIds, 'ซ่อมข้อที่ทำผิดทั้งหมด')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#be185d] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#9d174d] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              ฝึกซ่อมทั้งหมด
            </button>
          )}
        </div>

        {wrongQuestions.length === 0 ? (
          <p className="py-4 text-xs text-slate-500">ไม่มีข้อที่ค้างต้องแก้ไขในตอนนี้ เยี่ยมมาก!</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {wrongQuestions.slice(0, 12).map((q) => (
              <li key={q.id} className="py-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1 min-w-0">
                  <p className="text-[11px] font-semibold text-slate-500">{getSubjectName(q.subjectId)}</p>
                  <p className="text-sm font-medium text-slate-900">{q.prompt}</p>
                  <p className="text-xs text-emerald-800 font-semibold">เฉลย: {q.options[q.correctIndex]}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onStartRetry([q.id], `ทำข้อนี้ใหม่ · ${getSubjectName(q.subjectId)}`)}
                  className="inline-flex items-center gap-1 self-start rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-[#16324f] hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  ทำข้อนี้ใหม่
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
