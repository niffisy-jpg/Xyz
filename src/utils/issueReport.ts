export const GITHUB_ISSUES_URL = 'https://github.com/niffisy-jpg/Xyz/issues/new';

export function buildQuestionIssueUrl(question: {
  id: string;
  subjectId: string;
  subjectName: string;
  prompt: string;
}): string {
  const url = new URL(GITHUB_ISSUES_URL);
  url.searchParams.set('title', `[คลังข้อสอบ] แจ้งจุดผิด: ${question.subjectName} · ${question.id}`);
  url.searchParams.set(
    'body',
    [
      '## รายงานจุดผิดของโจทย์',
      `- วิชา: ${question.subjectName} (${question.subjectId})`,
      `- รหัสข้อ: ${question.id}`,
      `- โจทย์: ${question.prompt}`,
      '',
      '## จุดที่คิดว่าคลาดเคลื่อน',
      '<!-- อธิบายตัวเลือก/เฉลย/คำใบ้ที่พบปัญหา และแนบแหล่งอ้างอิงถ้ามี -->',
      '',
      '## คำตอบหรือวิธีแก้ที่เสนอ (ถ้ามี)',
      '',
    ].join('\n'),
  );
  return url.toString();
}
