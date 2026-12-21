import type { Subject } from '../../types/study';

export const englishCrossCulturalSubject: Subject = {
  id: 'eng-crosscultural',
  code: 'อ30232',
  name: 'ภาษาอังกฤษเพื่อการสื่อสารข้ามวัฒนธรรม 6',
  shortName: 'อังกฤษข้ามวัฒนธรรม',
  group: 'english',
  rooms: '601–603, 606–615',
  accentColor: '#0284c7',
  priority: 2,
  summary:
    'ครบทั้ง 7 พาร์ทจากคู่มือติวกลางภาค ม.6: Conversation, Urban Vocabulary, Conditionals (1st/2nd/3rd/Mixed/Inverted/Unless), Sustainable Urban Planning Reading, Conditional Verb Forms, Water Infrastructure Word Bank และ Noun Clauses Error Correction',
  blueprint: {
    objectiveCount: 20,
    objectiveScore: 10,
    subjectiveCount: 20,
    subjectiveScore: 10,
    totalScore: 20,
    durationMinutes: 60,
    note: 'ปรนัย 20 ข้อ (10 คะแนน) + อัตนัย 20 ข้อ (10 คะแนน) — เน้นเติมรูปกริยา Conditional และแก้ Error ใน Noun Clauses',
  },
  topics: [
    {
      id: 'cc-conv-vocab',
      title: '1. Parts 1–2 & 6: Conversation & Vocabulary Banks',
      subtitle: 'Everyday responses, Urban terms, และ Water Infrastructure Word Bank',
      sourceTag: 'pdf',
      zeroToHeroIntro:
        'จำชุดคำศัพท์ทั้ง 3 กลุ่มที่ออกตรง ๆ จากคู่มือ M6 Midterm Complete Study Guide แล้วฝึกดูบริบท+Synonym/Antonym',
      sections: [
        {
          heading: 'Part 1 (Conversation) & Part 2 (Urban Vocabulary)',
          table: {
            headers: ['คำศัพท์', 'ความหมาย', 'คู่ตรงข้าม / หมายเหตุ'],
            rows: [
              ['forecast', 'การพยากรณ์ (อากาศ/เหตุการณ์)', 'prediction'],
              ['walk-in', 'ลูกค้าที่เข้ามาโดยไม่จองล่วงหน้า', 'opposite: appointment/booking'],
              ['drop out', 'ลาออก/เลิกกลางคัน', 'leave a course/team'],
              ['hotspot', 'จุดปล่อยสัญญาณอินเทอร์เน็ต', 'internet connection'],
              ['influx', 'การหลั่งไหลเข้ามาจำนวนมาก', 'a sudden large arrival'],
              ['inhabitant', 'ผู้อยู่อาศัย', 'synonym: resident'],
              ['rural ↔ urban', 'ชนบท ↔ เมือง', 'ออกสอบ antonym บ่อย!'],
              ['marginal', 'เล็กน้อย, ชายขอบ, ไม่สำคัญ', 'minor / peripheral'],
              ['remarkably', 'อย่างน่าทึ่ง, ผิดปกติ', 'exceptionally'],
              ['commuter / pedestrian', 'ผู้เดินทางประจำ / คนเดินเท้า', 'urban transport'],
            ],
          },
        },
        {
          heading: 'Part 6: Sentence Completion Word Bank (Water Infrastructure)',
          body: [
            '• anecdotal evidence (หลักฐานจากเรื่องเล่าส่วนบุคคล), convert (แปลงสภาพ/เปลี่ยนรูปแบบ), prototype (ต้นแบบสำหรับทดลอง), shortage (ภาวะขาดแคลน), verify (ตรวจสอบยืนยันความถูกต้อง), container (ภาชนะบรรจุ), protocol (ขั้นตอน/ระเบียบปฏิบัติอย่างเป็นทางการ), reluctant (ลังเล/ไม่เต็มใจ), convince (โน้มน้าวใจ), periodically (เป็นระยะ ๆ ตามช่วงเวลา)',
          ],
        },
        {
          heading: 'Part 4: Sustainable Urban Planning Concepts',
          body: [
            '• value capture (นำมูลค่าที่ดินที่เพิ่มขึ้นจากการลงทุนรัฐกลับมาพัฒนาประโยชน์สาธารณะ)',
            '• affordable housing (ที่อยู่อาศัยที่คนรายได้น้อย-ปานกลางเอื้อมถึง)',
            '• adaptive reuse (ดัดแปลงอาคารเก่าให้ใช้งานแบบใหม่โดยคงเอกลักษณ์สำคัญไว้)',
            '• induced demand (การขยายถนนยิ่งกระตุ้นให้คนขับรถมากขึ้น ทำให้รถติดเท่าเดิม!)',
            '• porous pavement (ทางเท้า/พื้นผิวที่น้ำซึมผ่านได้ ช่วยลดน้ำท่วมขัง)',
          ],
        },
      ],
      memoryTricks: [
        { title: 'ทริค induced demand', phrase: '"ขยายเลนเพิ่ม = รถแห่มาเพิ่ม = ติดเหมือนเดิม!"', explanation: 'คำนี้ออก Reading บ่อยมาก ต้องจำว่ามันคือสาเหตุและผลลัพธ์เชิงลบของการขยายถนนอย่างเดียว' },
      ],
      flashcards: [
        { id: 'fc-cc1', category: 'Cross-Cultural', front: 'adaptive reuse', back: 'การดัดแปลงอาคารเก่าให้ใช้งานใหม่โดยเก็บโครงสร้างสำคัญไว้' },
        { id: 'fc-cc2', category: 'Cross-Cultural', front: 'anecdotal evidence', back: 'หลักฐานจากคำบอกเล่าส่วนบุคคล (ไม่ใช่งานวิจัยเป็นระบบ)' },
        { id: 'fc-cc3', category: 'Cross-Cultural', front: 'reluctant (adj.)', back: 'ลังเล ไม่เต็มใจ (hesitant/unwilling)' },
      ],
    },
    {
      id: 'cc-conditionals',
      title: '2. Parts 3 & 5: Conditionals (ทุกแบบ + Verb Forms)',
      subtitle: '1st, 2nd, 3rd, Mixed, Inverted (Should...) และ Unless',
      sourceTag: 'pdf',
      zeroToHeroIntro:
        'เทคนิคทำ Conditional ถูก 100%: ถามตัวเอง 2 คำถามก่อนตอบเสมอ — (1) "เป็นจริงได้ไหม?" (2) "เวลาไหน (ปัจจุบัน/อนาคต หรือ อดีต)?"',
      sections: [
        {
          heading: 'ตารางสรุปโครงสร้าง Conditional ทั้งหมด',
          table: {
            headers: ['ประเภท', 'If-clause', 'Result clause', 'ใช้เมื่อ'],
            rows: [
              ['1st (เป็นไปได้)', 'If + Present Simple', 'will + V.inf', 'อนาคตที่มีโอกาสเกิดจริง'],
              ['2nd (สมมติปัจจุบัน)', 'If + Past Simple (be → were!)', 'would + V.inf', 'ไม่จริง/เป็นไปได้ยากตอนนี้'],
              ['3rd (เสียดายอดีต)', 'If + had + V₃', 'would have + V₃', 'สมมติตรงข้ามกับอดีต'],
              ['Mixed (อดีต→ปัจจุบัน)', 'If + had + V₃', 'would + V.inf (+ now)', 'เหตุในอดีต ส่งผลถึงตอนนี้!'],
              ['Inverted 1st', 'Should + S + V.inf', 'imperative / will + V.inf', 'ทางการ (แทน If S V1)'],
              ['Unless (= if not)', 'Unless + Present (บอกเล่า!)', 'will + V.inf', 'ห้ามใส่ not ซ้ำหลัง unless'],
            ],
          },
          callout: {
            kind: 'exam',
            title: 'Part 5 (Writing Verb Forms) ระวัง 3 จุด!',
            content: '1) If I / he / she + WERE (ไม่ใช่ was! ในข้อสอบทางการ) \n2) Negative 3rd: had NOT booked / would NOT have missed \n3) Mixed: ถ้าเจอคำว่า "now / today" หลังลูกน้ำ → ใช้ would + V.inf ไม่ใช่ would have V₃!',
          },
        },
      ],
      memoryTricks: [
        { title: 'ทริคจำ 3rd vs Mixed', phrase: '"อดีตล้วน → would have V₃ | มีคำว่า now/today → แค่ would V.inf!"', explanation: 'If I had studied harder (อดีต), I would be a doctor NOW (ปัจจุบัน).' },
      ],
    },
    {
      id: 'cc-noun-clauses',
      title: '3. Part 7: Noun Clauses & Error Correction',
      subtitle: 'Statement word order, whether (or not), ห้าม do/does/did และเครื่องหมายจบประโยค',
      sourceTag: 'pdf',
      zeroToHeroIntro:
        'พาร์ทอัตนัยแก้ประโยคที่เก็บคะแนนง่ายที่สุด! เพราะข้อผิดพลาดแทบทั้งหมดมาจาก "เผลอเอาโครงสร้างประโยคคำถามไปยัดไว้กลางประโยค"!',
      sections: [
        {
          heading: '4 กฎเหล็กแก้ Error ใน Noun Clauses',
          body: [
            '1) Statement Word Order เสมอ: [Wh-word] + Subject + Verb! (✗ where is the station → ✓ where the station is)',
            '2) ห้ามมี do/does/did ช่วยสลับหน้าประธาน: (✗ where did we park → ✓ where we parked! — อย่าลืมผัน parked เป็น V₂ ด้วย!)',
            '3) Yes/No Noun Clause: ใช้ whether หรือ if แต่ถ้ามี "or not" ให้ใช้ "whether or not" (ห้ามใช้ if or not!)',
            '4) End Punctuation: ถ้าประโยคหลักเป็นประโยคบอกเล่า (เช่น I wonder..., Please tell me...) จบด้วย Full stop (.) ไม่ใช่เครื่องหมายคำถาม (?)',
          ],
          callout: {
            kind: 'warning',
            title: 'อย่าลืมผันกริยาตอนตัด did / does!',
            content: '✗ Do you remember where did we park? → ✓ Do you remember where we parked? (ตัด did ออกแล้วต้องเปลี่ยน park → parked!)\n✗ I don’t know what does she want. → ✓ I don’t know what she wants. (ตัด does ออกแล้วเติม -s ที่ want!)',
          },
        },
      ],
      memoryTricks: [
        { title: 'ทริค Noun Clause', phrase: '"Wh + ประธาน + กริยา — ตัด do/does/did แล้วผันกริยาให้ถูก!"', explanation: 'ตรวจครบ 3 อย่างก่อนส่ง: (1) S ก่อน V (2) whether or not (3) จบ . หรือ ?' },
      ],
    },
  ],
  questions: [
    { id: 'cc-01', subjectId: 'eng-crosscultural', topicId: 'cc-conv-vocab', difficulty: 'zero', prompt: 'A: "I am nervous about giving my first presentation tomorrow." Which response is most supportive?', options: ['You should just drop out.', 'You have prepared well. Take a breath and speak slowly.', 'I don’t care about the forecast.', 'Walk-ins are not allowed.'], correctIndex: 1, explanation: ['เมื่ออีกฝ่ายกังวล ควรเลือกคำตอบที่ปลอบใจและให้กำลังใจ'] },
    { id: 'cc-02', subjectId: 'eng-crosscultural', topicId: 'cc-conv-vocab', difficulty: 'zero', prompt: 'What is the opposite (antonym) of "urban"?', options: ['marginal', 'rural', 'resident', 'commuter'], correctIndex: 1, explanation: ['urban (เขตเมือง) ↔ rural (เขตชนบท)'] },
    { id: 'cc-03', subjectId: 'eng-crosscultural', topicId: 'cc-conv-vocab', difficulty: 'standard', prompt: 'The town experienced an ______ of tourists during the lantern festival.', options: ['influx', 'shortage', 'prototype', 'protocol'], correctIndex: 0, explanation: ['influx = การหลั่งไหลเข้ามาจำนวนมากในเวลาอันสั้น'] },
    { id: 'cc-04', subjectId: 'eng-crosscultural', topicId: 'cc-conv-vocab', difficulty: 'standard', prompt: 'An old abandoned factory is redesigned into a public library while keeping its historic exterior. Which planning concept is this?', options: ['induced demand', 'porous pavement', 'adaptive reuse', 'anecdotal evidence'], correctIndex: 2, explanation: ['adaptive reuse = การนำอาคารเก่ามาปรับเปลี่ยนหน้าที่ใช้งานใหม่โดยคงเอกลักษณ์เดิมไว้'] },
    { id: 'cc-05', subjectId: 'eng-crosscultural', topicId: 'cc-conv-vocab', difficulty: 'standard', prompt: 'Expanding highways often encourages more people to drive, causing traffic congestion to return. This phenomenon is called ______.', options: ['value capture', 'induced demand', 'affordable housing', 'public transit'], correctIndex: 1, explanation: ['induced demand = อุปสงค์ชักนำจากการเพิ่มถนน'] },
    { id: 'cc-06', subjectId: 'eng-crosscultural', topicId: 'cc-conv-vocab', difficulty: 'standard', prompt: 'The engineers built an early ______ of the solar water filter to test its efficiency before mass production.', options: ['container', 'shortage', 'prototype', 'influx'], correctIndex: 2, explanation: ['prototype = แบบจำลองต้นแบบสำหรับการทดสอบ'] },
    { id: 'cc-07', subjectId: 'eng-crosscultural', topicId: 'cc-conv-vocab', difficulty: 'standard', prompt: 'Scientists refuse to rely on ______; they require controlled experiments to verify the water safety claims.', options: ['anecdotal evidence', 'protocol', 'commuters', 'pedestrians'], correctIndex: 0, explanation: ['anecdotal evidence = หลักฐานจากเรื่องเล่าส่วนบุคคลที่ไม่เป็นระบบทางวิทยาศาสตร์'] },
    { id: 'cc-08', subjectId: 'eng-crosscultural', topicId: 'cc-conditionals', difficulty: 'zero', prompt: 'If the weather improves, the organizers ______ the outdoor exhibition.', options: ['continue', 'will continue', 'would continue', 'would have continued'], correctIndex: 1, explanation: ['First conditional (จริง/เป็นไปได้ในอนาคต): If + Present Simple, will + V.inf'] },
    { id: 'cc-09', subjectId: 'eng-crosscultural', topicId: 'cc-conditionals', difficulty: 'standard', prompt: 'If Mina had backed up the report, she ______ her work.', options: ['won’t lose', 'wouldn’t lose', 'wouldn’t have lost', 'hadn’t lost'], correctIndex: 2, explanation: ['Third conditional (สมมติอดีต): If + had + V₃, would (not) have + V₃'] },
    { id: 'cc-10', subjectId: 'eng-crosscultural', topicId: 'cc-conditionals', difficulty: 'standard', prompt: 'If I ______ (be) in charge of the transit schedule, I would add more trains during rush hour.', options: ['am', 'was', 'were', 'had been'], correctIndex: 2, explanation: ['ใน Second conditional ทางการ ใช้ were กับประธานทุกตัว รวมถึง I/he/she!'] },
    { id: 'cc-11', subjectId: 'eng-crosscultural', topicId: 'cc-conditionals', difficulty: 'hero', prompt: 'If he had accepted the scholarship in 2022, he ______ in Tokyo right now.', options: ['will live', 'would live', 'would have lived', 'lives'], correctIndex: 1, explanation: ['Mixed conditional: เงื่อนไขอดีต (had accepted) → ผลปัจจุบัน (right now) ใช้ would + V.inf!'] },
    { id: 'cc-12', subjectId: 'eng-crosscultural', topicId: 'cc-conditionals', difficulty: 'hero', prompt: '______ you need further assistance with the visa application, please contact our office.', options: ['If', 'Should', 'Unless', 'Had'], correctIndex: 1, explanation: ['Inverted First Conditional: Should + S + V.inf แทน If you should need / If you need'] },
    { id: 'cc-13', subjectId: 'eng-crosscultural', topicId: 'cc-noun-clauses', difficulty: 'standard', prompt: 'Which sentence is grammatically correct?', options: ['Do you remember where did we park the car?', 'Do you remember where we parked the car?', 'Do you remember where parked we the car?', 'Do you remember where we did park the car?'], correctIndex: 1, explanation: ['ใน noun clause ต้องตัด did ออกและใช้ลำดับประโยคบอกเล่า: where + we + parked'] },
    { id: 'cc-14', subjectId: 'eng-crosscultural', topicId: 'cc-noun-clauses', difficulty: 'standard', prompt: 'Identify the correct indirect question:', options: ['Could you tell me what time is it?', 'Could you tell me what time it is?', 'Could you tell me what time it is.', 'What time could you tell me it is?'], correctIndex: 1, explanation: ['ประโยคหลักเป็นคำถาม (Could you tell me...) จึงจบด้วย ? และ noun clause ใช้ลำดับบอกเล่า (it is)'] },
    { id: 'cc-15', subjectId: 'eng-crosscultural', topicId: 'cc-noun-clauses', difficulty: 'hero', prompt: 'Choose the sentence that correctly uses "whether / if" and punctuation:', options: ['I wonder if or not the clinic is open.', 'I wonder whether or not the clinic is open?', 'I wonder whether or not the clinic is open.', 'I wonder whether is the clinic open or not.'], correctIndex: 2, explanation: ['ใช้ "whether or not" (ไม่ใช้ if or not) + ลำดับบอกเล่า (the clinic is open) + จบด้วยจุด (.) เพราะประโยคหลักเป็นบอกเล่า!'] },
    { id: 'cc-16', subjectId: 'eng-crosscultural', topicId: 'cc-noun-clauses', difficulty: 'hero', prompt: 'Correct the error: "The guide asked us what were our names."', options: ['The guide asked us what our names were.', 'The guide asked us what did our names be.', 'The guide asked us what our names were?', 'The guide asked us were what our names.'], correctIndex: 0, explanation: ['Statement word order: what + our names (S) + were (V) และจบด้วยจุด (.)'] },
  ],
};
