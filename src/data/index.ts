import type { FlashcardItem, Question, Subject } from '../types/study';
import { mathStatsSubject } from './subjects/mathStats';
import { physicsAtomicSubject } from './subjects/physicsAtomic';
import { chemistryElectroSubject } from './subjects/chemistryElectro';
import { biologyBiodiversitySubject } from './subjects/biologyBiodiversity';
import { computingScienceSubject } from './subjects/computingScience';
import { englishAimHighSubject } from './subjects/englishAimHigh';
import { englishCrossCulturalSubject } from './subjects/englishCrossCultural';
import { englishEssaySubject } from './subjects/englishEssay';
import { thaiLangSubject } from './subjects/thaiLang';
import { historyThaiSubject } from './subjects/historyThai';
import { religionSocialSubject } from './subjects/religionSocial';
import { applyExpansion } from './expansions/applyExpansion';
import { mathStatsExpansion } from './expansions/mathStatsExt';
import { physicsAtomicExpansion } from './expansions/physicsAtomicExt';
import { chemistryElectroExpansion } from './expansions/chemistryElectroExt';
import { biologyBiodiversityExpansion } from './expansions/biologyBiodiversityExt';
import { computingScienceExpansion } from './expansions/computingScienceExt';
import { englishAimHighExpansion } from './expansions/englishAimHighExt';
import { englishCrossCulturalExpansion } from './expansions/englishCrossCulturalExt';
import { englishEssayExpansion } from './expansions/englishEssayExt';
import { thaiLangExpansion } from './expansions/thaiLangExt';
import { historyThaiExpansion } from './expansions/historyThaiExt';
import { religionSocialExpansion } from './expansions/religionSocialExt';

export const SUBJECTS: Subject[] = [
  applyExpansion(mathStatsSubject, mathStatsExpansion),
  applyExpansion(physicsAtomicSubject, physicsAtomicExpansion),
  applyExpansion(chemistryElectroSubject, chemistryElectroExpansion),
  applyExpansion(biologyBiodiversitySubject, biologyBiodiversityExpansion),
  applyExpansion(computingScienceSubject, computingScienceExpansion),
  applyExpansion(englishAimHighSubject, englishAimHighExpansion),
  applyExpansion(englishCrossCulturalSubject, englishCrossCulturalExpansion),
  applyExpansion(englishEssaySubject, englishEssayExpansion),
  applyExpansion(thaiLangSubject, thaiLangExpansion),
  applyExpansion(historyThaiSubject, historyThaiExpansion),
  applyExpansion(religionSocialSubject, religionSocialExpansion),
];

export const EXAM_SUBJECTS: Subject[] = SUBJECTS;

export function getSubjectById(id: string): Subject | undefined {
  return SUBJECTS.find((s) => s.id === id);
}

export function getAllQuestions(): Question[] {
  return SUBJECTS.flatMap((s) => s.questions);
}

export function getAllFlashcards(): FlashcardItem[] {
  const fromTopics: FlashcardItem[] = SUBJECTS.flatMap((s) =>
    s.topics.flatMap((t) => t.flashcards ?? []),
  );
  // Add auto-derived memory trick flashcards for broad multi-subject recall
  const fromTricks: FlashcardItem[] = [
    { id: 'fc-tr-1', category: 'ฟิสิกส์อะตอม', front: 'สูตรลัดแปลงพลังงาน eV ↔ ความยาวคลื่น nm', back: 'E(eV) = 1240 / λ(nm)' },
    { id: 'fc-tr-2', category: 'ฟิสิกส์อะตอม', front: '5 อนุกรมไฮโดรเจน เรียง n_f = 1..5', back: 'Lyman (UV) • Balmer (Visible) • Paschen / Brackett / Pfund (IR)' },
    { id: 'fc-tr-3', category: 'เคมีไฟฟ้า', front: 'ขั้วแอโนด vs แคโทด ในเซลล์กัลวานิก', back: 'Anode (−) = Oxidation จ่าย e⁻ | Cathode (+) = Reduction รับ e⁻' },
    { id: 'fc-tr-4', category: 'ชีววิทยา', front: '2 ไฟลัมสัตว์ที่เป็น Deuterostome เท่านั้น', back: 'Echinodermata (ดาวทะเล/เม่น) และ Chordata' },
    { id: 'fc-tr-5', category: 'ชีววิทยา', front: 'ผนังเซลล์ Diatom / Fungi / Bacteria / Plant', back: 'Diatom=Silica | Fungi=Chitin | Bacteria=Peptidoglycan | Plant=Cellulose' },
    { id: 'fc-tr-6', category: 'ประวัติศาสตร์', front: 'พ.ศ. → ค.ศ. / ร.ศ. / จ.ศ. / ม.ศ.', back: '−543 / −2324 / −1181 / −621' },
    { id: 'fc-tr-7', category: 'คณิตสถิติ', front: 'สมบัติการแปลงข้อมูล y = ax + b ต่อ x̄, s, s², Z', back: 'ȳ = ax̄+b | sᵧ = |a|sₓ | sᵧ² = a²sₓ² | Zᵧ = Zₓ (เมื่อ a>0)' },
    { id: 'fc-tr-8', category: 'อังกฤษอ่าน-เขียน 6', front: 'ความแตกต่างระหว่าง despite กับ although', back: 'despite / in spite of + Noun/V-ing (ห้ามมี of หลัง despite!) | although + S+V' },
    { id: 'fc-tr-9', category: 'เคมีไฟฟ้า', front: 'สูตร Latimer รวมครึ่งเซลล์ & สมการ Nernst (25°C)', back: 'E°₃ = (n₁E°₁ + n₂E°₂) / n₃ · E_cell = E°cell − (0.0592/n) log Q · ΔG° = −nFE°' },
    { id: 'fc-tr-10', category: 'เคมีไฟฟ้า', front: 'กฎฟาราเดย์ต่ออนุกรม & กลไกสนิมเหล็กบนหยดน้ำ', back: 'อนุกรม: n₁z₁ = n₂z₂ · กลางหยดน้ำ = Anode (Fe→Fe²⁺) · ขอบหยดน้ำ = Cathode (O₂→OH⁻ สีชมพู)' },
    { id: 'fc-tr-11', category: 'อังกฤษอ่าน-เขียน 6', front: 'Hamburger Model & Rule of Three ในเรียงความ 5 ย่อหน้า', back: 'Top Bun: Intro (H-B-T) · Fillings: Body 1–3 (TS-E&E-CS) · Bottom Bun: Concl (Restate-Sum-Final)' },
    { id: 'fc-tr-12', category: 'อังกฤษอ่าน-เขียน 6', front: 'จับผิด 3 ข้อผิดพลาดประโยค (พาร์ต 4)', back: 'Run-on/Comma Splice = S+V ชนหรือคั่นด้วย , เดี่ยว · Fragment = ไม่ครบ S+V แท้ · Dangling = ประธานหลัง , ไม่ใช่ผู้ทำ!' },
    { id: 'fc-tr-13', category: 'คณิตสถิติ', front: 'ทำไมความแปรปรวนกลุ่มตัวอย่างต้องหาร n − 1 (Bessel’s correction)?', back: 'เพราะใช้ x̄ ของตัวอย่างแทน μ จริง ทำให้ระยะห่างดูน้อยเกินจริง การหาร n − 1 จึงช่วยชดเชยให้เป็นค่าประมาณไม่เอนเอียง' },
    { id: 'fc-tr-14', category: 'คณิตสถิติ', front: 'ทำไมค่ามาตรฐาน Z ถึงไม่มีหน่วยและเอาไว้เทียบข้ามวิชาได้?', back: 'เพราะเศษ (x − x̄) และส่วน (s) มีหน่วยเดียวกันจึงตัดกันหมด เหลือบอกแค่ว่าห่างจากค่าเฉลี่ยกี่เท่าของ SD' },
    { id: 'fc-tr-15', category: 'คณิตสถิติ', front: 'ที่มาของ Q.D. = (Q₃ − Q₁) / 2', back: 'IQR = Q₃ − Q₁ คือกว้างของข้อมูล 50% ตรงกลาง การหาร 2 จึงวัดระยะเฉลี่ยจากมัธยฐานออกไปสองข้าง ทนต่อค่าสุดโต่งได้ดี' },
    { id: 'fc-tr-16', category: 'เคมีไฟฟ้า', front: 'สีของแฮโลเจนในชั้น CCl₄ (การสกัดดูปฏิกิริยารีดอกซ์)', back: 'Cl₂ = เหลืองซีด/ไม่มีสี · Br₂ = ส้มน้ำตาล · I₂ = ม่วงสด (ใช้แยกผลได้ชัดเจนในแล็บ!)' },
    { id: 'fc-tr-17', category: 'เคมีไฟฟ้า', front: 'Overvoltage ในอิเล็กโทรลิซิสน้ำเกลือ NaCl(aq) เข้มข้น', back: 'แม้ตาม E° น้ำน่าจะเกิด O₂ แต่จริง ๆ เกิดแก๊ส Cl₂ ที่ขั้ว Anode เพราะ O₂ ต้องใช้ศักย์เกิน (Overvoltage) สูงกว่ามาก' },
    { id: 'fc-tr-18', category: 'เคมีไฟฟ้า', front: 'โคลนแอโนด (Anode Mud) ในการทำทองแดงให้บริสุทธิ์', back: 'โลหะที่ E° สูงกว่า Cu (เช่น Ag, Au, Pt) ไม่ละลายที่ Anode จึงร่วงตกเป็นตะกอนมีค่าอยู่ก้นถัง' },
  ];
  return [...fromTopics, ...fromTricks];
}

export { EXCLUDED_SUBJECTS } from './excludedSubjects';
