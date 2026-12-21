import type { SubjectExpansion } from './applyExpansion';

export const biologyBiodiversityExpansion: SubjectExpansion = {
  topics: {
    'bio-taxonomy': {
      extraIntro:
        'จำง่ายเหมือนการจัดโฟลเดอร์ในคอมพิวเตอร์: ตั้งแต่โฟลเดอร์ใหญ่สุด (Domain) → อาณาจักร (Kingdom) → ไฟลัม (Phylum/Division) → คลาส → ออร์เดอร์ → แฟมิลี → จีนัส → สปีชีส์ (เฉพาะเจาะจงสุด!) ถ้าสปีชีส์เดียวกัน ย่อมผสมพันธุ์กันได้และได้ลูกที่ "ไม่เป็นหมัน"',
      extraSections: [
        {
          heading: 'หลักการอ่าน Cladogram & สายวิวัฒนาการ (Phylogenetic Tree)',
          body: [
            '• กิ่งที่แยกออกจากโหนด (Node) เดียวกันล่าสุด = Sister taxa มีบรรพบุรุษร่วมใกล้ชิดที่สุด',
            '• กลุ่มที่มีบรรพบุรุษร่วมและรวมลูกหลานทั้งหมด = Monophyletic group (กลุ่มแท้ที่นักอนุกรมวิธานต้องการ!)',
            '• ลักษณะร่วมที่สืบมาจากบรรพบุรุษร่วมเดียวกัน = Homologous structure (เช่น แขนคน กับครีบวาฬ) → ใช้จัดสายวิวัฒนาการ!',
            '• ลักษณะคล้ายกันเพราะปรับตัวตามสิ่งแวดล้อมต่างสายพันธุ์ = Analogous structure (เช่น ปีกนก กับปีกแมลง) → ห้ามใช้จัดความสัมพันธ์ใกล้ชิด!',
          ],
        },
        {
          heading: 'ภาพจำ 8 ลำดับชั้นแบบไม่สลับ',
          callout: {
            kind: 'fun',
            title: 'จำ Homologous vs Analogous เหมือนแยกญาติแท้กับเพื่อนแต่งตัวเหมือนกัน',
            content: 'Homologous (แขนคน-ครีบวาฬ-ปีกค้างคาว) คือ "โครงสร้างกระดูกจากบรรพบุรุษเดียวกัน" แค่ดัดแปลงงานต่างกัน ใช้จัดสายญาติได้ ส่วน Analogous (ปีกนก-ปีกแมลง) แค่บังเอิญบินเหมือนกันเพราะอยู่บนฟ้าเหมือนกัน แต่ไส้ในคนละเรื่อง ห้ามนำมานับเป็นญาติใกล้ชิด!',
          },
        },
      ],
      shortcuts: [
        { title: 'ท่องลำดับ 8 ขั้น Taxonomy', formula: 'Dear King Philip Came Over For Good Soup', note: 'Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species' },
        { title: 'กฎชื่อวิทยาศาสตร์ (Binomial)', formula: 'Genus (ใหญ่) + species (เล็ก) · เอียง/ขีดเส้นใต้แยก', note: 'เช่น Homo sapiens (ถ้าขีดเส้นใต้ต้องเว้นช่องว่างตรงกลาง!)' },
        { title: 'แยก Monophyletic / Para / Poly', formula: 'Mono = ตัดฉับเดียวได้หมด · Para = ตัดแล้วทิ้งลูกหลานบางสาย', note: 'สัตว์เลื้อยคลานแบบดั้งเดิมที่ไม่นับนก = Paraphyletic' },
      ],
      extraWorkedExamples: [
        {
          problem: '[แนวแก้ชื่อวิทยาศาสตร์ผิด] จงแก้รูปแบบการเขียน "mangifera Indica" และ "Felis catus (ขีดเส้นใต้ยาวเส้นเดียว)" ให้ถูกต้องตามระบบทวินาม',
          steps: [
            'คำแรก (Genus) ต้องขึ้นต้นด้วยตัวใหญ่ และคำหลัง (specific epithet) ต้องตัวเล็กทั้งหมด → Mangifera indica',
            'ถ้าเขียนด้วยลายมือให้ขีดเส้นใต้ "แยกทีละคำ" ห้ามขีดยาวติดกัน → ขีดใต้ Felis เว้นวรรคแล้วขีดใต้ catus',
          ],
          answer: 'Mangifera indica (ตัวเอียง) และขีดเส้นใต้แยกใต้ Felis กับ catus',
        },
        {
          problem: '[แนวอ่านไดโคโตมัสคีย์] จากเกณฑ์: 1ก. มีกระดูกสันหลัง→ไปข้อ 2 | 1ข. ไม่มี→ไส้เดือน | 2ก. มีขนแบบขนนก→นก | 2ข. มีขนแบบเส้นผม→สัตว์เลี้ยงลูกด้วยนม หากพบสิ่งมีชีวิตมีกระดูกสันหลังและออกลูกเป็นไข่แต่มีขนเส้นผม (ตุ่นปากเป็ด) จะระบุเป็นกลุ่มใด',
          steps: [
            'ข้อ 1: มีกระดูกสันหลัง → ไปข้อ 2 (1ก)',
            'ข้อ 2: มีขนแบบเส้นผม (ไม่ใช่ขนนก) → ตรงกับข้อ 2ข',
          ],
          answer: 'จัดอยู่ในกลุ่มสัตว์เลี้ยงลูกด้วยนม (ตามเกณฑ์ 1ก → 2ข)',
        },
        {
          problem: '[แนว Cladogram & Homologous] จากคู่ (A) แขนคนกับครีบวาฬ และ (B) ปีกนกกับปีกผีเสื้อ คู่ใดใช้สร้าง Cladogram ได้ และทำไมกลุ่ม "สัตว์เลื้อยคลานที่ไม่นับนก" จึงเป็น Paraphyletic',
          steps: [
            'คู่ A มีต้นกำเนิดกระดูกจากบรรพบุรุษร่วมกัน (Homologous) → ใช้จัดสายวิวัฒนาการได้',
            'คู่ B ทำหน้าที่บินเหมือนกันแต่ต้นกำเนิดต่างกัน (Analogous) → ห้ามใช้จัดสายวิวัฒนาการ',
            'นกมีวิวัฒนาการแยกออกจากสายบรรพบุรุษสัตว์เลื้อยคลาน หากนับแค่จระเข้/เต่า/งูแล้วตัดนกทิ้ง = รวมลูกหลานไม่ครบ = Paraphyletic',
          ],
          answer: 'ใช้คู่ A (Homologous) ได้ | กลุ่มที่ตัดนกทิ้งเป็น Paraphyletic group',
        },
      ],
    },
    'bio-origin': {
      extraIntro:
        'กำเนิดสิ่งมีชีวิตเรียงตามลำดับเวลาโลก (จากไม่มีอากาศ → มี O₂ → มีเซลล์ยูคาริโอต): บรรยากาศโลกยุคแรกไม่มี O₂ → Miller-Urey พิสูจน์ว่าเกิดกรดอะมิโนได้เอง → RNA เกิดก่อน DNA (RNA World) เพราะ RNA ทั้งเก็บข้อมูลและเร่งปฏิกิริยา (Ribozyme) ได้!',
      extraSections: [
        {
          heading: 'ทฤษฎีเอนโดซิมไบโอซิส (Endosymbiosis) ของ Lynn Margulis',
          body: [
            'อธิบายว่าไมโทคอนเดรียและคลอโรพลาสต์เคยเป็นโพรคาริโอตที่ถูกเซลล์ใหญ่กลืนเข้าไปแล้วอยู่ร่วมกันแบบพึ่งพา:',
            '• หลักฐานยืนยัน: มีเยื่อหุ้ม 2 ชั้น, มี DNA รูปวงแหวน (Circular DNA) เหมือนแบคทีเรีย, มีไรโบโซมขนาด 70S, และแบ่งตัวแบบ Binary fission ได้เอง!',
          ],
        },
        {
          heading: 'เล่าเรื่องโลกยุคแรกให้จำติดหัว',
          callout: {
            kind: 'origin',
            title: 'เหตุใดออกซิเจนถึงเป็น "ของขวัญปนยาพิษ" ก้อนแรกของโลก',
            content: 'เมื่อ Cyanobacteria คิดค้นการสังเคราะห์ด้วยแสงจนปล่อย O₂ มหาศาล (Great Oxidation Event) สิ่งมีชีวิตไร้ออกซิเจนยุคนั้นแทบสูญพันธุ์ แต่ความอยู่รอดของเซลล์ที่ใช้ O₂ ได้กลับปูทางให้เกิดไมโทคอนเดรียและสัตว์ซับซ้อนอย่างเราในวันนี้!',
          },
        },
      ],
      shortcuts: [
        { title: 'ลำดับวิวัฒนาการบนโลก', formula: 'อนินทรีย์ → อินทรีย์ → RNA → เซลล์แรก → Cyanobacteria (O₂) → Eukaryote', note: 'ออกซิเจนก้อนแรกของโลกมาจาก Cyanobacteria (การสังเคราะห์ด้วยแสง)' },
        { title: 'ทำไม RNA เกิดก่อน DNA', formula: 'RNA = เก็บพันธุกรรม + เร่งปฏิกิริยา (Ribozyme)', note: 'DNA ทำตัวเป็นเอนไซม์เองไม่ได้' },
      ],
      extraWorkedExamples: [
        {
          problem: '[แนวแปลผลการทดลอง Miller-Urey] การทดลองจำลองโลกยุคแรกใส่ CH₄, NH₃, H₂ และไอน้ำ (ไม่มี O₂) แล้วปล่อยประกายไฟ ทำให้เกิดกรดอะมิโน พิสูจน์ข้อสรุปใด',
          steps: [
            'ประกายไฟจำลองฟ้าผ่า บรรยากาศไม่มีออกซิเจนอิสระ (Reducing atmosphere)',
            'สารอนินทรีย์สามารถสังเคราะห์เป็นสารอินทรีย์อย่างง่าย (กรดอะมิโน) ได้เองตามธรรมชาติโดยไม่ต้องมีสิ่งมีชีวิตมาก่อน',
          ],
          answer: 'สารอินทรีย์เริ่มต้นสามารถเกิดจากสารอนินทรีย์ในสภาพโลกยุคแรกที่ไร้ O₂ ได้ (ไม่ได้สร้างเซลล์ที่มีชีวิตขึ้นมาทันที!)',
        },
        {
          problem: '[แนวลำดับ RNA World & Great Oxidation] เรียงเหตุการณ์ต่อไปนี้ให้ถูกต้อง: (ก) เกิดคลอโรพลาสต์ (ข) เกิดโมเลกุล RNA (ค) Cyanobacteria ปล่อย O₂ สู่บรรยากาศ (ง) เกิดไมโทคอนเดรีย',
          steps: [
            'RNA เกิดก่อนสิ่งมีชีวิตซับซ้อน (ข) → Cyanobacteria เกิดการสังเคราะห์ด้วยแสงปล่อย O₂ (ค)',
            'ตามทฤษฎี Serial Endosymbiosis ไมโทคอนเดรีย (ง) เข้ามาอยู่ร่วมก่อนคลอโรพลาสต์ (ก) เพราะยูคาริโอตทุกกลุ่มมีไมโทคอนเดรียแต่ไม่ใช่ทุกกลุ่มที่มีคลอโรพลาสต์',
          ],
          answer: '(ข) → (ค) → (ง) → (ก)',
        },
        {
          problem: '[แนวหลักฐานเอนโดซิมไบโอซิส] ข้อใดเป็นหลักฐานยืนยันว่าไมโทคอนเดรียและคลอโรพลาสต์เคยเป็นโพรคาริโอตอิสระมาก่อน',
          steps: [
            'เช็ก 4 หลักฐานทองคำ: (1) เยื่อหุ้ม 2 ชั้น (2) DNA เป็นวงแหวนไม่มีฮิสโตน (3) ไรโบโซมขนาด 70S (4) แบ่งตัวแบบ Binary fission ได้เอง',
          ],
          answer: 'มีเยื่อหุ้ม 2 ชั้น, Circular DNA, ไรโบโซม 70S และแบ่งตัวแบบ Binary fission ได้เอง',
        },
      ],
    },
    'bio-prokaryote': {
      extraIntro:
        'แยก Bacteria กับ Archaea ให้ขาด: ทั้งคู่ไม่มีเยื่อหุ้มนิวเคลียส แต่ผนังเซลล์ต่างกันชัด! Bacteria มี "Peptidoglycan" (และย้อม Gram +/− ได้) ส่วน Archaea ไม่มี Peptidoglycan และชอบอยู่ในสภาพแวดล้อมสุดขั้ว (ร้อนจัด เค็มจัด มีเทน)',
      extraSections: [
        {
          heading: 'เทียบ Gram-positive vs Gram-negative & วิธีการแลกยีน',
          body: [
            '• Gram + (ติดสีม่วงคริสตัลไวโอเลต): ชั้น Peptidoglycan หนา ไม่มีเยื่อหุ้มชั้นนอก',
            '• Gram − (ติดสีแดงซาฟรานิน): ชั้น Peptidoglycan บาง แต่มีเยื่อหุ้มชั้นนอก (LPS) → ดื้อยาปฏิชีวนะมากกว่า!',
            '• 3 วิธีแลกเปลี่ยนสารพันธุกรรม (Horizontal Gene Transfer):',
            '  1. Transformation = ดูด DNA เปลือยจากสิ่งแวดล้อม',
            '  2. Transduction = ถ่ายทอดยีนผ่านไวรัสแบคทีเรีย (Bacteriophage)',
            '  3. Conjugation = ส่งผ่านพลาสมิดโดยตรงทาง Sex pilus',
          ],
        },
        {
          heading: 'ทริคจำแนกแบคทีเรียแบบเห็นภาพ',
          callout: {
            kind: 'fun',
            title: 'จำภาพเกราะอัศวินของ Gram+ กับ Gram−',
            content: 'Gram+ (สีม่วง) ใส่เสื้อกันหนาวผ้าฝ้ายหนา (Peptidoglycan) ไม่มีเสื้อกันฝนชั้นนอก เลยโดนย้อมติดสีม่วงเข้มและโดนเพนิซิลลินโจมตีง่าย ส่วน Gram− (สีแดง) ใส่เสื้อบางแต่สวมชุดเกราะกันฝนไขมัน (LPS) ทับอีกชั้น จึงทั้งไม่ติดสีม่วงและต้านยาเก่งกว่า!',
          },
        },
      ],
      shortcuts: [
        { title: 'สีแกรมใน 1 วินาที', formula: 'Gram+ = ม่วง (Peptido หนา) | Gram− = แดง (LPS นอก, ดื้อยาเก่ง)', note: 'จำ "บวกม่วงหนา · ลบแดงดื้อ"' },
        { title: '3 วิธีแลกยีนแบคทีเรีย', formula: 'Transform(ดูดเอง) · Transduce(ไวรัสพา) · Conjugate(ท่อ pilus)', note: 'Conjugation เท่านั้นที่ต้องสัมผัสตัวกันผ่าน Sex pilus' },
      ],
      extraWorkedExamples: [
        {
          problem: '[แนววิเคราะห์ Gram+ vs Gram−] หากใช้ยาเพนิซิลลินที่ทำลายการสร้าง Peptidoglycan แบคทีเรียชนิดติดสีม่วงหรือติดสีแดงจะไวต่อยามากกว่ากัน เพราะเหตุใด',
          steps: [
            'ติดสีม่วง = Gram-positive มีชั้น Peptidoglycan หนาอยู่ด้านนอกสุด ไม่มีเยื่อหุ้มชั้นนอกบัง → ยาเข้าทำลายได้ง่าย',
            'ติดสีแดง = Gram-negative มีเยื่อหุ้มชั้นนอก (LPS) ปกป้องอยู่และ Peptidoglycan บาง → ดื้อยาได้เก่งกว่า',
          ],
          answer: 'แบคทีเรีย Gram-positive (ติดสีม่วง) ไวต่อเพนิซิลลินมากกว่า',
        },
        {
          problem: '[แนวแยก 3 วิธีแลกเปลี่ยนยีน] (1) แบคทีเรียดูดชิ้น DNA จากแบคทีเรียที่ตายแล้ว (2) Bacteriophage พายีนจากตัวหนึ่งไปอีกตัว (3) ส่งพลาสมิดผ่าน Sex pilus',
          steps: [
            'จับคู่คำสำคัญ: ดูด DNA เปลือย = Transformation | ไวรัสเป็นพาหะ = Transduction | ท่อเชื่อมสัมผัสกัน = Conjugation',
          ],
          answer: '(1) Transformation  |  (2) Transduction  |  (3) Conjugation',
        },
        {
          problem: '[แนวเทียบ 3 โดเมน] จุลินทรีย์ชนิดหนึ่งทนความร้อน 105°C ไม่มีเยื่อหุ้มนิวเคลียส และผนังเซลล์ไม่มี Peptidoglycan จัดอยู่โดเมนใดและใกล้ชิดกับใครมากกว่ากัน',
          steps: [
            'ไม่มีนิวเคลียส = โพรคาริโอต (Bacteria หรือ Archaea)',
            'ทนร้อนจัด + ไม่มี Peptidoglycan = Domain Archaea ซึ่งในทางสายวิวัฒนาการใกล้ชิดกับ Eukarya มากกว่า Bacteria!',
          ],
          answer: 'Domain Archaea (ใกล้ชิดกับ Eukarya มากกว่า Bacteria)',
        },
      ],
    },
    'bio-protists': {
      extraIntro:
        'โพรทิสต์คือยูคาริโอต "ที่เหลือ" จากพืช สัตว์ และฟังไจ — เป็นกลุ่ม Paraphyletic เพราะบรรพบุรุษเดียวแต่แตกออกเป็นทั้งพืช สัตว์ และเห็ดรา ข้อสอบชอบออก "กลุ่มที่ทำให้เกิดโรค" และ "ผนังเซลล์เฉพาะตัว"',
      extraSections: [
        {
          heading: 'โรคสำคัญและโครงสร้างเด่นของโพรทิสต์',
          table: {
            title: 'โพรทิสต์ที่ออกสอบบ่อยที่สุด',
            headers: ['ชื่อ/กลุ่ม', 'ลักษณะเด่น / ผนังเซลล์', 'ความสำคัญ / โรค'],
            rows: [
              ['Diatom (ไดอะตอม)', 'ผนังเซลล์ซิลิกา (SiO₂) 2 ฝา', 'ผู้ผลิตหลักในทะเล, ดินเบา'],
              ['Dinoflagellate', '2 แฟลเจลลัม เกราะเซลลูโลส', 'ปรากฏการณ์ขี้ปลาวาฬ (Red tide)'],
              ['Plasmodium', 'กลุ่ม Apicomplexa (Sporozoa)', 'โรคมาลาเรีย (ยุงก้นปล่องเป็นพาหะ)'],
              ['Trypanosoma', 'กลุ่ม Euglenozoans มีแฟลเจลลัม', 'โรคเหงาหลับ (แมลงวัน Tsetse)'],
              ['Giardia / Trichomonas', 'กลุ่ม Excavata (ไมโทคอนเดรียลดรูป)', 'ท้องร่วงเรื้อรัง / ช่องคลอดอักเสบ'],
              ['Paramecium', 'Ciliate มี 2 นิวเคลียส (Macro/Micro)', 'สืบพันธุ์แบบอาศัยเพศด้วยการ Conjugation'],
            ],
          },
        },
        {
          heading: 'ทริคจำโพรทิสต์ตัวท็อปไม่ให้ปนกัน',
          callout: {
            kind: 'fun',
            title: 'ลิ้นชักรวมของยูคาริโอต & โรค 3 สหาย',
            content: 'จำว่า "ไท-ทู-ก้นปล่อง": ท้องร่วง→Giardia, ท้องบิด→Entamoeba, เหงาหลับ→Trypanosoma (แมลงวัน Tsetse), มาลาเรีย→Plasmodium (ยุงก้นปล่อง)! และจำกล่องเครื่องแก้วใต้ทะเล = ไดอะตอม (ผนังซิลิกา SiO₂ ประกบ 2 ฝาเหมือนกล่องสบู่)',
          },
        },
      ],
      shortcuts: [
        { title: 'ผนังเซลล์ไดอะตอม', formula: 'Diatom = Silica (SiO₂) | Brown/Red algae = Algin/Agar', note: 'จำ "ไดอะตอมแก้วซิลิกา"' },
        { title: 'โรคจากโพรทิสต์ 3 ตัวฮิต', formula: 'มาลาเรีย→Plasmodium | เหงาหลับ→Trypanosoma | บิด→Entamoeba', note: 'ทั้ง 3 ตัวเป็น Eukaryote ไม่ใช่แบคทีเรีย จึงใช้ยาปฏิชีวนะทั่วไปฆ่าไม่ได้!' },
      ],
      extraWorkedExamples: [
        {
          problem: '[แนวจับคู่โรคและพาหะ] จับคู่เชื้อ Plasmodium, Trypanosoma, Entamoeba histolytica และ Giardia กับอาการ/พาหะ',
          steps: [
            'Plasmodium → โรคมาลาเรีย (ยุงก้นปล่องเป็นพาหะ)',
            'Trypanosoma → โรคเหงาหลับแอฟริกัน (แมลงวัน Tsetse)',
            'Entamoeba histolytica → โรคบิดมีตัว | Giardia → ท้องร่วงเรื้อรังจากน้ำปนเปื้อน',
          ],
          answer: 'Plasmodium=มาลาเรีย | Trypanosoma=เหงาหลับ | Entamoeba=บิดมีตัว | Giardia=ท้องร่วง',
        },
        {
          problem: '[แนวจำแนกสาหร่ายและผนังเซลล์] (1) ผนังแก้วซิลิกา 2 ฝา (2) ก่อ Red tide (3) สกัดวุ้น Agar (4) สกัด Algin (5) บรรพบุรุษของพืชบก',
          steps: [
            'เชื่อมเอกลักษณ์แต่ละกลุ่ม: (1) Diatom (2) Dinoflagellate (3) สาหร่ายสีแดง (4) สาหร่ายสีน้ำตาล (5) สาหร่ายสีเขียว (Charophytes)',
          ],
          answer: '(1) Diatom | (2) Dinoflagellate | (3) Red algae | (4) Brown algae | (5) Green algae',
        },
        {
          problem: '[แนวโครงสร้างเซลล์โพรทิสต์] เปรียบเทียบการเคลื่อนที่และออร์แกเนลล์เด่นของ Amoeba, Paramecium และ Euglena',
          steps: [
            'Amoeba: เท้าเทียม (Pseudopodia) ไม่มีผนังเซลล์',
            'Paramecium: ขนพัด (Cilia) มี 2 นิวเคลียส (Macro คุมเมแทบอลิซึม / Micro แลกยีน Conjugation)',
            'Euglena: แฟลเจลลัม มี Eyespot รับแสงและมีคลอโรพลาสต์ (Mixotroph)',
          ],
          answer: 'Amoeba=เท้าเทียม | Paramecium=ซิเลีย+2 นิวเคลียส | Euglena=แฟลเจลลัม+Eyespot',
        },
      ],
    },
    'bio-plant': {
      extraIntro:
        'จำวิวัฒนาการของพืชเป็น 4 ขั้นบันไดใหญ่: ไบรโอไฟต์ (ไม่มีท่อลำเลียง, มอสส์) → เฟิร์น (มีท่อลำเลียง, ไม่มีเมล็ด) → พืชเมล็ดเปลือย/Gymnosperm (มีเมล็ด, ไม่มีดอก/ผล เช่น สน) → พืชดอก/Angiosperm (มีดอกและผลหุ้มเมล็ด, ปฏิสนธิซ้อน!)',
      extraSections: [
        {
          heading: 'วงจรชีวิตแบบสลับ (Alternation of Generations) & การปฏิสนธิซ้อน',
          body: [
            '• พืชทุกชนิดสลับระหว่าง Gametophyte (n, สร้างเซลล์สืบพันธุ์ด้วย Mitosis!) และ Sporophyte (2n, สร้างสปอร์ด้วย Meiosis!)',
            '• ไบรโอไฟต์ (มอสส์): ระยะ Gametophyte (n) เด่นกว่าและอยู่ได้นานกว่า',
            '• เฟิร์น/สน/พืชดอก: ระยะ Sporophyte (2n) เด่นกว่า',
            '• Double Fertilization (เฉพาะพืชดอก Angiosperm): Sperm 1 (n) + Egg (n) → Zygote (2n) | Sperm 2 (n) + 2 Polar nuclei (2n) → Endosperm (3n, อาหารเลี้ยงตัวอ่อน!)',
          ],
        },
        {
          heading: 'จำวิวัฒนาการพืชเหมือนอัปเกรดเลเวลเกม',
          callout: {
            kind: 'origin',
            title: '4 เลเวลพิชิตแผ่นดินของพืชบก',
            content: 'Lv.1 มอสส์ (ยังต้องอยู่ชื้น ๆ เพราะไม่มีท่อลำเลียง) → Lv.2 เฟิร์น (ปลดล็อกท่อน้ำ Xylem โตสูงขึ้นได้) → Lv.3 สน (ปลดล็อกเมล็ด เดินทางไกลไม่ต้องพึ่งน้ำว่ายผสม) → Lv.4 พืชดอก (ปลดล็อกดอกไม้ล่อแมลง + ผลไม้ช่วยกระจายเมล็ด + ปฏิสนธิซ้อนสร้าง Endosperm 3n!)',
          },
        },
      ],
      shortcuts: [
        { title: 'สร้างสปอร์ vs สร้างเซลล์สืบพันธุ์พืช', formula: 'สปอร์ใช้ Meiosis (2n→n) | เซลล์สืบพันธุ์พืชใช้ Mitosis (n→n)', note: 'กับดักอันดับ 1! พืชไม่ใช้ Meiosis สร้างไข่และสเปิร์ม' },
        { title: 'เลขโครโมโซมปฏิสนธิซ้อน', formula: 'Zygote = 2n  |  Endosperm = 3n (เฉพาะพืชดอก)', note: 'พืชเมล็ดเปลือย (สน) มี Endosperm แบบ n เท่านั้น!' },
      ],
      extraWorkedExamples: [
        {
          problem: '[แนวจำแนกพืช 4 กลุ่ม] เรียงพืชต่อไปนี้จากโครงสร้างเรียบง่ายไปซับซ้อน: สนสองใบ, มอสส์, มะม่วง, เฟิร์น พร้อมบอกลักษณะที่เพิ่มขึ้นมาทีละขั้น',
          steps: [
            'มอสส์ (Bryophyte): ไม่มีท่อลำเลียงแท้จริง',
            'เฟิร์น (Pteridophyte): เพิ่มท่อลำเลียง (Xylem/Phloem) แต่ยังไม่มีเมล็ด',
            'สนสองใบ (Gymnosperm): เพิ่มเมล็ด (แต่ไม่มีดอกและผลหุ้มเมล็ด)',
            'มะม่วง (Angiosperm): เพิ่มดอก ผล และปฏิสนธิซ้อน',
          ],
          answer: 'มอสส์ → เฟิร์น → สนสองใบ → มะม่วง',
        },
        {
          problem: '[แนววงจรชีวิตแบบสลับ n vs 2n] ต้นมอสส์สีเขียวที่เราเห็นเป็นระยะใด และการสร้าง "สเปิร์มของพืช" กับ "สปอร์ของเฟิร์น" ใช้การแบ่งเซลล์แบบใด',
          steps: [
            'มอสส์เด่นที่ระยะ Gametophyte (n) ส่วนเฟิร์น/สน/พืชดอกเด่นที่ Sporophyte (2n)',
            'สเปิร์ม/ไข่ของพืชสร้างจาก Gametophyte (n) → ใช้ Mitosis (n → n)',
            'สปอร์สร้างจาก Sporophyte (2n) → ใช้ Meiosis (2n → n)',
          ],
          answer: 'ต้นมอสส์สีเขียว = Gametophyte (n) | สเปิร์มใช้ Mitosis | สปอร์ใช้ Meiosis',
        },
        {
          problem: '[แนวปฏิสนธิซ้อน Double Fertilization] พืชดอกชนิดหนึ่งมีโครโมโซมในเซลล์ใบ 2n = 20 จงหาจำนวนโครโมโซมของ Egg, Zygote และ Endosperm (เทียบกับสน 2n = 20)',
          steps: [
            'พืชดอก: 2n = 20 → n = 10 ดังนั้น Egg (n) = 10, Zygote (2n) = 20, Endosperm (3n) = 30 แท่ง',
            'ต้นสน (เมล็ดเปลือย ไม่มีการปฏิสนธิซ้อน): Endosperm (n) = 10 แท่ง',
          ],
          answer: 'พืชดอก: Egg=10, Zygote=20, Endosperm=30 | สน: Endosperm=10',
        },
        {
          problem: '[แนวเทียบใบเลี้ยงเดี่ยว vs ใบเลี้ยงคู่] พืชมีเส้นใบแบบขนาน กลีบดอก 6 กลีบ และมัดท่อลำเลียงกระจายทั่วลำต้น จัดเป็นพืชกลุ่มใด',
          steps: [
            'เช็กลักษณะใบเลี้ยงเดี่ยว (Monocot): ใบเลี้ยง 1 ใบ, เส้นใบขนาน, กลีบดอกทวีคูณของ 3 (3, 6, 9), ท่อลำเลียงกระจาย, รากฝอย',
          ],
          answer: 'พืชใบเลี้ยงเดี่ยว (Monocot)',
        },
      ],
    },
    'bio-fungi': {
      extraIntro:
        'เห็ด รา ยีสต์ ไม่ใช่พืช! เป็น "Heterotroph ดูดซึมอาหารจากภายนอก" (ปล่อยเอนไซม์ไปย่อยแล้วค่อยดูดซับ) ผนังเซลล์เป็น "ไคทิน (Chitin)" และเก็บพลังงานสำรองในรูป "ไกลโคเจน" เหมือนสัตว์!',
      extraSections: [
        {
          heading: '4 ไฟลัมหลักของฟังไจ + การอยู่ร่วมกัน (Symbiosis)',
          body: [
            '• Chytridiomycota: สปอร์มีแฟลเจลลัม (เก่าแก่สุด)',
            '• Zygomycota: สร้าง Zygospore เช่น ราดำขนมปัง (Rhizopus)',
            '• Ascomycota (ราถุง): สร้าง Ascospore เช่น ยีสต์, Penicillium, Aspergillus',
            '• Basidiomycota (ราหมวกเห็ด): สร้าง Basidiospore เช่น เห็ดฟาง เห็ดหอม ราสนิม',
            '• Lichens (ไลเคน) = ฟังไจ + สาหร่ายสีเขียว/Cyanobacteria | Mycorrhiza = ฟังไจ + รากพืช (ช่วยดูดน้ำและฟอสฟอรัส!)',
          ],
        },
        {
          heading: 'จำเอกลักษณ์อาณาจักรฟังไจให้แม่น',
          callout: {
            kind: 'fun',
            title: 'ทำไมเห็ดจึงเป็นญาติกับ "คน" มากกว่า "ต้นไม้"?',
            content: 'เห็นเห็ดงอกอยู่บนดินอย่าโดนหลอกว่าเป็นพืช! เห็ดไม่มีคลอโรฟิลล์ กินอาหารโดยปล่อยเอนไซม์ไปย่อยนอกตัวแล้วค่อยดูดกิน เก็บแป้งเป็นไกลโคเจนเหมือนตับคน และผนังเซลล์เป็นไคทินเหมือนกระดองปู/เปลือกแมลง!',
          },
        },
      ],
      shortcuts: [
        { title: 'จำผนังเซลล์และอาหารสะสมฟังไจ', formula: 'ผนัง = Chitin | อาหารสะสม = Glycogen (เหมือนสัตว์!)', note: 'ใกล้ชิดกับสัตว์มากกว่าพืชในสายวิวัฒนาการ!' },
        { title: 'ตัวบ่งชี้ความสะอาดอากาศ', formula: 'Lichens = ดัชนีคุณภาพอากาศ (แพ้ SO₂)', note: 'มีไลเคนเยอะ = อากาศสะอาด' },
      ],
      extraWorkedExamples: [
        {
          problem: '[แนวจับคู่ 4 ไฟลัมฟังไจ] จับคู่ Rhizopus (ราดำ), Saccharomyces (ยีสต์), เห็ดหอม และ Batrachochytrium (ฆ่ากบ) เข้ากับไฟลัมและสปอร์อาศัยเพศ',
          steps: [
            'ราดำขนมปัง → Zygomycota (Zygospore)',
            'ยีสต์ / Penicillium → Ascomycota (Ascospore)',
            'เห็ดหอม / ราสนิม → Basidiomycota (Basidiospore)',
            'เชื้อราฆ่ากบ → Chytridiomycota (สปอร์มีแฟลเจลลัม)',
          ],
          answer: 'ราดำ=Zygo | ยีสต์=Asco | เห็ดหอม=Basidio | เชื้อราฆ่ากบ=Chytrid',
        },
        {
          problem: '[แนว Symbiosis: Lichen vs Mycorrhiza] แยกบทบาทของสิ่งมีชีวิตคู่พึ่งพาใน Lichens กับ Mycorrhiza',
          steps: [
            'Lichens = ฟังไจ (ให้ความชื้น/ที่อยู่) + สาหร่ายสีเขียวหรือ Cyanobacteria (สังเคราะห์แสงสร้างอาหาร) → ใช้ชี้วัดมลพิษอากาศ SO₂',
            'Mycorrhiza = ฟังไจ (เพิ่มพื้นที่ดูดน้ำและฟอสฟอรัส) + รากพืช (ให้คาร์โบไฮเดรต)',
          ],
          answer: 'Lichen = ฟังไจ+สาหร่าย (ดัชนีอากาศ) | Mycorrhiza = ฟังไจ+รากพืช (ช่วยดูดน้ำ/P)',
        },
        {
          problem: '[แนวเทียบฟังไจ vs พืช vs สัตว์] เหตุใดจึงไม่จัดเห็ดราไว้ในอาณาจักรพืช แม้จะงอกติดพื้นและมีผนังเซลล์เหมือนกัน',
          steps: [
            'พืชมีคลอโรฟิลล์ (Autotroph) ผนังเซลลูโลส เก็บแป้ง',
            'ฟังไจไม่มีคลอโรฟิลล์ ย่อยนอกเซลล์แล้วดูดซึม (Heterotroph) ผนัง Chitin เก็บ Glycogen เหมือนสัตว์',
          ],
          answer: 'ฟังไจเป็น Heterotroph ดูดซึมอาหาร ผนังเซลล์ Chitin และสะสม Glycogen จึงใกล้ชิดสัตว์มากกว่าพืช',
        },
      ],
    },
    'bio-animal': {
      extraIntro:
        'อาณาจักรสัตว์แยกด้วย 4 เกณฑ์หลัก: (1) เนื้อเยื่อแท้ (2) สมมาตรร่างกาย (3) ช่องตัว (Coelom) และ (4) การเจริญของปากก่อน/หลัง (Protostome vs Deuterostome) — จำแค่ 2 ไฟลัมที่เป็น Deuterostome คือ Echinodermata และ Chordata ที่เหลือทั้งหมดเป็น Protostome!',
      extraSections: [
        {
          heading: '4 ลักษณะบังคับของไฟลัม Chordata (มีครบในช่วงใดช่วงหนึ่งของชีวิต)',
          body: [
            '1. Notochord (แกนค้ำจุนยืดหยุ่นด้านหลัง)',
            '2. Dorsal hollow nerve cord (เส้นประสาทกลวงด้านหลัง)',
            '3. Pharyngeal slits / clefts (ช่องเหงือกคอหอย)',
            '4. Post-anal tail (หางที่เลยทวารหนักออกไป)',
          ],
        },
        {
          heading: 'ทริคจำสายพัฒนาสัตว์ไม่ให้พลาด',
          callout: {
            kind: 'origin',
            title: 'Protostome กับ Deuterostome ต่างกันตั้งแต่ "หลุมแรกของตัวอ่อน"',
            content: 'ตอนตัวอ่อนเริ่มบุ๋มเป็นท่อทางเดินอาหาร กลุ่ม Protostome (Proto = แรก, stome = ปาก) เอาหลุมแรกไปสร้าง "ปาก" ก่อน ส่วน Deuterostome (Deutero = สอง) เอาหลุมแรกไปสร้าง "ทวารหนัก" ก่อน แล้วค่อยสร้างปากทีหลัง — แปลว่ามนุษย์กับดาวทะเลเป็นญาติสายเดียวกันที่พัฒนาแบบหลุมแรกเป็นทวารหนักเหมือนกัน!',
          },
        },
      ],
      shortcuts: [
        { title: 'จำกลุ่มเนื้อเยื่อ/สมมาตรไว', formula: 'ไม่มีเนื้อเยื่อ=ฟองน้ำ | สมมาตรรัศมี=Cnidaria | ที่เหลือ=ทวิภาค', note: 'ตัวเต็มวัยของดาวทะเล (Echinoderm) เป็นรัศมี 5 แฉก แต่ตัวอ่อนเป็นทวิภาค!' },
        { title: 'Deuterostome มีแค่ 2 ไฟลัม', formula: 'Echinodermata (ดาวทะเล/เม่น) + Chordata', note: 'ที่เหลือทั้งหมด (หอย, แมลง, ไส้เดือน, พยาธิ) เป็น Protostome หรือไม่มี!' },
        { title: 'สัตว์ที่มีช่องตัวเทียม (Pseudocoelom)', formula: 'Nematoda (พยาธิตัวกลม) เท่านั้น!', note: 'พยาธิตัวแบน = ไม่มีช่องตัว | ไส้เดือน/หอย/แมลง = ช่องตัวแท้' },
      ],
      extraWorkedExamples: [
        {
          problem: '[แนววิเคราะห์เนื้อเยื่อ สมมาตร และช่องตัว] ระบุไฟลัมจากคำใบ้: (ก) ไม่มีเนื้อเยื่อแท้ (ข) เนื้อเยื่อ 2 ชั้นมีเข็มพิษ (ค) ไม่มีช่องตัวแบน (ง) ช่องตัวเทียมลำตัวไม่เป็นปล้อง',
          steps: [
            '(ก) Porifera (ฟองน้ำ) — ไม่มีเนื้อเยื่อแท้และไม่มีสมมาตร',
            '(ข) Cnidaria (แมงกะพรุน/ไฮดรา) — สมมาตรรัศมี มีเข็มพิษ Cnidocyte',
            '(ค) Platyhelminthes (พยาธิตัวแบน/พลานาเรีย) — Acoelomate',
            '(ง) Nematoda (พยาธิตัวกลม/ไส้เดือนฝอย) — Pseudocoelomate',
          ],
          answer: '(ก) Porifera | (ข) Cnidaria | (ค) Platyhelminthes | (ง) Nematoda',
        },
        {
          problem: '[แนว Protostome vs Deuterostome] ระหว่าง หมึก ไส้เดือนดิน ดาวทะเล และกบ ชนิดใดเจริญแบบ Deuterostome',
          steps: [
            'Deuterostome มีแค่ 2 ไฟลัม: Echinodermata และ Chordata',
            'ดาวทะเล (Echinodermata) และกบ (Chordata) เป็น Deuterostome ส่วนหมึก (Mollusca) และไส้เดือน (Annelida) เป็น Protostome',
          ],
          answer: 'ดาวทะเล และ กบ',
        },
        {
          problem: '[แนวจับคู่เอกลักษณ์ไฟลัมเด่น] จับคู่ระบบท่อน้ำ (Water vascular system), ลำตัวปล้องแท้มีรยางค์ข้อ, แมนเทิลสร้างเปลือก และ Setae กับไฟลัม',
          steps: [
            'ท่อน้ำ/เท้าท่อ → Echinodermata | รยางค์ข้อ+เปลือก Chitin → Arthropoda',
            'แมนเทิล/แรดูลา → Mollusca | ปล้องแท้+ขนแข็ง Setae → Annelida',
          ],
          answer: 'ท่อน้ำ=Echinodermata | รยางค์ข้อ=Arthropoda | แมนเทิล=Mollusca | Setae=Annelida',
        },
        {
          problem: '[แนว 4 ลักษณะ Chordata & คลาสสัตว์มีกระดูกสันหลัง] เพรียงหัวหอมตัวเต็มวัยมีลักษณะเหมือนถุงเกาะหิน เหตุใดจึงจัดอยู่ Chordata และสัตว์หัวใจ 3 ห้องผิวหนังชุ่มชื้นไม่มีเกล็ดคือคลาสใด',
          steps: [
            'ตัวอ่อนของเพรียงหัวหอมมีครบทั้ง 4 ลักษณะบังคับของ Chordata: Notochord, Dorsal hollow nerve cord, Pharyngeal slits, Post-anal tail',
            'หัวใจ 3 ห้อง ผิวชุ่มชื้น หายใจได้ทั้งปอดและผิวหนัง = Amphibia (สัตว์สะเทินน้ำสะเทินบก เช่น กบ คางคก)',
          ],
          answer: 'เพรียงหัวหอมเป็น Chordata เพราะมี 4 ลักษณะในระยะตัวอ่อน | หัวใจ 3 ห้องผิวชุ่มชื้น = Amphibia',
        },
      ],
    },
  },
  extraQuestions: [
    // bio-taxonomy (+3 -> 6q)
    {
      id: 'bd-29', subjectId: 'bio-diversity', topicId: 'bio-taxonomy', difficulty: 'standard',
      prompt: 'แขนของมนุษย์ ปีกค้างคาว และครีบวาฬ จัดเป็นโครงสร้างแบบใด และใช้เป็นหลักฐานทางอนุกรมวิธานได้หรือไม่',
      options: ['Homologous structure ใช้จัดสายวิวัฒนาการได้', 'Analogous structure ใช้จัดสายวิวัฒนาการได้', 'Homologous structure แต่ใช้จัดสายวิวัฒนาการไม่ได้', 'Vestigial organ ทั้งหมด'], correctIndex: 0,
      explanation: ['มีต้นกำเนิดโครงสร้างกระดูกจากบรรพบุรุษร่วมเดียวกัน แม้หน้าที่ต่างกัน จึงเป็น Homologous structure ใช้สร้าง Cladogram ได้'],
    },
    {
      id: 'bd-30', subjectId: 'bio-diversity', topicId: 'bio-taxonomy', difficulty: 'zero',
      prompt: 'การเขียนชื่อวิทยาศาสตร์ของมนุษย์ตามระบบทวินามข้อใด "ถูกต้องที่สุด"',
      options: ['Homo Sapiens', 'homo sapiens', 'Homo sapiens (ตัวเอียง)', 'H. Sapiens (ตัวหนา)'], correctIndex: 2,
      explanation: ['Genus ขึ้นต้นด้วยตัวใหญ่ species ตัวเล็กทั้งหมด และเขียนตัวเอียง (หรือขีดเส้นใต้แยกทีละคำ)'],
    },
    {
      id: 'bd-31', subjectId: 'bio-diversity', topicId: 'bio-taxonomy', difficulty: 'hero',
      prompt: 'กลุ่มสิ่งมีชีวิตที่ประกอบด้วยบรรพบุรุษร่วมและลูกหลานทั้งหมดของบรรพบุรุษนั้น เรียกว่ากลุ่มแบบใด',
      options: ['Monophyletic group (Clade)', 'Paraphyletic group', 'Polyphyletic group', 'Outgroup'], correctIndex: 0,
      explanation: ['Monophyletic group = บรรพบุรุษร่วม 1 จุด + ลูกหลานครบทุกสาย'],
    },
    // bio-origin (+2 -> 6q)
    {
      id: 'bd-32', subjectId: 'bio-diversity', topicId: 'bio-origin', difficulty: 'standard',
      prompt: 'หลักฐานใด "สนับสนุน" ทฤษฎี Endosymbiosis ของไมโทคอนเดรียและคลอโรพลาสต์',
      options: ['มีเยื่อหุ้มชั้นเดียว', 'มี DNA รูปวงแหวนและไรโบโซมขนาด 70S คล้ายแบคทีเรีย', 'สร้างโปรตีนไม่ได้เลย', 'มีโครโมโซมเส้นตรงจำนวนมาก'], correctIndex: 1,
      explanation: ['ไมโทคอนเดรียและคลอโรพลาสต์มีเยื่อ 2 ชั้น DNA วงแหวน ไรโบโซม 70S และแบ่งตัวแบบ Binary fission ได้เอง'],
    },
    {
      id: 'bd-33', subjectId: 'bio-diversity', topicId: 'bio-origin', difficulty: 'zero',
      prompt: 'สิ่งมีชีวิตกลุ่มแรกที่เพิ่มแก๊สออกซิเจน (O₂) ให้แก่บรรยากาศโลกคือกลุ่มใด',
      options: ['Archaea สร้างมีเทน', 'Cyanobacteria', 'Fungi ในทะเล', 'ไดอะตอม'], correctIndex: 1,
      explanation: ['Cyanobacteria สังเคราะห์ด้วยแสงแบบปล่อย O₂ ทำให้เกิด Great Oxidation Event บนโลกยุคโบราณ'],
    },
    // bio-prokaryote (+2 -> 6q)
    {
      id: 'bd-34', subjectId: 'bio-diversity', topicId: 'bio-prokaryote', difficulty: 'standard',
      prompt: 'เหตุใดแบคทีเรียแกรมลบ (Gram-negative) จึงมักดื้อต่อยาปฏิชีวนะมากกว่าแบคทีเรียแกรมบวก',
      options: ['มีชั้น Peptidoglycan หนากว่ามาก', 'มีเยื่อหุ้มชั้นนอก (Outer membrane / LPS) ป้องกันยาเข้าเซลล์', 'ไม่มี DNA', 'มีนิวเคลียสป้องกันไว้'], correctIndex: 1,
      explanation: ['แบคทีเรียแกรมลบมี Peptidoglycan บางแต่มีเยื่อหุ้มชั้นนอกที่มี LPS ช่วยกันยาปฏิชีวนะ'],
    },
    {
      id: 'bd-35', subjectId: 'bio-diversity', topicId: 'bio-prokaryote', difficulty: 'standard',
      prompt: 'การถ่ายทอดสารพันธุกรรมระหว่างแบคทีเรียโดยมี "ไวรัสแบคทีเรีย (Bacteriophage)" เป็นตัวพา เรียกว่าอะไร',
      options: ['Transformation', 'Transduction', 'Conjugation', 'Binary fission'], correctIndex: 1,
      explanation: ['Transduction ใช้ Bacteriophage พา DNA ไปใส่แบคทีเรียตัวใหม่'],
    },
    // bio-protists (+2 -> 7q)
    {
      id: 'bd-36', subjectId: 'bio-diversity', topicId: 'bio-protists', difficulty: 'zero',
      prompt: 'โพรทิสต์กลุ่มใดเป็นสาเหตุของปรากฏการณ์ "ขี้ปลาวาฬ" หรือ Red tide ในทะเล',
      options: ['Diatom', 'Dinoflagellate', 'Paramecium', 'Amoeba'], correctIndex: 1,
      explanation: ['Dinoflagellate เพิ่มจำนวนอย่างรวดเร็วทำให้ทะเลเปลี่ยนสีและบางชนิดสร้างสารพิษต่อสัตว์ทะเล'],
    },
    {
      id: 'bd-37', subjectId: 'bio-diversity', topicId: 'bio-protists', difficulty: 'standard',
      prompt: 'โรคเหงาหลับ (African sleeping sickness) เกิดจากโพรทิสต์ชนิดใด',
      options: ['Plasmodium', 'Trypanosoma', 'Giardia', 'Entamoeba'], correctIndex: 1,
      explanation: ['Trypanosoma (กลุ่ม Euglenozoans) แพร่ผ่านแมลงวัน Tsetse'],
    },
    // bio-plant (+4 -> 7q)
    {
      id: 'bd-38', subjectId: 'bio-diversity', topicId: 'bio-plant', difficulty: 'standard',
      prompt: 'พืชสร้างเซลล์สืบพันธุ์ (ไข่และสเปิร์ม) ด้วยกระบวนการแบ่งเซลล์แบบใด',
      options: ['Meiosis', 'Mitosis', 'Binary fission', 'Fragmentation'], correctIndex: 1,
      explanation: ['Gametophyte มีชุดโครโมโซม n อยู่แล้ว จึงแบ่งแบบ Mitosis เพื่อสร้างไข่ (n) และสเปิร์ม (n) ส่วน Meiosis ใช้สร้างสปอร์!'],
    },
    {
      id: 'bd-39', subjectId: 'bio-diversity', topicId: 'bio-plant', difficulty: 'zero',
      prompt: 'เนื้อเยื่ออาหารเลี้ยงตัวอ่อน (Endosperm) ของพืชดอก (Angiosperm) มีจำนวนชุดโครโมโซมเท่าใด',
      options: ['n', '2n', '3n', '4n'], correctIndex: 2,
      explanation: ['เกิดจาก Sperm (n) + 2 Polar nuclei (n+n) ได้ Endosperm (3n) เฉพาะในพืชดอกเท่านั้น'],
    },
    {
      id: 'bd-40', subjectId: 'bio-diversity', topicId: 'bio-plant', difficulty: 'standard',
      prompt: 'พืชกลุ่มใดมี "ท่อลำเลียง" และ "เมล็ด" แต่ไม่มีดอกและผลหุ้มเมล็ด',
      options: ['Bryophyte (มอสส์)', 'Pteridophyte (เฟิร์น)', 'Gymnosperm (สน/ปรง)', 'Angiosperm (พืชดอก)'], correctIndex: 2,
      explanation: ['Gymnosperm = เมล็ดเปลือย เช่น สน สนฉัตร ปรง แปะก๊วย'],
    },
    {
      id: 'bd-41', subjectId: 'bio-diversity', topicId: 'bio-plant', difficulty: 'zero',
      prompt: 'พืชกลุ่มใดที่มีระยะ Gametophyte (n) เด่นกว่าและมีอายุยืนกว่าระยะ Sporophyte (2n)',
      options: ['มอสส์และลิเวอร์เวิร์ต (Bryophytes)', 'เฟิร์น', 'ต้นสน', 'มะม่วง'], correctIndex: 0,
      explanation: ['ไบรโอไฟต์เป็นพืชไร้ท่อลำเลียงกลุ่มเดียวที่ต้นสีเขียวที่เราเห็นประจำคือ Gametophyte (n)'],
    },
    // bio-fungi (+3 -> 7q)
    {
      id: 'bd-42', subjectId: 'bio-diversity', topicId: 'bio-fungi', difficulty: 'standard',
      prompt: 'การอยู่ร่วมกันแบบพึ่งพาระหว่าง "รากพืช" กับ "เส้นใยฟังไจ" ที่ช่วยเพิ่มพื้นที่ดูดน้ำและฟอสฟอรัสเรียกว่าอะไร',
      options: ['Lichen', 'Mycorrhiza', 'Rhizobium', 'Endosperm'], correctIndex: 1,
      explanation: ['Mycorrhiza (ไมคอร์ไรซา) = รา + รากพืช | Lichen = รา + สาหร่ายสีเขียว/ไซยาโนแบคทีเรีย'],
    },
    {
      id: 'bd-43', subjectId: 'bio-diversity', topicId: 'bio-fungi', difficulty: 'zero',
      prompt: 'ฟังไจสะสมพลังงานสำรองในรูปสารชีวโมเลกุลชนิดใด',
      options: ['แป้ง (Starch)', 'ไกลโคเจน (Glycogen)', 'เซลลูโลส (Cellulose)', 'ลิกนิน (Lignin)'], correctIndex: 1,
      explanation: ['ฟังไจสะสมไกลโคเจนเหมือนสัตว์! และมีผนังเซลล์เป็นไคทิน'],
    },
    {
      id: 'bd-44', subjectId: 'bio-diversity', topicId: 'bio-fungi', difficulty: 'standard',
      prompt: 'รา Penicillium และยีสต์ (Saccharomyces) จัดอยู่ในไฟลัมใดของอาณาจักรฟังไจ',
      options: ['Chytridiomycota', 'Zygomycota', 'Ascomycota', 'Basidiomycota'], correctIndex: 2,
      explanation: ['ยีสต์และ Penicillium สร้างสปอร์ในถุง (Ascus) จึงอยู่ใน Ascomycota'],
    },
    // bio-animal (+4 -> 9q)
    {
      id: 'bd-45', subjectId: 'bio-diversity', topicId: 'bio-animal', difficulty: 'zero',
      prompt: 'ไฟลัมสัตว์คู่ใดต่อไปนี้เป็น "Deuterostome" ทั้งคู่',
      options: ['Arthropoda และ Mollusca', 'Annelida และ Nematoda', 'Echinodermata และ Chordata', 'Cnidaria และ Porifera'], correctIndex: 2,
      explanation: ['Deuterostome (ทวารหนักเกิดก่อนปาก) มีเพียง Echinodermata และ Chordata เท่านั้น'],
    },
    {
      id: 'bd-46', subjectId: 'bio-diversity', topicId: 'bio-animal', difficulty: 'standard',
      prompt: 'สัตว์ในไฟลัมใดมีช่องตัวเทียม (Pseudocoelomate)',
      options: ['Platyhelminthes (พยาธิตัวแบน)', 'Nematoda (พยาธิตัวกลม)', 'Annelida (ไส้เดือนดิน)', 'Mollusca (หอย)'], correctIndex: 1,
      explanation: ['Nematoda เป็นไฟลัมสำคัญกลุ่มเดียวที่มี Pseudocoelom'],
    },
    {
      id: 'bd-47', subjectId: 'bio-diversity', topicId: 'bio-animal', difficulty: 'standard',
      prompt: 'ข้อใด "ไม่ใช่" 1 ใน 4 ลักษณะเฉพาะของไฟลัม Chordata',
      options: ['Notochord', 'Dorsal hollow nerve cord', 'Ventral solid nerve cord', 'Pharyngeal slits'], correctIndex: 2,
      explanation: ['เส้นประสาทด้านท้องแบบตัน (Ventral solid nerve cord) เป็นลักษณะของแมลง/ไส้เดือน ไม่ใช่ Chordata!'],
    },
    {
      id: 'bd-48', subjectId: 'bio-diversity', topicId: 'bio-animal', difficulty: 'hero',
      prompt: 'ข้อใดกล่าวถูกต้องเกี่ยวกับสัตว์ในไฟลัม Echinodermata (เช่น ดาวทะเล เม่นทะเล)',
      options: ['ตัวเต็มวัยสมมาตรรัศมี แต่ตัวอ่อนสมมาตรทวิภาค', 'มีโครงกระดูกภายนอกเป็นไคทิน', 'เป็น Protostome', 'มีระบบทางเดินน้ำที่ใช้ขับถ่ายเท่านั้น'], correctIndex: 0,
      explanation: ['ตัวอ่อนดาวทะเลว่ายน้ำได้และมีสมมาตรแบบทวิภาค ก่อนเจริญเป็นตัวเต็มวัยที่มีสมมาตรรัศมี 5 แฉก'],
    },
    {
      id: 'bd-49', subjectId: 'bio-diversity', topicId: 'bio-taxonomy', difficulty: 'zero',
      prompt: 'เมื่อต้องเขียนลำดับหมวดหมู่จากกว้างไปแคบ ลำดับใดถูกต้อง',
      options: ['Kingdom → Phylum → Class → Order → Family → Genus → Species', 'Species → Genus → Family → Class → Order → Phylum → Kingdom', 'Kingdom → Class → Phylum → Order → Genus → Family → Species', 'Phylum → Kingdom → Class → Family → Order → Genus → Species'], correctIndex: 0,
      hint: 'นึกถึงตัวย่อ K-P-C-O-F-G-S แล้วตรวจว่าลำดับเริ่มจากกลุ่มใหญ่และค่อยจำเพาะลง',
      explanation: ['ลำดับมาตรฐานคือ Kingdom → Phylum → Class → Order → Family → Genus → Species; ตัวเลือกอื่นสลับลำดับระดับ เช่นวาง Species ไว้กว้างสุด หรือสลับ Phylum กับ Class'],
    },
    {
      id: 'bd-50', subjectId: 'bio-diversity', topicId: 'bio-taxonomy', difficulty: 'standard',
      prompt: 'สิ่งมีชีวิตสองชนิดจะจัดอยู่ในสกุล (Genus) เดียวกันได้เมื่อใด',
      options: ['มีชื่อสกุลเดียวกันและมีบรรพบุรุษร่วมใกล้ชิดตามหลักฐานอนุกรมวิธาน', 'อยู่ถิ่นเดียวกันเท่านั้น', 'มีสีและขนาดเหมือนกันทุกประการ', 'ผสมพันธุ์กันได้เสมอ'], correctIndex: 0,
      hint: 'แยกหลักฐานการจัดหมวดหมู่เชิงวิวัฒนาการออกจากการอยู่ร่วมถิ่นหรือรูปร่างภายนอกเพียงอย่างเดียว',
      explanation: ['Genus เป็นลำดับเหนือ Species ใช้จัดกลุ่มชนิดที่มีความสัมพันธ์ใกล้ชิดและบรรพบุรุษร่วมตามหลักฐาน; การอยู่ถิ่นเดียวกันหรือคล้ายรูปร่างอย่างเดียวไม่พอ และการผสมพันธุ์ได้เป็นเกณฑ์ของแนวคิด Species บางนิยาม ไม่ใช่เกณฑ์ของ Genus'],
    },
    {
      id: 'bd-51', subjectId: 'bio-diversity', topicId: 'bio-origin', difficulty: 'standard',
      prompt: 'ผลการทดลอง Miller–Urey สนับสนุนข้อสรุปใดได้เหมาะสมที่สุด',
      options: ['สารอินทรีย์อย่างกรดอะมิโนเกิดขึ้นได้จากสารตั้งต้นอนินทรีย์ภายใต้สภาวะจำลอง', 'ทดลองสร้างเซลล์มีชีวิตสมบูรณ์ได้โดยตรง', 'พิสูจน์แล้วว่าบรรยากาศโลกยุคแรกมีออกซิเจนสูง', 'พิสูจน์ว่าชีวิตเกิดขึ้นเองในน้ำซุปปัจจุบัน'], correctIndex: 0,
      hint: 'จำกัดข้อสรุปตามสิ่งที่วัดได้จริงในการทดลอง: ได้สารโมเลกุลชนิดใด ไม่ใช่ได้สิ่งมีชีวิตทั้งเซลล์',
      explanation: ['การทดลองได้สารอินทรีย์บางชนิด เช่นกรดอะมิโนจากก๊าซและพลังงานที่จำลองไว้ จึงสนับสนุนการสังเคราะห์สารก่อนกำเนิดชีวิต แต่ไม่ได้สร้างเซลล์, ไม่ได้พิสูจน์บรรยากาศมี O₂ สูง และไม่ใช่การพิสูจน์การเกิดเองของสิ่งมีชีวิตยุคปัจจุบัน'],
    },
    {
      id: 'bd-52', subjectId: 'bio-diversity', topicId: 'bio-origin', difficulty: 'hero',
      prompt: 'เหตุใดหลักฐานจากขวดคอห่านของปาสเตอร์จึงไม่ขัดกับสมมติฐานกำเนิดชีวิตจากสารเคมีบนโลกยุคแรก',
      options: ['การทดลองปาสเตอร์ทดสอบการเกิดจุลินทรีย์ในสภาพปัจจุบัน ส่วนสมมติฐานกำเนิดชีวิตอธิบายกระบวนการทางเคมีในโลกยุคแรก', 'ปาสเตอร์พิสูจน์ว่าไม่มีสิ่งมีชีวิตใดเกิดจากเซลล์เดิม', 'ขวดคอห่านสร้าง RNA ได้เอง', 'การทดลองทั้งสองศึกษาสิ่งเดียวกันในสภาวะเดียวกัน'], correctIndex: 0,
      hint: 'เทียบทั้ง “คำถามที่ทดลอง” และ “สภาวะแวดล้อม” ของสองแนวคิดก่อนตัดสินว่าขัดแย้งกันหรือไม่',
      explanation: ['ปาสเตอร์แสดงว่าจุลินทรีย์ในน้ำซุปปัจจุบันมาจากการปนเปื้อนของจุลินทรีย์เดิม ไม่ได้ทดสอบโลกยุคแรกที่มีสภาวะและสารตั้งต้นต่างกัน; ตัวเลือกอื่นจึงกล่าวเกินกว่าผลทดลองหรือสับสนเรื่อง RNA'],
    },
    {
      id: 'bd-53', subjectId: 'bio-diversity', topicId: 'bio-prokaryote', difficulty: 'standard',
      prompt: 'สารใดเป็นองค์ประกอบสำคัญของผนังเซลล์แบคทีเรีย แต่ไม่พบเป็นองค์ประกอบผนังเซลล์ของ Archaea',
      options: ['Peptidoglycan', 'Cellulose', 'Chitin', 'Silica'], correctIndex: 0,
      hint: 'นึกถึงสารที่ใช้แยกแบคทีเรียออกจากอาร์เคีย และเกี่ยวข้องกับการย้อมแกรม',
      explanation: ['ผนังเซลล์แบคทีเรียส่วนใหญ่มี Peptidoglycan; Archaea ไม่มีสารนี้ แม้อาจมีผนังชนิดอื่น ส่วน cellulose พบเด่นในพืช, chitin ในรา/สัตว์ขาข้อ และ silica เป็นผนังของไดอะตอมบางกลุ่ม'],
    },
    {
      id: 'bd-54', subjectId: 'bio-diversity', topicId: 'bio-prokaryote', difficulty: 'hero',
      prompt: 'ยาปฏิชีวนะที่ยับยั้งการสร้าง Peptidoglycan ออกฤทธิ์ต่อสิ่งมีชีวิตกลุ่มใดโดยตรงที่สุด',
      options: ['แบคทีเรียที่มีผนัง Peptidoglycan', 'ไวรัสทุกชนิด', 'เซลล์มนุษย์ทุกชนิด เพราะมีผนังเซลล์', 'Archaea ทุกชนิด เพราะผนังมี Peptidoglycan'], correctIndex: 0,
      hint: 'พิจารณาว่าเป้าหมายของยามีอยู่ในเซลล์ใด และหลีกเลี่ยงการเหมารวมว่าเซลล์ยูคาริโอตมีผนังเซลล์',
      explanation: ['ยากลุ่มนี้รบกวนการสร้างผนัง Peptidoglycan ซึ่งพบในแบคทีเรีย; ไวรัสไม่มีผนังเซลล์แบบนี้, เซลล์มนุษย์ไม่มีผนังเซลล์ และ Archaea ไม่มี Peptidoglycan แบบแบคทีเรีย'],
    },
    {
      id: 'bd-55', subjectId: 'bio-diversity', topicId: 'bio-protists', difficulty: 'standard',
      prompt: 'ยูกลีนา (Euglena) ที่มีคลอโรพลาสต์และเคลื่อนที่ด้วยแฟลเจลลัม แสดงรูปแบบการดำรงชีวิตแบบใดได้เด่นชัด',
      options: ['สร้างอาหารด้วยแสงได้และรับสารอาหารจากสิ่งแวดล้อมได้เมื่อจำเป็น', 'เป็นผู้ผลิตที่สังเคราะห์แสงได้เท่านั้นและกินอาหารไม่ได้ทุกกรณี', 'เป็นผู้บริโภคที่ไม่มีคลอโรพลาสต์', 'เป็นผู้ย่อยสลายที่ไม่มีออร์แกเนลล์'], correctIndex: 0,
      hint: 'พิจารณาหลักฐานสองอย่างในโจทย์ร่วมกัน: คลอโรพลาสต์กับการเคลื่อนที่/รับอาหาร',
      explanation: ['Euglena เป็น mixotroph ใช้คลอโรพลาสต์สังเคราะห์แสงได้ และบางสภาวะรับสารอินทรีย์จากสิ่งแวดล้อม; จึงไม่ใช่ผู้ผลิตอย่างเดียว ผู้บริโภคที่ไม่มีคลอโรพลาสต์ หรือผู้ย่อยสลายที่ไร้ออร์แกเนลล์'],
    },
    {
      id: 'bd-56', subjectId: 'bio-diversity', topicId: 'bio-plant', difficulty: 'standard',
      prompt: 'เหตุใดสเปิร์มของเฟิร์นจึงต้องอาศัยน้ำในการเคลื่อนที่ไปยังเซลล์ไข่',
      options: ['สเปิร์มมีแฟลเจลลาและว่ายผ่านฟิล์มน้ำไปยังอาร์คีโกเนียม', 'ละอองเรณูต้องลอยในน้ำไปยังรังไข่', 'เมล็ดเฟิร์นต้องจมน้ำก่อนงอก', 'สปอร์เฟิร์นเป็นเซลล์สืบพันธุ์เพศผู้ที่ไม่มีการแบ่งเซลล์'], correctIndex: 0,
      hint: 'แยกเฟิร์นซึ่งไม่มีเมล็ด/ละอองเรณูออกจากพืชมีเมล็ด และนึกถึงการเคลื่อนที่ของเซลล์สืบพันธุ์เพศผู้',
      explanation: ['เฟิร์นมีสเปิร์มที่มีแฟลเจลลา ต้องอาศัยฟิล์มน้ำว่ายไปหาไข่ในอาร์คีโกเนียม; เฟิร์นไม่มีละอองเรณูหรือเมล็ด และสปอร์จะงอกเป็นแกมีโทไฟต์ ไม่ใช่สเปิร์มโดยตรง'],
    },
    {
      id: 'bd-57', subjectId: 'bio-diversity', topicId: 'bio-fungi', difficulty: 'standard',
      prompt: 'ฟังไจได้สารอาหารจากสิ่งแวดล้อมด้วยวิธีใดเป็นหลัก',
      options: ['หลั่งเอนไซม์ย่อยภายนอกแล้วดูดซึมโมเลกุลที่ได้', 'กลืนอาหารทั้งชิ้นเข้าแวคิวโอลเหมือนสัตว์ทุกชนิด', 'สังเคราะห์แสงด้วยคลอโรฟิลล์', 'ดูดน้ำตาลผ่านปากและลำไส้'], correctIndex: 0,
      hint: 'นึกถึงเส้นใยที่สัมผัสวัสดุอาหารและย่อยก่อนนำสารโมเลกุลเล็กเข้าสู่เซลล์',
      explanation: ['ฟังไจหลั่งเอนไซม์ย่อยสารภายนอกร่างกายแล้วดูดซึมผลิตภัณฑ์; ไม่ได้กลืนอาหารเป็นก้อนเหมือนสัตว์ ไม่มีคลอโรฟิลล์สังเคราะห์แสง และไม่มีปากหรือลำไส้'],
    },
  ],
};
