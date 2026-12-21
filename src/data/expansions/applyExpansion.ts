import type { LessonSection, Question, ShortcutItem, Subject, WorkedExample } from '../../types/study';

export interface TopicExpansion {
  extraIntro?: string;
  extraSections?: LessonSection[];
  shortcuts: ShortcutItem[];
  extraWorkedExamples?: WorkedExample[];
}

export interface SubjectExpansion {
  topics: Record<string, TopicExpansion>;
  extraQuestions: Question[];
}

export function applyExpansion(subject: Subject, expansion: SubjectExpansion): Subject {
  return {
    ...subject,
    topics: subject.topics.map((topic) => {
      const ext = expansion.topics[topic.id];
      if (!ext) return topic;
      return {
        ...topic,
        zeroToHeroIntro: ext.extraIntro
          ? `${topic.zeroToHeroIntro}\n\n${ext.extraIntro}`
          : topic.zeroToHeroIntro,
        sections: ext.extraSections
          ? [...topic.sections, ...ext.extraSections]
          : topic.sections,
        shortcuts: [...(topic.shortcuts ?? []), ...ext.shortcuts],
        workedExamples: ext.extraWorkedExamples
          ? [...(topic.workedExamples ?? []), ...ext.extraWorkedExamples]
          : topic.workedExamples,
      };
    }),
    questions: [...subject.questions, ...expansion.extraQuestions],
  };
}
