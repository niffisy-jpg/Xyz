import type { Subject } from '../../types/study';

export const biologyBiodiversitySubject: Subject = {
  id: 'bio-diversity',
  code: 'ว30255',
  name: 'ชีววิทยาเข้มข้น 5 (ความหลากหลายทางชีวภาพ)',
  shortName: 'ชีววิทยา',
  teacher: 'นายหัสวนัส เพ็งสันเทียะ',
  group: 'science',
  rooms: '601–603',
  accentColor: '#047857',
  priority: 1,
  hasExternalSupplement: true,
  externalNote: 'ครบ 6 ไฟล์ PDF (Taxonomy, Origin of Life, Prokaryote, Plant, Fungi, Animal) + เสริมเนื้อหา "โพรทิสต์ (Protists)" จากภายนอกให้ครบทั้ง 7 บท!',
  summary:
    'ครบ 7 หัวข้อ: อนุกรมวิธานและ Cladogram, กำเนิดสิ่งมีชีวิตและ RNA World, โพรคาริโอต, โพรทิสต์ (เสริมละเอียด), อาณาจักรพืช, อาณาจักรฟังไจ และอาณาจักรสัตว์ 9 ไฟลัม + Chordata',
  blueprint: {
    subjectiveCount: 40,
    subjectiveScore: 20,
    totalScore: 20,
    durationMinutes: 60,
    note: 'สอบอัตนัย 40 ข้อ = 20 คะแนน — เน้นความแม่นยำของชื่อวิทยาศาสตร์ ลักษณะเด่นของแต่ละกลุ่ม และ Cladogram',
  },
  topics: [
    {
      id: 'bio-taxonomy',
      title: '1. ความหลากหลายทางชีวภาพ & Taxonomy',
      subtitle: 'Linnaeus, 7 ลำดับชั้น, Binomial Nomenclature, Cladogram และ Dichotomous Key',
      sourceTag: 'pdf',
      zeroToHeroIntro:
        'อนุกรมวิธานคือศาสตร์การจัดหมวดหมู่สิ่งมีชีวิต 3 ขั้นตอน: จำแนก (Identification) → ตั้งชื่อ (Nomenclature) → จัดหมวดหมู่ (Classification) เพื่อให้คนทั่วโลกเรียกสิ่งมีชีวิตเดียวกันตรงกัน',
      sections: [
        {
          heading: '3 ระดับความหลากหลาย & 7 ลำดับชั้นของ Linnaeus',
          body: [
            '• ความหลากหลาย 3 ระดับ: พันธุกรรม (Genetic) • ชนิดพันธุ์ (Species) • ระบบนิเวศ (Ecosystem)',
            '• ลำดับชั้นจากใหญ่ไปเล็ก: Domain → Kingdom → Phylum (พืชใช้ Division) → Class → Order → Family → Genus → Species',
          ],
          table: {
            headers: ['กลุ่มใน Cladogram', 'ความหมาย', 'ตัวอย่าง'],
            rows: [
              ['Monophyletic (Clade)', 'บรรพบุรุษร่วม + ลูกหลาน "ทั้งหมด"', 'นก + จระเข้ + ไดโนเสาร์'],
              ['Paraphyletic', 'บรรพบุรุษร่วม + ลูกหลาน "บางส่วน"', 'Reptilia (ไม่รวมนก)'],
              ['Polyphyletic', 'ลูกหลานหลายสาย "ไม่รวมบรรพบุรุษร่วม"', 'สัตว์เลือดอุ่น (นก + เลี้ยงลูกด้วยนม)'],
            ],
          },
          callout: {
            kind: 'exam',
            title: 'กฎการเขียนชื่อวิทยาศาสตร์ (Binomial Nomenclature)',
            content: 'ภาษาละติน 2 คำ: คำแรก Genus (ตัวพิมพ์ใหญ่ขึ้นต้น) + คำที่สอง specific epithet (ตัวพิมพ์เล็กทั้งหมด) • พิมพ์ตัวเอียงหรือขีดเส้นใต้แยก 2 คำ! เช่น Homo sapiens หรือ Mangifera indica',
          },
        },
        {
          heading: 'Dichotomous Key (ไดโคโตมัสคีย์)',
          body: [
            'เป็นเครื่องมือระบุชนิดสิ่งมีชีวิตโดยแบ่งเป็นคู่ลักษณะตรงข้ามกันเสมอ (เช่น 1ก มีกระดูกสันหลัง / 1ข ไม่มีกระดูกสันหลัง) จนกว่าจะได้ชื่อชนิดพันธุ์',
          ],
        },
      ],
      memoryTricks: [
        { title: 'ทริคลำดับ Taxa', phrase: '"ด็อก-คิง-ฟิล-คัม-โอ-แฟม-เจน-สปี"', explanation: 'Domain - Kingdom - Phylum - Class - Order - Family - Genus - Species' },
        { title: 'ทริคชื่อวิทยาศาสตร์', phrase: '"หน้าใหญ่ หลังเล็ก เอียงหรือขีดแยก!"', explanation: 'Genus ขึ้นตัวใหญ่ specific epithet ตัวเล็กทั้งหมด ห้ามขีดเส้นใต้ติดกันเป็นเส้นเดียว' },
      ],
    },
    {
      id: 'bio-origin',
      title: '2. กำเนิดสิ่งมีชีวิต (Origin of Life)',
      subtitle: 'Redi, Pasteur, Oparin-Haldane, Miller-Urey, RNA World และ Endosymbiosis',
      sourceTag: 'pdf',
      zeroToHeroIntro:
        'บทนี้เล่าเส้นทางจากโลกไร้ชีวิตเมื่อ 4.5 พันล้านปีก่อน → สารอินทรีย์เล็ก → พอลิเมอร์ → โปรโตเซลล์ → เซลล์แรก → ยูคาริโอตตัวแรก!',
      sections: [
        {
          heading: 'การลบล้างทฤษฎีเกิดเอง (Spontaneous Generation)',
          body: [
            '• Francesco Redi (1668): ทดลองเนื้อในขวดเปิด/ปิดผ้าโปร่ง/ปิดสนิท → ลบล้างการเกิดหนอนแมลงวันเอง',
            '• Louis Pasteur (1862): ขวดคอห่าน (Swan-neck flask) → ลบล้างการเกิดจุลินทรีย์เองอย่างเด็ดขาด (Biogenesis)',
          ],
        },
        {
          heading: '4 ขั้นตอนกำเนิดชีวิต & หลักฐานสำคัญ',
          body: [
            '1) สังเคราะห์โมเลกุลอินทรีย์เล็ก (Oparin-Haldane เสนอ Reducing atmosphere: CH₄, NH₃, H₂, H₂O ไม่มี O₂! • พิสูจน์โดย Miller-Urey 1953 ได้กรดอะมิโน)',
            '2) ต่อเป็นพอลิเมอร์ (Sidney Fox: Proteinoid microsphere บนหินร้อน • Sutherland: สังเคราะห์นิวคลีโอไทด์)',
            '3) เกิด Protocells (Vesicles เยื่อหุ้มไขมัน มีเมแทบอลิซึมเบื้องต้นและแบ่งตัวได้)',
            '4) เกิดโมเลกุลถ่ายทอดพันธุกรรมแรก: RNA World Hypothesis (Altman & Cech พบ Ribozyme — RNA เป็นทั้งสารพันธุกรรมและเอนไซม์!)',
          ],
        },
        {
          heading: 'Endosymbiotic Theory (Lynn Margulis)',
          body: [
            'เซลล์ยูคาริโอตกลืนโพรคาริโอตเข้ามาอยู่ร่วมกัน: α-proteobacteria → Mitochondria (กลืนก่อน!) • Cyanobacteria → Chloroplast (กลืนทีหลัง!)',
            'หลักฐาน: มีเยื่อหุ้ม 2 ชั้น, มี DNA รูปวงแหวนไม่มีฮิสโตน, มีไรโบโซม 70S, แบ่งตัวแบบ Binary fission!',
          ],
        },
      ],
      memoryTricks: [
        { title: 'ทริคบรรยากาศ Miller-Urey', phrase: '"ไม่มี O₂! มีแค่ CH₄, NH₃, H₂, H₂O"', explanation: 'เพราะ O₂ เป็นตัวออกซิไดซ์ที่ทำลายสารอินทรีย์ในยุคเริ่มต้น' },
        { title: 'ทริคไมโทคอนเดรียก่อนคลอโรพลาสต์', phrase: '"กินก่อน(หายใจ) ค่อยปลูกผัก(สังเคราะห์แสง)"', explanation: 'ยูคาริโอตทุกชนิดมีไมโทคอนเดรีย แต่มีแค่พืช/สาหร่ายที่มีคลอโรพลาสต์' },
      ],
    },
    {
      id: 'bio-prokaryote',
      title: '3. โพรคาริโอต (Bacteria & Archaea)',
      subtitle: '3 Domains, 16S rRNA, ย้อมแกรม, โภชนาการ 4 แบบ และกลุ่มสำคัญ',
      sourceTag: 'pdf',
      zeroToHeroIntro:
        'Carl Woese แยกสิ่งมีชีวิตเป็น 3 Domains โดยใช้ 16S rRNA: Bacteria, Archaea (ใกล้ชิด Eukarya มากกว่า Bacteria!), และ Eukarya',
      sections: [
        {
          heading: 'เปรียบเทียบ Bacteria vs Archaea & การย้อมแกรม',
          table: {
            headers: ['ลักษณะ', 'Bacteria', 'Archaea'],
            rows: [
              ['Peptidoglycan ในผนังเซลล์', 'มี', 'ไม่มี! (Pseudopeptidoglycan)'],
              ['ไขมันในเยื่อหุ้มเซลล์', 'Ester bond (ไม่แตกกิ่ง)', 'Ether bond (แตกกิ่ง, ทนร้อน/กรด)'],
              ['Histone proteins', 'ไม่มี', 'มีบางชนิด'],
              ['RNA polymerase', '1 ชนิด', 'หลายชนิด (คล้าย Eukarya)'],
            ],
          },
          body: [
            '• Gram-positive (+): ผนัง Peptidoglycan หนา → ติดสีม่วง (Crystal violet) ไวต่อ Penicillin เช่น Staphylococcus, Bacillus',
            '• Gram-negative (−): ผนังบาง + มี Outer membrane (LPS = endotoxin) → ติดสีแดง/ชมพู (Safranin) ดื้อยายากกว่า เช่น E. coli, Salmonella',
            '• รูปร่าง 3 แบบ: Coccus (กลม), Bacillus (แท่ง), Spirillum/Spirochete (เกลียว)',
            '• แบคทีเรียสำคัญ: Cyanobacteria (สังเคราะห์แสงปล่อย O₂, Heterocyst ตรึง N₂), Rhizobium (ตรึง N₂ ในปมรากถั่ว), Chlamydia (ปรสิตในเซลล์), Mycoplasma (ไม่มีผนังเซลล์!)',
            '• Archaea กลุ่มสุดขั้ว: Extreme halophiles (เค็มจัด), Extreme thermophiles (ร้อนจัด), Methanogens (ผลิต CH₄ ในที่ไร้ออกซิเจน)',
          ],
        },
      ],
      memoryTricks: [
        { title: 'ทริคสีแกรม', phrase: '"บวกม่วงหนา ลบแดงบางมีเกราะ (LPS)"', explanation: 'แกรมบวกไม่มีเยื่อหุ้มชั้นนอก แกรมลบมี Outer membrane กันยาปฏิชีวนะ' },
        { title: 'ทริค Archaea', phrase: '"Archaea ไม่มี Pep + แขนง Ether = ญาติสนิท Eukarya"', explanation: 'ออกสอบเปรียบเทียบทุกปี!' },
      ],
    },
    {
      id: 'bio-protists',
      title: '4. โพรทิสต์ (Protists) — เนื้อหาเสริมละเอียดครบ',
      subtitle: '4 Supergroups: Excavata, SAR, Archaeplastida, Unikonta',
      sourceTag: 'external',
      zeroToHeroIntro:
        'บทนี้ไม่มีไฟล์ PDF แนบ จึงสรุปละเอียดตามแนว Campbell Biology / สสวท. ที่ครูใช้! โพรทิสต์เป็น "ยูคาริโอตที่ไม่ใช่พืช สัตว์ หรือฟังไจ" ปัจจุบันเป็นกลุ่ม Polyphyletic แบ่งเป็น 4 Supergroups หลัก',
      sections: [
        {
          heading: '4 Supergroups หลักของ Protists ที่ต้องแม่น',
          table: {
            headers: ['Supergroup', 'กลุ่มย่อยเด่น', 'ตัวอย่างและลักษณะจำเพาะ'],
            rows: [
              ['1. Excavata', 'Diplomonads, Parabasalids, Euglenozoans', 'Giardia (2 นิวเคลียส, ไมโทคอนเดรียลดรูป), Trichomonas (โรคติดต่อทางเพศ), Euglena (มีแฟลเจลลา+คลอโรพลาสต์), Trypanosoma (โรคเหงาหลับ)'],
              ['2. SAR (Stramenopiles, Alveolates, Rhizarians)', 'Diatoms, Brown algae, Oomycetes, Dinoflagellates, Apicomplexans, Ciliates, Forams', 'Diatom (ผนังซิลิกา!), สาหร่ายสีน้ำตาล (Fucoxanthin, Kelp), Dinoflagellate (Red tide!), Plasmodium (มาลาเรีย!), Paramecium (2 นิวเคลียส: Macro+Micro), Foram/Radiolarian (เปลือก CaCO₃/SiO₂)'],
              ['3. Archaeplastida', 'Red algae, Green algae', 'สาหร่ายสีแดง (Phycoerythrin, วุ้น agar), สาหร่ายสีเขียว (Chlorophyll a,b — บรรพบุรุษพืช! เช่น Chlamydomonas, Volvox, Spirogyra)'],
              ['4. Unikonta', 'Amoebozoans, Slime molds, Choanoflagellates', 'Amoeba (เท้าเทียม Pseudopodia), Slime mold (ราเมือก!), Choanoflagellates (บรรพบุรุษใกล้ชิดที่สุดของ "สัตว์"!)'],
            ],
          },
          callout: {
            kind: 'exam',
            title: '3 บรรพบุรุษ + 3 โรคฮิตของโพรทิสต์',
            content: '• บรรพบุรุษพืช = Green algae (Charophytes) • บรรพบุรุษสัตว์ = Choanoflagellates • บรรพบุรุษเห็ดรา = Nucleariids\n• โรคมาลาเรีย = Plasmodium (Apicomplexan) • โรคเหงาหลับแอฟริกัน = Trypanosoma (Kinetoplastid) • บิดมีตัว = Entamoeba histolytica',
          },
        },
      ],
      memoryTricks: [
        { title: 'ทริค 4 Supergroups', phrase: '"E - S - A - U" (Ex-SAR-Arch-Uni)', explanation: 'Excavata(หาง+ร่อง) • SAR(ไดอะตอม-มาลาเรีย-พารามีเซียม) • Archaeplastida(สาหร่ายแดง-เขียว) • Unikonta(อะมีบา-ราเมือก)' },
        { title: 'ทริคผนัง Diatom', phrase: '"ไดอะตอม = แก้วซิลิกา (SiO₂) เหมือนกล่องสบู่"', explanation: 'นำมาใช้ทำผงขัด/กรองน้ำ/น้ำมันดิบในอดีต' },
      ],
    },
    {
      id: 'bio-plant',
      title: '5. อาณาจักรพืช (Plantae)',
      subtitle: 'Alternation of generations, Bryophytes, Lycophytes, Monilophytes, Gymnosperms, Angiosperms',
      sourceTag: 'pdf',
      zeroToHeroIntro:
        'พืชวิวัฒนาการจากสาหร่ายสีเขียว (Charophytes) ขึ้นมาบนบกโดยพัฒนา: เคลือบคิวทิเคิลกันน้ำระเหย → เนื้อเยื่อท่อลำเลียง → เมล็ด → ดอกและผล! จุดสังเกตหลักคือ "ช่วงใดเด่น" (Gametophyte n หรือ Sporophyte 2n)',
      sections: [
        {
          heading: 'ตารางเปรียบเทียบพืชทั้ง 5 กลุ่มหลัก',
          table: {
            headers: ['กลุ่มพืช', 'ท่อลำเลียง', 'เมล็ด/ดอก', 'ช่วงเด่น', 'ตัวอย่าง'],
            rows: [
              ['Bryophytes (พืชไม่มีท่อลำเลียง)', 'ไม่มี (ต้องพึ่งน้ำ)', 'ไม่มี (สปอร์)', 'Gametophyte (n) เด่น!', 'มอส, ลิเวอร์เวิร์ต, ฮอร์นเวิร์ต'],
              ['Lycophytes', 'มี (Microphyll)', 'ไม่มี (สปอร์)', 'Sporophyte (2n)', 'ช้องนางคลี่, ตีนตุ๊กแก, กระเทียมน้ำ'],
              ['Monilophytes', 'มี (Megaphyll)', 'ไม่มี (สปอร์)', 'Sporophyte (2n)', 'เฟิร์น (Sorus), หญ้าถอดปล้อง, หวายทะนอย'],
              ['Gymnosperms (เมล็ดเปลือย)', 'มี (Tracheids)', 'มีเมล็ด ไม่มีผล/ดอก (Cone)', 'Sporophyte (2n)', 'สน, ปรง, แปะก๊วย, มะเมื่อย'],
              ['Angiosperms (พืชดอก)', 'มี (Vessel+Tracheid)', 'มีดอกและผล + Double fertilization!', 'Sporophyte (2n)', 'พืชใบเลี้ยงเดี่ยว (Monocot) / ใบเลี้ยงคู่ (Eudicot)'],
            ],
          },
          body: [
            '• Double fertilization ในพืชดอก: Sperm 1 + Egg → Zygote (2n) • Sperm 2 + 2 Polar nuclei → Endosperm (3n) เลี้ยงตัวอ่อน!',
            '• Monocot (ใบเลี้ยงเดี่ยว): เส้นใบขนาน, มัดท่อลำเลียงกระจาย, กลีบดอกทวีคูณของ 3, รากฝอย',
            '• Eudicot (ใบเลี้ยงคู่): เส้นใบร่างแห, มัดท่อลำเลียงเป็นวง, กลีบดอกทวีคูณของ 4 หรือ 5, รากแก้ว',
          ],
        },
      ],
      memoryTricks: [
        { title: 'ทริคพืชช่วง n เด่น', phrase: '"มอส(Bryophyte) เท่านั้นที่ n เด่น ที่เหลือ 2n หมด!"', explanation: 'นอกจากนี้ยังมี Archegonia (ไข่) และ Antheridia (สเปิร์มที่มีแฟลเจลลา ต้องใช้น้ำ)' },
        { title: 'ทริค Gymno vs Angio', phrase: '"Gymno = แก้ผ้า(เมล็ดเปลือย ไม่มีผล, 1n/n endosperm) | Angio = ใส่เสื้อ(มีรังไข่หุ้ม, 3n endosperm)"', explanation: 'Double fertilization เกิดเฉพาะพืชดอก (Angiosperms) เท่านั้น!' },
      ],
    },
    {
      id: 'bio-fungi',
      title: '6. อาณาจักรฟังไจ (Fungi)',
      subtitle: 'ผนัง Chitin, Hyphae, Mycelium, Dikaryotic (n+n), 5 ไฟลัม และ Lichens',
      sourceTag: 'pdf',
      zeroToHeroIntro:
        'เห็ดราไม่ใช่พืช! มันเป็น Heterotroph (ย่อยอาหารนอกเซลล์แล้วดูดซึม) ผนังเซลล์เป็น Chitin และสะสม Glycogen (เหมือนสัตว์!)',
      sections: [
        {
          heading: 'โครงสร้าง & 5 กลุ่มหลักของฟังไจ',
          body: [
            '• เส้นใย Hyphae รวมกันเป็น Mycelium • ผนังกั้น Septate vs Coenocytic (ไม่มีผนังกั้น)',
            '• ระยะพิเศษในวงจรชีวิต: Plasmogamy → Heterokaryotic/Dikaryotic (n+n) → Karyogamy (2n) → Meiosis → Spore (n)',
          ],
          table: {
            headers: ['กลุ่มฟังไจ', 'ลักษณะเด่น / สปอร์อาศัยเพศ', 'ตัวอย่าง'],
            rows: [
              ['Chytridiomycota', 'สปอร์มีแฟลเจลลา (Zoospore)! เก่าแก่สุด', 'ราทำลายกบ (Batrachochytrium)'],
              ['Zygomycota', 'Coenocytic, สร้าง Zygosporangium', 'ราดำขนมปัง (Rhizopus)'],
              ['Glomeromycota', 'สร้าง Arbuscular mycorrhizae กับรากพืช', 'ไมคอร์ไรซาในรากพืช'],
              ['Ascomycota (ราถุง)', 'สร้าง Ascospore (8 เม็ดในถุง Ascus)', 'ยีสต์ (Saccharomyces), Penicillium, Aspergillus, เห็ดทรัฟเฟิล'],
              ['Basidiomycota (ราแท่ง)', 'สร้าง Basidiospore (4 เม็ดบน Basidium)', 'เห็ดฟาง, เห็ดหอม, เห็ดนางฟ้า, ราสนิม'],
            ],
          },
          bullets: [
            'Lichens (ไลเคน) = การอยู่ร่วมกัน (Mutualism) ระหว่าง ฟังไจ (มักเป็น Ascomycota) + สาหร่ายสีเขียวหรือไซยาโนแบคทีเรีย — ใช้เป็นดัชนีวัดมลพิษทางอากาศ!',
          ],
        },
      ],
      memoryTricks: [
        { title: 'ทริค 3 คำสำคัญของรา', phrase: '"ไคติน (ผนัง) — ไกลโคเจน (อาหารสะสม) — ดูดซึม (กินนอกตัว)"', explanation: 'จำไว้ว่าฟังไจใกล้ชิดสัตว์มากกว่าพืช!' },
        { title: 'ทริค Asco vs Basidio', phrase: '"ถุง Asco แปด | แท่ง Basidio สี่"', explanation: 'Ascospore มักมี 8 สปอร์ในถุง ส่วน Basidiospore มี 4 สปอร์ต่อฐาน' },
      ],
    },
    {
      id: 'bio-animal',
      title: '7. อาณาจักรสัตว์ (Animalia) — 9 ไฟลัม & Chordata',
      subtitle: 'สมมาตร ช่องตัว Protostome vs Deuterostome และสัตว์มีกระดูกสันหลัง',
      sourceTag: 'pdf',
      zeroToHeroIntro:
        'จำแนกสัตว์ง่าย ๆ ด้วย 4 เกณฑ์: (1) เนื้อเยื่อแท้ (Parazoa vs Eumetazoa) (2) สมมาตร (Radial vs Bilateral) (3) ช่องตัว (Acoelomate / Pseudocoelomate / Coelomate) (4) การเจริญระยะแรก (Protostome ปากก่อน vs Deuterostome ทวารหนักก่อน)',
      sections: [
        {
          heading: 'ตารางสรุป 9 ไฟลัมหลักที่ออกสอบทุกปี',
          table: {
            headers: ['ไฟลัม', 'ลักษณะจำเพาะ (Keyword!)', 'ตัวอย่าง'],
            rows: [
              ['1. Porifera', 'ไม่มีเนื้อเยื่อแท้, Choanocyte, Spicule', 'ฟองน้ำ'],
              ['2. Cnidaria', 'Diploblastic, Radial, เข็มพิษ Nematocyst', 'แมงกะพรุน, ปะการัง, ไฮดรา'],
              ['3. Platyhelminthes', 'Acoelomate, ตัวแบน, Flame cell', 'พลานาเรีย, พยาธิใบไม้, พยาธิตัวตืด'],
              ['4. Nematoda', 'Pseudocoelomate, ตัวกลม, Cuticle', 'พยาธิไส้เดือน, พยาธิเข็มหมุด, C. elegans'],
              ['5. Annelida', 'Coelomate, ปล้องแท้ (Metamerism), ระบบเลือดปิด', 'ไส้เดือนดิน, ปลิงน้ำจืด, แม่เพรียง'],
              ['6. Mollusca', 'Mantle, Radula, Muscular foot', 'หอย, หมึก (เลือดปิด!), ทาก'],
              ['7. Arthropoda', 'มากสุดในโลก! Exoskeleton (Chitin), ข้อต่อ', 'แมลง, แมงมุม, กุ้ง, ปู, ตะขาบ'],
              ['8. Echinodermata', 'Deuterostome! Water vascular system, Tube feet', 'ดาวทะเล, เม่นทะเล, ปลิงทะเล'],
              ['9. Chordata', '4 ลักษณะ: Notochord, Dorsal hollow nerve cord, Pharyngeal slits, Post-anal tail', 'แลนซ์เลต, เพรียงหัวหอม, ปลา–คน'],
            ],
          },
          body: [
            '• Vertebrate evolution: Agnatha (ไม่มีขากรรไกร: ปลาปากกลม) → Chondrichthyes (ปลากระดูกอ่อน: ฉลาม/กระเบน) → Osteichthyes (ปลากระดูกแข็ง) → Amphibia (ครึ่งบกครึ่งน้ำ, หัวใจ 3 ห้อง) → Reptilia (เกล็ดแห้ง, ไข่ Amniotic) → Aves (นก, หัวใจ 4 ห้อง, ขนนก) → Mammalia (ต่อมน้ำนม, ขนเส้น, หัวใจ 4 ห้อง)',
          ],
        },
      ],
      memoryTricks: [
        { title: 'ทริค Deuterostome มีแค่ 2 ไฟลัม', phrase: '"หนาม(Echinodermata) กับ สันหลัง(Chordata) ทวารหนักเกิดก่อน!"', explanation: 'ที่เหลือทั้งหมดตั้งแต่หนอนตัวแบนจนถึงแมลงเป็น Protostome หมด!' },
        { title: 'ทริคช่องตัว', phrase: '"แบนไม่มี (A) • กลมเทียม (Pseudo) • ตั้งแต่ปล้องขึ้นไปมีแท้ (Coelom)"', explanation: 'จำเรียงตามวิวัฒนาการ ไม่สับสนแน่นอน' },
      ],
    },
  ],
  questions: [
    { id: 'bio-01', subjectId: 'bio-diversity', topicId: 'bio-taxonomy', difficulty: 'zero', prompt: 'การเขียนชื่อวิทยาศาสตร์ของมนุษย์ตามหลัก Binomial Nomenclature ข้อใดถูกต้อง', options: ['homo sapiens', 'Homo Sapiens', 'Homo sapiens (ตัวเอียง)', 'Homo_sapiens'], correctIndex: 2, explanation: ['Genus ขึ้นต้นตัวใหญ่ (Homo), specific epithet ตัวเล็กทั้งหมด (sapiens) และเขียนตัวเอียงหรือขีดเส้นใต้แยก 2 คำ'] },
    { id: 'bio-02', subjectId: 'bio-diversity', topicId: 'bio-taxonomy', difficulty: 'standard', prompt: 'กลุ่มสิ่งมีชีวิตใน Cladogram ที่ประกอบด้วย "บรรพบุรุษร่วมและลูกหลานทั้งหมด" เรียกว่าอะไร', options: ['Paraphyletic', 'Polyphyletic', 'Monophyletic (Clade)', 'Outgroup'], correctIndex: 2, explanation: ['Monophyletic คือกลุ่มที่สมบูรณ์ที่สุด มีบรรพบุรุษร่วมและลูกหลานทุกสายพันธุ์ที่แตกออกมา'] },
    { id: 'bio-03', subjectId: 'bio-diversity', topicId: 'bio-taxonomy', difficulty: 'standard', prompt: 'ข้อใดเป็นตัวอย่างของกลุ่ม "Paraphyletic"', options: ['นกและจระเข้รวมกัน', 'สัตว์เลื้อยคลาน (Reptilia) แบบเดิมที่ไม่นับนก', 'สัตว์เลือดอุ่น (นก + สัตว์เลี้ยงลูกด้วยนม)', 'พืชดอกทั้งหมด'], correctIndex: 1, explanation: ['นกมีวิวัฒนาการมาจากไดโนเสาร์ (บรรพบุรุษเดียวกับสัตว์เลื้อยคลาน) การตัดนกออกทำให้เป็น Paraphyletic'] },
    { id: 'bio-04', subjectId: 'bio-diversity', topicId: 'bio-origin', difficulty: 'zero', prompt: 'นักวิทยาศาสตร์คนใดใช้ "ขวดคอห่าน (Swan-neck flask)" ลบล้างทฤษฎีการเกิดเองของจุลินทรีย์ได้สำเร็จ', options: ['Francesco Redi', 'Louis Pasteur', 'Stanley Miller', 'Carl Woese'], correctIndex: 1, explanation: ['Pasteur พิสูจน์ว่าเมื่อป้องกันสปอร์จุลินทรีย์จากอากาศไม่ให้ตกถึงน้ำซุป น้ำซุปจะไม่เน่าเสีย'] },
    { id: 'bio-05', subjectId: 'bio-diversity', topicId: 'bio-origin', difficulty: 'standard', prompt: 'ในการทดลองของ Miller-Urey (1953) ก๊าซใด "ไม่ได้" ถูกใส่ลงในบรรยากาศจำลองยุคเริ่มแรก', options: ['CH₄ (มีเทน)', 'NH₃ (แอมโมเนีย)', 'O₂ (ออกซิเจน)', 'H₂ (ไฮโดรเจน)'], correctIndex: 2, explanation: ['บรรยากาศโลกยุคแรกเป็นแบบ Reducing atmosphere ไม่มีออกซิเจนอิสระ (O₂)'] },
    { id: 'bio-06', subjectId: 'bio-diversity', topicId: 'bio-origin', difficulty: 'standard', prompt: 'เหตุใดสมมติฐาน "RNA World" จึงเชื่อว่า RNA เกิดก่อน DNA และโปรตีน', options: ['RNA เสถียรกว่า DNA', 'RNA เก็บข้อมูลพันธุกรรมได้และเร่งปฏิกิริยา (Ribozyme) ได้เอง', 'RNA มีขนาดใหญ่กว่า', 'RNA พบเฉพาะในแบคทีเรีย'], correctIndex: 1, explanation: ['Altman & Cech ค้นพบ Ribozyme ทำให้ทราบว่า RNA ทำหน้าที่ได้ทั้งสารพันธุกรรมและตัวเร่งปฏิกิริยา'] },
    { id: 'bio-07', subjectId: 'bio-diversity', topicId: 'bio-origin', difficulty: 'standard', prompt: 'หลักฐานใดสนับสนุนทฤษฎี Endosymbiotic ของ Mitochondria และ Chloroplast', options: ['มีเยื่อหุ้มชั้นเดียว', 'มีไรโบโซม 80S', 'มี DNA รูปวงแหวนและไรโบโซม 70S', 'สร้างขึ้นจาก ER'], correctIndex: 2, explanation: ['เยื่อหุ้ม 2 ชั้น + DNA วงแหวน + ไรโบโซม 70S + แบ่งตัวแบบ Binary fission ล้วนเหมือนโพรคาริโอต!'] },
    { id: 'bio-08', subjectId: 'bio-diversity', topicId: 'bio-prokaryote', difficulty: 'zero', prompt: 'Carl Woese ใช้โมเลกุลใดในการจัดจำแนกสิ่งมีชีวิตออกเป็น 3 Domains (Bacteria, Archaea, Eukarya)', options: ['DNA ของนิวเคลียส', '16S rRNA', 'โปรตีนฮิสโตน', 'Peptidoglycan'], correctIndex: 1, explanation: ['Woese เปรียบเทียบลำดับเบสของ 16S rRNA ซึ่งเป็นยีนอนุรักษ์สูง พบว่า Archaea แยกออกจาก Bacteria ชัดเจน'] },
    { id: 'bio-09', subjectId: 'bio-diversity', topicId: 'bio-prokaryote', difficulty: 'standard', prompt: 'ข้อใดเป็นลักษณะเฉพาะของแบคทีเรีย "Gram-negative (−)"', options: ['มีผนัง Peptidoglycan หนามาก', 'ติดสีม่วงของ Crystal violet', 'มี Outer membrane ที่มี LPS (Endotoxin) และติดสีแดง', 'ไวต่อ Penicillin มากกว่าแกรมบวก'], correctIndex: 2, explanation: ['แกรมลบมี Peptidoglycan บางและมี Outer membrane ที่มี lipopolysaccharide (LPS) จึงติดสีแดง Safranin และดื้อยาบางชนิด'] },
    { id: 'bio-10', subjectId: 'bio-diversity', topicId: 'bio-prokaryote', difficulty: 'standard', prompt: 'Archaea กลุ่มใดสร้างก๊าซมีเทน (CH₄) ในสภาพไร้ออกซิเจน เช่น ในทางเดินอาหารวัวหรือหนองน้ำ', options: ['Extreme halophiles', 'Extreme thermophiles', 'Methanogens', 'Cyanobacteria'], correctIndex: 2, explanation: ['Methanogens ใช้ H₂ รีดิวซ์ CO₂ ได้ CH₄ และถูกทำลายเมื่อมี O₂'] },
    { id: 'bio-11', subjectId: 'bio-diversity', topicId: 'bio-prokaryote', difficulty: 'hero', prompt: 'เซลล์พิเศษชนิดใดใน Cyanobacteria (เช่น Anabaena) ทำหน้าที่ตรึงไนโตรเจน (N₂) โดยป้องกันไม่ให้ O₂ เข้าไปทำลายเอนไซม์ nitrogenase', options: ['Endospore', 'Heterocyst', 'Akinete', 'Pilus'], correctIndex: 1, explanation: ['Heterocyst มีผนังหนาและไม่เกิด Photosystem II จึงไม่มี O₂ ภายใน เหมาะกับการตรึง N₂'] },
    { id: 'bio-12', subjectId: 'bio-diversity', topicId: 'bio-protists', difficulty: 'standard', prompt: 'โพรทิสต์กลุ่มใดจัดเป็น "บรรพบุรุษที่ใกล้ชิดที่สุดของอาณาจักรสัตว์"', options: ['Green algae (Charophytes)', 'Choanoflagellates', 'Dinoflagellates', 'Diatoms'], correctIndex: 1, explanation: ['Choanoflagellates มีเซลล์คอเสื้อ (Collar cell) เหมือน Choanocyte ในฟองน้ำ และมีหลักฐาน DNA ยืนยันความใกล้ชิดกับสัตว์มากที่สุด'] },
    { id: 'bio-13', subjectId: 'bio-diversity', topicId: 'bio-protists', difficulty: 'standard', prompt: 'Diatoms (ไดอะตอม) มีลักษณะเด่นที่ผนังเซลล์ประกอบขึ้นจากสารใด', options: ['Cellulose', 'Chitin', 'Silica (SiO₂)', 'Peptidoglycan'], correctIndex: 2, explanation: ['ไดอะตอมอยู่ใน Supergroup SAR (Stramenopiles) มีผนังแก้วซิลิกา 2 ฝาซ้อนกันคล้ายกล่องสบู่'] },
    { id: 'bio-14', subjectId: 'bio-diversity', topicId: 'bio-protists', difficulty: 'standard', prompt: 'เชื้อ Plasmodium ซึ่งเป็นสาเหตุของโรคมาลาเรีย จัดอยู่ในโพรทิสต์กลุ่มใด', options: ['Excavata', 'Alveolates (Apicomplexans)', 'Amoebozoans', 'Archaeplastida'], correctIndex: 1, explanation: ['Plasmodium อยู่ในกลุ่ม Apicomplexa (Supergroup SAR) มี Apical complex สำหรับเจาะเข้าเซลล์โฮสต์'] },
    { id: 'bio-15', subjectId: 'bio-diversity', topicId: 'bio-protists', difficulty: 'hero', prompt: 'ปรากฏการณ์ขี้ปลาวาฬ (Red tide) เกิดจากการเพิ่มจำนวนอย่างรวดเร็วของโพรทิสต์กลุ่มใด', options: ['Dinoflagellates', 'Foraminiferans', 'Ciliates', 'Slime molds'], correctIndex: 0, explanation: ['Dinoflagellates (Alveolates ใน SAR) มีแฟลเจลลา 2 เส้น และบางชนิดปล่อยสารพิษสะสมในหอย'] },
    { id: 'bio-16', subjectId: 'bio-diversity', topicId: 'bio-protists', difficulty: 'hero', prompt: 'เชื้อ Trypanosoma ที่ก่อโรคเหงาหลับแอฟริกัน (พาหะคือแมลงวันเซตซี) จัดอยู่ใน Supergroup ใด', options: ['Excavata (Kinetoplastids)', 'SAR', 'Archaeplastida', 'Unikonta'], correctIndex: 0, explanation: ['Trypanosoma เป็น Kinetoplastid ในกลุ่ม Euglenozoans → Supergroup Excavata'] },
    { id: 'bio-17', subjectId: 'bio-diversity', topicId: 'bio-plant', difficulty: 'zero', prompt: 'พืชกลุ่มใดมีระยะ "Gametophyte (n)" เด่นกว่าและใหญ่กว่าระยะ Sporophyte (2n)', options: ['มอส (Bryophytes)', 'เฟิร์น (Monilophytes)', 'สน (Gymnosperms)', 'พืชดอก (Angiosperms)'], correctIndex: 0, explanation: ['ไบรโอไฟต์ (มอส ลิเวอร์เวิร์ต ฮอร์นเวิร์ต) เป็นพืชกลุ่มเดียวที่มีระยะ Gametophyte (n) เด่น'] },
    { id: 'bio-18', subjectId: 'bio-diversity', topicId: 'bio-plant', difficulty: 'standard', prompt: 'กระบวนการ "Double fertilization" (ปฏิสนธิคู่) ที่ได้ Zygote (2n) และ Endosperm (3n) พบเฉพาะในพืชกลุ่มใด', options: ['Bryophytes', 'Monilophytes', 'Gymnosperms', 'Angiosperms'], correctIndex: 3, explanation: ['ปฏิสนธิคู่เป็นเอกลักษณ์ของพืชดอก (Angiosperms) เท่านั้น!'] },
    { id: 'bio-19', subjectId: 'bio-diversity', topicId: 'bio-plant', difficulty: 'standard', prompt: 'ข้อใดเป็นลักษณะของพืชใบเลี้ยงเดี่ยว (Monocot) ทั้งหมด', options: ['เส้นใบร่างแห, รากแก้ว, กลีบดอก 5 กลีบ', 'เส้นใบขนาน, มัดท่อลำเลียงกระจาย, กลีบดอกทวีคูณของ 3', 'ท่อลำเลียงเรียงเป็นวง, รากฝอย', 'ไม่มีเมล็ด, มีดอก'], correctIndex: 1, explanation: ['Monocot = 1 ใบเลี้ยง, เส้นใบขนาน, ท่อลำเลียงกระจาย, กลีบดอก 3/6, รากฝอย'] },
    { id: 'bio-20', subjectId: 'bio-diversity', topicId: 'bio-fungi', difficulty: 'zero', prompt: 'ผนังเซลล์ของฟังไจ (Fungi) ประกอบด้วยสารใดเป็นหลัก', options: ['Cellulose', 'Peptidoglycan', 'Chitin', 'Silica'], correctIndex: 2, explanation: ['ผนังเซลล์ฟังไจคือ Chitin (เหมือนโครงกระดูกนอกของแมลง!)'] },
    { id: 'bio-21', subjectId: 'bio-diversity', topicId: 'bio-fungi', difficulty: 'standard', prompt: 'ฟังไจกลุ่มใดที่สร้าง "Ascospore" บรรจุอยู่ในถุงและรวมถึงยีสต์กับราสีเขียว Penicillium', options: ['Chytridiomycota', 'Zygomycota', 'Ascomycota', 'Basidiomycota'], correctIndex: 2, explanation: ['Ascomycota (ราถุง) เช่น ยีสต์, Penicillium, Aspergillus, เห็ดทรัฟเฟิล'] },
    { id: 'bio-22', subjectId: 'bio-diversity', topicId: 'bio-fungi', difficulty: 'standard', prompt: 'ไลเคน (Lichens) เป็นความสัมพันธ์แบบพึ่งพากัน (Mutualism) ระหว่างสิ่งมีชีวิตคู่ใด', options: ['รา + รากพืชดอก', 'รา + สาหร่ายสีเขียวหรือไซยาโนแบคทีเรีย', 'แบคทีเรีย + สาหร่าย', 'มอส + เฟิร์น'], correctIndex: 1, explanation: ['ฟังไจให้ที่อยู่และแร่ธาตุ ส่วนสาหร่าย/ไซยาโนแบคทีเรียสังเคราะห์แสงให้อาหาร'] },
    { id: 'bio-23', subjectId: 'bio-diversity', topicId: 'bio-fungi', difficulty: 'hero', prompt: 'ราในกลุ่มใดเป็นเพียงกลุ่มเดียวที่มีสปอร์เคลื่อนที่ได้ด้วยแฟลเจลลา (Flagellated zoospores)', options: ['Chytridiomycota', 'Zygomycota', 'Glomeromycota', 'Basidiomycota'], correctIndex: 0, explanation: ['Chytrids เป็นเชื้อรากลุ่มโบราณที่สุด อาศัยในน้ำหรือที่ชื้นแฉะ และยังมีแฟลเจลลา!'] },
    { id: 'bio-24', subjectId: 'bio-diversity', topicId: 'bio-animal', difficulty: 'zero', prompt: 'ไฟลัมสัตว์ใดที่มีเซลล์เข็มพิษ (Nematocyst / Cnidocyte) สำหรับจับเหยื่อ', options: ['Porifera', 'Cnidaria', 'Platyhelminthes', 'Mollusca'], correctIndex: 1, explanation: ['Cnidaria เช่น แมงกะพรุน ปะการัง ไฮดรา ดอกไม้ทะเล มีเข็มพิษ Nematocyst'] },
    { id: 'bio-25', subjectId: 'bio-diversity', topicId: 'bio-animal', difficulty: 'standard', prompt: 'คู่ไฟลัมใดต่อไปนี้เป็นสัตว์กลุ่ม "Deuterostome" (Blastopore พัฒนาเป็นทวารหนักก่อน) ทั้งคู่', options: ['Arthropoda และ Mollusca', 'Annelida และ Nematoda', 'Echinodermata และ Chordata', 'Cnidaria และ Porifera'], correctIndex: 2, explanation: ['จำสั้นๆ: มีแค่ 2 ไฟลัมคือ Echinodermata (ดาวทะเล/เม่น) และ Chordata เท่านั้นที่เป็น Deuterostome!'] },
    { id: 'bio-26', subjectId: 'bio-diversity', topicId: 'bio-animal', difficulty: 'standard', prompt: 'สัตว์ไฟลัมใดมี "Water vascular system" และเท้าท่อ (Tube feet) สำหรับเคลื่อนที่', options: ['Mollusca', 'Annelida', 'Arthropoda', 'Echinodermata'], correctIndex: 3, explanation: ['Echinodermata (เช่น ดาวทะเล เม่นทะเล) มีระบบท่อน้ำเป็นเอกลักษณ์'] },
    { id: 'bio-27', subjectId: 'bio-diversity', topicId: 'bio-animal', difficulty: 'standard', prompt: 'ข้อใดไม่ใช่หนึ่งใน 4 ลักษณะสำคัญของไฟลัม Chordata', options: ['Notochord', 'Dorsal hollow nerve cord', 'Pharyngeal slits', 'Exoskeleton ที่เป็น Chitin'], correctIndex: 3, explanation: ['Exoskeleton ที่เป็น Chitin เป็นของ Arthropoda ไม่ใช่ Chordata!'] },
    { id: 'bio-28', subjectId: 'bio-diversity', topicId: 'bio-animal', difficulty: 'hero', prompt: 'ในไฟลัม Mollusca สัตว์กลุ่มใดที่มี "ระบบหมุนเวียนเลือดแบบปิด (Closed circulatory system)" แตกต่างจากหอยทั่วไป', options: ['Gastropoda (หอยฝาเดียว)', 'Bivalvia (หอยสองฝา)', 'Cephalopoda (หมึก)', 'Polyplacophora (ลิ่นทะเล)'], correctIndex: 2, explanation: ['หมึก (Cephalopoda) เคลื่อนที่เร็วต้องการออกซิเจนสูง จึงวิวัฒนาการเป็นระบบเลือดปิด'] },
  ],
};
