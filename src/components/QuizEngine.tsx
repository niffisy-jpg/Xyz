import { useEffect, useState, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  CheckCircle2,
  XCircle,
  Clock,
  Download,
  Lightbulb,
  Flag,
  RotateCcw,
  MessageSquareWarning,
} from 'lucide-react';
import type { AttemptRecord, Question, QuizSessionSummary, SavedQuizDraft } from '../types/study';
import { formatSavedTime } from '../utils/storage';
import { clearSingleQuestionState, hasMeaningfulDraftContent } from '../utils/quizState';
import { buildQuestionIssueUrl } from '../utils/issueReport';

interface QuizEngineProps {
  title: string;
  subjectId: string | 'mixed';
  topicId?: string;
  mode: 'practice' | 'exam' | 'retry';
  questions: Question[];
  durationMinutes?: number;
  initialDraft?: SavedQuizDraft | null;
  bookmarkedIds: string[];
  onToggleBookmark: (questionId: string) => void;
  onCompleteSession: (attempts: AttemptRecord[], summary: QuizSessionSummary) => void;
  onSaveDraft?: (draft: SavedQuizDraft) => void;
  onClearDraft?: (draftId?: string) => void;
  onExportJson?: () => void;
  lastSavedAt?: number;
  onExit: () => void;
  getSubjectName: (subjectId: string) => string;
  getHint: (question: Question) => string;
}

const CHOICE_LABELS = ['ก', 'ข', 'ค', 'ง'];

export function QuizEngine({
  title,
  subjectId,
  topicId,
  mode,
  questions,
  durationMinutes = 30,
  initialDraft = null,
  bookmarkedIds,
  onToggleBookmark,
  onCompleteSession,
  onSaveDraft,
  onClearDraft,
  onExportJson,
  lastSavedAt,
  onExit,
  getSubjectName,
  getHint,
}: QuizEngineProps) {
  const [draftId, setDraftId] = useState<string>(
    () => initialDraft?.id ?? `draft_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
  );
  const [currentIdx, setCurrentIdx] = useState(() =>
    initialDraft ? Math.max(0, Math.min(questions.length - 1, initialDraft.currentIdx)) : 0,
  );
  const [answers, setAnswers] = useState<Record<string, number>>(() =>
    initialDraft ? { ...initialDraft.answers } : {},
  );
  const [flagged, setFlagged] = useState<Record<string, boolean>>(() =>
    initialDraft ? { ...initialDraft.flagged } : {},
  );
  const [hintsUsed, setHintsUsed] = useState<Record<string, boolean>>(() =>
    initialDraft ? { ...initialDraft.hintsUsed } : {},
  );
  const [openHints, setOpenHints] = useState<Record<string, boolean>>(() =>
    initialDraft ? { ...initialDraft.hintsUsed } : {},
  );
  const [submitted, setSubmitted] = useState(false);
  const [timeLeftSec, setTimeLeftSec] = useState(() =>
    initialDraft && initialDraft.timeLeftSec > 0 ? initialDraft.timeLeftSec : durationMinutes * 60,
  );
  const [sessionStart, setSessionStart] = useState(() => initialDraft?.sessionStart ?? Date.now());
  const [savedToast, setSavedToast] = useState<string | null>(null);
  const [exportToast, setExportToast] = useState(false);
  const [localSavedAt, setLocalSavedAt] = useState<number | undefined>(() => initialDraft?.updatedAt ?? lastSavedAt);
  const [reviewRetries, setReviewRetries] = useState<
    Record<string, { selectedIndex?: number; showHint?: boolean }>
  >({});

  const questionStartRef = useRef<number>(Date.now());
  const timeSpentMapRef = useRef<Record<string, number>>(
    initialDraft ? { ...initialDraft.timeSpentMap } : {},
  );
  const savedRef = useRef(false);
  const isFirstDraftEffectRef = useRef(true);
  const lastExamSaveSecRef = useRef<number>(timeLeftSec);
  const timeLeftSecRef = useRef<number>(timeLeftSec);
  const answersRef = useRef<Record<string, number>>(answers);
  const hasProgressRef = useRef<boolean>(false);
  const toastTimerRef = useRef<number | null>(null);

  timeLeftSecRef.current = timeLeftSec;
  answersRef.current = answers;

  const showToast = useCallback((msg: string) => {
    setSavedToast(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setSavedToast(null);
      toastTimerRef.current = null;
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const currentQ = questions[currentIdx];

  const recordQuestionTime = useCallback((qId: string) => {
    const elapsed = Math.max(1, Math.round((Date.now() - questionStartRef.current) / 1000));
    timeSpentMapRef.current[qId] = (timeSpentMapRef.current[qId] ?? 0) + elapsed;
    questionStartRef.current = Date.now();
  }, []);

  const buildDraft = useCallback(
    (overrides?: {
      currentIdx?: number;
      answers?: Record<string, number>;
      flagged?: Record<string, boolean>;
      hintsUsed?: Record<string, boolean>;
      timeLeftSec?: number;
    }): SavedQuizDraft => {
      const now = Date.now();
      return {
        id: draftId,
        title,
        subjectId,
        topicId,
        mode,
        questionIds: questions.map((q) => q.id),
        durationMinutes,
        currentIdx: overrides?.currentIdx ?? currentIdx,
        answers: overrides?.answers ?? answers,
        flagged: overrides?.flagged ?? flagged,
        hintsUsed: overrides?.hintsUsed ?? hintsUsed,
        timeLeftSec: overrides?.timeLeftSec ?? timeLeftSec,
        timeSpentMap: { ...timeSpentMapRef.current },
        sessionStart,
        updatedAt: now,
      };
    },
    [answers, currentIdx, draftId, durationMinutes, flagged, hintsUsed, mode, questions, sessionStart, subjectId, timeLeftSec, title, topicId],
  );

  const hasProgress = hasMeaningfulDraftContent(answers, flagged, hintsUsed, currentIdx);
  hasProgressRef.current = hasProgress;

  const persistDraftNow = useCallback(
    (draft: SavedQuizDraft) => {
      if (!onSaveDraft || submitted || savedRef.current) return;
      onSaveDraft(draft);
      setLocalSavedAt(draft.updatedAt);
    },
    [onSaveDraft, submitted],
  );

  // Auto-save whenever answers, flags, hints, or question index change
  useEffect(() => {
    if (isFirstDraftEffectRef.current) {
      isFirstDraftEffectRef.current = false;
      return;
    }
    if (submitted || savedRef.current || !hasProgress) return;
    persistDraftNow(buildDraft());
  }, [answers, buildDraft, currentIdx, flagged, hasProgress, hintsUsed, persistDraftNow, submitted]);

  // Brief confirmation when resuming a draft
  useEffect(() => {
    if (!initialDraft) return;
    showToast('กู้คืนคำตอบที่ค้างไว้แล้ว');
  }, [initialDraft, showToast]);

  const finalizeSession = useCallback(
    (finalAnswers: Record<string, number>) => {
      if (savedRef.current) return;
      savedRef.current = true;
      if (currentQ) recordQuestionTime(currentQ.id);

      const sessionId = `sess_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
      const totalTimeSec = Math.max(1, Math.round((Date.now() - sessionStart) / 1000));
      const attempts: AttemptRecord[] = [];
      let correctCount = 0;

      for (const q of questions) {
        const chosen = finalAnswers[q.id];
        if (chosen === undefined) continue;
        const ok = chosen === q.correctIndex;
        if (ok) correctCount += 1;
        attempts.push({
          id: `att_${sessionId}_${q.id}`,
          questionId: q.id,
          subjectId: q.subjectId,
          topicId: q.topicId,
          selectedIndex: chosen,
          correctIndex: q.correctIndex,
          isCorrect: ok,
          timeSpentSec: timeSpentMapRef.current[q.id] ?? 10,
          timestamp: Date.now(),
          sessionId,
          mode,
        });
      }

      const answeredTotal = attempts.length || 1;
      const summary: QuizSessionSummary = {
        id: sessionId,
        title,
        subjectId,
        topicId,
        mode,
        totalQuestions: questions.length,
        correctCount,
        accuracy: Math.round((correctCount / answeredTotal) * 100),
        totalTimeSec,
        timestamp: Date.now(),
      };
      setSubmitted(true);
      onClearDraft?.(draftId);
      onCompleteSession(attempts, summary);
    },
    [currentQ, draftId, mode, onClearDraft, onCompleteSession, questions, recordQuestionTime, sessionStart, subjectId, title, topicId],
  );

  const buildDraftRef = useRef(buildDraft);
  const persistDraftNowRef = useRef(persistDraftNow);
  const finalizeSessionRef = useRef(finalizeSession);
  buildDraftRef.current = buildDraft;
  persistDraftNowRef.current = persistDraftNow;
  finalizeSessionRef.current = finalizeSession;

  // Countdown timer for exam mode + periodic auto-save every 5s (outside state updater)
  useEffect(() => {
    if (mode !== 'exam' || submitted) return;
    const timer = window.setInterval(() => {
      const prev = timeLeftSecRef.current;
      if (prev <= 1) {
        window.clearInterval(timer);
        timeLeftSecRef.current = 0;
        setTimeLeftSec(0);
        finalizeSessionRef.current(answersRef.current);
        return;
      }
      const next = prev - 1;
      timeLeftSecRef.current = next;
      setTimeLeftSec(next);
      if (Math.abs(lastExamSaveSecRef.current - next) >= 5 && hasProgressRef.current) {
        lastExamSaveSecRef.current = next;
        persistDraftNowRef.current(buildDraftRef.current({ timeLeftSec: next }));
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, submitted]);

  const handleSelectOption = useCallback(
    (optionIndex: number) => {
      if (!currentQ || submitted) return;
      // In practice/retry mode, lock after answering so explanation is accurate
      if (mode !== 'exam' && answers[currentQ.id] !== undefined) return;
      recordQuestionTime(currentQ.id);
      const nextAnswers = { ...answers, [currentQ.id]: optionIndex };
      setAnswers(nextAnswers);
      persistDraftNow(buildDraft({ answers: nextAnswers }));
    },
    [answers, buildDraft, currentQ, mode, persistDraftNow, recordQuestionTime, submitted],
  );

  const handleToggleHint = useCallback(() => {
    if (!currentQ || submitted) return;
    const nextOpen = !openHints[currentQ.id];
    setOpenHints((prev) => ({ ...prev, [currentQ.id]: nextOpen }));
    if (nextOpen && !hintsUsed[currentQ.id]) {
      const nextHints = { ...hintsUsed, [currentQ.id]: true };
      setHintsUsed(nextHints);
      persistDraftNow(buildDraft({ hintsUsed: nextHints }));
    }
  }, [buildDraft, currentQ, hintsUsed, openHints, persistDraftNow, submitted]);

  const handleResetQuestion = useCallback(
    (questionId: string) => {
      if (submitted) return;
      const res = clearSingleQuestionState(
        {
          answers,
          flagged,
          hintsUsed,
          openHints,
          timeSpentMap: timeSpentMapRef.current,
          currentIdx,
        },
        questionId,
      );
      if (!res.changed) return;
      timeSpentMapRef.current = res.timeSpentMap;
      questionStartRef.current = Date.now();
      setAnswers(res.answers);
      setHintsUsed(res.hintsUsed);
      setOpenHints(res.openHints);
      if (res.hasContent) {
        persistDraftNow(buildDraft({ answers: res.answers, hintsUsed: res.hintsUsed }));
      } else {
        onClearDraft?.(draftId);
        setLocalSavedAt(undefined);
      }
      showToast('ล้างคำตอบข้อนี้แล้ว — ลองทำใหม่ได้เลย');
    },
    [answers, buildDraft, currentIdx, draftId, flagged, hintsUsed, onClearDraft, openHints, persistDraftNow, showToast, submitted],
  );

  const goTo = useCallback(
    (idx: number) => {
      if (idx < 0 || idx >= questions.length) return;
      if (currentQ) recordQuestionTime(currentQ.id);
      setCurrentIdx(idx);
    },
    [currentQ, questions.length, recordQuestionTime],
  );

  const handleSafeExit = useCallback(() => {
    if (!submitted && !savedRef.current && hasProgress) {
      if (currentQ) recordQuestionTime(currentQ.id);
      persistDraftNow(buildDraft());
    }
    onExit();
  }, [buildDraft, currentQ, hasProgress, onExit, persistDraftNow, recordQuestionTime, submitted]);

  const handleExportClick = useCallback(() => {
    if (!onExportJson) return;
    if (!submitted && !savedRef.current && hasProgress) {
      if (currentQ) recordQuestionTime(currentQ.id);
      persistDraftNow(buildDraft());
    }
    onExportJson();
    setExportToast(true);
    window.setTimeout(() => setExportToast(false), 2600);
  }, [buildDraft, currentQ, hasProgress, onExportJson, persistDraftNow, recordQuestionTime, submitted]);

  // Keyboard shortcuts: 1-4 select, H hint, Left/Right navigate, Enter next/submit
  useEffect(() => {
    if (submitted) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (['1', '2', '3', '4'].includes(e.key)) {
        handleSelectOption(Number(e.key) - 1);
      } else if (e.key === 'h' || e.key === 'H') {
        handleToggleHint();
      } else if ((e.key === 'r' || e.key === 'R') && currentQ && answers[currentQ.id] !== undefined) {
        handleResetQuestion(currentQ.id);
      } else if (e.key === 'ArrowRight') {
        goTo(currentIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        goTo(currentIdx - 1);
      } else if (e.key === 'Enter' && currentQ && answers[currentQ.id] !== undefined) {
        if (currentIdx < questions.length - 1) goTo(currentIdx + 1);
        else finalizeSession(answers);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [answers, currentIdx, currentQ, finalizeSession, goTo, handleResetQuestion, handleSelectOption, handleToggleHint, questions.length, submitted]);

  if (questions.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-base font-bold text-slate-900">ไม่พบข้อสอบในชุดนี้</p>
        <button
          type="button"
          onClick={onExit}
          className="mt-4 rounded-lg bg-[#16324f] px-4 py-2 text-xs font-semibold text-white"
        >
          กลับ
        </button>
      </div>
    );
  }

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Results View
  if (submitted) {
    const answeredCount = Object.keys(answers).length;
    const correctCount = questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const hintsUsedCount = Object.values(hintsUsed).filter(Boolean).length;
    const flaggedCount = Object.values(flagged).filter(Boolean).length;
    const answeredTimeSec = questions.reduce(
      (total, question) => total + (answers[question.id] !== undefined ? timeSpentMapRef.current[question.id] ?? 0 : 0),
      0,
    );
    const averageTimeSec = answeredCount > 0 ? Math.round(answeredTimeSec / answeredCount) : 0;
    const pct = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

    return (
      <div className="space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500">สรุปผลคะแนน · บันทึกเข้าสถิติรายบุคคลแล้ว</p>
              <h1 className="mt-1 text-2xl font-bold text-slate-900">{title}</h1>
              <p className="mt-1 text-sm text-slate-600 tabular-nums">
                ตอบถูก {correctCount} จาก {questions.length} ข้อ (ตอบไป {answeredCount} ข้อ
                {hintsUsedCount > 0 ? ` · ใช้คำใบ้ ${hintsUsedCount} ข้อ` : ''})
              </p>
              <p className="mt-1 text-xs text-slate-500 tabular-nums">
                เวลาเฉลี่ย {answeredCount > 0 ? `${averageTimeSec} วินาที/ข้อ` : '—'} · ปักธงไว้ {flaggedCount} ข้อ
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p
                className={`text-4xl font-extrabold font-display tabular-nums ${
                  pct >= 80 ? 'text-emerald-700' : pct >= 60 ? 'text-amber-700' : 'text-[#be185d]'
                }`}
              >
                {pct}%
              </p>
              <p className="text-xs font-medium text-slate-500">
                {pct >= 80 ? 'แม่นยำดีมาก!' : pct >= 60 ? 'พอใช้ได้ — ลองทบทวนข้อที่พลาด' : 'แนะนำอ่านทริคจำเพิ่ม'}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={onExit}
              className="rounded-lg bg-[#16324f] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0e2238] whitespace-nowrap shrink-0"
            >
              กลับหน้าหลัก / ดูกราฟพัฒนาการ
            </button>
            <button
              type="button"
              onClick={() => {
                setDraftId(`draft_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
                setAnswers({});
                setFlagged({});
                setHintsUsed({});
                setOpenHints({});
                setReviewRetries({});
                setCurrentIdx(0);
                setTimeLeftSec(durationMinutes * 60);
                setSessionStart(Date.now());
                setSubmitted(false);
                savedRef.current = false;
                isFirstDraftEffectRef.current = true;
                lastExamSaveSecRef.current = durationMinutes * 60;
                questionStartRef.current = Date.now();
                timeSpentMapRef.current = {};
                onClearDraft?.(draftId);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              ทำชุดนี้ซ้ำอีกรอบ
            </button>
          </div>
        </section>

        {/* Detailed step-by-step review for every question */}
        <section className="space-y-3">
          <h2 className="text-base font-bold text-slate-900">เฉลยละเอียดทุกข้อ</h2>
          {questions.map((q, idx) => {
            const chosen = answers[q.id];
            const ok = chosen === q.correctIndex;
            const retryState = reviewRetries[q.id];
            const isRetrying = retryState !== undefined;
            const retryChosen = retryState?.selectedIndex;
            const retryDone = retryChosen !== undefined;
            const retryOk = retryChosen === q.correctIndex;

            return (
              <div key={q.id} className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="flex-1 min-w-[200px] text-sm font-semibold text-slate-900">
                    ข้อ {idx + 1}. {q.prompt}
                  </p>
                  <div className="flex items-center gap-2 shrink-0">
                    {!isRetrying && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-bold whitespace-nowrap shrink-0 ${
                          ok ? 'text-emerald-700' : 'text-[#be185d]'
                        }`}
                      >
                        {ok ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> : <XCircle className="h-4 w-4" aria-hidden="true" />}
                        {ok ? 'ถูกต้อง' : chosen === undefined ? 'ไม่ได้ตอบ' : 'ตอบผิด'}
                      </span>
                    )}
                    {(!isRetrying || retryDone) && (
                      <button
                        type="button"
                        onClick={() =>
                          setReviewRetries((prev) => ({
                            ...prev,
                            [q.id]: { selectedIndex: undefined, showHint: false },
                          }))
                        }
                        aria-label={`ทำข้อ ${idx + 1} ใหม่`}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-[#16324f] hover:bg-slate-50 whitespace-nowrap shrink-0"
                      >
                        <RotateCcw className="h-3 w-3" aria-hidden="true" />
                        ทำข้อนี้ใหม่
                      </button>
                    )}
                  </div>
                </div>

                {isRetrying ? (
                  <div className="space-y-3 pt-1">
                    {q.image && (
                      <figure className="rounded-lg border border-slate-200 overflow-hidden bg-slate-50">
                        <img
                          src={q.image.src}
                          alt={q.image.alt}
                          className="w-full max-h-[300px] object-contain mx-auto bg-white p-1.5"
                        />
                      </figure>
                    )}
                    {q.passage && (
                      <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 whitespace-pre-line">
                        {q.passage}
                      </div>
                    )}
                    {q.table && (
                      <div className="overflow-x-auto rounded-lg border border-slate-200">
                        <table className="w-full text-left text-xs border-collapse tabular-nums">
                          <thead>
                            <tr className="border-b border-slate-200 bg-slate-50">
                              {q.table.headers.map((h, i) => (
                                <th key={i} className="px-3 py-1.5 font-semibold text-slate-700">{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {q.table.rows.map((row, ri) => (
                              <tr key={ri}>
                                {row.map((cell, ci) => (
                                  <td key={ci} className="px-3 py-1.5 text-slate-700">{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-[#16324f]">
                        โหมดฝึกทำข้อนี้ซ้ำ — เลือกคำตอบใหม่อีกครั้ง
                      </span>
                      <div className="flex items-center gap-2">
                        {!retryDone && (
                          <button
                            type="button"
                            onClick={() =>
                              setReviewRetries((prev) => ({
                                ...prev,
                                [q.id]: { ...prev[q.id], showHint: !prev[q.id]?.showHint },
                              }))
                            }
                            className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50/70 px-2 py-0.5 font-semibold text-amber-900 hover:bg-amber-100/70 whitespace-nowrap shrink-0"
                          >
                            <Lightbulb className="h-3 w-3" aria-hidden="true" />
                            {retryState.showHint ? 'ซ่อนคำใบ้' : 'คำใบ้'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setReviewRetries((prev) => {
                              const next = { ...prev };
                              delete next[q.id];
                              return next;
                            })
                          }
                          className="text-slate-500 hover:text-slate-800 font-medium underline underline-offset-2 whitespace-nowrap shrink-0"
                        >
                          กลับไปดูเฉลยเดิม
                        </button>
                      </div>
                    </div>

                    {!retryDone && retryState.showHint && (
                      <div className="rounded-lg border border-amber-200 bg-amber-50/75 px-3 py-2 text-xs leading-relaxed text-amber-950">
                        {getHint(q)}
                      </div>
                    )}

                    <div className="space-y-2">
                      {q.options.map((opt, optIdx) => {
                        const selected = retryChosen === optIdx;
                        const isAnswer = optIdx === q.correctIndex;
                        let cls = 'border-slate-200 bg-white text-slate-800 hover:border-[#16324f] hover:bg-slate-50';
                        if (retryDone) {
                          if (isAnswer) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                          else if (selected) cls = 'border-rose-400 bg-rose-50 text-rose-950';
                          else cls = 'border-slate-200 bg-white text-slate-400';
                        }
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={retryDone}
                            onClick={() =>
                              setReviewRetries((prev) => ({
                                ...prev,
                                [q.id]: { ...prev[q.id], selectedIndex: optIdx },
                              }))
                            }
                            className={`flex w-full items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs sm:text-sm transition-colors ${cls}`}
                          >
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-current/20 text-[11px] font-bold tabular-nums">
                              {CHOICE_LABELS[optIdx]}
                            </span>
                            <span className="flex-1 leading-relaxed">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {retryDone && (
                      <div
                        className={`rounded-lg border p-3.5 text-xs leading-relaxed space-y-1 ${
                          retryOk ? 'border-emerald-200 bg-emerald-50/60 text-slate-800' : 'border-rose-200 bg-rose-50/60 text-slate-800'
                        }`}
                      >
                        <p className={`font-bold flex items-center gap-1.5 ${retryOk ? 'text-emerald-900' : 'text-rose-900'}`}>
                          {retryOk ? <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> : <XCircle className="h-3.5 w-3.5" aria-hidden="true" />}
                          {retryOk ? 'รอบใหม่ตอบถูกต้อง!' : `ยังไม่ถูก — เฉลยคือข้อ ${CHOICE_LABELS[q.correctIndex]}`}
                        </p>
                        {q.explanation.map((line, i) => (
                          <p key={i} className="tabular-nums">{line}</p>
                        ))}
                        {q.trick && (
                          <p className="pt-1 font-medium text-amber-800">ทริคจำ: {q.trick}</p>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <>
                    {q.image && (
                      <figure className="rounded-lg border border-slate-200 overflow-hidden bg-slate-50">
                        <img
                          src={q.image.src}
                          alt={q.image.alt}
                          className="w-full max-h-[260px] object-contain mx-auto bg-white p-1.5"
                        />
                      </figure>
                    )}
                    <p className="text-xs text-slate-600">
                      คำตอบที่คุณเลือก:{' '}
                      <span className="font-semibold text-slate-900">
                        {chosen !== undefined ? `${CHOICE_LABELS[chosen]}. ${q.options[chosen]}` : '—'}
                      </span>{' '}
                      · เฉลย:{' '}
                      <span className="font-bold text-emerald-800">
                        {CHOICE_LABELS[q.correctIndex]}. {q.options[q.correctIndex]}
                      </span>
                    </p>
                    <div className="rounded-lg bg-slate-50 border border-slate-200/80 p-3.5 text-xs leading-relaxed text-slate-700 space-y-1">
                      <p className="font-bold text-[#16324f]">วิธีคิด / เฉลยละเอียด:</p>
                      {q.explanation.map((line, i) => (
                        <p key={i} className="tabular-nums">{line}</p>
                      ))}
                      {q.trick && (
                        <p className="pt-1 font-medium text-amber-800">ทริคจำ: {q.trick}</p>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </section>
      </div>
    );
  }

  const chosen = answers[currentQ.id];
  const showInstantFeedback = mode !== 'exam' && chosen !== undefined;
  const isCorrect = chosen === currentQ.correctIndex;
  const isBookmarked = bookmarkedIds.includes(currentQ.id);
  const answeredCount = Object.keys(answers).length;
  const isHintOpen = Boolean(openHints[currentQ.id]);
  const progressPct = questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0;
  const savedTimeText = formatSavedTime(localSavedAt ?? lastSavedAt);

  return (
    <div className="space-y-4">
      {/* Quiz Top Bar */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={handleSafeExit}
              aria-label="ออกจากแบบทดสอบ (บันทึกค้างไว้ให้อัตโนมัติ)"
              title="ออกชั่วคราว — ระบบบันทึกคำตอบไว้ให้ทำต่อได้"
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 shrink-0"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-slate-900">{title}</p>
              <p className="text-[11px] text-slate-500 tabular-nums truncate">
                {getSubjectName(currentQ.subjectId)} · ข้อ {currentIdx + 1}/{questions.length} · ตอบแล้ว {answeredCount} ข้อ
                {savedTimeText ? ` · บันทึกอัตโนมัติ ${savedTimeText}` : ' · บันทึกอัตโนมัติ'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {mode === 'exam' && (
              <span
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-mono font-semibold tabular-nums ${
                  timeLeftSec < 120
                    ? 'border-rose-300 bg-rose-50 text-[#be185d]'
                    : 'border-slate-200 bg-slate-50 text-slate-800'
                }`}
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {formatTimer(timeLeftSec)}
              </span>
            )}
            {onExportJson && (
              <button
                type="button"
                onClick={handleExportClick}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
                title="ดาวน์โหลดไฟล์เซฟ (.json) รวมคำตอบที่กำลังทำ"
              >
                {exportToast ? (
                  <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                ) : (
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span className="hidden sm:inline">{exportToast ? 'เซฟไฟล์แล้ว' : 'บันทึกไฟล์'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => finalizeSession(answers)}
              className="rounded-lg bg-[#16324f] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0e2238] whitespace-nowrap shrink-0"
            >
              ส่งคำตอบและดูเฉลย
            </button>
          </div>
        </div>
        {/* Subtle progress bar */}
        <div className="h-1 w-full bg-slate-100" aria-label={`ความคืบหน้า ${progressPct}%`}>
          <div
            className="h-full bg-[#16324f] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {savedToast && (
        <div
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-800"
        >
          {savedToast}
        </div>
      )}

      {/* Main Split: Question + Navigator */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="lg:col-span-9 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 space-y-5">
          {/* Meta & Flags */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span className="font-medium">
              ระดับ:{' '}
              {currentQ.difficulty === 'zero'
                ? 'ปูพื้นฐาน (Zero)'
                : currentQ.difficulty === 'standard'
                  ? 'ระดับมาตรฐานข้อสอบ'
                  : 'ประยุกต์ / ขั้นเทพ (Hero)'}
              {currentQ.examTag ? ` · ${currentQ.examTag}` : ''}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {!showInstantFeedback && (
                <button
                  type="button"
                  onClick={handleToggleHint}
                  aria-expanded={isHintOpen}
                  aria-label="ดูคำใบ้ข้อนี้"
                  className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isHintOpen
                      ? 'border-amber-300 bg-amber-100 text-amber-950'
                      : 'border-amber-200 bg-amber-50/70 text-amber-900 hover:bg-amber-100/70'
                  }`}
                >
                  <Lightbulb className="h-3 w-3" aria-hidden="true" />
                  {isHintOpen ? 'ซ่อนคำใบ้' : 'คำใบ้ (H)'}
                </button>
              )}
              {chosen !== undefined && !showInstantFeedback && (
                <button
                  type="button"
                  onClick={() => handleResetQuestion(currentQ.id)}
                  aria-label="ล้างคำตอบและทำข้อนี้ใหม่"
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-[#16324f] hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  ทำข้อนี้ใหม่
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  const nextFlagged = { ...flagged, [currentQ.id]: !flagged[currentQ.id] };
                  if (!nextFlagged[currentQ.id]) delete nextFlagged[currentQ.id];
                  setFlagged(nextFlagged);
                  persistDraftNow(buildDraft({ flagged: nextFlagged }));
                }}
                aria-label="ปักธงข้อนี้ไว้ทวน"
                className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium whitespace-nowrap shrink-0 ${
                  flagged[currentQ.id]
                    ? 'border-amber-300 bg-amber-50 text-amber-900'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Flag className="h-3 w-3" aria-hidden="true" />
                ปักธง
              </button>
              <a
                href={buildQuestionIssueUrl({
                  id: currentQ.id,
                  subjectId: currentQ.subjectId,
                  subjectName: getSubjectName(currentQ.subjectId),
                  prompt: currentQ.prompt,
                })}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-50 whitespace-nowrap shrink-0"
                aria-label={`แจ้งจุดผิดของโจทย์ ${currentQ.id} บน GitHub`}
              >
                <MessageSquareWarning className="h-3 w-3" aria-hidden="true" />
                แจ้งจุดผิด
              </a>
              <button
                type="button"
                onClick={() => onToggleBookmark(currentQ.id)}
                aria-label="บันทึกข้อนี้ไว้ทบทวน"
                className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium whitespace-nowrap shrink-0 ${
                  isBookmarked
                    ? 'border-[#16324f] bg-slate-100 text-[#16324f]'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Bookmark className="h-3 w-3" aria-hidden="true" />
                บันทึก
              </button>
            </div>
          </div>

          {/* Prompt */}
          <h2 className="text-base sm:text-lg font-bold leading-relaxed text-slate-900">
            {currentIdx + 1}. {currentQ.prompt}
          </h2>

          {/* Optional Image */}
          {currentQ.image && (
            <figure className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50">
              <img
                src={currentQ.image.src}
                alt={currentQ.image.alt}
                className="w-full max-h-[360px] object-contain mx-auto bg-white p-2"
              />
            </figure>
          )}

          {/* Optional Passage */}
          {currentQ.passage && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 whitespace-pre-line">
              {currentQ.passage}
            </div>
          )}

          {/* Optional Table */}
          {currentQ.table && (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs sm:text-sm border-collapse tabular-nums">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    {currentQ.table.headers.map((h, i) => (
                      <th key={i} className="px-3.5 py-2 font-semibold text-slate-700">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {currentQ.table.rows.map((row, ri) => (
                    <tr key={ri}>
                      {row.map((cell, ci) => (
                        <td key={ci} className="px-3.5 py-2 text-slate-700">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Collapsible Hint Card (before answer reveal) */}
          {!showInstantFeedback && isHintOpen && (
            <div className="rounded-xl border border-amber-200 bg-amber-50/75 px-4 py-3 text-xs sm:text-sm leading-relaxed text-amber-950">
              <p className="font-bold flex items-center gap-1.5 text-amber-900">
                <Lightbulb className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                คำใบ้แนวทางคิด (ไม่เฉลยคำตอบ)
              </p>
              <p className="mt-1">{getHint(currentQ)}</p>
            </div>
          )}

          {/* Options */}
          <div className="space-y-2.5">
            {currentQ.options.map((opt, idx) => {
              const selected = chosen === idx;
              const isAnswer = idx === currentQ.correctIndex;
              let cls = 'border-slate-200 bg-white text-slate-800 hover:border-[#16324f] hover:bg-slate-50';
              if (showInstantFeedback) {
                if (isAnswer) cls = 'border-emerald-500 bg-emerald-50 text-emerald-950';
                else if (selected) cls = 'border-rose-400 bg-rose-50 text-rose-950';
                else cls = 'border-slate-200 bg-white text-slate-400';
              } else if (selected) {
                cls = 'border-[#16324f] bg-[#16324f]/5 text-[#16324f] font-semibold';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  disabled={showInstantFeedback}
                  className={`flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${cls}`}
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/20 text-xs font-bold tabular-nums">
                    {CHOICE_LABELS[idx]}
                  </span>
                  <span className="flex-1 leading-relaxed">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Instant Step-by-Step Explanation */}
          {showInstantFeedback && (
            <div
              className={`rounded-xl border p-4 space-y-2 ${
                isCorrect ? 'border-emerald-200 bg-emerald-50/60' : 'border-rose-200 bg-rose-50/60'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className={`text-sm font-bold flex items-center gap-1.5 ${isCorrect ? 'text-emerald-900' : 'text-rose-900'}`}>
                  {isCorrect ? <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" /> : <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />}
                  {isCorrect ? 'ตอบถูกต้อง!' : `ยังไม่ถูก — เฉลยคือข้อ ${CHOICE_LABELS[currentQ.correctIndex]}`}
                </p>
                <button
                  type="button"
                  onClick={() => handleResetQuestion(currentQ.id)}
                  aria-label="ล้างคำตอบและทำข้อนี้ใหม่"
                  className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:border-[#16324f] hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  ทำข้อนี้ใหม่
                </button>
              </div>
              <div className="space-y-1 text-xs sm:text-sm leading-relaxed text-slate-800 tabular-nums">
                {currentQ.explanation.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
              {currentQ.trick && (
                <p className="pt-1 text-xs font-semibold text-amber-900 flex items-center gap-1.5">
                  <Lightbulb className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  ทริคจำ: {currentQ.trick}
                </p>
              )}
            </div>
          )}

          {/* Footer Navigation */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => goTo(currentIdx - 1)}
              disabled={currentIdx === 0}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              ข้อก่อนหน้า
            </button>
            <span className="hidden text-[11px] text-slate-400 sm:inline">คีย์ลัด: 1–4 เลือก · H คำใบ้ · R ทำข้อนี้ใหม่ · ←/→ เปลี่ยนข้อ · Enter ถัดไป</span>
            {currentIdx < questions.length - 1 ? (
              <button
                type="button"
                onClick={() => goTo(currentIdx + 1)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#16324f] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0e2238] whitespace-nowrap shrink-0"
              >
                ข้อถัดไป
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => finalizeSession(answers)}
                className="rounded-lg bg-[#be185d] px-4 py-2 text-xs font-semibold text-white hover:bg-[#9d174d] whitespace-nowrap shrink-0"
              >
                สรุปคะแนน
              </button>
            )}
          </div>
        </div>

        {/* Question Palette */}
        <aside className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-4 h-fit">
          <p className="text-xs font-bold text-slate-700 mb-3">ผังข้อสอบ ({answeredCount}/{questions.length})</p>
          <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-5 gap-1.5">
            {questions.map((q, idx) => {
              const ans = answers[q.id];
              const isCur = idx === currentIdx;
              let cls = 'border-slate-200 bg-white text-slate-600';
              if (mode !== 'exam' && ans !== undefined) {
                cls = ans === q.correctIndex
                  ? 'border-emerald-400 bg-emerald-50 text-emerald-800'
                  : 'border-rose-400 bg-rose-50 text-rose-800';
              } else if (ans !== undefined) {
                cls = 'border-[#16324f] bg-[#16324f] text-white';
              }
              if (flagged[q.id]) cls += ' ring-2 ring-amber-400';
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`ไปยังข้อ ${idx + 1}`}
                  className={`h-8 rounded-md border text-xs font-semibold tabular-nums ${cls} ${isCur ? 'ring-2 ring-offset-1 ring-[#16324f]' : ''}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}
