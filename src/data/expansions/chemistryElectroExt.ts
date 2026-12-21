import type { SubjectExpansion } from './applyExpansion';

export const chemistryElectroExpansion: SubjectExpansion = {
  topics: {
    'chem-ox-redox': {
      extraIntro:
        'จำง่ายเหมือนเกมชักเย่ออิเล็กตรอน: ค่า EN สูงสุดคือ F (3.98) → O (3.44) → N ≈ Cl! ในชีทตอนที่ I เน้น 4 จุดหลอก: (1) ข้อยกเว้น Peroxide / Superoxide / OF₂ / Metal Hydride (2) ON เฉลี่ย vs ค่าจริง (Fe₃O₄, S₄O₆²⁻, NH₄NO₃) (3) ลิวอิสสารอินทรีย์ (CH₃CH₂OH, CH₃COOH, กลูทาริก, อะซีโตน) และ (4) สารเชิงซ้อน ([Co(NH₃)₆]³⁺, [Mn(CN)₆]⁴⁻, UO₂(NO₃)₂·6H₂O)!',
      shortcuts: [
        { title: 'ทริค ON ข้อยกเว้น', formula: 'H₂O₂=−1 · KO₂=−½ · OF₂=+2 · NaH=−1', note: 'F เป็น −1 ตลอดกาล เจอ O ก็ยังชนะ!' },
        { title: 'ON คาร์บอนในสารอินทรีย์', formula: 'C–H: −1 | C–O/N/X: +1 | C–C: 0', note: 'นับทีละพันธะที่เกาะ C ตัวนั้น แม่นกว่าคิดเฉลี่ยทั้งโมเลกุล!' },
        { title: 'สารเชิงซ้อน & ผลึกน้ำ', formula: 'H₂O, NH₃ = 0 | CN⁻, SCN⁻, NO₃⁻ = −1', note: 'ตัดเป็นก้อน ๆ จบใน 3 วินาที!' },
      ],
      extraWorkedExamples: [
        {
          problem: '[แนวข้อยกเว้นเลข ON] หา ON ของ O ใน H₂O₂, KO₂, O₂F₂, OF₂ และ H ใน NaH',
          steps: [
            'H₂O₂ (Peroxide): 2(+1) + 2x = 0 → x = −1',
            'KO₂ (Superoxide): +1 + 2x = 0 → x = −1/2',
            'O₂F₂ (F = −1 คงที่): 2x + 2(−1) = 0 → x = +1',
            'OF₂: x + 2(−1) = 0 → x = +2',
            'NaH (Metal hydride, Na = +1): +1 + x = 0 → x = −1',
          ],
          answer: '−1, −1/2, +1, +2 และ H ใน NaH = −1',
        },
        {
          problem: '[แนว ON เฉลี่ย vs ค่าจริง] อธิบาย ON ของ Fe ใน Fe₃O₄ และ S ใน S₄O₆²⁻',
          steps: [
            'Fe₃O₄: 3x + 4(−2) = 0 → x เฉลี่ย = +8/3 (โครงสร้างจริงคือ FeO·Fe₂O₃ มี Fe²⁺ 1 ตัว และ Fe³⁺ 2 ตัว)',
            'S₄O₆²⁻: 4x + 6(−2) = −2 → x เฉลี่ย = +2.5 (จริง ๆ S คู่กลางมีพันธะ S–S จึงเป็น 0 และ S ปลายทั้งสองเป็น +5)',
          ],
          answer: 'Fe₃O₄ เฉลี่ย +8/3 (+2,+3,+3) | S₄O₆²⁻ เฉลี่ย +2.5 (0,0,+5,+5)',
        },
        {
          problem: '[ชีทหน้า 5–6 · ลิวอิส & เชิงซ้อน] หา ON ของ C ใน CH₃COCH₃ (แต่ละตัว) และ U ใน UO₂(NO₃)₂·6H₂O',
          steps: [
            'CH₃–CO–CH₃: C ปลายทั้ง 2 (มี 3 C–H และ 1 C–C) = −3 | C กลาง (มี 1 C=O และ 2 C–C) = +2 | เฉลี่ย = (−3+2−3)/3 = −4/3',
            'UO₂(NO₃)₂·6H₂O: U + 2(−2) + 2(−1) + 6(0) = 0 → U − 6 = 0 → U = +6',
          ],
          answer: 'C ในอะซีโตน = −3, +2, −3 (เฉลี่ย −4/3) | U = +6',
        },
      ],
    },
    'chem-redox-types': {
      extraIntro:
        'บทนี้สนุกเหมือนจับผิดละคร! เจอธาตุอิสระโผล่ฝั่งเดียว = รีดอกซ์แน่นอน · เจอคำว่า "ตัวออกซิไดส์/ตัวรีดิวซ์" ให้สลับฝั่งกับกระบวนการและตอบสารตั้งต้นเท่านั้น · เจอ Disproportionation คือธาตุตัวเดียวกันแตกเป็น 2 ทาง (เช่น Cl₂ ในน้ำ/เบส, H₂O₂) ส่วน Comproportionation คือ 2 ค่าวิ่งมาบรรจบตรงกลาง!',
      shortcuts: [
        { title: 'จำ OIL RIG ไวสุด', formula: 'OIL (เสีย e⁻, ON↑) | RIG (รับ e⁻, ON↓)', note: 'ชื่อ "ตัว" สลับเสมอ: ON↑ = ตัวรีดิวซ์ | ON↓ = ตัวออกซิไดส์' },
        { title: 'เช็กรีดอกซ์ใน 2 วินาที', formula: 'ธาตุอิสระโผล่ข้างเดียว → รีดอกซ์ 100%', note: 'กรด-เบส, ตกตะกอน, CaCO₃ สลายตัว = Non-redox!' },
        { title: 'Auto-redox vs Compro', formula: 'Dis = 1→2 ค่า | Com = 2→1 ค่ากลาง', note: 'Dis: Cl₂+H₂O→HCl+HClO | Com: 2H₂S+SO₂→3S+2H₂O' },
      ],
      extraWorkedExamples: [
        {
          problem: '[แนว Disproportionation] วิเคราะห์ 2H₂O₂ → 2H₂O + O₂',
          steps: [
            'O ใน H₂O₂ เริ่มต้นที่ ON = −1',
            'เปลี่ยนเป็น O ใน H₂O (ON = −2, ลดลง = Reduction) และ O ใน O₂ (ON = 0, เพิ่มขึ้น = Oxidation)',
            'สารตั้งต้นตัวเดียวทำทั้งจ่ายและรับ e⁻ → เรียกว่า Auto-redox / Disproportionation',
          ],
          answer: 'H₂O₂ เป็นทั้งตัวออกซิไดส์และตัวรีดิวซ์ (Disproportionation)',
        },
        {
          problem: '[ชีทหน้า 12 · 4 ชนิดรีดอกซ์] จำแนก (ก) 2Mg + O₂ → 2MgO (ข) 2KClO₃ → 2KCl + 3O₂ (ค) Zn + 2HCl → ZnCl₂ + H₂',
          steps: [
            '(ก) สารรวมกับ O₂ ได้ออกไซด์ → Combustion (และจัดเป็น Combination ด้วย)',
            '(ข) สารตั้งต้น 1 ตัวแตกเป็นหลายตัว → Decomposition (O จาก −2 → 0, Cl จาก +5 → −1)',
            '(ค) ธาตุอิสระ Zn แทนที่ H⁺ ในกรด → Displacement',
          ],
          answer: '(ก) เผาไหม้/รวมตัว | (ข) สลายตัว | (ค) แทนที่',
        },
        {
          problem: '[แนว Non-redox หลอก] เช็ก SO₂ + H₂O → H₂SO₃ และ Ca(OH)₂ + SO₃ → CaSO₄ + H₂O ว่าเป็นรีดอกซ์หรือไม่',
          steps: [
            'SO₂ → H₂SO₃: S = +4 ทั้งสองฝั่ง, H = +1, O = −2 ไม่มีใครเปลี่ยน ON',
            'Ca(OH)₂ + SO₃ → CaSO₄ + H₂O: Ca = +2, S = +6, H = +1, O = −2 เท่าเดิมทุกตัว',
          ],
          answer: 'ไม่ใช่ปฏิกิริยารีดอกซ์ทั้งคู่ (Non-redox)',
          trapWarning: 'ไม่ใช่ทุกปฏิกิริยาที่มีออกไซด์ของอโลหะจะเป็นรีดอกซ์ ต้องเช็กเลข ON เสมอ!',
        },
      ],
    },
    'chem-balancing-redox': {
      extraIntro:
        'บทนี้คือเครื่องปั๊มคะแนนอัตนัยและ A-Level! จำตารางจำนวน e⁻ ตัวท็อป (MnO₄⁻ กรด=5/เบส=3, Cr₂O₇²⁻=6, C₂O₄²⁻=2, Fe²⁺=1, S₂O₃²⁻=1) แล้วดุลตาม 4 ขั้นตอน "ธาตุหลัก → O(น้ำ) → H(โปรตอน) → ประจุ(อี)" ถ้าเป็นเบสค่อยเติม OH⁻ สองฝั่งทีหลัง!',
      shortcuts: [
        { title: 'สูตรดุลไขว้ ON', formula: 'ΔON(ออก) × จำนวนอะตอม = ΔON(รี) × จำนวนอะตอม', note: 'ระวัง Cr₂O₇²⁻ มี Cr 2 ตัว → ต้องคูณ 2 เสมอ (ΔON รวม = 6)' },
        { title: 'ดุลในเบสไม่ให้พลาด', formula: 'ดุลกรดจบ → เติม OH⁻ สองข้างเท่ากับ H⁺ → ตัดน้ำซ้ำ', note: 'เช็กประจุรวมซ้าย = ขวาทุกครั้งหลังตัดน้ำ!' },
        { title: 'สูตรลัดไทเทรตรีดอกซ์', formula: 'n₁ · M₁ · V₁ = n₂ · M₂ · V₂', note: 'เช่น 5·M(KMnO₄)·V = 1·M(Fe²⁺)·V หรือ 6·M(Cr₂O₇²⁻)·V = 2·M(C₂O₄²⁻)·V' },
      ],
      extraWorkedExamples: [
        {
          problem: '[แนวดุลสมการในกรด] ดุล MnO₄⁻ + C₂O₄²⁻ → Mn²⁺ + CO₂ ในสารละลายกรด',
          steps: [
            'รีดักชัน: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O (คูณ 2 → 10e⁻)',
            'ออกซิเดชัน: C₂O₄²⁻ → 2CO₂ + 2e⁻ (คูณ 5 → 10e⁻)',
            'รวมสมการตัด 10e⁻: 2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O',
            'เช็กประจุ: ซ้าย −2 − 10 + 16 = +4 | ขวา 2(+2) = +4 ✓',
          ],
          answer: '2MnO₄⁻ + 5C₂O₄²⁻ + 16H⁺ → 2Mn²⁺ + 10CO₂ + 8H₂O',
        },
        {
          problem: '[ชีทหน้า 15 · ดุล Disproportionation ในเบส] ดุล Cl₂ → Cl⁻ + ClO⁻ ในสารละลายเบส',
          steps: [
            'รีดักชัน: Cl₂ + 2e⁻ → 2Cl⁻ | ออกซิเดชัน: Cl₂ + 4OH⁻ → 2ClO⁻ + 2H₂O + 2e⁻',
            'รวมและหาร 2 ตลอด: Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O',
            'เช็ก: Cl 2=2, O 2=2, H 2=2, ประจุ −2=−2 ✓',
          ],
          answer: 'Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O',
        },
        {
          problem: '[แนวไทเทรตรีดอกซ์] สารละลาย K₂Cr₂O₇ 0.050 M จำนวน 10.0 mL ทำปฏิกิริยาพอดีกับ Fe²⁺ ปริมาตร 30.0 mL ในกรด จงหา [Fe²⁺]',
          steps: [
            'Cr₂O₇²⁻ มี n = 6, Fe²⁺ มี n = 1',
            'แทนสูตร n₁M₁V₁ = n₂M₂V₂ → 6 × 0.050 × 10.0 = 1 × [Fe²⁺] × 30.0',
            '3.0 = 30 [Fe²⁺] → [Fe²⁺] = 0.10 M',
          ],
          answer: '[Fe²⁺] = 0.10 mol/L',
          trapWarning: 'ห้ามลืมว่า Cr₂O₇²⁻ 1 โมลรับ 6e⁻ ไม่ใช่ 3e⁻ เพราะมี Cr อยู่ 2 อะตอม!',
        },
      ],
    },
    'chem-oa-ra-compare': {
      extraIntro:
        'จำ 3 แล็บตัวท็อปของชีทสวนกุหลาบตอนที่ IIs ให้แม่นเหมือนดูหนัง: (1) Fe³⁺ + KI ทดสอบ 4 หลอด (K₃[Fe(CN)₆]→น้ำเงินพิสูจน์ Fe²⁺ · น้ำแป้ง→ม่วงดำพิสูจน์ I₂ · NH₄SCN→แดงเลือดพิสูจน์ Fe³⁺เหลือ) (2) แฮโลเจนในชั้น CCl₄ (Cl₂=ใส · Br₂=ส้ม · I₂=ม่วงชมพู) และ (3) สีโครเมียม (ส้ม/เหลือง/เขียว)!',
      shortcuts: [
        { title: 'สีแฮโลเจนในชั้นล่าง CCl₄', formula: 'Cl₂=ใส · Br₂=ส้ม · I₂=ม่วงชมพู', note: 'OA: Cl₂ > Br₂ > I₂ | RA: I⁻ > Br⁻ > Cl⁻ (กลับข้างกัน!)' },
        { title: 'แล็บ 4 หลอด Fe³⁺+KI', formula: 'K₃[Fe(CN)₆]→Fe²⁺ | แป้ง→I₂ | SCN⁻→Fe³⁺', note: 'Na₂HPO₄ ให้ตะกอนขาว FePO₄ ยืนยัน Fe³⁺ เหลือด้วย!' },
        { title: 'เช็กเก็บสารละลายในถังโลหะ', formula: 'ไม่ผุเมื่อ E°(ภาชนะ) > E°(ไอออนในน้ำ)', note: 'โลหะที่ไม่เกิดฟองกับ HCl: Cu, Hg, Ag, Au' },
      ],
      extraWorkedExamples: [
        {
          problem: '[ชีทหน้า 22 · เรียงลำดับโลหะ A, B, C] ถ้า A แทนที่ B²⁺ ได้, C แทนที่ A²⁺ ได้ แต่ B ไม่เกิดปฏิกิริยากับ HCl จงเรียง OA ของไอออน',
          steps: [
            'โลหะที่จ่าย e⁻ เก่ง (RA): C > A > H₂ > B',
            'ความแรงตัวออกซิไดส์ (OA) ของไอออนจะกลับด้านกับ RA เสมอ!',
            'ดังนั้น OA: B²⁺ > H⁺ > A²⁺ > C²⁺',
          ],
          answer: 'OA: B²⁺ > H⁺ > A²⁺ > C²⁺  (RA: C > A > H₂ > B)',
        },
        {
          problem: '[ชีทหน้า 25 · แฮโลเจนใน CCl₄] เติมน้ำโบรมีน (Br₂) ลงในหลอดที่ 1 (NaCl) และหลอดที่ 2 (NaI) แล้วเขย่ากับ CCl₄ จะเห็นสีใด',
          steps: [
            'หลอด 1 (Br₂ + Cl⁻): Br₂ อ่อนกว่า Cl₂ จึงไม่เกิดปฏิกิริยา → ชั้น CCl₄ ยังเป็นสีส้มของ Br₂ เดิม',
            'หลอด 2 (Br₂ + I⁻): Br₂ แรงกว่า I₂ จึงแทนที่ I⁻ ได้ I₂ → ชั้น CCl₄ เปลี่ยนเป็นสีชมพู–ม่วง!',
          ],
          answer: 'หลอด 1 สีส้ม (ไม่เกิด) | หลอด 2 สีชมพู–ม่วง (เกิด I₂)',
        },
        {
          problem: '[ชีทหน้า 27 · สมดุลสีโครเมียม] เติมกรดลงใน K₂CrO₄ (สีเหลือง) เกิดสีส้ม Cr₂O₇²⁻ ถามว่านี่คือปฏิกิริยารีดอกซ์หรือไม่',
          steps: [
            'คำนวณ ON ของ Cr ใน CrO₄²⁻: Cr + 4(−2) = −2 → Cr = +6',
            'คำนวณ ON ของ Cr ใน Cr₂O₇²⁻: 2Cr + 7(−2) = −2 → Cr = +6',
            'เลข ON เท่าเดิม (+6 → +6) เปลี่ยนแค่รูปสมดุลกรด-เบส!',
          ],
          answer: 'ไม่ใช่รีดอกซ์ (เป็นสมดุลกรด-เบส แต่ถ้าเปลี่ยนเป็น Cr³⁺ สีเขียวจึงเป็นรีดอกซ์)',
        },
      ],
    },
    'chem-galvanic': {
      extraIntro:
        'จำหลักเดียวจบทั้งบท: "E° สูง = แคโทด (+) รับ e⁻ · E° ต่ำ = แอโนด (−) จ่าย e⁻" — ระวัง 3 กับดักยอดฮิต: (1) ห้ามใช้ KCl กับ Ag⁺/Pb²⁺ (2) คูณโมลดุล e⁻ ห้ามคูณค่า E° (3) บวกครึ่งเซลล์ที่ e⁻ ไม่ตัดกันหมดต้องใช้ Latimer E°₃ = (n₁E°₁ + n₂E°₂)/n₃!',
      shortcuts: [
        { title: 'จำขั้วและแผนภาพเซลล์', formula: 'A ซ้าย (−, จ่าย e⁻)  ||  C ขวา (+, รับ e⁻)', note: 'ไม่มีโลหะแข็งต้องใส่ Pt หรือ C (กราไฟต์) ปิดท้าย' },
        { title: 'รวมค่า E° หาครึ่งเซลล์ที่ 3', formula: 'E°₃ = (n₁E°₁ + n₂E°₂) / n₃', note: 'ใช้เมื่อ e⁻ ไม่ตัดกันหมด เช่น Fe³⁺/Fe²⁺ + Fe²⁺/Fe → Fe³⁺/Fe!' },
        { title: 'สะพานเกลือปลอดภัย', formula: 'ไอออนบวก→C · ไอออนลบ→A (เลือก KNO₃)', note: 'อิเล็กตรอนวิ่งเฉพาะสายไฟ ไม่เคยไหลผ่านสะพานเกลือ!' },
      ],
      extraWorkedExamples: [
        {
          problem: '[แนวหา E° ครึ่งเซลล์ที่ 3 แบบ A-Level] กำหนด Cu²⁺ + e⁻ → Cu⁺ (+0.15 V) และ Cu⁺ + e⁻ → Cu (+0.52 V) จงหา E° ของ Cu²⁺ + 2e⁻ → Cu',
          steps: [
            'แปลงผ่าน ΔG° = −nFE°: E°₃ = (n₁E°₁ + n₂E°₂) / n₃',
            'แทนค่า n₁ = 1, n₂ = 1, n₃ = 2 → E°₃ = [1(0.15) + 1(0.52)] / 2 = 0.67 / 2',
          ],
          answer: 'E°(Cu²⁺/Cu) = +0.335 V ≈ +0.34 V',
          trapWarning: 'ถ้าเผลอบวกตรง ๆ จะได้ +0.67 V ซึ่งผิดทันที!',
        },
        {
          problem: '[ชีทหน้า 39 · แผนภาพเซลล์มีขั้วเฉื่อย & แก๊ส] เขียนแผนภาพเซลล์จาก H₂(g) + 2Fe³⁺(aq) → 2H⁺(aq) + 2Fe²⁺(aq)',
          steps: [
            'ออกซิเดชัน (แอโนดซ้าย): H₂(g) → 2H⁺(aq) + 2e⁻ (ไม่มีของแข็ง → ใส่ Pt)',
            'รีดักชัน (แคโทดขวา): Fe³⁺(aq) + e⁻ → Fe²⁺(aq) (มีแต่ไอออน → คั่นด้วย , และใส่ Pt)',
          ],
          answer: 'Pt(s) | H₂(g, 1 atm) | H⁺(aq, 1 M) || Fe³⁺(aq, 1 M), Fe²⁺(aq, 1 M) | Pt(s)',
        },
        {
          problem: '[แนววัด E° ด้วย SHE] ต่อ SHE กับครึ่งเซลล์ Ag⁺/Ag วัดแรงดันได้ +0.80 V โดย e⁻ ไหลจาก SHE ไปยัง Ag จงระบุ E°(Ag⁺/Ag)',
          steps: [
            'e⁻ ไหลจาก SHE → Ag แปลว่า SHE เป็นแอโนด (0.00 V), Ag เป็นแคโทด',
            'E°cell = E°cathode − E°anode → +0.80 = E°(Ag⁺/Ag) − 0.00',
          ],
          answer: 'E°(Ag⁺/Ag) = +0.80 V',
        },
      ],
    },
    'chem-spontaneity-nernst': {
      extraIntro:
        'บทนี้เชื่อมไฟฟ้าเคมีกับสมดุลเคมีและอุณหพลศาสตร์แบบ A-Level เต็มรูปแบบ! จำ 3 สมการทอง: ΔG° = −nFE°, E° = (0.0592/n) log K และ Nernst E = E° − (0.0592/n) log Q — เช็กทิศด้วยหลักเลอชาเตอลิเยร์ก่อนกดคิดเลขทุกครั้ง กันพลาดเครื่องหมายได้ 100%!',
      shortcuts: [
        { title: 'เช็กทิศ E_cell เร็ว', formula: 'เพิ่มสารตั้งต้น → E เพิ่ม | เพิ่มผลิตภัณฑ์ → E ลด', note: 'Q = [ผลิตภัณฑ์] / [สารตั้งต้น] โดยไม่ใส่ (s) และ (l)' },
        { title: 'เชื่อม ΔG°, K, E°cell', formula: 'E° > 0 ⇔ ΔG° < 0 ⇔ K > 1', note: 'ที่ 25°C: log K = n·E° / 0.0592 (บางชุดปัดเป็น 0.06)' },
        { title: 'เซลล์ความเข้มข้น', formula: 'E = (0.0592 / n) log([เข้ม] / [จาง])', note: 'ฝั่งเจือจางเป็นแอโนด (−) เสมอ, ฝั่งเข้มข้นเป็นแคโทด (+) เสมอ!' },
      ],
      extraWorkedExamples: [
        {
          problem: '[แนวคำนวณ ΔG°] จากเซลล์ Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s) ที่มี E°cell = +1.10 V จงหา ΔG° (F = 96,500 C/mol)',
          steps: [
            'หา n = 2 โมล e⁻ (Zn → Zn²⁺ + 2e⁻)',
            'แทน ΔG° = −nFE° = −(2)(96,500)(1.10) = −212,300 J/mol',
          ],
          answer: 'ΔG° = −212.3 kJ/mol (< 0 ปฏิกิริยาเกิดขึ้นเองได้)',
        },
        {
          problem: '[แนวสมการ Nernst] หา E_cell ของ Zn | Zn²⁺(1.0 M) || Cu²⁺(0.01 M) | Cu (E° = +1.10 V, 0.0592 ≈ 0.06)',
          steps: [
            'Q = [Zn²⁺] / [Cu²⁺] = 1.0 / 0.01 = 100 → log Q = +2',
            'E = 1.10 − (0.06 / 2)(2) = 1.10 − 0.06 = +1.04 V',
            'เช็กเซนส์: สารตั้งต้น Cu²⁺ ลดลง → E ต้องต่ำกว่า +1.10 V ✓',
          ],
          answer: 'E_cell = +1.04 V',
        },
        {
          problem: '[แนวหาค่า K จาก E°cell] ปฏิกิริยาหนึ่งถ่ายโอน n = 2 mol e⁻ และมี E°cell = +0.296 V ที่ 25°C จงหาค่า K',
          steps: [
            'log K = (n · E°) / 0.0592 = (2 × 0.296) / 0.0592 = 0.592 / 0.0592 = 10',
            'ถอดล็อก: K = 10¹⁰',
          ],
          answer: 'K = 10¹⁰ (ปฏิกิริยาไปข้างหน้าเกือบสมบูรณ์)',
        },
      ],
    },
    'chem-electrolysis-apps': {
      extraIntro:
        'จำ 3 จุดไฮไลต์ของชีทตอนที่ IV-ก: (1) อิเล็กโทรลิติกสลับขั้วเป็น Anode (+), Cathode (−) (2) NaCl มี 3 เวอร์ชัน: หลอมเหลว (Na/Cl₂) · เข้มข้น (H₂+OH⁻ / Cl₂ เพราะ Overvoltage!) · เจือจางมาก (H₂/O₂) (3) แยกน้ำเติม 0.1 M H₂SO₄ เพื่อช่วยนำไฟและได้ H₂:O₂ = 2:1!',
      shortcuts: [
        { title: 'จำสลับขั้วเซลล์', formula: 'กัลวานิก: A− C+  |  อิเล็กโทรลิติก: A+ C−', note: 'Anode เกิดออกซิเดชันเสมอทั้ง 2 ชนิด!' },
        { title: 'แยก NaCl 3 แบบ', formula: 'หลอม=Na/Cl₂ | เข้ม=H₂/Cl₂ | จาง=H₂/O₂', note: 'NaCl เข้มข้นเกิด Cl₂ ที่แอโนดเพราะ Overvoltage ของน้ำ!' },
        { title: 'เช็ก pH รอบขั้วแยกน้ำ', formula: 'เกิด H₂ → pH↑ (เบส) | เกิด O₂ → pH↓ (กรด)', note: 'ดูจากสมการครึ่งเซลล์ของน้ำได้เลย!' },
      ],
      extraWorkedExamples: [
        {
          problem: '[ชีทหน้า 40–43 · NaCl 3 สถานะ] เปรียบเทียบผลิตภัณฑ์ที่แคโทด/แอโนด (ขั้วเฉื่อย Pt)',
          steps: [
            'NaCl หลอมเหลว: ไม่มีน้ำ → แคโทด Na(l), แอโนด Cl₂(g)',
            'NaCl(aq) เข้มข้น: แคโทด H₂(g)+OH⁻ (น้ำชนะ Na⁺), แอโนด Cl₂(g) (Overvoltage ทำให้ Cl⁻ เข้มข้นชนะน้ำ)',
            'NaCl(aq) เจือจางมาก: แคโทด H₂(g), แอโนด O₂(g) (กลายเป็นการแยกน้ำ!)',
          ],
          answer: 'หลอมเหลว: Na/Cl₂ | เข้มข้น: H₂+NaOH / Cl₂ | เจือจางมาก: H₂ / O₂',
        },
        {
          problem: '[สสวท. ชีทหน้า 46 · เกลือ CoI₂ & Al₂(SO₄)₃] ทำนายผลิตภัณฑ์ที่แอโนด (+) เมื่อแยกสารละลาย 1 M ด้วยขั้วเฉื่อย',
          steps: [
            'CoI₂: เทียบ I₂/I⁻ (+0.54 V) กับน้ำ (+1.23 V) → I⁻ จ่าย e⁻ ง่ายกว่ามาก → ได้ I₂ ที่แอโนด',
            'Al₂(SO₄)₃: เทียบ S₂O₈²⁻/SO₄²⁻ (+2.01 V) กับน้ำ (+1.23 V) → น้ำชนะ → ได้แก๊ส O₂ + H⁺ ที่แอโนด!',
          ],
          answer: 'CoI₂ ได้ I₂ | Al₂(SO₄)₃ ได้ O₂',
        },
        {
          problem: '[ชีทหน้า 41 · แยกน้ำด้วยไฟฟ้า] หากแยกน้ำที่เติมกรด H₂SO₄ เล็กน้อยได้แก๊ส O₂ 15 mL จะได้แก๊ส H₂ กี่ mL (ที่ T, P เดียวกัน)',
          steps: [
            'จากสมการ 2H₂O(l) → 2H₂(g) + O₂(g) อัตราส่วนปริมาตร H₂ : O₂ = 2 : 1',
            'V(H₂) = 2 × 15 = 30 mL',
          ],
          answer: 'V(H₂) = 30 mL (ที่ขั้วแคโทด −)',
        },
      ],
    },
    'chem-plating-faraday': {
      extraIntro:
        'บทนี้รวมการชุบโลหะ (DC เท่านั้น!), ทำทองแดง/สังกะสีบริสุทธิ์ (Anode mud!) จากชีทหน้า 44–45, 47 เข้ากับกฎฟาราเดย์ 1–2 และประสิทธิภาพกระแส η% แบบ A-Level — จำสูตรเดียวจบ: mol e⁻ = (I·t)/96,500 แล้วระวังหน่วยเวลาต้องเป็น "วินาที" เสมอ!',
      shortcuts: [
        { title: 'จัดขั้วการชุบโลหะ', formula: 'ของถูกชุบ = C(−) | แท่งโลหะชุบ = A(+) | ใช้ไฟ DC', note: 'ห้ามใช้ไฟ AC เพราะสลับขั้วทำให้ชุบไม่ติด!' },
        { title: 'ฟาราเดย์ 1 + η%', formula: 'm = (I · t · M) / (z · 96,500) × (η / 100)', note: 'อย่าลืมแปลงนาที ×60 และชั่วโมง ×3600 เป็นวินาที!' },
        { title: 'ฟาราเดย์ 2 (อนุกรม)', formula: 'n₁ · z₁ = n₂ · z₂', note: 'ต่ออนุกรม = mol e⁻ เท่ากันทุกเซลล์ (Ag:z=1, Cu:z=2, Al:z=3)' },
      ],
      extraWorkedExamples: [
        {
          problem: '[แนว Current Efficiency %] ผ่านกระแส 10.0 A นาน 1,930 วินาที ลงใน CuSO₄ (Cu=63.5) ได้ Cu จริง 5.08 g จงหาประสิทธิภาพกระแส',
          steps: [
            'mol e⁻ ทฤษฎี = (10.0 × 1,930) / 96,500 = 0.20 mol',
            'm(Cu) ทฤษฎี = (0.20 / 2) × 63.5 = 6.35 g',
            'ประสิทธิภาพ = (มวลจริง / มวลทฤษฎี) × 100% = (5.08 / 6.35) × 100% = 80%',
          ],
          answer: 'ประสิทธิภาพกระแส = 80%',
        },
        {
          problem: '[ชีทหน้า 45 · Electrorefining ทองแดง] หาก Cu ไม่บริสุทธิ์มี Fe และ Ag ปนอยู่ จะเกิดอะไรขึ้นกับ Fe และ Ag',
          steps: [
            'E° เรียง: Fe (−0.44 V) < Cu (+0.34 V) < Ag (+0.80 V)',
            'Fe ละลายเป็น Fe²⁺ ได้ง่าย แต่ไม่ไปเกาะแคโทด (เพราะ Cu²⁺ รับ e⁻ ง่ายกว่ามาก) → ค้างอยู่ในสารละลาย',
            'Ag ไม่ยอมจ่าย e⁻ จึงไม่ละลาย → ตกก้นถังเป็นโคลนแอโนด (Anode mud/slime)',
          ],
          answer: 'Fe ค้างเป็น Fe²⁺ ในสารละลาย · Ag ตกก้นเป็น Anode mud',
        },
        {
          problem: '[แนวฟาราเดย์ 2 · ต่ออนุกรม] ต่อเซลล์ AgNO₃ กับ Al₂(SO₄)₃ แบบอนุกรม ถ้าได้ Al 0.50 mol จะได้ Ag กี่ mol',
          steps: [
            'ต่ออนุกรม → n₁z₁ = n₂z₂',
            'n(Ag) × 1 = 0.50 × 3 → n(Ag) = 1.50 mol',
          ],
          answer: 'n(Ag) = 1.50 mol',
        },
      ],
    },
    'chem-batteries-corrosion': {
      extraIntro:
        'บทนี้ทำคะแนนง่ายสุดถ้าจำตารางคู่เปรียบเทียบได้แม่น! เน้น 4 เรื่องที่ออกสอบบ่อย: (1) ตะกั่ว-กรดตอนคายประจุ vs ชาร์จไฟ (2) Li-ion และ Fuel Cell (3) จุดเกิดแอโนด/แคโทดบนหยดน้ำของสนิมเหล็ก และ (4) Galvanizing (Zn) vs Tinplate (Sn) และ Sacrificial Anode!',
      shortcuts: [
        { title: 'แบตเตอรี่ตะกั่ว-กรด', formula: 'คายประจุ: Pb+PbO₂+2H₂SO₄ → 2PbSO₄+2H₂O', note: 'ใช้งานไปกรดเจือจางลง · 6 เซลล์อนุกรม = 12 V' },
        { title: 'จำ Fuel Cell & Li-ion', formula: 'Fuel: 2H₂+O₂ → 2H₂O (~1.23 V) | Li-ion: ~3.7 V', note: 'Li-ion ใช้ LiC₆ กับ LiCoO₂ (อิเล็กโทรไลต์ไร้น้ำ!)' },
        { title: 'กันสนิมต้อง E° ต่ำกว่า Fe', formula: 'ดี = Mg, Zn, Al | อันตรายเมื่อถลอก = Sn, Cu', note: 'Al₂O₃ และ Cr₂O₃ เป็นชั้นออกไซด์แน่นที่ปกป้องผิวโลหะ' },
      ],
      extraWorkedExamples: [
        {
          problem: '[แนวเทียบขั้วตอนชาร์จ vs คายประจุ] แบตเตอรี่ตะกั่ว-กรดตอนชาร์จไฟ แผ่น PbSO₄ ที่ขั้ว Pb ถูกเปลี่ยนกลับด้วยปฏิกิริยาใด',
          steps: [
            'ตอนคายประจุ (กัลวานิก): Pb เป็นแอโนด (−) → Pb + SO₄²⁻ → PbSO₄ + 2e⁻',
            'ตอนชาร์จไฟ (อิเล็กโทรลิซิส): ต่อไฟย้อนกลับ ขั้วนี้กลายเป็นแคโทด (−) → PbSO₄ + 2e⁻ → Pb + SO₄²⁻',
          ],
          answer: 'PbSO₄(s) + 2e⁻ → Pb(s) + SO₄²⁻(aq) (รีดักชัน)',
        },
        {
          problem: '[แนวกลไกสนิมเหล็ก & ฟีนอล์ฟทาลีน] หากหยดน้ำที่มี NaCl และฟีนอล์ฟทาลีนบนแผ่นเหล็ก สีชมพูจะขึ้นบริเวณใด',
          steps: [
            'ตรงกลางหยดน้ำ (O₂ น้อย) เป็นแอโนด: Fe → Fe²⁺ + 2e⁻',
            'ขอบหยดน้ำ (O₂ มาก) เป็นแคโทด: O₂ + 2H₂O + 4e⁻ → 4OH⁻',
            'OH⁻ ทำให้ขอบหยดน้ำเป็นเบส → ฟีนอล์ฟทาลีนเปลี่ยนเป็นสีชมพูที่ขอบหยดน้ำ!',
          ],
          answer: 'สีชมพูขึ้นที่ "ขอบหยดน้ำ" (แคโทด)',
        },
        {
          problem: '[แนววิเคราะห์ Galvanizing vs Tinplate vs Stainless] เลือกวิธีป้องกันที่เหมาะกับท่อเหล็กใต้ดินและช้อนส้อม',
          steps: [
            'ท่อเหล็กใต้ดิน (เปียกชื้นตลอด): ใช้ Sacrificial Anode (ผูกแท่ง Mg หรือ Zn) หรือ ICCP',
            'ช้อนส้อม/เครื่องครัว: ใช้เหล็กกล้าไร้สนิม (Stainless Steel ผสม Cr/Ni เกิดฟิล์ม Cr₂O₃)',
            'กระป๋องอาหาร: เคลือบ Sn (ไม่เป็นพิษ แต่ถ้าถลอกจะเกิดสนิมเร็วมาก)',
          ],
          answer: 'ท่อใต้ดิน = Sacrificial Anode/ICCP | ช้อนส้อม = Stainless Steel | กระป๋อง = Sn',
        },
      ],
    },
  },
  extraQuestions: [
    // chem-ox-redox (+6 expansion questions)
    { id: 'ce-19', subjectId: 'chem-electro', topicId: 'chem-ox-redox', difficulty: 'zero', prompt: 'เลขออกซิเดชันของ Mn ในไอออน MnO₄⁻ มีค่าเท่าใด', options: ['+4', '+5', '+6', '+7'], correctIndex: 3, hint: 'ตั้งสมการ Mn + 4(−2) = −1 (ระวังประจุรวมของไอออนคือ −1 ไม่ใช่ 0)', explanation: ['x + 4(−2) = −1 → x = +7'] },
    { id: 'ce-20', subjectId: 'chem-electro', topicId: 'chem-ox-redox', difficulty: 'standard', prompt: 'เลขออกซิเดชันของไฮโดรเจน (H) ในสารประกอบ CaH₂ และ NaH คือข้อใด', options: ['−1', '0', '+1', '+2'], correctIndex: 0, hint: 'จำข้อยกเว้นของ H เมื่อจับกับโลหะหมู่ IA หรือ IIA (Metal Hydride)', explanation: ['เป็น Metal Hydride เมื่อจับกับโลหะหมู่ 1 หรือ 2 ค่า ON ของ H = −1 เสมอ'] },
    { id: 'ce-23', subjectId: 'chem-electro', topicId: 'chem-ox-redox', difficulty: 'hero', prompt: 'สารประกอบ Fe₃O₄ มีเลขออกซิเดชันเฉลี่ยของ Fe เท่าใด และจริง ๆ ประกอบด้วยไอออนใดบ้าง', options: ['+2 (Fe²⁺ ล้วน)', '+3 (Fe³⁺ ล้วน)', '+8/3 (Fe²⁺ 1 ตัว และ Fe³⁺ 2 ตัว)', '+2.5 (Fe²⁺ และ Fe³⁺ เท่ากัน)'], correctIndex: 2, hint: 'ตั้งสมการ 3Fe + 4(−2) = 0 เพื่อหาค่าเฉลี่ย แล้วนึกว่า Fe₃O₄ คือออกไซด์ผสมระหว่าง FeO กับ Fe₂O₃', explanation: ['3Fe + 4(−2) = 0 → Fe เฉลี่ย = +8/3 ซึ่งมาจาก FeO·Fe₂O₃ (Fe²⁺ : Fe³⁺ = 1 : 2)'] },
    { id: 'ce-24', subjectId: 'chem-electro', topicId: 'chem-ox-redox', difficulty: 'standard', prompt: 'เลขออกซิเดชันของ S ใน H₂SO₄, SO₂ และ H₂S ตามลำดับคือข้อใด', options: ['+6, +4, −2', '+4, +6, −2', '+6, +2, +2', '+2, +4, −2'], correctIndex: 0, hint: 'ใช้ H = +1 และ O = −2 แก้สมการผลรวมเท่ากับ 0 ทีละโมเลกุล', explanation: ['H₂SO₄: S = +6 | SO₂: S = +4 | H₂S: S = −2'] },
    { id: 'ce-55', subjectId: 'chem-electro', topicId: 'chem-ox-redox', difficulty: 'standard', prompt: '[ชีทหน้า 5] เลขออกซิเดชันของ U ใน UO₂(NO₃)₂·6H₂O มีค่าเท่าใด', options: ['+2', '+4', '+5', '+6'], correctIndex: 3, hint: 'คิดเป็นก้อน: O = −2 (2 ตัว), กลุ่ม NO₃⁻ = −1 (2 กลุ่ม) และน้ำผลึก H₂O = 0', explanation: ['U + 2(−2) + 2(−1) + 6(0) = 0 → U = +6'] },
    { id: 'ce-56', subjectId: 'chem-electro', topicId: 'chem-ox-redox', difficulty: 'hero', prompt: '[ชีทหน้า 8] เลขออกซิเดชันของ Pt ใน PtCl₆²⁻ และ As ใน H₃AsO₃ คือข้อใดตามลำดับ', options: ['+4 และ +3', '+2 และ +5', '+4 และ +5', '+6 และ +3'], correctIndex: 0, hint: 'ตัวแรก Cl = −1 รวมประจุได้ −2 ส่วนตัวที่สอง H = +1, O = −2 รวมเป็น 0', explanation: ['Pt + 6(−1) = −2 → Pt = +4 | 3(+1) + As + 3(−2) = 0 → As = +3'] },

    // chem-redox-types (+3 existing + 2 sheet = 5 -> total 12)
    { id: 'ce-21', subjectId: 'chem-electro', topicId: 'chem-redox-types', difficulty: 'zero', prompt: 'ปฏิกิริยาใดต่อไปนี้ "ไม่ใช่" ปฏิกิริยารีดอกซ์', options: ['2Mg + O₂ → 2MgO', 'Zn + 2HCl → ZnCl₂ + H₂', 'HCl + NaOH → NaCl + H₂O', 'Cu + 2AgNO₃ → Cu(NO₃)₂ + 2Ag'], correctIndex: 2, hint: 'มองหาปฏิกิริยาสะเทินกรด-เบสที่ไม่มีธาตุอิสระโผล่ข้างใดข้างหนึ่งเลย', explanation: ['HCl + NaOH เป็นปฏิกิริยาสะเทินกรด-เบส ไม่มีธาตุใดเปลี่ยนเลขออกซิเดชัน'] },
    { id: 'ce-22', subjectId: 'chem-electro', topicId: 'chem-redox-types', difficulty: 'standard', prompt: 'ปฏิกิริยาใดต่อไปนี้จัดเป็นปฏิกิริยา Comproportionation', options: ['Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O', '2H₂S + SO₂ → 3S + 2H₂O', '2H₂O₂ → 2H₂O + O₂', 'Ag⁺ + Cl⁻ → AgCl'], correctIndex: 1, hint: 'Comproportionation คือธาตุเดียวกัน 2 ค่า ON ต่างกันฝั่งซ้าย รวมตัวกันกลายเป็น ON ค่ากลางฝั่งขวา', explanation: ['S(−2) และ S(+4) ทำปฏิกิริยากันได้ S(0) ค่าตรงกลาง เรียกว่า Comproportionation!'] },
    { id: 'ce-57', subjectId: 'chem-electro', topicId: 'chem-redox-types', difficulty: 'standard', prompt: '[ชีทหน้า 12] ปฏิกิริยา 2H₂O₂ → 2H₂O + O₂ จัดเป็นปฏิกิริยารีดอกซ์ชนิดใด', options: ['Combination', 'Comproportionation', 'Disproportionation (Auto-redox)', 'Non-redox'], correctIndex: 2, hint: 'สังเกตเลข ON ของ O ใน H₂O₂ (Peroxide) ที่แตกไปเป็นทั้ง H₂O และแก๊ส O₂', explanation: ['O ใน H₂O₂ (−1) เปลี่ยนเป็น −2 ใน H₂O และ 0 ใน O₂ → เป็น Disproportionation (Auto-redox)!'] },
    { id: 'ce-58', subjectId: 'chem-electro', topicId: 'chem-redox-types', difficulty: 'zero', prompt: 'ปฏิกิริยา CH₄ + 2O₂ → CO₂ + 2H₂O จัดเป็นปฏิกิริยารีดอกซ์ประเภทใดและเลข ON ของ C เปลี่ยนอย่างไร', options: ['Combustion, C จาก −4 → +4', 'Decomposition, C จาก +4 → −4', 'Displacement, C ไม่เปลี่ยน', 'Non-redox'], correctIndex: 0, hint: 'สารทำปฏิกิริยากับ O₂ ได้ออกไซด์และน้ำ คือการเผาไหม้ — ลองหา ON ของ C ใน CH₄ เทียบกับ CO₂', explanation: ['เป็นปฏิกิริยาเผาไหม้ (Combustion) โดย C ถูกออกซิไดส์จาก −4 → +4'] },

    // chem-balancing-redox (+6 existing + 2 sheet = 8 -> total 16)
    { id: 'ce-25', subjectId: 'chem-electro', topicId: 'chem-balancing-redox', difficulty: 'standard', prompt: 'เมื่อดุลครึ่งปฏิกิริยา MnO₄⁻ + 2H₂O + ne⁻ → MnO₂ + 4OH⁻ (ในสภาวะเบส/กลาง) ค่า n เท่ากับเท่าใด', options: ['2', '3', '5', '7'], correctIndex: 1, hint: 'เทียบประจุรวมฝั่งซ้ายกับฝั่งขวา (−4) หรือดูการเปลี่ยนเลข ON ของ Mn จาก +7 → +4', explanation: ['Mn เปลี่ยนจาก +7 → +4 (ลดลง 3) และเช็กประจุ: ซ้าย −1−3 = −4, ขวา −4 → n = 3!'] },
    { id: 'ce-26', subjectId: 'chem-electro', topicId: 'chem-balancing-redox', difficulty: 'standard', prompt: 'ในปฏิกิริยาไทเทรตรีดอกซ์กับ Fe²⁺ ในสารละลายกรด เหตุใด KMnO₄ จึงไม่ต้องเติมอินดิเคเตอร์เพิ่ม', options: ['เพราะเกิดตะกอนขาวชัดเจน', 'เพราะ MnO₄⁻ มีสีม่วงและเปลี่ยนเป็น Mn²⁺ ใสไม่มีสี จึงเป็น Self-indicator', 'เพราะค่า pH = 7 พอดี', 'เพราะปล่อยแก๊ส CO₂ ออกมา'], correctIndex: 1, hint: 'สังเกตความต่างของสีระหว่างไอออน MnO₄⁻ (ม่วง) กับ Mn²⁺ (ไม่มีสี) เมื่อถึงจุดสมมูล', explanation: ['หยดแรกที่เกินจุดสมมูลจะทำให้สารละลายเปลี่ยนเป็นสีชมพูอ่อนถาวรทันที'] },
    { id: 'ce-27', subjectId: 'chem-electro', topicId: 'chem-balancing-redox', difficulty: 'hero', prompt: 'เมื่อดุลสมการ 2MnO₄⁻ + 5C₂O₄²⁻ + xH⁺ → 2Mn²⁺ + yCO₂ + zH₂O ค่า x, y, z คือเท่าใดตามลำดับ', options: ['8, 5, 4', '16, 10, 8', '16, 5, 8', '8, 10, 4'], correctIndex: 1, hint: 'ดุล C ก่อนเพื่อได้ y → นับอะตอม O ซ้ายทั้งหมดลบออกด้วย O ใน CO₂ เพื่อได้จำนวนน้ำ z → แล้วคูณ 2 ได้ x', explanation: ['C = 5×2 = 10 → y = 10', 'O ซ้าย = 8+20 = 28, ขวาใน CO₂ = 20 → เหลือ 8O → z = 8H₂O → x = 16H⁺!'] },
    { id: 'ce-28', subjectId: 'chem-electro', topicId: 'chem-balancing-redox', difficulty: 'hero', prompt: 'ในการไทเทรต Iodometry ด้วย Na₂S₂O₃ ควรเติม "น้ำแป้ง (Starch indicator)" ในจังหวะใด', options: ['เติมก่อนเริ่มไทเทรตปริมาณมาก ๆ', 'เติมใกล้จุดยุติเมื่อสี I₂ จางเป็นเหลืองอ่อน', 'เติมหลังจุดยุติเท่านั้น', 'ไม่ใช้กับ I₂ แต่ใช้กับ MnO₄⁻'], correctIndex: 1, hint: 'ถ้า I₂ เข้มข้นมากจะจับกับแป้งแน่นเกินไป ทำให้เปลี่ยนสีช้าและคลาดเคลื่อน จึงต้องรอให้สีจางก่อน', explanation: ['ถ้าเติมตั้งแต่แรก I₂ เข้มข้นจะจับกับแป้งแน่นเกินไป ทำให้เปลี่ยนสีช้าและคลาดเคลื่อน — จึงเติมใกล้จุดยุติ (สีน้ำเงิน → ใส)!'] },
    { id: 'ce-29', subjectId: 'chem-electro', topicId: 'chem-balancing-redox', difficulty: 'hero', prompt: 'ไทเทรต Fe²⁺ ปริมาตร 30.0 mL ด้วย K₂Cr₂O₇ เข้มข้น 0.050 M ในกรด ใช้ไป 10.0 mL พอดี จงหาความเข้มข้น [Fe²⁺]', options: ['0.033 M', '0.050 M', '0.100 M', '0.150 M'], correctIndex: 2, hint: 'แทนสูตร n₁·M₁·V₁ = n₂·M₂·V₂ โดย Cr₂O₇²⁻ รับ n = 6 และ Fe²⁺ จ่าย n = 1', explanation: ['6 × 0.050 × 10.0 = 1 × [Fe²⁺] × 30.0 → 3.0 = 30[Fe²⁺] → [Fe²⁺] = 0.100 M'] },
    { id: 'ce-30', subjectId: 'chem-electro', topicId: 'chem-balancing-redox', difficulty: 'standard', prompt: 'เมื่อดุลสมการ Disproportionation Cl₂ + 2OH⁻ → Cl⁻ + ClO⁻ + H₂O ในเบส Cl₂ 1 โมลถ่ายโอนอิเล็กตรอนกี่โมล', options: ['1 mol e⁻', '2 mol e⁻', '3 mol e⁻', '4 mol e⁻'], correctIndex: 0, hint: 'แยกครึ่งสมการเป็น ½Cl₂ รับ e⁻ และ ½Cl₂ จ่าย e⁻ (ใน 1 mol Cl₂ มีแค่ 2 อะตอมแบ่งคนละครึ่ง!)', explanation: ['ใน 1 mol Cl₂ มี 2 อะตอม: อะตอมหนึ่งลดจาก 0 → −1 (รับ 1e⁻) และอีกอะตอมเพิ่มจาก 0 → +1 (จ่าย 1e⁻)', 'เขียนแยกครึ่งสมการ: ½Cl₂ + e⁻ → Cl⁻ และ ½Cl₂ + 2OH⁻ → ClO⁻ + H₂O + e⁻ รวมกันจึงถ่ายโอน 1 mol e⁻ ต่อ 1 mol Cl₂'], trick: '1 mol Cl₂ แยกเป็นครึ่งรับ (½Cl₂) + ครึ่งจ่าย (½Cl₂) จึงโอนแค่ 1 mol e⁻' },
    { id: 'ce-59', subjectId: 'chem-electro', topicId: 'chem-balancing-redox', difficulty: 'hero', prompt: '[ชีทหน้า 19] ดุลสมการ Sn + xNO₃⁻ + yH⁺ → SnO₂ + xNO₂ + zH₂O อัตราส่วนโมล Sn : NO₃⁻ คือเท่าใด', options: ['1 : 1', '1 : 2', '1 : 4', '2 : 1'], correctIndex: 2, hint: 'Sn เปลี่ยนจาก 0 → +4 (จ่าย 4e⁻) ส่วน N ใน NO₃⁻ → NO₂ เปลี่ยนจาก +5 → +4 (รับ 1e⁻)', explanation: ['Sn จ่าย 4e⁻ และ NO₃⁻ รับ 1e⁻ → ต้องใช้ 4 NO₃⁻ ต่อ 1 Sn (Sn + 4NO₃⁻ + 4H⁺ → SnO₂ + 4NO₂ + 2H₂O)'] },
    { id: 'ce-60', subjectId: 'chem-electro', topicId: 'chem-balancing-redox', difficulty: 'hero', prompt: '[ชีทหน้า 20] ในปฏิกิริยา aZn + bNO₃⁻ + cH⁺ → dZn²⁺ + eN₂O + fH₂O อัตราส่วน Zn : N₂O คือข้อใด', options: ['1 : 1', '2 : 1', '4 : 1', '1 : 4'], correctIndex: 2, hint: 'ระวัง N₂O มี N อยู่ 2 อะตอม! N ลดจาก +5 → +1 (ลด 4 ต่ออะตอม = รับ 8e⁻ ต่อ 1 N₂O) แล้วเทียบกับ Zn ที่จ่าย 2e⁻', explanation: ['Zn: 0→+2 (จ่าย 2e⁻) | N₂O: 2 N จาก +5→+1 (รับรวม 8e⁻) → ไขว้ทอนอย่างต่ำได้ 4 Zn : 1 N₂O!'] },

    // chem-oa-ra-compare (+2 existing + 3 sheet = 5 -> total 13)
    { id: 'ce-37', subjectId: 'chem-electro', topicId: 'chem-oa-ra-compare', difficulty: 'standard', prompt: 'กำหนด E°: F₂ (+2.87 V), Cl₂ (+1.36 V), Ag⁺ (+0.80 V), Zn²⁺ (−0.76 V) สารใดเป็นตัวออกซิไดส์แรงที่สุด', options: ['Zn²⁺', 'Ag⁺', 'Cl₂', 'F₂'], correctIndex: 3, hint: 'ตัวออกซิไดส์แรงที่สุด = ชอบรับอิเล็กตรอนมากที่สุด = มีค่าศักย์รีดักชัน E° สูงที่สุด', explanation: ['ค่า E° สูงที่สุด = ชอบรับ e⁻ มากที่สุด = ตัวออกซิไดส์แรงที่สุด (F₂)'] },
    { id: 'ce-38', subjectId: 'chem-electro', topicId: 'chem-oa-ra-compare', difficulty: 'standard', prompt: 'โลหะคู่ใดเมื่อจุ่มลงในสารละลายกรด HCl เจือจางแล้ว "จะไม่เกิด" ฟองแก๊ส H₂ ทั้งคู่ (E° H⁺/H₂ = 0.00 V)', options: ['Mg (−2.37) และ Zn (−0.76)', 'Fe (−0.44) และ Cu (+0.34)', 'Cu (+0.34) และ Ag (+0.80)', 'Zn (−0.76) และ Al (−1.66)'], correctIndex: 2, hint: 'โลหะที่ไม่ยอมจ่าย e⁻ ให้ H⁺ ต้องมีค่า E° สูงกว่า 0.00 V ทั้งคู่ (นึกถึงกลุ่ม Cu, Hg, Ag, Au)', explanation: ['ต้องมี E° สูงกว่า 0.00 V จึงไม่ยอมจ่าย e⁻ ให้ H⁺ ได้แก่ Cu, Ag, Au'] },
    { id: 'ce-61', subjectId: 'chem-electro', topicId: 'chem-oa-ra-compare', difficulty: 'standard', prompt: '[ชีทหน้า 24] ในแล็บ Fe(NO₃)₃ + KI หากหยด "น้ำแป้ง (Starch)" ลงในหลอดที่ 2 แล้วเปลี่ยนเป็นสีน้ำเงินเข้ม พิสูจน์การเกิดสารใด', options: ['Fe²⁺', 'Fe³⁺', 'I₂', 'KNO₃'], correctIndex: 2, hint: 'น้ำแป้งเป็นรีเอเจนต์เฉพาะที่ใช้ทดสอบโมเลกุลแฮโลเจนใดที่เกิดจาก I⁻ ถูกออกซิไดส์?', explanation: ['น้ำแป้งจับกับโมเลกุล I₂ ให้สารเชิงซ้อนสีน้ำเงินเข้ม พิสูจน์ว่าเกิด I₂ จาก 2I⁻ → I₂ + 2e⁻!'] },
    { id: 'ce-62', subjectId: 'chem-electro', topicId: 'chem-oa-ra-compare', difficulty: 'standard', prompt: '[ชีทหน้า 25] เมื่อเติมน้ำโบรมีน (Br₂) ลงในหลอดที่มี NaCl(aq) และเขย่ากับ CCl₄ ผลที่สังเกตในชั้น CCl₄ คือข้อใด', options: ['สีส้มของ Br₂ คงเดิม (ไม่เกิดปฏิกิริยา)', 'สีชมพู–ม่วง', 'ไม่มีสี', 'ตะกอนสีขาว'], correctIndex: 0, hint: 'เทียบความแรง OA ระหว่าง Br₂ กับ Cl₂ — ตัวที่อ่อนกว่าจะไม่สามารถแย่ง e⁻ จากไอออนของตัวที่แรงกว่าได้', explanation: ['OA: Cl₂ > Br₂ ดังนั้น Br₂ แทนที่ Cl⁻ ไม่ได้ ชั้น CCl₄ จึงยังคงเป็นสีส้มของ Br₂ เดิม!'] },
    { id: 'ce-63', subjectId: 'chem-electro', topicId: 'chem-oa-ra-compare', difficulty: 'hero', prompt: '[ชีทหน้า 21] จุ่มแท่งโลหะเงิน (Ag) ลงในสารละลาย CuSO₄ สีฟ้า ผลที่เกิดขึ้นคือข้อใด', options: ['เกิดเกล็ดทองแดงเกาะ Ag', 'สารละลายเปลี่ยนเป็นสีเขียว', 'ไม่เกิดปฏิกิริยา สีฟ้าคงเดิม', 'เกิดฟองแก๊ส H₂'], correctIndex: 2, hint: 'เทียบ E° ระหว่าง Ag⁺/Ag (+0.80 V) กับ Cu²⁺/Cu (+0.34 V) ว่า Ag ยอมจ่าย e⁻ ให้ Cu²⁺ หรือไม่', explanation: ['Ag มี E° สูงกว่า Cu จึงไม่ยอมจ่าย e⁻ ให้ Cu²⁺ ดังนั้นจึงไม่เกิดปฏิกิริยาใด ๆ!'] },

    // chem-galvanic (+6 existing + 2 sheet = 8 -> total 16)
    { id: 'ce-31', subjectId: 'chem-electro', topicId: 'chem-galvanic', difficulty: 'standard', prompt: 'จากเซลล์ Zn|Zn²⁺||Cu²⁺|Cu ที่ใช้สะพานเกลือ KNO₃ ข้อใดกล่าวถูกต้อง', options: ['มวล Zn เพิ่ม มวล Cu ลด', 'ไอออน K⁺ ไหลเข้าบีกเกอร์ Cu และ NO₃⁻ ไหลเข้าบีกเกอร์ Zn', 'e⁻ ไหลจาก Cu ไป Zn', 'สีฟ้าของ CuSO₄ เข้มขึ้น'], correctIndex: 1, hint: 'จำกฎสะพานเกลือ: ไอออนบวกไหลไปชดเชยที่แคโทด (ขวา) และไอออนลบไหลไปที่แอโนด (ซ้าย)', explanation: ['ไอออนบวก (K⁺) ไหลไปแคโทด (Cu), ไอออนลบ (NO₃⁻) ไหลไปแอโนด (Zn) เพื่อรักษาสมดุลประจุ'] },
    { id: 'ce-32', subjectId: 'chem-electro', topicId: 'chem-galvanic', difficulty: 'standard', prompt: 'หากคูณสมการครึ่งปฏิกิริยา Ag⁺ + e⁻ → Ag (E° = +0.80 V) ด้วยเลข 2 ค่า E° ใหม่จะเป็นเท่าใด', options: ['+0.40 V', '+0.80 V', '+1.60 V', '−0.80 V'], correctIndex: 1, hint: 'ค่า E° เป็น Intensive property — นึกถึงอุณหภูมิหรือความดันว่าคูณปริมาณสารแล้วเปลี่ยนหรือไม่?', explanation: ['ค่า E° เป็น Intensive property ไม่ขึ้นกับจำนวนโมล จึงคงเดิมเท่ากับ +0.80 V!'] },
    { id: 'ce-33', subjectId: 'chem-electro', topicId: 'chem-galvanic', difficulty: 'standard', prompt: 'หน้าที่หลักของ "สะพานเกลือ" ในเซลล์กัลวานิกคือข้อใด', options: ['ส่งผ่านอิเล็กตรอนโดยตรง', 'รักษาสมดุลประจุไฟฟ้าในครึ่งเซลล์ทั้งสองและทำให้วงจรครบ', 'เพิ่มแรงดันไฟฟ้าเป็น 2 เท่า', 'ป้องกันโลหะไม่ให้ละลาย'], correctIndex: 1, hint: 'อิเล็กตรอนวิ่งเฉพาะสายไฟด้านบน ส่วนด้านล่างในสะพานเกลือส่งผ่าน "ไอออน" เพื่อทำหน้าที่อะไร?', explanation: ['อิเล็กตรอนวิ่งเฉพาะสายไฟภายนอก ส่วนสะพานเกลือส่ง "ไอออน" เพื่อรักษาความเป็นกลางทางไฟฟ้า'] },
    { id: 'ce-34', subjectId: 'chem-electro', topicId: 'chem-galvanic', difficulty: 'hero', prompt: 'กำหนด Cu²⁺ + e⁻ → Cu⁺ (E° = +0.15 V) และ Cu⁺ + e⁻ → Cu (E° = +0.52 V) ค่า E° ของ Cu²⁺ + 2e⁻ → Cu เท่ากับเท่าใด', options: ['+0.67 V', '+0.37 V', '+0.335 V', '−0.37 V'], correctIndex: 2, hint: 'ห้ามบวก 0.15 + 0.52 ตรง ๆ! ใช้สูตร Latimer: E°₃ = (n₁E°₁ + n₂E°₂) / n₃ เมื่อ n₁=1, n₂=1, n₃=2', explanation: ['E°₃ = [1(0.15) + 1(0.52)] / 2 = 0.67 / 2 = +0.335 V (≈ +0.34 V)'] },
    { id: 'ce-35', subjectId: 'chem-electro', topicId: 'chem-galvanic', difficulty: 'standard', prompt: 'เหตุใดแผนภาพเซลล์ Pt | Fe²⁺(1M), Fe³⁺(1M) || Cl₂(1 atm) | Cl⁻(1M) | Pt จึงใช้ Pt ทั้งสองฝั่ง', options: ['Pt ทำปฏิกิริยากับ Fe²⁺ และ Cl₂', 'ทั้งสองครึ่งเซลล์ไม่มีขั้วโลหะแข็งนำไฟฟ้า จึงต้องใช้ขั้วเฉื่อย Pt', 'Pt เพิ่มความเข้มข้นไอออน', 'ใช้แทนสะพานเกลือ'], correctIndex: 1, hint: 'สังเกตสถานะของสารในทั้งสองบีกเกอร์ (ไอออนล้วน กับ แก๊ส/ไอออน) ว่ามีแท่งโลหะแข็งไว้หนีบสายไฟหรือไม่', explanation: ['ครึ่งเซลล์แก๊สหรือสารละลายล้วนต้องใช้ขั้วเฉื่อย (Pt หรือกราไฟต์) เป็นตัวนำอิเล็กตรอน'] },
    { id: 'ce-36', subjectId: 'chem-electro', topicId: 'chem-galvanic', difficulty: 'hero', prompt: 'กำหนด E°(Ag⁺/Ag) = +0.80 V และ E°(Cu²⁺/Cu) = +0.34 V เมื่อดุลสมการ 2Ag⁺ + Cu → 2Ag + Cu²⁺ ค่า E°cell และขั้วแอโนดคือข้อใด', options: ['+1.26 V, แอโนด Cu', '+0.46 V, แอโนด Cu', '+0.46 V, แอโนด Ag', '+1.14 V, แอโนด Ag'], correctIndex: 1, hint: 'ห้ามนำเลข 2 ไปคูณค่า E° ของ Ag⁺/Ag! ใช้ E°cathode − E°anode โดยตัวที่ E° ต่ำกว่าคือแอโนด', explanation: ['ห้ามคูณ 2 ค่า E°! E°cell = 0.80 − 0.34 = +0.46 V และ Cu มี E° ต่ำกว่าจึงเป็นแอโนด'] },
    { id: 'ce-64', subjectId: 'chem-electro', topicId: 'chem-galvanic', difficulty: 'standard', prompt: '[ชีทหน้า 29] ขณะเซลล์กัลวานิกจ่ายกระแสไฟฟ้าไปเรื่อย ๆ เป็นเวลานาน ค่ากระแสไฟฟ้าและศักย์ไฟฟ้าจริงของเซลล์จะเปลี่ยนอย่างไร', options: ['เพิ่มขึ้นเรื่อย ๆ ไม่มีที่สิ้นสุด', 'คงที่ตลอดไปจนกว่าแท่งโลหะจะหมด', 'ค่อย ๆ ลดลงจนเป็นศูนย์เมื่อถึงจุดสมดุล', 'กลับขั้วเองอัตโนมัติ'], correctIndex: 2, hint: 'เมื่อเวลาผ่านไป [สารตั้งต้น] ลดลงและ [ผลิตภัณฑ์] เพิ่มขึ้น แรงผลักดันของปฏิกิริยาจะลดลงอย่างไร?', explanation: ['เมื่อใช้ไปนาน ๆ ความเข้มข้นสารตั้งต้นลดลง ทำให้แรงดันไฟฟ้าค่อย ๆ ลดลงจนเป็น 0 V เมื่อเข้าสู่สมดุลเคมี!'] },
    { id: 'ce-65', subjectId: 'chem-electro', topicId: 'chem-galvanic', difficulty: 'standard', prompt: '[สสวท. ชีทหน้า 39] จากแผนภาพเซลล์ Fe(s) | Fe²⁺(aq) || Cl⁻(aq) | Cl₂(g) | Pt(s) ปฏิกิริยาใดเกิดขึ้นที่ขั้วแคโทด (+)', options: ['Fe → Fe²⁺ + 2e⁻', 'Cl₂ + 2e⁻ → 2Cl⁻', '2Cl⁻ → Cl₂ + 2e⁻', 'Fe²⁺ + 2e⁻ → Fe'], correctIndex: 1, hint: 'ขั้วแคโทดอยู่ฝั่ง "ขวา" ของเครื่องหมาย || และต้องเป็นสมการรีดักชัน (รับ e⁻ ทางฝั่งซ้าย)', explanation: ['ฝั่งขวาคือครึ่งรีดักชัน: Cl₂(g) + 2e⁻ → 2Cl⁻(aq) โดยใช้ Pt เป็นขั้วเฉื่อยนำอิเล็กตรอน'] },

    // chem-spontaneity-nernst (+4 existing = 4 -> total 10)
    { id: 'ce-39', subjectId: 'chem-electro', topicId: 'chem-spontaneity-nernst', difficulty: 'hero', prompt: 'จากเซลล์ Zn | Zn²⁺(1.0 M) || Cu²⁺(0.01 M) | Cu ที่ 25°C (E°cell = +1.10 V, 0.0592 ≈ 0.06) ค่า E_cell คือเท่าใด', options: ['+1.04 V', '+1.10 V', '+1.16 V', '+0.98 V'], correctIndex: 0, hint: 'หา Q = [Zn²⁺]/[Cu²⁺] = 1.0/0.01 แล้วคำนวณ log Q ก่อนแทนลงใน E = E° − (0.06/2) log Q', explanation: ['Q = [Zn²⁺]/[Cu²⁺] = 1.0/0.01 = 100 → log Q = 2', 'E = 1.10 − (0.06/2)(2) = +1.04 V'] },
    { id: 'ce-40', subjectId: 'chem-electro', topicId: 'chem-spontaneity-nernst', difficulty: 'hero', prompt: 'คำนวณค่า ΔG° ของปฏิกิริยา Zn + Cu²⁺ → Zn²⁺ + Cu (E° = +1.10 V, F = 96,500 C/mol)', options: ['−106.2 kJ/mol', '−212.3 kJ/mol', '+212.3 kJ/mol', '−53.1 kJ/mol'], correctIndex: 1, hint: 'ใช้ ΔG° = −nFE°cell โดย n = 2 และอย่าลืมหารด้วย 1,000 เพื่อแปลง J เป็น kJ (ระวังเครื่องหมายลบ!)', explanation: ['n = 2 → ΔG° = −nFE° = −2 × 96,500 × 1.10 = −212,300 J = −212.3 kJ/mol'] },
    { id: 'ce-41', subjectId: 'chem-electro', topicId: 'chem-spontaneity-nernst', difficulty: 'standard', prompt: 'เมื่อแบตเตอรี่ทำงานจน "หมดไฟ (ถึงจุดสมดุลเคมี)" ข้อใดกล่าวถูกต้อง', options: ['E_cell = 0 V, ΔG = 0, และ Q = K', 'E°cell = 0 V เสมอ', 'Q = 0 และ K = 1', 'ความเข้มข้นทุกสารเท่ากับ 1 M'], correctIndex: 0, hint: 'แยกให้ออกระหว่างค่าที่สภาวะจริง (E_cell, ΔG, Q) กับค่าคงที่มาตรฐาน (E°cell, ΔG°)', explanation: ['ที่สมดุลแรงขับเคลื่อนหมด (ΔG = 0, E_cell = 0 V) แต่ค่า E°cell คงเดิมเสมอ!'] },
    { id: 'ce-42', subjectId: 'chem-electro', topicId: 'chem-spontaneity-nernst', difficulty: 'hero', prompt: 'ปฏิกิริยารีดอกซ์ที่มี n = 2 มีค่า E°cell = +0.296 V ที่ 25°C ค่าคงที่สมดุล K เท่ากับข้อใด', options: ['10²', '10⁵', '10¹⁰', '10²⁰'], correctIndex: 2, hint: 'หา log K = (n · E°) / 0.0592 จะได้เลขจำนวนเต็มลงตัวพอดี แล้วค่อยยกกำลัง 10', explanation: ['log K = nE° / 0.0592 = 2(0.296)/0.0592 = 10 → K = 10¹⁰'] },

    // chem-electrolysis-apps (+3 existing + 2 sheet = 5 -> total 11)
    { id: 'ce-44', subjectId: 'chem-electro', topicId: 'chem-electrolysis-apps', difficulty: 'standard', prompt: 'เมื่อแยก "สารละลาย NaCl เข้มข้น" ด้วยขั้วเฉื่อย (Pt) ผลิตภัณฑ์ที่เกิดขึ้นที่แคโทด (−) และแอโนด (+) คืออะไร', options: ['Na และ Cl₂', 'H₂ (+OH⁻) และ Cl₂', 'H₂ และ O₂', 'Na และ O₂'], correctIndex: 1, hint: 'แคโทด Na⁺ แพ้น้ำ ส่วนแอโนด Cl⁻ เข้มข้นชนะน้ำเพราะปรากฏการณ์ Overvoltage!', explanation: ['Na⁺ แพ้น้ำที่แคโทด → ได้ H₂ + OH⁻ (เบส/NaOH) | Cl⁻ เข้มข้นชนะน้ำที่แอโนด → ได้ Cl₂'] },
    { id: 'ce-45', subjectId: 'chem-electro', topicId: 'chem-electrolysis-apps', difficulty: 'standard', prompt: 'แยกสารละลาย CuSO₄ ด้วย "ขั้วทองแดง (Cu) ทั้งสองฝั่ง" ข้อใดกล่าวถูกต้อง', options: ['ความเข้มข้น Cu²⁺ ในสารละลายคงที่', 'เกิดแก๊ส O₂ ที่แอโนด', 'เกิดแก๊ส H₂ ที่แคโทด', 'สารละลายเป็นกรดมากขึ้นเรื่อย ๆ'], correctIndex: 0, hint: 'ขั้ว Cu เป็น "ขั้วแอคทีฟ" — ที่แอโนดแท่ง Cu ละลายเป็น Cu²⁺ เติมแทน Cu²⁺ ที่ไปเกาะแคโทดพอดี!', explanation: ['ขั้ว Cu เป็นขั้วแอคทีฟ: แอโนดละลาย Cu → Cu²⁺ + 2e⁻ เท่ากับที่แคโทด Cu²⁺ + 2e⁻ → Cu ทำให้ [Cu²⁺] คงที่!'] },
    { id: 'ce-47', subjectId: 'chem-electro', topicId: 'chem-electrolysis-apps', difficulty: 'standard', prompt: 'ในการแยกน้ำบริสุทธิ์ (เติมกรดเล็กน้อย) ด้วยไฟฟ้า อัตราส่วนปริมาตรแก๊ส H₂ (แคโทด) : O₂ (แอโนด) เป็นเท่าใด', options: ['1 : 1', '1 : 2', '2 : 1', '4 : 1'], correctIndex: 2, hint: 'ดูเลขสัมประสิทธิ์หน้าแก๊สในสมการรวม 2H₂O(l) → 2H₂(g) + O₂(g)', explanation: ['จาก 2H₂O → 2H₂ + O₂ ได้แก๊ส H₂ ที่ขั้วลบเป็น 2 เท่าของแก๊ส O₂ ที่ขั้วบวก'] },
    { id: 'ce-66', subjectId: 'chem-electro', topicId: 'chem-electrolysis-apps', difficulty: 'standard', prompt: '[ชีทหน้า 43] หลังแยกสารละลาย NaCl เข้มข้นด้วยขั้วเฉื่อยไปสักระยะ ค่า pH ของสารละลายรอบขั้วแคโทด (−) จะเปลี่ยนอย่างไร', options: ['ลดลง (เป็นกรดขึ้น)', 'เพิ่มขึ้น (เป็นเบสขึ้น)', 'คงที่ที่ pH 7', 'สลับไปมาระหว่างกรดกับเบส'], correctIndex: 1, hint: 'เขียนครึ่งสมการที่แคโทด: 2H₂O + 2e⁻ → H₂ + 2OH⁻ แล้วสังเกตไอออนที่เกิดขึ้น!', explanation: ['การเกิดแก๊ส H₂ ที่แคโทดปล่อย OH⁻ ออกมา ทำให้สารละลายกลายเป็นเบส (NaOH) ค่า pH จึงสูงขึ้น!'] },
    { id: 'ce-67', subjectId: 'chem-electro', topicId: 'chem-electrolysis-apps', difficulty: 'hero', prompt: '[สสวท. ชีทหน้า 46] แยกสารละลาย CoI₂ เข้มข้น 1 M ด้วยขั้วเฉื่อย จะได้สารใดที่ขั้วแอโนด (+) (I₂/I⁻ = +0.54 V, น้ำ = +1.23 V)', options: ['O₂', 'I₂', 'H₂', 'Co'], correctIndex: 1, hint: 'ที่แอโนด (ออกซิเดชัน) ตัวที่ค่า E° ต่ำกว่าจะจ่าย e⁻ ได้ง่ายกว่าและชนะ!', explanation: ['I⁻ (+0.54 V) มี E° ต่ำกว่าน้ำ (+1.23 V) จึงจ่าย e⁻ ได้ง่ายกว่า → เกิด I₂ ที่แอโนด!'] },

    // chem-plating-faraday (+3 existing + 1 sheet = 4 -> total 11)
    { id: 'ce-43', subjectId: 'chem-electro', topicId: 'chem-plating-faraday', difficulty: 'zero', prompt: 'หากต้องการชุบช้อนเหล็กด้วยโลหะเงิน (Ag) ต้องต่อช้อนเหล็กและแผ่นเงินที่ขั้วใดตามลำดับ', options: ['ช้อนแอโนด (+), แผ่นเงินแคโทด (−)', 'ช้อนแคโทด (−), แผ่นเงินแอโนด (+)', 'ต่อขั้วบวกทั้งคู่', 'ต่อขั้วลบทั้งคู่'], correctIndex: 1, hint: 'ของที่จะถูกชุบวางที่ขั้วลบเพื่อดึง Ag⁺ มาเกาะ ส่วนแผ่นเงินวางที่ขั้วบวกเพื่อละลายเติมไอออนลงน้ำ', explanation: ['ของที่ต้องการชุบไว้แคโทด (−), โลหะที่ใช้ชุบไว้แอโนด (+), ใช้สารละลาย AgNO₃'] },
    { id: 'ce-46', subjectId: 'chem-electro', topicId: 'chem-plating-faraday', difficulty: 'hero', prompt: 'ผ่านกระแสไฟฟ้า 10.0 A นาน 1,930 วินาที ลงใน CuSO₄ (Cu=63.5) หากได้ Cu จริง 5.08 g ประสิทธิภาพกระแสเป็นกี่เปอร์เซ็นต์', options: ['64%', '75%', '80%', '90%'], correctIndex: 2, hint: 'หามวล Cu ทางทฤษฎีจาก (I·t·M)/(2·96,500) ก่อน แล้วนำมวลจริง (5.08) หารด้วยมวลทฤษฎีคูณ 100%', explanation: ['mol e⁻ = (10 × 1,930)/96,500 = 0.20 → Cu ทฤษฎี = 0.10 × 63.5 = 6.35 g', 'Efficiency = (5.08/6.35) × 100% = 80%'] },
    { id: 'ce-48', subjectId: 'chem-electro', topicId: 'chem-plating-faraday', difficulty: 'hero', prompt: 'ต่อเซลล์อิเล็กโทรลิซิสอนุกรมกัน 2 เซลล์: เซลล์ A (Al³⁺, M=27) และเซลล์ B (Cu²⁺, M=63.5) ถ้าได้ Cu เกาะ 3 mol จะได้ Al กี่โมล', options: ['1 mol', '2 mol', '3 mol', '4.5 mol'], correctIndex: 1, hint: 'กฎฟาราเดย์ข้อ 2 ต่ออนุกรม: n₁·z₁ = n₂·z₂ โดย Al³⁺ มี z = 3 และ Cu²⁺ มี z = 2', explanation: ['อนุกรม → n₁z₁ = n₂z₂ → n(Al) × 3 = 3 × 2 → n(Al) = 2 mol'] },
    { id: 'ce-68', subjectId: 'chem-electro', topicId: 'chem-plating-faraday', difficulty: 'standard', prompt: '[สสวท. ชีทหน้า 47] ในการทำสังกะสี (Zn) ให้บริสุทธิ์ด้วยไฟฟ้า ต้องต่อแท่ง Zn ไม่บริสุทธิ์และแผ่น Zn บริสุทธิ์ที่ขั้วใด', options: ['ไม่บริสุทธิ์ = แอโนด (+), บริสุทธิ์ = แคโทด (−)', 'ไม่บริสุทธิ์ = แคโทด (−), บริสุทธิ์ = แอโนด (+)', 'ต่อขั้วบวกทั้งคู่', 'ต่อเข้าไฟกระแสสลับ (AC)'], correctIndex: 0, hint: 'ใช้หลักเดียวกับการทำทองแดงบริสุทธิ์: แท่งไม่บริสุทธิ์ต้องละลาย (ออกซิเดชัน) ส่วนแผ่นบริสุทธิ์รอรับโลหะมาเกาะ (รีดักชัน)', explanation: ['แท่ง Zn ไม่บริสุทธิ์ = แอโนด (+) ยอมละลายเป็น Zn²⁺ · แผ่น Zn บริสุทธิ์ = แคโทด (−) รับ Zn²⁺ มาเกาะบริสุทธิ์!'] },

    // chem-batteries-corrosion (+6 existing = 6 -> total 12)
    { id: 'ce-49', subjectId: 'chem-electro', topicId: 'chem-batteries-corrosion', difficulty: 'zero', prompt: 'ข้อใดเป็นแบตเตอรี่แบบ "ปฐมภูมิ (Primary cell)" ที่ชาร์จไฟซ้ำไม่ได้', options: ['แบตเตอรี่ Li-ion', 'แบตเตอรี่ Ni–MH', 'ถ่านไฟฉาย Zn–C และถ่านอัลคาไลน์', 'แบตเตอรี่ตะกั่ว-กรด'], correctIndex: 2, hint: 'เลือกถ่านก้อนที่ใช้แล้วหมดทิ้งเลย ไม่สามารถนำไปเสียบชาร์จซ้ำได้', explanation: ['ถ่านไฟฉาย Zn–C, อัลคาไลน์, ปรอท และเงินเป็นเซลล์ปฐมภูมิ'] },
    { id: 'ce-50', subjectId: 'chem-electro', topicId: 'chem-batteries-corrosion', difficulty: 'standard', prompt: 'แบตเตอรี่ลิเทียมไอออน (Li-ion) มีข้อเด่นและแรงดันไฟฟ้าต่อเซลล์ประมาณเท่าใด', options: ['แรงดัน ~1.2 V มี Memory effect', 'แรงดัน ~3.6–3.7 V เบาและความหนาแน่นพลังงานสูง', 'แรงดัน ~1.5 V ชาร์จไม่ได้', 'ใช้กรด H₂SO₄ เข้มข้นเป็นอิเล็กโทรไลต์'], correctIndex: 1, hint: 'นึกถึงแบตเตอรี่สมาร์ทโฟนและรถยนต์ไฟฟ้าที่มีแรงดันต่อเซลล์สูงที่สุดในกลุ่มแบตชาร์จได้', explanation: ['Li-ion ใช้อิเล็กโทรไลต์อินทรีย์ไร้น้ำ ขั้ว LiC₆/LiCoO₂ ให้แรงดันสูงถึง ~3.6–3.7 V'] },
    { id: 'ce-51', subjectId: 'chem-electro', topicId: 'chem-batteries-corrosion', difficulty: 'standard', prompt: 'ในการป้องกันสนิมเหล็ก วิธีใดที่เรียก "Galvanizing" และเหตุใดจึงได้ผลแม้ผิวเป็นรอยขีดข่วน', options: ['เคลือบด้วย Sn (ดีบุก) เพราะ E° สูงกว่า Fe', 'เคลือบด้วย Zn (สังกะสี) เพราะ E° ต่ำกว่า Fe จึงยอมผุแทน', 'เคลือบด้วย Cu (ทองแดง) เพื่อนำไฟฟ้า', 'ทาด้วยน้ำเกลือเข้มข้น'], correctIndex: 1, hint: 'แยกให้ออกระหว่างเคลือบดีบุก (Sn) กับชุบสังกะสี (Zn) — ตัวไหนมี E° ต่ำกว่า Fe (−0.44 V)?', explanation: ['Galvanizing คือการชุบสังกะสี (Zn, −0.76 V < Fe, −0.44 V) เมื่อถลอก Zn จะเสียสละเป็นแอโนดแทนเหล็ก'] },
    { id: 'ce-52', subjectId: 'chem-electro', topicId: 'chem-batteries-corrosion', difficulty: 'standard', prompt: 'เหล็กกล้าไร้สนิม (Stainless Steel) ทนต่อการเกิดสนิมได้เพราะผสมธาตุใดเป็นหลักเพื่อสร้างชั้นฟิล์มออกไซด์บาง ๆ', options: ['Na และ K', 'Cr และ Ni', 'Sn และ Pb', 'Hg และ Cd'], correctIndex: 1, hint: 'นึกถึงธาตุที่สร้างชั้นฟิล์มบาง Cr₂O₃ แน่นหนาและซ่อมแซมตัวเองได้บนผิวเหล็ก', explanation: ['โครเมียม (Cr) สร้างฟิล์มบาง Cr₂O₃ ที่แน่นหนาและซ่อมแซมตัวเองได้ ป้องกันไม่ให้ O₂/H₂O ถึงเนื้อเหล็ก'] },
    { id: 'ce-53', subjectId: 'chem-electro', topicId: 'chem-batteries-corrosion', difficulty: 'hero', prompt: 'ปัจจัยใดต่อไปนี้ "เร่ง" ให้เหล็กเกิดสนิมเร็วขึ้นมากที่สุด', options: ['เก็บในอากาศแห้งไร้น้ำ', 'แช่ในน้ำมันเครื่อง', 'แช่ในน้ำทะเลที่มีเกลือและอากาศถ่ายเท', 'ต่อสายดินกับแท่งแมกนีเซียม (Mg)'], correctIndex: 2, hint: 'สนิมต้องการครบ 3 อย่าง: น้ำ + O₂ + ไอออนอิเล็กโทรไลต์ช่วยนำไฟฟ้า!', explanation: ['น้ำทะเลมีทั้งน้ำ + O₂ + ไอออนเกลือ (NaCl) ที่ช่วยนำกระแสไฟฟ้าทำให้เซลล์สนิมทำงานเร็วขึ้นหลายเท่า!'] },
    { id: 'ce-54', subjectId: 'chem-electro', topicId: 'chem-batteries-corrosion', difficulty: 'hero', prompt: 'ระหว่าง "ชาร์จไฟ" แบตเตอรี่ตะกั่ว-กรด ปฏิกิริยาที่เกิดขึ้นทำให้ความเข้มข้นของ H₂SO₄ และมวลของ PbSO₄ เปลี่ยนอย่างไร', options: ['[H₂SO₄] ลดลง, PbSO₄ เพิ่มขึ้น', '[H₂SO₄] เพิ่มขึ้น, PbSO₄ ลดลง', 'ทั้งคู่คงที่', 'ทั้งคู่ลดลง'], correctIndex: 1, hint: 'ตอนชาร์จคือปฏิกิริยาย้อนกลับ: เปลี่ยน PbSO₄ + H₂O กลับไปเป็น Pb + PbO₂ + H₂SO₄!', explanation: ['ชาร์จไฟ = ปฏิกิริยาย้อนกลับ: 2PbSO₄ + 2H₂O → Pb + PbO₂ + 2H₂SO₄ กรดเข้มข้นขึ้นและ PbSO₄ ถูกเปลี่ยนกลับ!'] },
  ],
};
