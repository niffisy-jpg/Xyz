import type {
  DailyProgressPoint,
  StudentProfile,
  Subject,
  SubjectMastery,
  TopicMastery,
  WeaknessReport,
} from '../types/study';

export function formatThaiDateShort(dateKey: string): string {
  const parts = dateKey.split('-').map(Number);
  if (parts.length !== 3) return dateKey;
  const [, month, day] = parts;
  const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  return `${day} ${months[month - 1] ?? ''}`;
}

export function toLocalDateKey(timestamp: number): string {
  const d = new Date(timestamp);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function classifyStatus(attempts: number, accuracy: number): 'unstarted' | 'weak' | 'developing' | 'strong' {
  if (attempts === 0) return 'unstarted';
  if (accuracy < 60) return 'weak';
  if (accuracy < 80) return 'developing';
  return 'strong';
}

export function computeStreakDays(timestamps: number[], now = Date.now()): number {
  if (timestamps.length === 0) return 0;
  const uniqueDays = new Set(timestamps.map((ts) => toLocalDateKey(ts)));
  let streak = 0;
  const cursor = new Date(now);
  cursor.setHours(12, 0, 0, 0);

  // If no activity today, allow streak starting from yesterday
  if (!uniqueDays.has(toLocalDateKey(cursor.getTime()))) {
    cursor.setDate(cursor.getDate() - 1);
    if (!uniqueDays.has(toLocalDateKey(cursor.getTime()))) {
      return 0;
    }
  }

  while (uniqueDays.has(toLocalDateKey(cursor.getTime()))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function buildWeaknessReport(profile: StudentProfile, subjects: Subject[], now = Date.now()): WeaknessReport {
  const activeSubjects = subjects.filter((s) => !s.isPracticalOnly);
  const readSet = new Set(profile.readTopicIds);

  // Track latest attempt per question to accurately identify currently wrong questions
  const latestByQuestion = new Map<string, boolean>();
  const uniqueQuestionIds = new Set<string>();
  const topicAgg = new Map<string, { attempts: number; correct: number; timeSum: number }>();
  const subjectAgg = new Map<string, { attempts: number; correct: number; uniqueQ: Set<string> }>();
  const dailyAgg = new Map<string, { attempts: number; correct: number }>();

  let overallCorrect = 0;
  let totalTimeSec = 0;

  const sortedAttempts = [...profile.attempts].sort((a, b) => a.timestamp - b.timestamp);

  for (const att of sortedAttempts) {
    uniqueQuestionIds.add(att.questionId);
    latestByQuestion.set(att.questionId, att.isCorrect);
    if (att.isCorrect) overallCorrect += 1;
    totalTimeSec += att.timeSpentSec || 0;

    const tKey = `${att.subjectId}::${att.topicId}`;
    const prevT = topicAgg.get(tKey) ?? { attempts: 0, correct: 0, timeSum: 0 };
    prevT.attempts += 1;
    if (att.isCorrect) prevT.correct += 1;
    prevT.timeSum += att.timeSpentSec || 0;
    topicAgg.set(tKey, prevT);

    const prevS = subjectAgg.get(att.subjectId) ?? { attempts: 0, correct: 0, uniqueQ: new Set<string>() };
    prevS.attempts += 1;
    if (att.isCorrect) prevS.correct += 1;
    prevS.uniqueQ.add(att.questionId);
    subjectAgg.set(att.subjectId, prevS);

    const dayKey = toLocalDateKey(att.timestamp);
    const prevD = dailyAgg.get(dayKey) ?? { attempts: 0, correct: 0 };
    prevD.attempts += 1;
    if (att.isCorrect) prevD.correct += 1;
    dailyAgg.set(dayKey, prevD);
  }

  const wrongQuestionIds = Array.from(latestByQuestion.entries())
    .filter(([, ok]) => !ok)
    .map(([qId]) => qId);

  const topicStats: TopicMastery[] = [];
  const subjectStats: SubjectMastery[] = [];
  let totalQuestionsInBank = 0;
  let totalTopics = 0;
  let totalTopicsRead = 0;

  for (const subj of activeSubjects) {
    totalQuestionsInBank += subj.questions.length;
    totalTopics += subj.topics.length;
    const readInSubj = subj.topics.filter((t) => readSet.has(t.id)).length;
    totalTopicsRead += readInSubj;

    const sAgg = subjectAgg.get(subj.id) ?? { attempts: 0, correct: 0, uniqueQ: new Set<string>() };
    const accuracy = sAgg.attempts > 0 ? Math.round((sAgg.correct / sAgg.attempts) * 100) : 0;
    const coveragePct =
      subj.questions.length > 0 ? Math.round((sAgg.uniqueQ.size / subj.questions.length) * 100) : 0;
    const readRatio = subj.topics.length > 0 ? readInSubj / subj.topics.length : 0;
    const masteryScore =
      sAgg.attempts > 0 ? Math.round(accuracy * 0.72 + (coveragePct / 100) * 18 + readRatio * 10) : Math.round(readRatio * 15);

    subjectStats.push({
      subjectId: subj.id,
      code: subj.code,
      name: subj.name,
      shortName: subj.shortName,
      accentColor: subj.accentColor,
      attempts: sAgg.attempts,
      correct: sAgg.correct,
      accuracy,
      readTopics: readInSubj,
      totalTopics: subj.topics.length,
      totalQuestionsInBank: subj.questions.length,
      uniqueAttempted: sAgg.uniqueQ.size,
      coveragePct,
      masteryScore,
      status: classifyStatus(sAgg.attempts, accuracy),
      examWeight: subj.blueprint.totalScore,
    });

    for (const topic of subj.topics) {
      const tAgg = topicAgg.get(`${subj.id}::${topic.id}`) ?? { attempts: 0, correct: 0, timeSum: 0 };
      const tAcc = tAgg.attempts > 0 ? Math.round((tAgg.correct / tAgg.attempts) * 100) : 0;
      const isRead = readSet.has(topic.id);
      const tMastery =
        tAgg.attempts > 0
          ? Math.round(tAcc * 0.8 + (isRead ? 10 : 0) + Math.min(tAgg.attempts, 5) * 2)
          : isRead
            ? 20
            : 0;
      topicStats.push({
        subjectId: subj.id,
        subjectShortName: subj.shortName,
        subjectCode: subj.code,
        topicId: topic.id,
        topicTitle: topic.title,
        attempts: tAgg.attempts,
        correct: tAgg.correct,
        accuracy: tAcc,
        avgTimeSec: tAgg.attempts > 0 ? Math.round(tAgg.timeSum / tAgg.attempts) : 0,
        masteryScore: Math.min(100, tMastery),
        status: classifyStatus(tAgg.attempts, tAcc),
        isRead,
      });
    }
  }

  const weakTopics = topicStats
    .filter((t) => t.status === 'weak' || (t.status === 'developing' && t.accuracy < 75))
    .sort((a, b) => a.accuracy - b.accuracy || b.attempts - a.attempts);

  const strongTopics = topicStats
    .filter((t) => t.status === 'strong')
    .sort((a, b) => b.accuracy - a.accuracy || b.attempts - a.attempts);

  // Build 7-day rolling progress series ending at `now`
  const progressSeries: DailyProgressPoint[] = [];
  const endDay = new Date(now);
  endDay.setHours(12, 0, 0, 0);
  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date(endDay);
    d.setDate(endDay.getDate() - offset);
    const key = toLocalDateKey(d.getTime());
    const agg = dailyAgg.get(key) ?? { attempts: 0, correct: 0 };
    progressSeries.push({
      dateKey: key,
      label: formatThaiDateShort(key),
      attempts: agg.attempts,
      correct: agg.correct,
      accuracy: agg.attempts > 0 ? Math.round((agg.correct / agg.attempts) * 100) : 0,
    });
  }

  const sessionTrend = [...profile.sessions]
    .sort((a, b) => a.timestamp - b.timestamp)
    .slice(-12)
    .map((s, idx) => ({
      label: `ครั้ง ${idx + 1}`,
      accuracy: Math.round(s.accuracy),
      title: s.title,
      timestamp: s.timestamp,
    }));

  // Prioritized recommendations
  const recommendations: WeaknessReport['recommendations'] = [];
  for (const wt of weakTopics.slice(0, 3)) {
    recommendations.push({
      title: `${wt.subjectShortName}: ${wt.topicTitle}`,
      reason: `ความแม่นยำ ${wt.accuracy}% จาก ${wt.attempts} ข้อ — ควรทบทวนทริคจำและฝึกเพิ่ม`,
      subjectId: wt.subjectId,
      topicId: wt.topicId,
      actionType: wt.isRead ? 'quiz' : 'lesson',
    });
  }
  if (recommendations.length < 3) {
    const unstartedPriority = topicStats.filter(
      (t) => t.status === 'unstarted' && !recommendations.some((r) => r.topicId === t.topicId),
    );
    const priorityOrder = ['math-stats', 'eng-aimhigh', 'physics-atomic', 'chem-electro', 'bio-diversity'];
    unstartedPriority.sort((a, b) => {
      const ia = priorityOrder.indexOf(a.subjectId);
      const ib = priorityOrder.indexOf(b.subjectId);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
    for (const ut of unstartedPriority.slice(0, 3 - recommendations.length)) {
      recommendations.push({
        title: `${ut.subjectShortName}: ${ut.topicTitle}`,
        reason: 'ยังไม่ได้ฝึกหัวข้อนี้ แนะนำเริ่มอ่านสรุป Zero to Hero ก่อนทำโจทย์',
        subjectId: ut.subjectId,
        topicId: ut.topicId,
        actionType: 'lesson',
      });
    }
  }

  const overallAttempts = profile.attempts.length;
  const overallAccuracy = overallAttempts > 0 ? Math.round((overallCorrect / overallAttempts) * 100) : 0;

  return {
    overallAttempts,
    overallCorrect,
    overallAccuracy,
    uniqueQuestionsAnswered: uniqueQuestionIds.size,
    totalQuestionsInBank,
    totalTopicsRead,
    totalTopics,
    streakDays: computeStreakDays(
      profile.attempts.map((a) => a.timestamp),
      now,
    ),
    avgTimeSec: overallAttempts > 0 ? Math.round(totalTimeSec / overallAttempts) : 0,
    wrongQuestionIds,
    subjectStats,
    topicStats,
    weakTopics,
    strongTopics,
    progressSeries,
    sessionTrend,
    recommendations,
  };
}
