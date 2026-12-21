export type SubjectGroup = 'math' | 'science' | 'english' | 'thai_social' | 'art';

export interface ExamBlueprint {
  objectiveCount?: number;
  objectiveScore?: number;
  subjectiveCount?: number;
  subjectiveScore?: number;
  totalScore: number;
  durationMinutes: number;
  note?: string;
}

export interface LessonTable {
  title?: string;
  headers: string[];
  rows: string[][];
}

export interface WorkedExample {
  problem: string;
  steps: string[];
  answer: string;
  trapWarning?: string;
}

export interface LessonImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface LessonSection {
  heading: string;
  body?: string[];
  bullets?: string[];
  formula?: string;
  formulaNote?: string;
  formulaVars?: { symbol: string; meaning: string; unit?: string }[];
  table?: LessonTable;
  image?: LessonImage;
  images?: LessonImage[];
  origin?: {
    title?: string;
    steps: string[];
    insight?: string;
  };
  callout?: {
    kind: 'tip' | 'warning' | 'exam' | 'origin' | 'fun';
    title: string;
    content: string;
  };
}

export interface MemoryTrick {
  title: string;
  phrase: string;
  explanation: string;
}

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  hint?: string;
  category: string;
}

export interface ShortcutItem {
  title: string;
  formula: string;
  note: string;
}

export interface Topic {
  id: string;
  title: string;
  subtitle: string;
  examWeightLabel?: string;
  zeroToHeroIntro: string;
  sections: LessonSection[];
  shortcuts?: ShortcutItem[];
  memoryTricks: MemoryTrick[];
  workedExamples?: WorkedExample[];
  flashcards?: FlashcardItem[];
  sourceTag: 'pdf' | 'external' | 'mixed';
}

export interface Question {
  id: string;
  subjectId: string;
  topicId: string;
  difficulty: 'zero' | 'standard' | 'hero';
  prompt: string;
  passage?: string;
  table?: LessonTable;
  image?: LessonImage;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string[];
  hint?: string;
  trick?: string;
  examTag?: string;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  shortName: string;
  teacher?: string;
  group: SubjectGroup;
  rooms: string;
  accentColor: string;
  isPracticalOnly?: boolean;
  priority: 1 | 2 | 3;
  summary: string;
  blueprint: ExamBlueprint;
  topics: Topic[];
  questions: Question[];
  hasExternalSupplement?: boolean;
  externalNote?: string;
}

export interface ExcludedSubject {
  code: string;
  name: string;
  rooms: string;
  reason: string;
}

export interface AttemptRecord {
  id: string;
  questionId: string;
  subjectId: string;
  topicId: string;
  selectedIndex: number;
  correctIndex: number;
  isCorrect: boolean;
  timeSpentSec: number;
  timestamp: number;
  sessionId: string;
  mode: 'practice' | 'exam' | 'retry';
}

export interface QuizSessionSummary {
  id: string;
  title: string;
  subjectId: string | 'mixed';
  topicId?: string;
  mode: 'practice' | 'exam' | 'retry';
  totalQuestions: number;
  correctCount: number;
  accuracy: number;
  totalTimeSec: number;
  timestamp: number;
}

export interface SavedQuizDraft {
  id: string;
  title: string;
  subjectId: string | 'mixed';
  topicId?: string;
  mode: 'practice' | 'exam' | 'retry';
  questionIds: string[];
  durationMinutes: number;
  currentIdx: number;
  answers: Record<string, number>;
  flagged: Record<string, boolean>;
  hintsUsed: Record<string, boolean>;
  timeLeftSec: number;
  timeSpentMap: Record<string, number>;
  sessionStart: number;
  updatedAt: number;
}

export interface StudentProfile {
  id: string;
  name: string;
  seatNumber?: string;
  createdAt: number;
  targetScorePct: number;
  attempts: AttemptRecord[];
  sessions: QuizSessionSummary[];
  readTopicIds: string[];
  bookmarkedQuestionIds: string[];
  knownFlashcardIds: string[];
  notes: Record<string, string>;
  activeQuizDraft?: SavedQuizDraft | null;
  quizDrafts?: Record<string, SavedQuizDraft>;
  lastSavedAt?: number;
}

export interface AppStateStorage {
  version: number;
  activeProfileId: string;
  profiles: StudentProfile[];
}

export interface TopicMastery {
  subjectId: string;
  subjectShortName: string;
  subjectCode: string;
  topicId: string;
  topicTitle: string;
  attempts: number;
  correct: number;
  accuracy: number;
  avgTimeSec: number;
  masteryScore: number;
  status: 'unstarted' | 'weak' | 'developing' | 'strong';
  isRead: boolean;
}

export interface SubjectMastery {
  subjectId: string;
  code: string;
  name: string;
  shortName: string;
  accentColor: string;
  attempts: number;
  correct: number;
  accuracy: number;
  readTopics: number;
  totalTopics: number;
  totalQuestionsInBank: number;
  uniqueAttempted: number;
  coveragePct: number;
  masteryScore: number;
  status: 'unstarted' | 'weak' | 'developing' | 'strong';
  examWeight: number;
}

export interface DailyProgressPoint {
  dateKey: string;
  label: string;
  attempts: number;
  correct: number;
  accuracy: number;
}

export interface WeaknessReport {
  overallAttempts: number;
  overallCorrect: number;
  overallAccuracy: number;
  uniqueQuestionsAnswered: number;
  totalQuestionsInBank: number;
  totalTopicsRead: number;
  totalTopics: number;
  streakDays: number;
  avgTimeSec: number;
  wrongQuestionIds: string[];
  subjectStats: SubjectMastery[];
  topicStats: TopicMastery[];
  weakTopics: TopicMastery[];
  strongTopics: TopicMastery[];
  progressSeries: DailyProgressPoint[];
  sessionTrend: { label: string; accuracy: number; title: string; timestamp: number }[];
  recommendations: { title: string; reason: string; subjectId: string; topicId: string; actionType: 'lesson' | 'quiz' }[];
}

export type AppView = 'dashboard' | 'subjects' | 'exam' | 'tools' | 'analytics' | 'cheatsheet';
