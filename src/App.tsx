import { useState, useMemo, useEffect, useCallback, lazy, Suspense } from 'react';
import { SUBJECTS, EXCLUDED_SUBJECTS, getAllQuestions, getAllFlashcards, getSubjectById } from './data';
import { buildWeaknessReport } from './utils/analytics';
import {
  loadAppState,
  saveAppState,
  createNewProfile,
  exportStateJson,
  parseImportedState,
  buildSampleProfileHistory,
  getQuizDraftKey,
  getSortedQuizDrafts,
  findMatchingQuizDraft,
  upsertQuizDraft,
  removeQuizDraft,
} from './utils/storage';
import { getQuestionHint } from './utils/hintHelper';
import { buildWeaknessDrillQuestions } from './utils/weaknessDrill';
import type {
  AppStateStorage,
  AppView,
  AttemptRecord,
  Question,
  QuizSessionSummary,
  SavedQuizDraft,
  StudentProfile,
} from './types/study';
import { TopBar } from './components/TopBar';
import type { ToolsTab } from './components/ToolsView';
import { RouteChunkBoundary } from './components/RouteChunkBoundary';

const DashboardView = lazy(() => import('./components/DashboardView').then((module) => ({ default: module.DashboardView })));
const SubjectDetailView = lazy(() => import('./components/SubjectDetailView').then((module) => ({ default: module.SubjectDetailView })));
const ExamSetupView = lazy(() => import('./components/ExamSetupView').then((module) => ({ default: module.ExamSetupView })));
const QuizEngine = lazy(() => import('./components/QuizEngine').then((module) => ({ default: module.QuizEngine })));
const AnalyticsView = lazy(() => import('./components/AnalyticsView').then((module) => ({ default: module.AnalyticsView })));
const CheatSheetView = lazy(() => import('./components/CheatSheetView').then((module) => ({ default: module.CheatSheetView })));
const ToolsView = lazy(() => import('./components/ToolsView').then((module) => ({ default: module.ToolsView })));
import { ExcludedModal } from './components/ExcludedModal';
import { ProfileModal } from './components/ProfileModal';

interface ActiveQuizSession {
  sessionKey: string;
  title: string;
  subjectId: string | 'mixed';
  topicId?: string;
  mode: 'practice' | 'exam' | 'retry';
  questions: Question[];
  durationMinutes: number;
  initialDraft?: SavedQuizDraft | null;
}

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function App() {
  const [appState, setAppState] = useState<AppStateStorage>(() => loadAppState());
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(SUBJECTS[0].id);
  const [selectedTopicId, setSelectedTopicId] = useState<string>(SUBJECTS[0].topics[0].id);
  const [toolsTab, setToolsTab] = useState<ToolsTab>('stats');
  const [activeQuiz, setActiveQuiz] = useState<ActiveQuizSession | null>(null);
  const [showExcluded, setShowExcluded] = useState(false);
  const [showProfiles, setShowProfiles] = useState(false);

  const allQuestions = useMemo(() => getAllQuestions(), []);
  const allFlashcards = useMemo(() => getAllFlashcards(), []);

  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  const activeProfile: StudentProfile = useMemo(() => {
    return appState.profiles.find((p) => p.id === appState.activeProfileId) ?? appState.profiles[0];
  }, [appState]);

  const report = useMemo(
    () => buildWeaknessReport(activeProfile, SUBJECTS),
    [activeProfile],
  );

  const updateActiveProfile = useCallback((updater: (prev: StudentProfile) => StudentProfile) => {
    const now = Date.now();
    setAppState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => {
        if (p.id !== prev.activeProfileId) return p;
        return { ...updater(p), lastSavedAt: now };
      }),
    }));
  }, []);

  const getSubjectName = useCallback((subjectId: string) => {
    return getSubjectById(subjectId)?.shortName ?? 'รวมหลายวิชา';
  }, []);

  const getHint = useCallback((q: Question) => {
    const subj = getSubjectById(q.subjectId);
    const topic = subj?.topics.find((t) => t.id === q.topicId);
    return getQuestionHint(q, topic);
  }, []);

  const handleOpenSubject = useCallback((subjectId: string, topicId?: string) => {
    const subj = getSubjectById(subjectId) ?? SUBJECTS[0];
    setSelectedSubjectId(subj.id);
    setSelectedTopicId(topicId ?? subj.topics[0].id);
    setActiveQuiz(null);
    setActiveView('subjects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleStartQuiz = useCallback(
    (subjectId: string, topicId?: string, restart = false) => {
      const subj = getSubjectById(subjectId);
      if (!subj || subj.isPracticalOnly) return;
      const pool = topicId ? subj.questions.filter((q) => q.topicId === topicId) : subj.questions;
      if (pool.length === 0) return;
      const slotKey = getQuizDraftKey(subj.id, topicId, 'practice');
      const topicTitle = topicId ? subj.topics.find((t) => t.id === topicId)?.title : undefined;
      const title = topicTitle ? `${subj.shortName} · ${topicTitle}` : `ฝึกโจทย์ ${subj.shortName}`;

      if (!restart) {
        const existingDraft = findMatchingQuizDraft(activeProfile, subj.id, topicId, 'practice');
        if (existingDraft) {
          const byId = new Map(allQuestions.map((q) => [q.id, q]));
          const resolved = existingDraft.questionIds
            .map((id) => byId.get(id))
            .filter((q): q is Question => Boolean(q));
          if (resolved.length > 0) {
            setActiveQuiz({
              sessionKey: existingDraft.id,
              title: existingDraft.title || title,
              subjectId: existingDraft.subjectId,
              topicId: existingDraft.topicId,
              mode: existingDraft.mode,
              questions: resolved,
              durationMinutes: existingDraft.durationMinutes,
              initialDraft: existingDraft,
            });
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
          updateActiveProfile((prev) => removeQuizDraft(prev, slotKey));
        }
      } else {
        updateActiveProfile((prev) => removeQuizDraft(prev, slotKey));
      }

      setActiveQuiz({
        sessionKey: `fresh_${slotKey}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        title,
        subjectId: subj.id,
        topicId,
        mode: 'practice',
        questions: pool,
        durationMinutes: Math.max(10, pool.length * 2),
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeProfile, allQuestions, updateActiveProfile],
  );

  const handleStartExam = useCallback(
    (config: {
      title: string;
      subjectId: string | 'mixed';
      mode: 'exam' | 'practice' | 'retry';
      questionIds?: string[];
      questionCount?: number;
      durationMinutes: number;
      shuffle: boolean;
    }) => {
      let pool: Question[];
      if (config.questionIds && config.questionIds.length > 0) {
        const wanted = new Set(config.questionIds);
        pool = allQuestions.filter((q) => wanted.has(q.id));
      } else if (config.subjectId === 'mixed') {
        const targetCount = config.questionCount ?? 40;
        pool = shuffleArray(allQuestions).slice(0, targetCount);
      } else {
        const subj = getSubjectById(config.subjectId);
        pool = subj ? subj.questions : [];
      }
      if (pool.length === 0) return;
      let ordered = config.shuffle ? shuffleArray(pool) : pool;
      if (config.questionCount && config.questionIds === undefined && config.subjectId !== 'mixed') {
        ordered = ordered.slice(0, Math.min(config.questionCount, ordered.length));
      }
      setActiveQuiz({
        sessionKey: `exam_${config.subjectId}_${config.mode}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        title: config.title,
        subjectId: config.subjectId,
        mode: config.mode,
        questions: ordered,
        durationMinutes: config.durationMinutes,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [allQuestions],
  );

  const handleStartRetry = useCallback(
    (questionIds: string[], title: string) => {
      handleStartExam({
        title,
        subjectId: 'mixed',
        mode: 'retry',
        questionIds,
        durationMinutes: Math.max(10, questionIds.length * 2),
        shuffle: false,
      });
    },
    [handleStartExam],
  );

  const handleStartWeaknessDrill = useCallback(() => {
    const drill = buildWeaknessDrillQuestions(allQuestions, report, 20);
    if (drill.length === 0) return;
    handleStartRetry(
      drill.map((question) => question.id),
      `Weakness Drill · ซ่อมจุดอ่อน ${drill.length} ข้อ`,
    );
  }, [allQuestions, handleStartRetry, report]);

  const handleCompleteSession = useCallback(
    (attempts: AttemptRecord[], summary: QuizSessionSummary) => {
      const slotKey = getQuizDraftKey(summary.subjectId, summary.topicId, summary.mode);
      updateActiveProfile((prev) => {
        const cleaned = removeQuizDraft(prev, slotKey);
        return {
          ...cleaned,
          attempts: [...cleaned.attempts, ...attempts],
          sessions: [...cleaned.sessions, summary],
        };
      });
    },
    [updateActiveProfile],
  );

  const handleSaveDraft = useCallback(
    (draft: SavedQuizDraft) => {
      updateActiveProfile((prev) => upsertQuizDraft(prev, draft));
    },
    [updateActiveProfile],
  );

  const handleClearDraft = useCallback(
    (keyOrDraftId?: string) => {
      updateActiveProfile((prev) => removeQuizDraft(prev, keyOrDraftId));
    },
    [updateActiveProfile],
  );

  const handleResumeDraft = useCallback(
    (draftId?: string) => {
      const allDrafts = getSortedQuizDrafts(activeProfile);
      const draft = draftId ? allDrafts.find((d) => d.id === draftId) : allDrafts[0];
      if (!draft) return;
      const byId = new Map(allQuestions.map((q) => [q.id, q]));
      const resolved = draft.questionIds.map((id) => byId.get(id)).filter((q): q is Question => Boolean(q));
      if (resolved.length === 0) {
        handleClearDraft(draft.id);
        return;
      }
      setActiveQuiz({
        sessionKey: draft.id,
        title: draft.title,
        subjectId: draft.subjectId,
        topicId: draft.topicId,
        mode: draft.mode,
        questions: resolved,
        durationMinutes: draft.durationMinutes,
        initialDraft: draft,
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activeProfile, allQuestions, handleClearDraft],
  );

  const handleToggleReadTopic = useCallback(
    (topicId: string) => {
      updateActiveProfile((prev) => {
        const exists = prev.readTopicIds.includes(topicId);
        return {
          ...prev,
          readTopicIds: exists
            ? prev.readTopicIds.filter((id) => id !== topicId)
            : [...prev.readTopicIds, topicId],
        };
      });
    },
    [updateActiveProfile],
  );

  const handleToggleBookmark = useCallback(
    (questionId: string) => {
      updateActiveProfile((prev) => {
        const exists = prev.bookmarkedQuestionIds.includes(questionId);
        return {
          ...prev,
          bookmarkedQuestionIds: exists
            ? prev.bookmarkedQuestionIds.filter((id) => id !== questionId)
            : [...prev.bookmarkedQuestionIds, questionId],
        };
      });
    },
    [updateActiveProfile],
  );

  const handleToggleKnownFlashcard = useCallback(
    (cardId: string) => {
      updateActiveProfile((prev) => {
        const exists = prev.knownFlashcardIds.includes(cardId);
        return {
          ...prev,
          knownFlashcardIds: exists
            ? prev.knownFlashcardIds.filter((id) => id !== cardId)
            : [...prev.knownFlashcardIds, cardId],
        };
      });
    },
    [updateActiveProfile],
  );

  const handleUpdateNote = useCallback(
    (topicId: string, note: string) => {
      updateActiveProfile((prev) => ({
        ...prev,
        notes: { ...prev.notes, [topicId]: note },
      }));
    },
    [updateActiveProfile],
  );

  const handleLoadDemo = useCallback(() => {
    updateActiveProfile((prev) => buildSampleProfileHistory(prev, SUBJECTS));
  }, [updateActiveProfile]);

  const handleOpenTools = useCallback((tab?: ToolsTab) => {
    if (tab) setToolsTab(tab);
    setActiveQuiz(null);
    setActiveView('tools');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleExportJson = useCallback(() => {
    const blob = new Blob([exportStateJson(appState)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `m603-midterm-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [appState]);

  const handleImportJson = useCallback((raw: string): boolean => {
    const parsed = parseImportedState(raw);
    if (!parsed) return false;
    setAppState(parsed);
    return true;
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f8fa] text-slate-900">
      <TopBar
        activeView={activeView}
        onSelectView={(v) => {
          setActiveQuiz(null);
          setActiveView(v);
        }}
        activeProfile={activeProfile}
        onOpenProfiles={() => setShowProfiles(true)}
        onOpenExcluded={() => setShowExcluded(true)}
      />

      <main className="mx-auto w-full max-w-[1380px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <RouteChunkBoundary key={activeQuiz ? `quiz-${activeQuiz.sessionKey}` : activeView}>
          <Suspense
            fallback={(
              <div className="flex min-h-48 items-center justify-center rounded-2xl border border-slate-200 bg-white p-6 text-sm font-medium text-slate-600" role="status">
                กำลังเปิดหน้าที่เลือก…
              </div>
            )}
          >
          {activeQuiz ? (
          <QuizEngine
            key={activeQuiz.sessionKey}
            title={activeQuiz.title}
            subjectId={activeQuiz.subjectId}
            topicId={activeQuiz.topicId}
            mode={activeQuiz.mode}
            questions={activeQuiz.questions}
            durationMinutes={activeQuiz.durationMinutes}
            initialDraft={activeQuiz.initialDraft}
            bookmarkedIds={activeProfile.bookmarkedQuestionIds}
            onToggleBookmark={handleToggleBookmark}
            onCompleteSession={handleCompleteSession}
            onSaveDraft={handleSaveDraft}
            onClearDraft={handleClearDraft}
            onExportJson={handleExportJson}
            lastSavedAt={activeProfile.lastSavedAt}
            onExit={() => {
              setActiveQuiz(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            getSubjectName={getSubjectName}
            getHint={getHint}
          />
        ) : activeView === 'dashboard' ? (
          <DashboardView
            profile={activeProfile}
            subjects={SUBJECTS}
            report={report}
            onOpenSubject={handleOpenSubject}
            onStartQuiz={handleStartQuiz}
            onOpenExam={() => setActiveView('exam')}
            onOpenTools={handleOpenTools}
            onOpenAnalytics={() => setActiveView('analytics')}
            onOpenExcluded={() => setShowExcluded(true)}
            onLoadDemo={handleLoadDemo}
            onResumeDraft={handleResumeDraft}
            onDiscardDraft={handleClearDraft}
            onExportJson={handleExportJson}
            onImportJson={handleImportJson}
            lastSavedAt={activeProfile.lastSavedAt}
          />
        ) : activeView === 'subjects' ? (
          <SubjectDetailView
            subjects={SUBJECTS}
            selectedSubjectId={selectedSubjectId}
            selectedTopicId={selectedTopicId}
            profile={activeProfile}
            onSelectSubject={(id) => {
              const subj = getSubjectById(id) ?? SUBJECTS[0];
              setSelectedSubjectId(subj.id);
              setSelectedTopicId(subj.topics[0].id);
            }}
            onSelectTopic={setSelectedTopicId}
            onToggleReadTopic={handleToggleReadTopic}
            onStartQuiz={handleStartQuiz}
            onUpdateNote={handleUpdateNote}
            onBackDashboard={() => setActiveView('dashboard')}
          />
        ) : activeView === 'exam' ? (
          <ExamSetupView
            subjects={SUBJECTS}
            report={report}
            onStartExam={handleStartExam}
          />
        ) : activeView === 'tools' ? (
          <ToolsView
            initialTab={toolsTab}
            flashcards={allFlashcards}
            profile={activeProfile}
            onToggleKnownFlashcard={handleToggleKnownFlashcard}
          />
        ) : activeView === 'cheatsheet' ? (
          <CheatSheetView subjects={SUBJECTS} onOpenTopic={handleOpenSubject} />
        ) : (
          <AnalyticsView
            profile={activeProfile}
            report={report}
            allQuestions={allQuestions}
            onStartRetry={handleStartRetry}
            onStartWeaknessDrill={handleStartWeaknessDrill}
            onOpenTopic={handleOpenSubject}
            onLoadDemo={handleLoadDemo}
            onOpenProfiles={() => setShowProfiles(true)}
            getSubjectName={getSubjectName}
          />
        )}
          </Suspense>
        </RouteChunkBoundary>
      </main>

      <footer className="app-footer border-t border-slate-200 bg-white mt-12">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            ติวกลางภาค ม.6/603 ภาคเรียนที่ 2/2569 · รวมเฉพาะ 11 วิชาที่สอบข้อเขียนแบบละเอียดสูงสุด ({allQuestions.length} ข้อ)
          </p>
          <button
            type="button"
            onClick={() => setShowExcluded(true)}
            className="text-left sm:text-right font-medium text-[#16324f] hover:underline"
          >
            ดูรายชื่อ {EXCLUDED_SUBJECTS.length} วิชาที่ตัดทิ้ง
          </button>
        </div>
      </footer>

      <ExcludedModal
        open={showExcluded}
        onClose={() => setShowExcluded(false)}
        excludedSubjects={EXCLUDED_SUBJECTS}
      />

      <ProfileModal
        open={showProfiles}
        onClose={() => setShowProfiles(false)}
        profiles={appState.profiles}
        activeProfile={activeProfile}
        lastSavedAt={activeProfile.lastSavedAt}
        onSwitchProfile={(profileId) =>
          setAppState((prev) => ({ ...prev, activeProfileId: profileId }))
        }
        onCreateProfile={(name, seat) => {
          const created = createNewProfile(name, seat);
          setAppState((prev) => ({
            ...prev,
            activeProfileId: created.id,
            profiles: [...prev.profiles, created],
          }));
        }}
        onRenameProfile={(profileId, name, seat) =>
          setAppState((prev) => ({
            ...prev,
            profiles: prev.profiles.map((p) =>
              p.id === profileId ? { ...p, name, seatNumber: seat || undefined } : p,
            ),
          }))
        }
        onUpdateTarget={(profileId, targetPct) =>
          setAppState((prev) => ({
            ...prev,
            profiles: prev.profiles.map((p) =>
              p.id === profileId ? { ...p, targetScorePct: targetPct } : p,
            ),
          }))
        }
        onDeleteProfile={(profileId) =>
          setAppState((prev) => {
            if (prev.profiles.length <= 1) return prev;
            const remaining = prev.profiles.filter((p) => p.id !== profileId);
            return {
              ...prev,
              activeProfileId:
                prev.activeProfileId === profileId ? remaining[0].id : prev.activeProfileId,
              profiles: remaining,
            };
          })
        }
        onResetProfile={(profileId) =>
          setAppState((prev) => ({
            ...prev,
            profiles: prev.profiles.map((p) =>
              p.id === profileId
                ? {
                    ...p,
                    attempts: [],
                    sessions: [],
                    readTopicIds: [],
                    bookmarkedQuestionIds: [],
                    knownFlashcardIds: [],
                    notes: {},
                    activeQuizDraft: null,
                    quizDrafts: {},
                    lastSavedAt: Date.now(),
                  }
                : p,
            ),
          }))
        }
        onLoadDemo={handleLoadDemo}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
      />
    </div>
  );
}
