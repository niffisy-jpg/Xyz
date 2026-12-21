import type { Subject } from '../../types/study';

export const englishAimHighSubject: Subject = {
  id: 'eng-aimhigh',
  code: 'อ33102',
  name: 'ภาษาอังกฤษ 6 (Aim High 6 — ครูอร่าม)',
  shortName: 'อังกฤษ Aim High',
  teacher: 'ครูวิมลรัตน์ สุดสังข์, ครูอร่าม ทองมี',
  group: 'english',
  rooms: '601–603, 606–615',
  accentColor: '#be185d',
  priority: 1,
  summary:
    'เจาะลึก Aim High 6 Unit 7 (Journeys) และ Unit 8 (Tastes) พร้อมเสริม Unit 9 (News & views) ตามโครงสร้างข้อสอบกลางภาคครบทั้ง 7 พาร์ท: Conversation/Idioms, Vocab, Cloze, Paragraph Org, Reading, Error ID และ Sentence Completion',
  blueprint: {
    objectiveCount: 30,
    objectiveScore: 15,
    subjectiveCount: 10,
    subjectiveScore: 5,
    totalScore: 20,
    durationMinutes: 60,
    note: 'Conversation/Idioms (5) • Vocab U7–9 (7) • Cloze Test (8) • Paragraph Org (5) • Reading (5) • Error ID (5) • Sentence Completion (5)',
  },
  topics: [
    {
      id: 'ah-unit7',
      title: '1. Aim High Unit 7: Journeys (เน้นหนัก!)',
      subtitle: 'Vocab, Nouns from Phrasal Verbs, Travel Nouns, Cleft & Inversion',
      examWeightLabel: 'ออกสอบหนักมาก',
      sourceTag: 'pdf',
      zeroToHeroIntro:
        'Unit 7 เน้นคำศัพท์การเดินทาง/การผจญภัย, การเปลี่ยน Phrasal Verb เป็นคำนาม (เช่น break down → breakdown), คำนามที่เกี่ยวกับการท่องเที่ยว และไวยากรณ์ "การเน้นประโยค (Adding Emphasis)" ทั้ง Cleft sentence และ Inversion!',
      sections: [
        {
          heading: 'คำศัพท์หลัก Unit 7 ที่ออกสอบบ่อย',
          table: {
            headers: ['คำศัพท์ / สำนวน', 'ความหมาย (TH)', 'บริบทการจำ'],
            rows: [
              ['befit (v.)', 'เหมาะสมกับ', 'befit the occasion'],
              ['bifurcate (v.)', 'แยกออกเป็น 2 ทาง', 'bi- = 2 (ถนนแยกสองแพร่ง)'],
              ['borne out (phr.v.)', 'ได้รับการยืนยันว่าเป็นจริง', 'His theory was borne out by evidence.'],
              ['conventional (adj.)', 'ตามธรรมเนียม, ดั้งเดิม', 'conventional wisdom/route'],
              ['duly (adv.)', 'อย่างเหมาะสม, ตามเวลาที่ควร', 'duly noted / duly arrived'],
              ['envisage (v.)', 'คาดการณ์, จินตนาการภาพ', 'envisage the future'],
              ['from scratch (idm.)', 'เริ่มต้นจากศูนย์', 'build a map from scratch'],
              ['gruesome (adj.)', 'น่าสยดสยอง', 'a gruesome sight/story'],
              ['inadvertently (adv.)', 'โดยไม่ได้ตั้งใจ', 'accidentally / unintentionally'],
              ['modification (n.)', 'การดัดแปลง, ปรับปรุง', 'verb: modify'],
              ['neglect (v./n.)', 'ละเลย, เพิกเฉย', 'neglect to lock the door'],
              ['rule out (phr.v.)', 'ตัดออกไป, ไม่นับเป็นตัวเลือก', 'rule out bad weather'],
              ['run counter to', 'ขัดแย้งกับ, ตรงข้ามกับ', 'run counter to expectations'],
              ['snag (n.)', 'อุปสรรคเล็กน้อยที่คาดไม่ถึง', 'hit a snag'],
              ['stumble across', 'บังเอิญไปพบเจอ', 'stumble across a hidden café'],
            ],
          },
        },
        {
          heading: 'Nouns from Phrasal Verbs & Travel Nouns',
          body: [
            '• กริยาวลี → คำนาม: breakdown (พัง/ล้มเหลว), downfall (ความพินาศ), downpour (ฝนตกหนัก), dropout (คนออกกลางคัน), outlook (ทัศนคติ/แนวโน้ม), output (ผลผลิต), cutback (การตัดลด), comeback (การคัมแบ็ก), setback (อุปสรรค), mix-up (ความสับสน), turnout (จำนวนผู้เข้าร่วม), write-off (พังยับซ่อมไม่คุ้ม), stand-off (คุมเชิง), getaway (การหลบหนี/พักผ่อนสั้น), runway (รันเวย์), takeaway (อาหารกลับบ้าน/ข้อสรุป), walkout (ประท้วงเดินออก), takeover (การเข้าซื้อกิจการ), overthrow (การโค่นล้ม)',
            '• แยก Travel Nouns: journey (การเดินทางระยะไกล/จุด A→B), voyage (ทางทะเล/อวกาศ), expedition (สำรวจวิจัยยากลำบาก), excursion (ทัศนศึกษาสั้น ๆ ไปกลับ), outing (เที่ยวกลุ่มสั้น ๆ), pilgrimage (จาริกบุญ/แสวงบุญ), tour (ทัวร์หลายที่), trip (ไป-กลับสั้น ๆ เช่น business trip), break (พักผ่อนสั้น), travels (การท่องเที่ยวหลายประเทศ)',
            '• Word Formation suffixes: -sion/-tion/-ation (modify→modification), -ance/-ence (neglect/endure→endurance), -ment (achieve→achievement)',
          ],
        },
        {
          heading: 'Grammar Unit 7: Adding Emphasis (Inversion & Cleft Sentences)',
          body: [
            '• Negative / Limiting Inversion (สลับกริยาช่วยขึ้นหน้าประธานเหมือนประโยคคำถาม!): Never, Rarely, Seldom, Hardly, Scarcely, Little, Only after, Not until, No sooner ... than ...',
            '• Cleft sentences: It + is/was + [สิ่งที่เน้น] + that/who ... | What + S + V + is/was + [สิ่งที่เน้น]',
            '• Preparatory it + worth + -ing: It is worth checking the forecast before departing. (ห้ามใช้ to check!)',
            '• Fronting place adverbials: On the top of the hill stood an ancient temple. (กริยาสลับขึ้นหน้าประธานเมื่อประธานเป็นนามเต็ม!)',
            '• Emphatic do/does/did: I did lock the door before leaving!',
          ],
          formula: 'Hardly had S + V₃ ... when S + V₂  |  No sooner had S + V₃ ... than S + V₂',
          callout: {
            kind: 'exam',
            title: 'กับดักข้อสอบ Error ID ยอดฮิต Unit 7!',
            content: '1) Hardly ... WHEN (ห้ามใช้ than!) • No sooner ... THAN (ห้ามใช้ when!) \n2) "Never I have seen..." → ผิด! ต้องสลับเป็น "Never have I seen..."\n3) "Not until yesterday I knew..." → ผิด! ต้องสลับในประโยคหลัก: "Not until yesterday did I know..."',
          },
        },
      ],
      memoryTricks: [
        { title: 'ทริค Hardly vs No sooner', phrase: '"Hardly...When (H→W) | No sooner...Than (จำ -er คู่กับ than!)"', explanation: 'คำขั้นกว่า sooner ต้องคู่ than เสมอ ส่วน hardly/scarcely คู่ when' },
        { title: 'ทริค It’s worth', phrase: '"worth ตามด้วย V-ing เสมอ ไม่ใช่ to V"', explanation: 'It is worth visiting. = คุ้มค่าที่จะไปเยือน' },
      ],
      flashcards: [
        { id: 'fc-ah1', category: 'Aim High U7', front: 'inadvertently (adv.)', back: 'โดยไม่ได้ตั้งใจ (accidentally)' },
        { id: 'fc-ah2', category: 'Aim High U7', front: 'run counter to', back: 'ขัดแย้งกับ / สวนทางกับ' },
        { id: 'fc-ah3', category: 'Aim High U7', front: 'borne out', back: 'ได้รับการพิสูจน์ว่าเป็นจริง' },
        { id: 'fc-ah4', category: 'Aim High U7', front: 'setback vs mix-up', back: 'setback = อุปสรรค/ถอยหลัง | mix-up = ความสับสนเข้าใจผิด' },
      ],
    },
    {
      id: 'ah-unit8',
      title: '2. Aim High Unit 8: Tastes (เน้นหนัก!)',
      subtitle: 'Vocab, Clothes Idioms, Food Quantities, Would & Modals (Present/Past)',
      examWeightLabel: 'ออกสอบหนักมาก',
      sourceTag: 'pdf',
      zeroToHeroIntro:
        'Unit 8 ว่าด้วยรสนิยม อาหาร และแฟชั่น ออกสอบเยอะทั้งสำนวนเสื้อผ้า (Clothes Idioms), ลักษณนามอาหาร (Food collocations), 5 การใช้ would/wouldn’t และ Modal verbs แสดงการคาดเดา/จำเป็นทั้งปัจจุบันและอดีต!',
      sections: [
        {
          heading: 'คำศัพท์หลัก Unit 8',
          table: {
            headers: ['คำศัพท์ / สำนวน', 'ความหมาย (TH)'],
            rows: [
              ['ambience (n.)', 'บรรยากาศของสถานที่ (เช่น ร้านอาหาร)'],
              ['a mixed bag (idm.)', 'คละเคล้ากันทั้งดีและไม่ดี'],
              ['brag (v.)', 'โอ้อวด (boast)'],
              ['coin (v.)', 'บัญญัติคำ/วลีใหม่'],
              ['dreaded (adj.)', 'ที่น่าหวาดกลัว / น่าเบื่อหน่าย'],
              ['fume (v.)', 'โกรธจัด (ฟึดฟัด)'],
              ['galling (adj.)', 'น่าเจ็บใจ น่ารำคาญ'],
              ['pop up (phr.v.)', 'โผล่ขึ้นมาอย่างกะทันหัน'],
              ['repulsive (adj.)', 'น่ารังเกียจ ขยะแขยง'],
              ['subtler (adj.)', 'ละเอียดอ่อน/ซับซ้อนกว่า (จาก subtle)'],
              ['tally (v./n.)', 'ตรงกัน, สอดคล้องกัน / การนับแต้ม'],
              ["the jury's out (idm.)", 'ยังตัดสินใจไม่ได้ ยังไม่มีข้อสรุป'],
              ['unbearable (adj.)', 'ทนไม่ได้ (overwhelmingly bad)'],
              ['zero in on (phr.v.)', 'มุ่งเป้า/พุ่งความสนใจไปที่'],
            ],
          },
        },
        {
          heading: 'Clothes Idioms & Food Quantities (ออก Conversation/Cloze เยอะมาก!)',
          body: [
            '• Clothes idioms: below the belt (เล่นสกปรกไม่ยุติธรรม), hot under the collar (โกรธมาก), off-the-cuff (ด้นสดไม่เตรียมตัว), at the drop of a hat (ทันทีทันใดไม่ต้องรอ), in sb’s shoes (ลองอยู่ในฐานะคนอื่น), wear the trousers (เป็นคนคุม/ตัดสินใจในบ้าน), pull your socks up (ขยัน/พยายามให้มากขึ้น), too big for your boots (หยิ่งยโสคิดว่าตัวเองเก่งเกินจริง), a feather in your cap (ความสำเร็จที่น่าภูมิใจ)',
            '• Food quantities: a sip of wine/water (จิบ), a spoonful of sugar (เต็มช้อน), a knob of butter (เนยก้อนเล็ก), a sprig of parsley (กิ่งเล็ก), a clove of garlic (กลีบกระเทียม), a pinch of salt (หยิบมือ), a drop of milk (หยด), a slice of bread (แผ่น)',
          ],
        },
        {
          heading: 'Grammar Unit 8: 5 การใช้ would & Modal Verbs (Present vs Past)',
          body: [
            '• 5 การใช้ would/wouldn’t: (1) นิสัยซ้ำในอดีต (When I was young, I would cycle...) (2) ความไม่เต็มใจในอดีต (The car wouldn’t start!) (3) ลักษณะที่ทำเป็นประจำจนน่ารำคาญ (He would say that!) (4) สมมติ/Conditionals (If I were you, I would...) (5) Future in the past / Polite request',
            '• Modals of Deduction (คาดเดา):',
            '  - แน่ใจว่าใช่: must + V.inf (ปัจจุบัน) | must + have + V₃ (อดีต)',
            '  - แน่ใจว่าไม่ใช่: can’t + V.inf (ปัจจุบัน) | can’t + have + V₃ (อดีต) — ห้ามใช้ mustn’t!',
            '  - อาจจะ: may/might/could + V.inf | may/might/could + have + V₃',
            '• Obligation vs Lack of necessity (อดีต): didn’t need to (ไม่จำเป็นเลยไม่ได้ทำ) vs needn’t have + V₃ (ทำไปแล้วแต่มารู้ทีหลังว่าไม่จำเป็น!)',
          ],
          callout: {
            kind: 'warning',
            title: 'กับดัก can’t have vs mustn’t have!',
            content: 'ถ้าต้องการบอกว่า "เขาคงไม่ได้ทำแบบนั้นแน่นอน" ต้องใช้ can’t have done (ห้ามใช้ mustn’t have done!) — ส่วน shouldn’t have done = "ไม่ควรทำเลย (แต่ทำไปแล้ว)"',
          },
        },
      ],
      memoryTricks: [
        { title: 'ทริค Food quantities', phrase: '"กระเทียม=clove | เนย=knob | เกลือ=pinch | พาร์สลีย์=sprig | ไวน์=sip"', explanation: 'ชุดนี้ออกสอบเติมคำ Cloze บ่อยมากใน Aim High 6!' },
        { title: 'ทริค didn’t need to vs needn’t have', phrase: '"needn’t have V₃ = เสียเที่ยวทำไปแล้ว! | didn’t need to = รู้ทันเลยไม่ทำ"', explanation: 'จำคู่ตรงข้ามนี้ไว้ใช้ทำ Error ID และ Sentence Completion' },
      ],
      flashcards: [
        { id: 'fc-ah5', category: 'Aim High U8', front: 'at the drop of a hat', back: 'ทันทีทันใดโดยไม่ลังเล' },
        { id: 'fc-ah6', category: 'Aim High U8', front: 'pull your socks up', back: 'ตั้งใจและพยายามให้มากขึ้น' },
        { id: 'fc-ah7', category: 'Aim High U8', front: "the jury's out", back: 'ยังหาข้อสรุปไม่ได้ ยังตัดสินใจไม่ได้' },
        { id: 'fc-ah8', category: 'Aim High U8', front: 'a pinch of salt / a clove of garlic', back: 'เกลือหนึ่งหยิบมือ / กระเทียมหนึ่งกลีบ' },
      ],
    },
    {
      id: 'ah-unit9',
      title: '3. Aim High Unit 9: News and Views (ครบตามผังสอบ)',
      subtitle: 'Vocab, Giving/Withholding Info, Figurative Idioms, Passives & Omissions',
      sourceTag: 'pdf',
      zeroToHeroIntro:
        'ตามประกาศผังข้อสอบกลางภาค ม.6 อ33102 ข้อสอบครอบคลุม Unit 7–9 จึงสรุปประเด็นเด็ดของ Unit 9 มาให้ครบ เพื่อเก็บคะแนนเต็มทุกข้อ!',
      sections: [
        {
          heading: 'คำศัพท์ & สำนวนการบอก/ปิดบังความลับ (Unit 9)',
          body: [
            '• คำศัพท์: bummed out (ผิดหวัง/เซ็ง), deem (พิจารณาว่า/ถือว่า), demise (จุดจบ/การล่มสลาย), garner (รวบรวม/ได้รับ), hoist (ยกขึ้น), inception (จุดเริ่มต้น), relentless (ไม่หยุดหย่อน), stagnant (นิ่งไม่พัฒนา), unsettling (ทำให้ไม่สบายใจ), wax lyrical (ชมอย่างออกรสออกชาติ)',
            '• บอกความลับ: blab (หลุดปากพูด), blow the whistle (แฉความผิด), break a story (เปิดข่าวใหญ่), leak (รั่วไหลข่าว), let something slip (เผลอหลุดปาก), confide in (เล่าความลับให้คนที่ไว้ใจ), drop a bombshell (ปล่อยข่าวช็อก)',
            '• ปิดความลับ: clam up (ปิดปากเงียบ), hush up (ปิดข่าว), keep the lid on (ปิดไว้ไม่ให้รู้), stonewall (บ่ายเบี่ยงไม่ตอบคำถาม), not breathe a word (ไม่ปริปากแม้แต่คำเดียว)',
          ],
        },
        {
          heading: 'Figurative Idioms & Impersonal Passives',
          body: [
            '• Idioms: took my breath away (สวยจนตะลึง), cost an arm and a leg (แพงหูฉี่), money talks (เงินมีอิทธิพล), came to her in a flash (นึกออกฉับพลัน), floods of tears (ร้องไห้หนัก), dawned on me (เพิ่งเข้าใจ/นึกได้), having a few hiccups (เจอปัญหาขลุกขลักเล็กน้อย)',
            '• Impersonal Passives: It is believed/widely accepted that + Clause  ⟺  S + is believed to + V.inf (หรือ to have V₃ ถ้าเกิดในอดีต!)',
            '• Colloquial omissions: (Do you) Want a coffee? / (I’ll) See you later. / (Are you) Coming?',
          ],
        },
      ],
      memoryTricks: [
        { title: 'ทริคปิดปาก vs แฉ', phrase: '"clam up / hush up / keep the lid on = เงียบ! | blow the whistle / leak = แฉ!"', explanation: 'Hush = ชู่ (เงียบ), Clam = หอยกาบหุบปากสนิท!' },
      ],
    },
  ],
  questions: [
    // Unit 7 (10 Q)
    { id: 'ah-01', subjectId: 'eng-aimhigh', topicId: 'ah-unit7', difficulty: 'zero', prompt: 'He accidentally deleted the entire itinerary before printing it. Which word best replaces "accidentally"?', options: ['duly', 'inadvertently', 'relentlessly', 'stagnantly'], correctIndex: 1, explanation: ['inadvertently = โดยไม่ได้ตั้งใจ (accidentally / unintentionally)'] },
    { id: 'ah-02', subjectId: 'eng-aimhigh', topicId: 'ah-unit7', difficulty: 'standard', prompt: 'The detective refused to ______ the possibility that the flight delay was caused by a technical snag.', options: ['stumble across', 'rule out', 'run counter to', 'wax lyrical'], correctIndex: 1, explanation: ['rule out = ตัดความเป็นไปได้ออก (exclude)'] },
    { id: 'ah-03', subjectId: 'eng-aimhigh', topicId: 'ah-unit7', difficulty: 'standard', prompt: 'The sudden ______ forced hundreds of festival-goers to seek shelter under the station roof.', options: ['downpour', 'outlook', 'takeover', 'getaway'], correctIndex: 0, explanation: ['downpour = ฝนที่ตกลงมาอย่างหนักทันที (noun from pour down)'] },
    { id: 'ah-04', subjectId: 'eng-aimhigh', topicId: 'ah-unit7', difficulty: 'standard', prompt: 'Which sentence correctly uses a noun from a phrasal verb?', options: ['The train delay caused a terrible mix-up with our hotel bookings.', 'We had a great walkout along the beach at sunset.', 'He bought a takeaway from the runway before sleeping.', 'The company announced a huge downpour in production costs.'], correctIndex: 0, explanation: ['mix-up = ความสับสนวุ่นวาย (เข้าบริบทการจองโรงแรมที่สุด)'] },
    { id: 'ah-05', subjectId: 'eng-aimhigh', topicId: 'ah-unit7', difficulty: 'standard', prompt: 'The crossing from Southampton to New York in 1912 was a famous ocean ______.', options: ['outing', 'pilgrimage', 'voyage', 'excursion'], correctIndex: 2, explanation: ['voyage ใช้กับการเดินทางระยะไกลทางทะเลหรืออวกาศ!'] },
    { id: 'ah-06', subjectId: 'eng-aimhigh', topicId: 'ah-unit7', difficulty: 'standard', prompt: 'Choose the grammatically correct inverted sentence:', options: ['Hardly we had arrived than the storm began.', 'Hardly had we arrived when the storm began.', 'Hardly had we arrived than the storm began.', 'Hardly we arrived when the storm began.'], correctIndex: 1, explanation: ['Hardly + had + S + V₃ + WHEN + S + V₂ (สลับกริยาช่วยขึ้นหน้า และใช้ when เท่านั้น!)'], trick: 'Hardly...when | No sooner...than' },
    { id: 'ah-07', subjectId: 'eng-aimhigh', topicId: 'ah-unit7', difficulty: 'hero', prompt: 'Not until the guide explained the map ______ how close we were to the cliff.', options: ['I realized', 'did I realize', 'I did realize', 'had I realize'], correctIndex: 1, explanation: ['ขึ้นต้นด้วย Not until + clause ต้องทำ inversion ที่ประโยคหลัก: did + S + V.inf!'] },
    { id: 'ah-08', subjectId: 'eng-aimhigh', topicId: 'ah-unit7', difficulty: 'standard', prompt: 'It is definitely worth ______ your passport expiry date two months before an international trip.', options: ['to check', 'check', 'checking', 'checked'], correctIndex: 2, explanation: ['โครงสร้าง preparatory it + worth + V-ing เสมอ!'] },
    { id: 'ah-09', subjectId: 'eng-aimhigh', topicId: 'ah-unit7', difficulty: 'hero', prompt: 'The researchers’ initial prediction was ______ by the latest GPS tracking data.', options: ['borne out', 'pulled up', 'zeroed in', 'hushed up'], correctIndex: 0, explanation: ['borne out = ได้รับการยืนยันพิสูจน์ว่าเป็นจริง (confirm)'] },
    { id: 'ah-10', subjectId: 'eng-aimhigh', topicId: 'ah-unit7', difficulty: 'hero', prompt: 'His decision to abandon the expedition ______ everything his mentor had taught him.', options: ['ran counter to', 'stumbled across', 'clamed up', 'befitted'], correctIndex: 0, explanation: ['run counter to = ขัดแย้งกับ / สวนทางกับ'] },
    // Unit 8 (10 Q)
    { id: 'ah-11', subjectId: 'eng-aimhigh', topicId: 'ah-unit8', difficulty: 'zero', prompt: 'The restaurant has wonderful lighting and jazz music — the ______ is truly relaxing.', options: ['snag', 'ambience', 'demise', 'goo'], correctIndex: 1, explanation: ['ambience = บรรยากาศโดยรวมของสถานที่'] },
    { id: 'ah-12', subjectId: 'eng-aimhigh', topicId: 'ah-unit8', difficulty: 'standard', prompt: 'Add a ______ of salt and two ______ of garlic to the sauce.', options: ['pinch / cloves', 'knob / drops', 'sprig / slices', 'sip / pinches'], correctIndex: 0, explanation: ['a pinch of salt = เกลือหนึ่งหยิบมือ • a clove of garlic = กระเทียมหนึ่งกลีบ'] },
    { id: 'ah-13', subjectId: 'eng-aimhigh', topicId: 'ah-unit8', difficulty: 'standard', prompt: 'If you want to pass the midterm, you really need to ______ and stop procrastinating.', options: ['wear the trousers', 'pull your socks up', 'hit below the belt', 'drop a bombshell'], correctIndex: 1, explanation: ['pull your socks up = ตั้งใจและพยายามปรับปรุงตัวให้ดีขึ้น'] },
    { id: 'ah-14', subjectId: 'eng-aimhigh', topicId: 'ah-unit8', difficulty: 'standard', prompt: 'Critics haven’t decided whether the new fashion trend will last — ______.', options: ['the jury’s out', 'it’s a mixed bag', 'money talks', 'it dawned on me'], correctIndex: 0, explanation: ["the jury's out = ยังไม่มีข้อสรุป ยังตัดสินไม่ได้"] },
    { id: 'ah-15', subjectId: 'eng-aimhigh', topicId: 'ah-unit8', difficulty: 'standard', prompt: 'My cousin got really ______ when the waiter spilled soup on his brand-new jacket.', options: ['off-the-cuff', 'hot under the collar', 'too big for his boots', 'at the drop of a hat'], correctIndex: 1, explanation: ['hot under the collar = โกรธมาก หัวร้อน'] },
    { id: 'ah-16', subjectId: 'eng-aimhigh', topicId: 'ah-unit8', difficulty: 'standard', prompt: 'She won’t answer her phone and all the lights are off. She ______ gone to bed early.', options: ['can’t have', 'must have', 'needn’t have', 'shouldn’t have'], correctIndex: 1, explanation: ['คาดเดาอย่างมั่นใจในอดีต (ใช่แน่นอน) ใช้ must have + V₃'] },
    { id: 'ah-17', subjectId: 'eng-aimhigh', topicId: 'ah-unit8', difficulty: 'hero', prompt: 'You ______ bought all that extra bottled water — the tap water here is perfectly safe to drink!', options: ['mustn’t have', 'didn’t need to', 'needn’t have', 'couldn’t have'], correctIndex: 2, explanation: ['needn’t have + V₃ = ทำไปแล้วแต่มารู้ว่าไม่จำเป็น! (didn’t need to ต้องตามด้วย V.inf ไม่ใช่ V₃)'] },
    { id: 'ah-18', subjectId: 'eng-aimhigh', topicId: 'ah-unit8', difficulty: 'hero', prompt: 'He ______ left the museum before 5 p.m.; I saw him looking at the sculptures at 5:15.', options: ['mustn’t have', 'can’t have', 'needn’t have', 'might have'], correctIndex: 1, explanation: ['คาดเดาว่า "เป็นไปไม่ได้แน่ในอดีต" ต้องใช้ can’t have + V₃ (ห้ามใช้ mustn’t have!)'] },
    { id: 'ah-19', subjectId: 'eng-aimhigh', topicId: 'ah-unit8', difficulty: 'standard', prompt: 'We tried pushing the old truck up the driveway, but the engine simply ______ start.', options: ['shouldn’t', 'wouldn’t', 'needn’t', 'mustn’t'], correctIndex: 1, explanation: ["wouldn't = การปฏิเสธ/ไม่ยอมทำงานของเครื่องจักรหรือคนในอดีต (refusal in the past)"] },
    { id: 'ah-20', subjectId: 'eng-aimhigh', topicId: 'ah-unit8', difficulty: 'hero', prompt: 'When he was promoted to captain, everyone felt he got ______ and stopped listening to teammates.', options: ['a feather in his cap', 'in their shoes', 'too big for his boots', 'below the belt'], correctIndex: 2, explanation: ['too big for your boots = หยิ่งผยอง คิดว่าตัวเองสำคัญเกินไป'] },
    // Unit 9 (6 Q)
    { id: 'ah-21', subjectId: 'eng-aimhigh', topicId: 'ah-unit9', difficulty: 'standard', prompt: 'When reporters started asking about the missing funds, the director immediately ______ and refused to comment.', options: ['blown the whistle', 'clammed up', 'waxed lyrical', 'dropped a bombshell'], correctIndex: 1, explanation: ['clam up = ปิดปากเงียบ ไม่ยอมพูด'] },
    { id: 'ah-22', subjectId: 'eng-aimhigh', topicId: 'ah-unit9', difficulty: 'standard', prompt: 'The employee decided to ______ on the factory’s illegal waste dumping.', options: ['keep the lid on', 'hush up', 'blow the whistle', 'stonewall'], correctIndex: 2, explanation: ['blow the whistle = ออกมาแฉ/แจ้งเบาะแสการกระทำผิด'] },
    { id: 'ah-23', subjectId: 'eng-aimhigh', topicId: 'ah-unit9', difficulty: 'standard', prompt: 'It suddenly ______ me that I had left my wallet inside the taxi.', options: ['dawned on', 'took breath', 'garnered', 'hoisted'], correctIndex: 0, explanation: ['dawn on someone = เพิ่งนึกออกหรือเข้าใจอย่างกะทันหัน'] },
    { id: 'ah-24', subjectId: 'eng-aimhigh', topicId: 'ah-unit9', difficulty: 'hero', prompt: 'Rewrite into an impersonal passive: "People believe the ancient scroll was written in the 12th century."', options: ['The ancient scroll is believed to write in the 12th century.', 'The ancient scroll is believed to have been written in the 12th century.', 'The ancient scroll was believed to be write in the 12th century.', 'It believed that the ancient scroll was written in the 12th century.'], correctIndex: 1, explanation: ['เหตุการณ์รองเป็น passive ในอดีต → S + is believed + to have been + V₃!'] },
    { id: 'ah-25', subjectId: 'eng-aimhigh', topicId: 'ah-unit9', difficulty: 'standard', prompt: 'The movie trailer received ______ praise from critics for its stunning cinematography.', options: ['stagnant', 'relentless', 'unsettling', 'gruesome'], correctIndex: 1, explanation: ['relentless = อย่างไม่หยุดหย่อน ต่อเนื่องไม่ลดละ'] },
    { id: 'ah-26', subjectId: 'eng-aimhigh', topicId: 'ah-unit9', difficulty: 'hero', prompt: 'Buying a house in central Bangkok nowadays can really ______.', options: ['cost an arm and a leg', 'have a few hiccups', 'make floods of tears', 'break a story'], correctIndex: 0, explanation: ['cost an arm and a leg = แพงมากจนแทบหมดตัว'] },
  ],
};
