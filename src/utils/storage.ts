import type { AppStateStorage, AttemptRecord, QuizSessionSummary, SavedQuizDraft, StudentProfile, Subject } from '../types/study';

export const STORAGE_KEY = 'm603_midterm_studio_v1';

export function sanitizeQuizDraft(raw: unknown): SavedQuizDraft | null {
  if (!raw || typeof raw !== 'object') return null;
  const d = raw as Partial<SavedQuizDraft>;
  if (
    typeof d.id !== 'string' ||
    typeof d.title !== 'string' ||
    typeof d.subjectId !== 'string' ||
    !Array.isArray(d.questionIds) ||
    d.questionIds.length === 0 ||
    !d.questionIds.every((id) => typeof id === 'string')
  ) {
    return null;
  }
  const mode = d.mode === 'exam' || d.mode === 'retry' || d.mode === 'practice' ? d.mode : 'practice';
  const safeAnswers: Record<string, number> = {};
  if (d.answers && typeof d.answers === 'object') {
    for (const [k, v] of Object.entries(d.answers)) {
      if (typeof v === 'number' && Number.isInteger(v) && v >= 0 && v <= 3) {
        safeAnswers[k] = v;
      }
    }
  }
  const safeFlagged: Record<string, boolean> = {};
  if (d.flagged && typeof d.flagged === 'object') {
    for (const [k, v] of Object.entries(d.flagged)) {
      if (v) safeFlagged[k] = true;
    }
  }
  const safeHints: Record<string, boolean> = {};
  if (d.hintsUsed && typeof d.hintsUsed === 'object') {
    for (const [k, v] of Object.entries(d.hintsUsed)) {
      if (v) safeHints[k] = true;
    }
  }
  const safeTimeMap: Record<string, number> = {};
  if (d.timeSpentMap && typeof d.timeSpentMap === 'object') {
    for (const [k, v] of Object.entries(d.timeSpentMap)) {
      if (typeof v === 'number' && Number.isFinite(v) && v >= 0) {
        safeTimeMap[k] = Math.round(v);
      }
    }
  }
  const durationMinutes =
    typeof d.durationMinutes === 'number' && Number.isFinite(d.durationMinutes) && d.durationMinutes > 0
      ? d.durationMinutes
      : 30;
  const currentIdx =
    typeof d.currentIdx === 'number' && Number.isInteger(d.currentIdx)
      ? Math.max(0, Math.min(d.questionIds.length - 1, d.currentIdx))
      : 0;
  const timeLeftSec =
    typeof d.timeLeftSec === 'number' && Number.isFinite(d.timeLeftSec) && d.timeLeftSec >= 0
      ? Math.round(d.timeLeftSec)
      : durationMinutes * 60;

  return {
    id: d.id,
    title: d.title,
    subjectId: d.subjectId,
    topicId: typeof d.topicId === 'string' ? d.topicId : undefined,
    mode,
    questionIds: d.questionIds,
    durationMinutes,
    currentIdx,
    answers: safeAnswers,
    flagged: safeFlagged,
    hintsUsed: safeHints,
    timeLeftSec,
    timeSpentMap: safeTimeMap,
    sessionStart: typeof d.sessionStart === 'number' && Number.isFinite(d.sessionStart) ? d.sessionStart : Date.now(),
    updatedAt: typeof d.updatedAt === 'number' && Number.isFinite(d.updatedAt) ? d.updatedAt : Date.now(),
  };
}

export function getQuizDraftKey(
  subjectId: string | 'mixed',
  topicId?: string,
  mode: SavedQuizDraft['mode'] = 'practice',
): string {
  if (mode === 'retry') return 'retry';
  if (mode === 'exam') return `exam:${subjectId}`;
  if (topicId) return `topic:${subjectId}:${topicId}`;
  return `subject:${subjectId}`;
}

function collectNormalizedDrafts(
  rawDrafts?: Record<string, SavedQuizDraft> | null,
  legacyDraft?: SavedQuizDraft | null,
): Record<string, SavedQuizDraft> {
  const map: Record<string, SavedQuizDraft> = {};
  if (rawDrafts && typeof rawDrafts === 'object') {
    for (const raw of Object.values(rawDrafts)) {
      const clean = sanitizeQuizDraft(raw);
      if (!clean) continue;
      const key = getQuizDraftKey(clean.subjectId, clean.topicId, clean.mode);
      const existing = map[key];
      if (!existing || clean.updatedAt >= existing.updatedAt) {
        map[key] = clean;
      }
    }
  }
  const cleanLegacy = sanitizeQuizDraft(legacyDraft);
  if (cleanLegacy) {
    const key = getQuizDraftKey(cleanLegacy.subjectId, cleanLegacy.topicId, cleanLegacy.mode);
    const existing = map[key];
    if (!existing || cleanLegacy.updatedAt > existing.updatedAt) {
      map[key] = cleanLegacy;
    }
  }
  return map;
}

function pickNewestDraft(drafts: Record<string, SavedQuizDraft>): SavedQuizDraft | null {
  let newest: SavedQuizDraft | null = null;
  for (const d of Object.values(drafts)) {
    if (!newest || d.updatedAt > newest.updatedAt) {
      newest = d;
    }
  }
  return newest;
}

export function getSortedQuizDrafts(profile: StudentProfile): SavedQuizDraft[] {
  const map = collectNormalizedDrafts(profile.quizDrafts, profile.activeQuizDraft);
  return Object.values(map).sort((a, b) => b.updatedAt - a.updatedAt);
}

export function findMatchingQuizDraft(
  profile: StudentProfile,
  subjectId: string | 'mixed',
  topicId?: string,
  mode: SavedQuizDraft['mode'] = 'practice',
): SavedQuizDraft | null {
  const map = collectNormalizedDrafts(profile.quizDrafts, profile.activeQuizDraft);
  return map[getQuizDraftKey(subjectId, topicId, mode)] ?? null;
}

export function upsertQuizDraft(profile: StudentProfile, draft: SavedQuizDraft): StudentProfile {
  const clean = sanitizeQuizDraft(draft);
  if (!clean) return profile;
  const nextDrafts = collectNormalizedDrafts(profile.quizDrafts, profile.activeQuizDraft);
  const key = getQuizDraftKey(clean.subjectId, clean.topicId, clean.mode);
  nextDrafts[key] = clean;
  return {
    ...profile,
    quizDrafts: nextDrafts,
    activeQuizDraft: pickNewestDraft(nextDrafts),
  };
}

export function removeQuizDraft(profile: StudentProfile, keyOrDraftId?: string): StudentProfile {
  const nextDrafts = collectNormalizedDrafts(profile.quizDrafts, profile.activeQuizDraft);
  if (!keyOrDraftId) {
    const newest = pickNewestDraft(nextDrafts);
    if (newest) {
      delete nextDrafts[getQuizDraftKey(newest.subjectId, newest.topicId, newest.mode)];
    }
  } else {
    delete nextDrafts[keyOrDraftId];
    for (const [k, d] of Object.entries(nextDrafts)) {
      if (d.id === keyOrDraftId) {
        delete nextDrafts[k];
      }
    }
  }
  return {
    ...profile,
    quizDrafts: nextDrafts,
    activeQuizDraft: pickNewestDraft(nextDrafts),
  };
}

export function createNewProfile(name: string, seatNumber = ''): StudentProfile {
  return {
    id: `stu_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim() || 'นักเรียน ม.6/603',
    seatNumber: seatNumber.trim() || undefined,
    createdAt: Date.now(),
    targetScorePct: 80,
    attempts: [],
    sessions: [],
    readTopicIds: [],
    bookmarkedQuestionIds: [],
    knownFlashcardIds: [],
    notes: {},
    activeQuizDraft: null,
    quizDrafts: {},
    lastSavedAt: Date.now(),
  };
}

function normalizeProfile(p: StudentProfile): StudentProfile {
  const quizDrafts = collectNormalizedDrafts(p.quizDrafts, p.activeQuizDraft);
  return {
    ...p,
    attempts: Array.isArray(p.attempts) ? p.attempts : [],
    sessions: Array.isArray(p.sessions) ? p.sessions : [],
    readTopicIds: Array.isArray(p.readTopicIds) ? p.readTopicIds : [],
    bookmarkedQuestionIds: Array.isArray(p.bookmarkedQuestionIds) ? p.bookmarkedQuestionIds : [],
    knownFlashcardIds: Array.isArray(p.knownFlashcardIds) ? p.knownFlashcardIds : [],
    notes: p.notes && typeof p.notes === 'object' ? p.notes : {},
    quizDrafts,
    activeQuizDraft: pickNewestDraft(quizDrafts),
    lastSavedAt: typeof p.lastSavedAt === 'number' ? p.lastSavedAt : undefined,
  };
}

export function loadAppState(): AppStateStorage {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as AppStateStorage;
      if (parsed && Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
        const profiles = parsed.profiles.map(normalizeProfile);
        const activeExists = profiles.some((p) => p.id === parsed.activeProfileId);
        return {
          version: 1,
          activeProfileId: activeExists ? parsed.activeProfileId : profiles[0].id,
          profiles,
        };
      }
    }
  } catch {
    // ignore storage errors
  }
  const initial = createNewProfile('นักเรียน ม.6/603', '');
  return {
    version: 1,
    activeProfileId: initial.id,
    profiles: [initial],
  };
}

export function saveAppState(state: AppStateStorage): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function exportStateJson(state: AppStateStorage): string {
  const payload = {
    ...state,
    exportedAt: new Date().toISOString(),
    app: 'm603-midterm-study-studio',
  };
  return JSON.stringify(payload, null, 2);
}

export function parseImportedState(raw: string): AppStateStorage | null {
  try {
    const parsed = JSON.parse(raw) as Partial<AppStateStorage>;
    if (!parsed || !Array.isArray(parsed.profiles) || parsed.profiles.length === 0) return null;
    for (const p of parsed.profiles) {
      if (!p || typeof p.id !== 'string' || typeof p.name !== 'string' || !Array.isArray(p.attempts)) {
        return null;
      }
    }
    const profiles = parsed.profiles.map((p) => normalizeProfile(p as StudentProfile));
    return {
      version: 1,
      activeProfileId: profiles.some((p) => p.id === parsed.activeProfileId)
        ? String(parsed.activeProfileId)
        : profiles[0].id,
      profiles,
    };
  } catch {
    return null;
  }
}

export function formatSavedTime(timestamp?: number): string {
  if (!timestamp || !Number.isFinite(timestamp)) return '';
  try {
    return new Date(timestamp).toLocaleTimeString('th-TH', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  } catch {
    return '';
  }
}

/**
 * Generates deterministic realistic sample history so students can preview
 * progression charts and weakness analytics immediately if they click the demo button.
 */
export function buildSampleProfileHistory(baseProfile: StudentProfile, subjects: Subject[]): StudentProfile {
  const now = Date.now();
  const dayMs = 86_400_000;
  const attempts: AttemptRecord[] = [];
  const sessions: QuizSessionSummary[] = [];
  const readTopicIds = new Set<string>();

  const active = subjects.filter((s) => !s.isPracticalOnly);
  const accuracyTargets: Record<string, number> = {
    'math-stats': 0.58,
    'physics-atomic': 0.72,
    'chem-electro': 0.55,
    'bio-diversity': 0.84,
    'cs-data': 0.78,
    'eng-aimhigh': 0.65,
    'eng-crosscultural': 0.82,
    'eng-essay': 0.75,
    'thai-lang': 0.88,
    'history-thai': 0.76,
    'religion-social': 0.85,
  };

  let sessionCounter = 0;
  for (let dayOffset = 5; dayOffset >= 0; dayOffset--) {
    const batchSubjects = active.filter((_, i) => (i + dayOffset) % 2 === 0).slice(0, 3);
    for (const subj of batchSubjects) {
      sessionCounter += 1;
      const sessionId = `demo_sess_${sessionCounter}`;
      const tsBase = now - dayOffset * dayMs + sessionCounter * 300_000;
      const sampleQs = subj.questions.slice(0, Math.min(6, subj.questions.length));
      let correctCount = 0;
      let totalTime = 0;
      const targetAcc = Math.min(0.95, (accuracyTargets[subj.id] ?? 0.7) + (5 - dayOffset) * 0.03);

      sampleQs.forEach((q, idx) => {
        const roll = ((sessionCounter * 17 + idx * 31 + dayOffset * 13) % 100) / 100;
        const isCorrect = roll < targetAcc;
        const selectedIndex = isCorrect ? q.correctIndex : (q.correctIndex + 1) % 4;
        const timeSpent = 18 + ((idx * 11 + sessionCounter * 7) % 40);
        if (isCorrect) correctCount += 1;
        totalTime += timeSpent;
        readTopicIds.add(q.topicId);

        attempts.push({
          id: `demo_att_${sessionCounter}_${idx}`,
          questionId: q.id,
          subjectId: subj.id,
          topicId: q.topicId,
          selectedIndex,
          correctIndex: q.correctIndex,
          isCorrect,
          timeSpentSec: timeSpent,
          timestamp: tsBase + idx * 45_000,
          sessionId,
          mode: dayOffset === 0 ? 'exam' : 'practice',
        });
      });

      sessions.push({
        id: sessionId,
        title: `ทบทวน${subj.shortName}`,
        subjectId: subj.id,
        mode: dayOffset === 0 ? 'exam' : 'practice',
        totalQuestions: sampleQs.length,
        correctCount,
        accuracy: sampleQs.length > 0 ? Math.round((correctCount / sampleQs.length) * 100) : 0,
        totalTimeSec: totalTime,
        timestamp: tsBase,
      });
    }
  }

  return {
    ...baseProfile,
    attempts,
    sessions,
    readTopicIds: Array.from(readTopicIds),
    lastSavedAt: Date.now(),
  };
}
