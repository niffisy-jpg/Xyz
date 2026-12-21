import type { Subject } from '../../types/study';

export const computingScienceSubject: Subject = {
  id: 'cs-data',
  code: 'ว30182',
  name: 'วิทยาการคำนวณ (Data & Data Science)',
  shortName: 'วิทยาการคำนวณ',
  teacher: 'นางเสาวลักษณ์ กังวานสกุลทอง',
  group: 'science',
  rooms: '603–607, 614–615',
  accentColor: '#4338ca',
  priority: 2,
  hasExternalSupplement: true,
  externalNote: 'เสริมเนื้อหา Zero to Hero ครบทั้ง 4 หัวข้อตามโครงสร้างข้อสอบกลางภาค สสวท. (ไม่มีไฟล์ PDF แนบ)',
  summary:
    'Digital World Decode, คุณค่าของข้อมูลและวิวัฒนาการการบันทึกข้อมูล, วิทยาการข้อมูล (Data Science Process) และโครงสร้างข้อมูลกับการเก็บรวบรวมข้อมูลอย่างมีคุณภาพ',
  blueprint: {
    objectiveCount: 40,
    objectiveScore: 10,
    subjectiveCount: 8,
    subjectiveScore: 10,
    totalScore: 20,
    durationMinutes: 60,
    note: 'ปรนัย 40 ข้อ (10 คะแนน) + อัตนัย 8 ข้อ (10 คะแนน) — ออกเท่ากันทุกหัวข้อ หัวข้อละ 10 ปรนัย + 2 อัตนัย',
  },
  topics: [
    {
      id: 'cs-intro-digital',
      title: '1. ทำความรู้จักวิทยาการคำนวณ & Digital World Decode',
      subtitle: 'Computational Thinking 4 องค์ประกอบ ยุคดิจิทัล และ AI/IoT/Big Data',
      sourceTag: 'external',
      zeroToHeroIntro:
        'วิทยาการคำนวณไม่ได้สอนแค่เขียนโค้ด แต่สอนวิธีคิดแก้ปัญหาอย่างเป็นระบบ (Computational Thinking) และเข้าใจโลกยุคดิจิทัลที่ขับเคลื่อนด้วยข้อมูล',
      sections: [
        {
          heading: '4 องค์ประกอบของแนวคิดเชิงคำนวณ (CT)',
          table: {
            headers: ['องค์ประกอบ', 'ความหมายแบบเข้าใจง่าย'],
            rows: [
              ['1. Decomposition (การย่อยปัญหา)', 'แตกปัญหาใหญ่ให้เป็นปัญหาย่อย ๆ ที่จัดการง่าย'],
              ['2. Pattern Recognition (หารูปแบบ)', 'สังเกตความเหมือน/ซ้ำ เพื่อนำวิธีแก้เดิมมาใช้'],
              ['3. Abstraction (ความคิดเชิงนามธรรม)', 'ตัดรายละเอียดที่ไม่จำเป็น เหลือเฉพาะแก่นสำคัญ'],
              ['4. Algorithm (ขั้นตอนวิธี)', 'วางลำดับขั้นตอนแก้ปัญหาอย่างชัดเจนทีละขั้น'],
            ],
          },
          body: [
            '• Digital Technology หลักที่ควรรู้: Cloud Computing, IoT (Internet of Things — เซนเซอร์เชื่อมเน็ต), Big Data (5V: Volume, Velocity, Variety, Veracity, Value), AI/Machine Learning, Blockchain',
            '• Data vs Information vs Knowledge vs Wisdom (DIKW Pyramid): ข้อมูลดิบ (Data) → ประมวลผลมีบริบทเป็นสารสนเทศ (Information) → เข้าใจเชื่อมโยงเป็นความรู้ (Knowledge) → ตัดสินใจอย่างมีวิจารณญาณเป็นปัญญา (Wisdom)',
          ],
        },
      ],
      memoryTricks: [
        { title: 'ทริค 4CT', phrase: '"ย่อย — เหมือน — ตัด — ลำดับ (D-P-A-A)"', explanation: 'Decomposition, Pattern, Abstraction, Algorithm' },
        { title: 'ทริค 5V ของ Big Data', phrase: '"เยอะ (Volume) เร็ว (Velocity) หลายแบบ (Variety) แม่นจริง (Veracity) มีค่า (Value)"', explanation: 'ระวัง Veracity = ความน่าเชื่อถือของข้อมูล' },
      ],
    },
    {
      id: 'cs-value-history',
      title: '2. ข้อมูลมีคุณค่า & วิวัฒนาการการบันทึกข้อมูล',
      subtitle: 'จากอักษรลิ่ม บัตรเจาะรู ฐานข้อมูล สู่ Data Lake และจริยธรรมข้อมูล',
      sourceTag: 'external',
      zeroToHeroIntro:
        'ข้อมูลถูกเปรียบว่าเป็น "น้ำมันดิบแห่งศตวรรษที่ 21" บทนี้เล่าประวัติการบันทึกข้อมูลจากอดีตสู่คลาวด์ และความสำคัญของคุณภาพ/ความปลอดภัยของข้อมูล',
      sections: [
        {
          heading: 'วิวัฒนาการการบันทึกและจัดเก็บข้อมูล',
          body: [
            '1) ยุคก่อนประวัติศาสตร์–โบราณ: ภาพเขียนผนังถ้ำ → แผ่นดินเหนียว (Cuneiform) → กระดาษปาปิรุส / ใบลาน / กระดาษ',
            '2) ยุคเครื่องกลและสื่อแม่เหล็ก: แท่นพิมพ์กูเทนเบิร์ก → บัตรเจาะรู (Punched card — Hollerith/Jacquard) → เทปแม่เหล็ก/ฟลอปปีดิสก์/ฮาร์ดดิสก์ (HDD)',
            '3) ยุคดิจิทัลและคลาวด์: ซีดี/ดีวีดี (Optical) → SSD/Flash drive → Relational DB (SQL) → Cloud Storage / NoSQL / Data Lake',
          ],
        },
        {
          heading: 'จริยธรรม กฎหมาย และความเป็นส่วนตัว (PDPA)',
          body: [
            '• ข้อมูลส่วนบุคคล (Personal Data): ชื่อ เลขบัตรประชาชน เบอร์โทร พิกัด ที่ระบุตัวบุคคลได้',
            '• ข้อมูลอ่อนไหว (Sensitive Data): เชื้อชาติ ศาสนา ประวัติการแพทย์ ไบโอเมตริกซ์ — ต้องขอความยินยอมชัดแจ้ง!',
            '• 4 ประเด็นจริยธรรม (PAPA): Privacy (ความเป็นส่วนตัว), Accuracy (ความถูกต้อง), Property (ทรัพย์สินทางปัญญา), Accessibility (การเข้าถึง)',
          ],
        },
      ],
      memoryTricks: [
        { title: 'ทริค PAPA จริยธรรมข้อมูล', phrase: '"P-A-P-A: ส่วนตัว — ถูกต้อง — เจ้าของ — เข้าถึง"', explanation: 'ออกสอบคู่กับ PDPA บ่อยมาก!' },
      ],
    },
    {
      id: 'cs-data-science',
      title: '3. วิทยาการข้อมูล (Data Science) & กระบวนการ 5 ขั้น',
      subtitle: 'ตั้งคำถาม → เก็บ → สำรวจ → วิเคราะห์ → สื่อสาร + Data Visualization',
      sourceTag: 'external',
      zeroToHeroIntro:
        'วิทยาการข้อมูลคือการผสม 3 ศาสตร์: วิทยาการคอมพิวเตอร์ + คณิตศาสตร์/สถิติ + ความรู้เฉพาะด้าน (Domain Knowledge) เพื่อเปลี่ยนข้อมูลดิบให้เป็นคำตอบที่ใช้ตัดสินใจได้จริง',
      sections: [
        {
          heading: '5 ขั้นตอนกระบวนการวิทยาการข้อมูล (CRISP-DM / สสวท.)',
          body: [
            '1) การตั้งคำถาม (Ask/Define Problem) — ต้องชัดเจน วัดผลได้ (SMART)',
            '2) การเก็บรวบรวมข้อมูล (Data Collection) — เลือกแหล่งที่ตรงและเชื่อถือได้',
            '3) การสำรวจและทำความสะอาดข้อมูล (Data Exploration & Cleansing) — ลบค่าซ้ำ จัดการ Missing value และ Outlier',
            '4) การวิเคราะห์ข้อมูล (Data Analysis) — เชิงพรรณนา (Descriptive: เกิดอะไรขึ้น?), เชิงวินิจฉัย (Diagnostic: ทำไม?), เชิงทำนาย (Predictive: จะเกิดอะไร?), เชิงแนะนำ (Prescriptive: ควรทำอะไร?)',
            '5) การสื่อสารและทำเป็นภาพ (Communication & Data Visualization) — เลือกกราฟให้เหมาะกับข้อมูล!',
          ],
          table: {
            headers: ['ประเภทกราฟ', 'เหมาะกับข้อมูลแบบไหน'],
            rows: [
              ['กราฟเส้น (Line chart)', 'แนวโน้มการเปลี่ยนแปลงตามเวลา'],
              ['กราฟแท่ง (Bar chart)', 'เปรียบเทียบปริมาณระหว่างหมวดหมู่'],
              ['ฮิสโทแกรม (Histogram)', 'การแจกแจงความถี่ของข้อมูลต่อเนื่อง'],
              ['แผนภาพการกระจาย (Scatter plot)', 'ความสัมพันธ์ (สหสัมพันธ์) ของตัวแปรเชิงตัวเลข 2 ตัว'],
              ['แผนภูมิวงกลม (Pie chart)', 'สัดส่วนร้อยละของส่วนย่อยต่อทั้งหมด (รวม 100%)'],
              ['แผนภาพกล่อง (Box plot)', 'ดู Q1, Med, Q3, การกระจาย และ Outlier'],
            ],
          },
        },
      ],
      memoryTricks: [
        { title: 'ทริค 5 ขั้นตอน Data Science', phrase: '"ถาม — เก็บ — คลีน(สำรวจ) — วิเคราะห์ — เล่า(สื่อสาร)"', explanation: 'ขั้นที่กินเวลามากสุดในชีวิตจริงคือ "ทำความสะอาดข้อมูล (Data cleansing)"!' },
      ],
    },
    {
      id: 'cs-collection',
      title: '4. Data ประเภทของข้อมูล & การเก็บรวบรวมข้อมูล',
      subtitle: 'ปฐมภูมิ vs ทุติยภูมิ, เชิงปริมาณ vs คุณภาพ, Structured/Unstructured และคุณภาพข้อมูล',
      sourceTag: 'external',
      zeroToHeroIntro:
        'Garbage In, Garbage Out! ถ้าเก็บข้อมูลผิดหรือมีอคติ ผลวิเคราะห์จะผิดทั้งหมด บทนี้เน้นการแยกประเภทข้อมูลและเลือกวิธีเก็บให้ถูกต้อง',
      sections: [
        {
          heading: 'การจำแนกประเภทข้อมูล (4 มุมมอง)',
          body: [
            '• ตามแหล่งที่มา: ปฐมภูมิ (Primary — เก็บเองจากต้นตอ เช่น สัมภาษณ์/แบบสอบถาม/เซนเซอร์) vs ทุติยภูมิ (Secondary — นำข้อมูลคนอื่นมาใช้ เช่น สถิติสำนักงานสถิติแห่งชาติ/เว็บไซต์)',
            '• ตามลักษณะ: เชิงปริมาณ (Quantitative — ตัวเลขคำนวณค่าเฉลี่ยได้ เช่น น้ำหนัก คะแนน) vs เชิงคุณภาพ (Qualitative — ลักษณะ/หมวดหมู่ เช่น สีผม เพศ รหัสไปรษณีย์! เบอร์โทร!)',
            '• ตามโครงสร้าง: Structured (ตาราง CSV/SQL), Semi-structured (JSON, XML), Unstructured (รูปภาพ, วิดีโอ, เสียง, ข้อความโพสต์)',
            '• 4 มิติคุณภาพข้อมูล: ครบถ้วน (Completeness), ถูกต้อง (Accuracy), ทันสมัย (Timeliness), สอดคล้องกัน (Consistency)',
          ],
          callout: {
            kind: 'warning',
            title: 'กับดักตัวเลขที่เป็น "ข้อมูลเชิงคุณภาพ"!',
            content: 'เบอร์โทรศัพท์, รหัสไปรษณีย์, เลขบัตรประชาชน, เลขที่นั่ง แม้เขียนเป็นตัวเลข 0–9 แต่เอามาบวกลบหรือหาค่าเฉลี่ยแล้วไม่มีความหมาย → จัดเป็น "ข้อมูลเชิงคุณภาพ (Qualitative / Nominal)"!',
          },
        },
      ],
      memoryTricks: [
        { title: 'ทริคแยกปริมาณ vs คุณภาพ', phrase: '"ลองจับมาหาค่าเฉลี่ย! ถ้าได้ความหมาย = ปริมาณ | ถ้าตลก = คุณภาพ"', explanation: 'เช่น ค่าเฉลี่ยของเบอร์โทรศัพท์ไม่มีความหมาย = เชิงคุณภาพ!' },
      ],
    },
  ],
  questions: [
    { id: 'cs-01', subjectId: 'cs-data', topicId: 'cs-intro-digital', difficulty: 'zero', prompt: 'การตัดรายละเอียดที่ไม่จำเป็นออกและมุ่งสนใจเฉพาะส่วนสำคัญของปัญหา เรียกว่าองค์ประกอบใดของแนวคิดเชิงคำนวณ', options: ['Decomposition', 'Pattern Recognition', 'Abstraction', 'Algorithm'], correctIndex: 2, explanation: ['Abstraction (ความคิดเชิงนามธรรม) คือการกรองรายละเอียดส่วนเกินออกไปเหลือแต่สาระสำคัญ'] },
    { id: 'cs-02', subjectId: 'cs-data', topicId: 'cs-intro-digital', difficulty: 'standard', prompt: 'ข้อใดเรียงลำดับพีระมิด DIKW จากล่างขึ้นบน (ข้อมูลดิบ → การตัดสินใจ) ได้ถูกต้อง', options: ['Information → Data → Knowledge → Wisdom', 'Data → Information → Knowledge → Wisdom', 'Knowledge → Data → Wisdom → Information', 'Data → Knowledge → Information → Wisdom'], correctIndex: 1, explanation: ['Data (ข้อมูลดิบ) → Information (สารสนเทศ) → Knowledge (ความรู้) → Wisdom (ปัญญา)'] },
    { id: 'cs-03', subjectId: 'cs-data', topicId: 'cs-intro-digital', difficulty: 'standard', prompt: 'ในคุณสมบัติ 5V ของ Big Data คำว่า "Veracity" หมายถึงอะไร', options: ['ปริมาณมหาศาล', 'ความรวดเร็วในการไหลของข้อมูล', 'ความหลากหลายของรูปแบบ', 'ความถูกต้องและความน่าเชื่อถือของข้อมูล'], correctIndex: 3, explanation: ['Volume=ปริมาณ, Velocity=ความเร็ว, Variety=ความหลากหลาย, Veracity=ความน่าเชื่อถือ, Value=คุณค่า'] },
    { id: 'cs-04', subjectId: 'cs-data', topicId: 'cs-value-history', difficulty: 'standard', prompt: 'อุปกรณ์ใดเป็นต้นแบบสำคัญในการประมวลผลสำมะโนประชากรยุคก่อนคอมพิวเตอร์อิเล็กทรอนิกส์', options: ['บัตรเจาะรู (Punched card)', 'SSD', 'Cloud Storage', 'QR Code'], correctIndex: 0, explanation: ['Herman Hollerith ใช้บัตรเจาะรูประมวลผลสำมะโนประชากรสหรัฐฯ ปี 1890'] },
    { id: 'cs-05', subjectId: 'cs-data', topicId: 'cs-value-history', difficulty: 'standard', prompt: 'ข้อใดจัดเป็น "ข้อมูลส่วนบุคคลอ่อนไหว (Sensitive Data)" ตาม พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล (PDPA)', options: ['ชื่อเล่น', 'ประวัติการรักษาพยาบาลและลายนิ้วมือ', 'รหัสไปรษณีย์', 'รุ่นโทรศัพท์'], correctIndex: 1, explanation: ['ข้อมูลสุขภาพ เชื้อชาติ ศาสนา ชีวมาตร (ลายนิ้วมือ/ใบหน้า) เป็นข้อมูลอ่อนไหวที่ต้องขอความยินยอมชัดแจ้ง'] },
    { id: 'cs-06', subjectId: 'cs-data', topicId: 'cs-value-history', difficulty: 'standard', prompt: 'หลักจริยธรรม PAPA ข้อใดหมายถึงสิทธิ์ของเจ้าของข้อมูลในการควบคุมว่าใครเข้าถึงข้อมูลส่วนตัวของตนได้บ้าง', options: ['Privacy', 'Accuracy', 'Property', 'Accessibility'], correctIndex: 0, explanation: ['Privacy = ความเป็นส่วนตัว • Accuracy = ความถูกต้อง • Property = ทรัพย์สินทางปัญญา • Accessibility = การเข้าถึง'] },
    { id: 'cs-07', subjectId: 'cs-data', topicId: 'cs-data-science', difficulty: 'zero', prompt: 'หากต้องการดู "ความสัมพันธ์ระหว่างชั่วโมงอ่านหนังสือกับคะแนนสอบกลางภาค" ควรเลือกใช้แผนภาพใด', options: ['แผนภูมิวงกลม (Pie chart)', 'แผนภาพการกระจาย (Scatter plot)', 'กราฟเส้น (Line chart)', 'แผนภาพต้นไม้'], correctIndex: 1, explanation: ['Scatter plot ใช้แสดงความสัมพันธ์ระหว่างตัวแปรเชิงปริมาณ 2 ตัวได้ดีที่สุด'] },
    { id: 'cs-08', subjectId: 'cs-data', topicId: 'cs-data-science', difficulty: 'standard', prompt: 'ขั้นตอนใดในกระบวนการวิทยาการข้อมูลที่มักใช้เวลามากที่สุด เช่น การลบแถวซ้ำและจัดการข้อมูลหาย (Missing values)', options: ['ตั้งคำถาม', 'สำรวจและทำความสะอาดข้อมูล (Data Cleansing)', 'นำเสนอผลงาน', 'เผยแพร่บทความ'], correctIndex: 1, explanation: ['Data cleansing และ preparation กินเวลาประมาณ 60–80% ของโปรเจกต์ Data Science'] },
    { id: 'cs-09', subjectId: 'cs-data', topicId: 'cs-data-science', difficulty: 'hero', prompt: 'การวิเคราะห์ข้อมูลที่ตอบคำถามว่า "เดือนหน้ายอดขายมีแนวโน้มจะเท่าใด" จัดเป็นการวิเคราะห์ระดับใด', options: ['Descriptive Analytics', 'Diagnostic Analytics', 'Predictive Analytics', 'Prescriptive Analytics'], correctIndex: 2, explanation: ['Descriptive = เกิดอะไร • Diagnostic = ทำไม • Predictive = จะเกิดอะไร (ทำนาย) • Prescriptive = ควรทำอย่างไร'] },
    { id: 'cs-10', subjectId: 'cs-data', topicId: 'cs-data-science', difficulty: 'standard', prompt: 'ถ้าต้องการเปรียบเทียบแนวโน้มอุณหภูมิเฉลี่ยรายเดือนตลอด 12 เดือน ควรเลือกใช้กราฟใด', options: ['Pie chart', 'Line chart', 'Box plot', 'Venn diagram'], correctIndex: 1, explanation: ['ข้อมูลต่อเนื่องตามเวลา (Time series) เหมาะกับกราฟเส้น (Line chart)'] },
    { id: 'cs-11', subjectId: 'cs-data', topicId: 'cs-collection', difficulty: 'zero', prompt: 'ข้อใดเป็น "ข้อมูลเชิงคุณภาพ (Qualitative Data)" แม้จะเขียนด้วยตัวเลข', options: ['ส่วนสูง (ซม.)', 'อุณหภูมิ (°C)', 'หมายเลขโทรศัพท์และรหัสไปรษณีย์', 'น้ำหนัก (กก.)'], correctIndex: 2, explanation: ['เบอร์โทรและรหัสไปรษณีย์นำมาคำนวณทางคณิตศาสตร์แล้วไม่มีความหมาย จึงเป็นข้อมูลเชิงคุณภาพ (Nominal)'] },
    { id: 'cs-12', subjectId: 'cs-data', topicId: 'cs-collection', difficulty: 'standard', prompt: 'การนำสถิติประชากรจากเว็บไซต์สำนักงานสถิติแห่งชาติมาใช้ในโครงงาน จัดเป็นข้อมูลประเภทใด', options: ['ข้อมูลปฐมภูมิ', 'ข้อมูลทุติยภูมิ', 'ข้อมูลเชิงทดลอง', 'ข้อมูลดิบจากเซนเซอร์'], correctIndex: 1, explanation: ['ข้อมูลที่มีผู้อื่นรวบรวมเผยแพร่ไว้แล้วนำมาใช้ต่อ คือข้อมูลทุติยภูมิ (Secondary data)'] },
    { id: 'cs-13', subjectId: 'cs-data', topicId: 'cs-collection', difficulty: 'standard', prompt: 'ไฟล์ข้อมูลรูปแบบ JSON และ XML จัดเป็นข้อมูลที่มีโครงสร้างแบบใด', options: ['Structured data', 'Semi-structured data', 'Unstructured data', 'Binary media'], correctIndex: 1, explanation: ['JSON/XML มีแท็กหรือคีย์กำกับแต่ไม่เป็นตารางตายตัวเหมือน SQL จึงเรียกว่า Semi-structured'] },
    { id: 'cs-14', subjectId: 'cs-data', topicId: 'cs-collection', difficulty: 'hero', prompt: 'หลักการ "Garbage In, Garbage Out (GIGO)" เน้นย้ำความสำคัญของสิ่งใดในวิทยาการข้อมูล', options: ['ความเร็ว CPU', 'ความสวยงามของสไลด์', 'คุณภาพและความถูกต้องของข้อมูลนำเข้า', 'ขนาดพื้นที่จัดเก็บบนคลาวด์'], correctIndex: 2, explanation: ['หากข้อมูลต้นทางผิดพลาดหรือมีอคติ ผลลัพธ์จากการวิเคราะห์ก็จะผิดพลาดตามไปด้วยเสมอ'] },
  ],
};
