import React from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface DiagramMeta {
  id: string;
  title: string;
  caption: string;
}

const TOPIC_DIAGRAM_MAP: Record<string, DiagramMeta[]> = {
  'math-mean': [
    {
      id: 'math-skewness',
      title: 'แผนภาพเปรียบเทียบการแจกแจงข้อมูล (เบ้ซ้าย · สมมาตร · เบ้ขวา)',
      caption: 'จำง่าย ๆ: ค่าเฉลี่ยเลขคณิต (x̄) จะถูกข้อมูลสุดโต่งทางฝั่งหางยาวดึงตามไปหาเสมอ ส่วนฐานนิยม (Mode) อยู่ที่ยอดสูงสุด',
    },
  ],
  'math-mean-grouped': [
    {
      id: 'math-skewness',
      title: 'แผนภาพความเบ้กับการเลือกใช้ค่ากลาง (x̄ · Med · Mode)',
      caption: 'เมื่อตารางมีปลายเปิดหรือค่าสุดโต่งสูงผิดปกติ ค่าเฉลี่ย (x̄) จะถูกดึงไปฝั่งหางยาว ส่วนมัธยฐานยังคงอยู่ตรงกลางอย่างมั่นคง',
    },
  ],
  'math-position': [
    {
      id: 'math-boxplot',
      title: 'แผนภาพกล่อง (Box Plot) แสดงตำแหน่ง Min, Q₁, Q₂, Q₃, Max และ IQR',
      caption: 'กล่องกลางบรรจุข้อมูล 50% (Q₁ ถึง Q₃) ค่า Q₂ เท่ากับมัธยฐาน (Med = D₅ = P₅₀) และส่วนเบี่ยงเบนควอร์ไทล์ Q.D. = (Q₃ − Q₁)/2',
    },
  ],
  'math-position-grouped': [
    {
      id: 'math-boxplot',
      title: 'เชื่อมโยง Box Plot กับสูตรเทียบสัดส่วนในตารางแจกแจงความถี่',
      caption: 'ตำแหน่ง Q₁, Q₂, Q₃ ในตารางคือจุดแบ่ง 25%, 50%, 75% จากความถี่สะสมทั้งหมด (N) — สูตร L + [(Pos − Fก่อน)/f]·I คือการเทียบสามเหลี่ยมคล้ายภายในชั้น',
    },
  ],
  'math-variance-sd': [
    {
      id: 'math-normal-curve',
      title: 'โค้งกระจายกับระยะห่าง ±1SD, ±2SD, ±3SD จากค่าเฉลี่ย',
      caption: 'ยิ่งส่วนเบี่ยงเบนมาตรฐาน (σ หรือ s) มีค่าน้อย ข้อมูลยิ่งเกาะกลุ่มแน่นรอบค่าเฉลี่ยและกราฟยิ่งสูงแหลม',
    },
  ],
  'math-zscore': [
    {
      id: 'math-normal-curve',
      title: 'โค้งปกติมาตรฐาน (Normal Distribution) และกฎ 68% – 95% – 99.7%',
      caption: 'ที่แกนกลาง Z = 0 (x = x̄) พื้นที่รวมใต้โค้ง = 1.00 (ข้างละ 0.50) และคะแนนที่แปลงเชิงเส้น y = ax + b (a > 0) จะมีค่า Z เท่าเดิม',
    },
  ],
  'phy-electron-millikan': [
    {
      id: 'phy-thomson-millikan',
      title: 'แผนภาพการทดลองของทอมสัน (หลอดรังสีแคโทด) และมิลลิแกน (หยดน้ำมัน)',
      caption: 'ทอมสัน: เมื่อลำ e⁻ วิ่งตรง F_E = F_B → v = E/B | มิลลิแกน: หยดน้ำมันลอยนิ่ง qE = mg โดย q = Ne และ E = V/d',
    },
  ],
  'phy-rutherford-blackbody': [
    {
      id: 'phy-rutherford-blackbody',
      title: 'การกระเจิงอนุภาคแอลฟาของรัทเทอร์ฟอร์ด & กราฟวัตถุดำตามกฎของวีน',
      caption: 'แอลฟาส่วนใหญ่ทะลุตรง (อะตอมส่วนใหญ่เป็นที่ว่าง) บางส่วนสะท้อนกลับ (นิวเคลียสเล็ก/บวก/หนาแน่น) • ยิ่งอุณหภูมิ T สูง ยอด λ_max ยิ่งเลื่อนซ้าย (สั้นลง)',
    },
  ],
  'phy-bohr-series': [
    {
      id: 'phy-bohr-series',
      title: 'ระดับพลังงานอะตอมไฮโดรเจนของโบว์ & อนุกรมสเปกตรัม Lyman / Balmer / Paschen',
      caption: 'ตกลงชั้น n=1 ได้ Lyman (UV) · ตกลง n=2 ได้ Balmer (แสงที่ตามองเห็น 410–656 nm) · ตกลง n=3 ได้ Paschen (IR)',
    },
  ],
  'phy-fh-xray-photo': [
    {
      id: 'phy-photoelectric-xray',
      title: 'กราฟปรากฏการณ์โฟโตอิเล็กทริก (E_kmax กับ f) & กราฟสเปกตรัมรังสีเอกซ์',
      caption: 'กราฟโฟโตอิเล็กทริกเป็นเส้นตรงความชัน h (เท่ากันทุกโลหะ) ตัดแกน X ที่ f₀ และแกน Y ที่ −W • รังสีเอกซ์มีความยาวคลื่นสั้นสุด λ_min = 1240/V (nm)',
    },
  ],
  'phy-duality-quantum': [
    {
      id: 'phy-compton',
      title: 'การกระเจิงคอมป์ตัน (โฟตอนชนอิเล็กตรอน) & คลื่นนิ่งเดอบรอยล์ในวงโคจรโบว์',
      caption: 'หลังชนคอมป์ตัน โฟตอนเสียพลังงาน → λ′ ยาวกว่า λ เดิม • วงโคจรเสถียรของโบว์มีความยาวเส้นรอบวงเท่ากับจำนวนเต็มเท่าของคลื่นนิ่ง (2πr = nλ)',
    },
  ],
  'chem-redox-types': [
    {
      id: 'chem-galvanic',
      title: 'ทิศทางการถ่ายโอนอิเล็กตรอนในปฏิกิริยารีดอกซ์ (OIL RIG)',
      caption: 'ตัวรีดิวซ์ (RA) เป็นฝ่ายถูกออกซิไดส์และจ่ายอิเล็กตรอนให้ตัวออกซิไดส์ (OA) ซึ่งรับอิเล็กตรอนและเกิดปฏิกิริยารีดักชัน',
    },
  ],
  'chem-oa-ra-compare': [
    {
      id: 'chem-galvanic',
      title: 'ใช้ทิศทางการไหลของอิเล็กตรอนเทียบความแรงตัวออกซิไดส์ (OA) กับตัวรีดิวซ์ (RA)',
      caption: 'โลหะฝั่ง Anode จ่าย e⁻ เก่งกว่า = RA แรงกว่า (E° ต่ำ) · ไอออนฝั่ง Cathode แย่งรับ e⁻ เก่งกว่า = OA แรงกว่า (E° สูง)',
    },
  ],
  'chem-galvanic': [
    {
      id: 'chem-galvanic',
      title: 'แผนภาพเซลล์กัลวานิก Daniell: Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)',
      caption: 'อิเล็กตรอนไหลผ่านลวดจาก Anode (−, E° ต่ำ, ออกซิเดชัน) ไปยัง Cathode (+, E° สูง, รีดักชัน) ส่วนสะพานเกลือรักษาสมดุลประจุ',
    },
  ],
  'chem-spontaneity-nernst': [
    {
      id: 'chem-nernst-conc',
      title: 'เซลล์ความเข้มข้น (Concentration Cell) & กราฟสมการ Nernst (E_cell กับ log Q)',
      caption: 'ขั้วชนิดเดียวกันทำงานได้เพราะต่างความเข้มข้น: ฝั่งเจือจาง (0.01 M) = Anode (−) · ฝั่งเข้มข้น (1.0 M) = Cathode (+) · เมื่อ Q = K จะได้ E_cell = 0 V (แบตหมด!)',
    },
  ],
  'chem-electrolysis-apps': [
    {
      id: 'chem-electrolytic',
      title: 'เปรียบเทียบขั้วและการไหลของอิเล็กตรอน: กัลวานิก vs อิเล็กโทรลิติก',
      caption: 'จำให้แม่น: ทั้ง 2 เซลล์ “Anode เกิดออกซิเดชัน (จ่าย e⁻) เสมอ” แต่เครื่องหมายขั้วสลับกัน! (อิเล็กโทรลิติก: Anode = +, Cathode = −)',
    },
  ],
  'chem-plating-faraday': [
    {
      id: 'chem-electrolytic',
      title: 'หลักการจัดวางขั้วในการชุบโลหะ & การทำทองแดงให้บริสุทธิ์',
      caption: 'ชิ้นงานที่ต้องการชุบต่อขั้ว Cathode (−) · โลหะที่ใช้ชุบต่อขั้ว Anode (+) · คุมน้ำหนักเคลือบด้วยกฎฟาราเดย์ m = (I · t · M) / (n · 96500)',
    },
  ],
  'chem-batteries-corrosion': [
    {
      id: 'chem-rusting-cathodic',
      title: 'กลไกการเกิดสนิมเหล็กบนหยดน้ำ & การป้องกันแบบ Sacrificial Anode vs Tinplate',
      caption: 'กลางหยดน้ำ (O₂ น้อย) เป็น Anode (Fe → Fe²⁺) · ขอบหยดน้ำ (O₂ มาก) เป็น Cathode (O₂ → OH⁻ ขึ้นสีชมพูกับฟีนอล์ฟทาลีน!) · Zn (E° ต่ำกว่า Fe) ป้องกันได้แม้ผิวถลอก',
    },
  ],
  'bio-taxonomy': [
    {
      id: 'bio-cladogram',
      title: 'แผนภาพ Cladogram เปรียบเทียบ Monophyletic · Paraphyletic · Polyphyletic',
      caption: 'กลุ่มที่ถูกต้องตามหลักอนุกรมวิธานสมัยใหม่ (Clade แท้) ต้องเป็น Monophyletic เท่านั้น — รวมบรรพบุรุษร่วมและลูกหลานทั้งหมด',
    },
  ],
  'bio-plant': [
    {
      id: 'bio-plant-alt',
      title: 'วัฏจักรชีวิตแบบสลับของพืช (Alternation of Generations)',
      caption: 'พืชสร้างสปอร์ (n) ด้วย Meiosis และสร้างเซลล์สืบพันธุ์ (n) ด้วย Mitosis! มอสส์มีระยะ Gametophyte เด่น ส่วนเฟิร์น/พืชมีดอกมี Sporophyte เด่น',
    },
  ],
  'bio-animal': [
    {
      id: 'bio-animal-bodyplan',
      title: 'เปรียบเทียบโครงสร้างช่องลำตัวสัตว์ 3 แบบ (หน้าตัดขวาง)',
      caption: 'Acoelomate (ไม่มีช่อง เช่น หนอนตัวแบน) · Pseudocoelomate (ช่องเทียม เช่น หนอนตัวกลม) · Coelomate (ช่องแท้บุด้วย Mesoderm ครบ)',
    },
  ],
  'cs-data-science': [
    {
      id: 'cs-data-cycle',
      title: 'ผังกระบวนการวิทยาการข้อมูล 5 ขั้น (Data Science Process) & พีระมิด DIKW',
      caption: 'ขั้น “สำรวจและทำความสะอาดข้อมูล” ใช้เวลาทำงานจริงมากที่สุด และจำไว้เสมอว่า Correlation ≠ Causation',
    },
  ],
  'es-academic-structure': [
    {
      id: 'eng-essay-structure',
      title: 'แผนผัง Five-Paragraph Essay · Hamburger Model · Rule of Three',
      caption: 'Top Bun: Intro (Hook → Background → Thesis + 3 Points) · Fillings: Body 1–3 (TS + E&E + CS) · Bottom Bun: Conclusion (Restate → Summary → Final Thought)',
    },
  ],
  'es-sentence-errors': [
    {
      id: 'eng-sentence-errors',
      title: 'แผนภาพจับผิด 3 ข้อผิดพลาดประโยค: Run-on · Fragment · Dangling Modifier',
      caption: 'กฎเหล็กข้อสอบพาร์ต (4): ระบุชนิดข้อผิดพลาดให้แม่น และเลือกตัวเลือกที่แก้ไวยากรณ์โดย “ไม่เพิ่มเนื้อหาใหม่”',
    },
  ],
  'cc-conditionals': [
    {
      id: 'eng-conditionals-timeline',
      title: 'เส้นเวลาเปรียบเทียบประโยคเงื่อนไข If-Clause (Type 0 / 1 / 2 / 3 / Mixed)',
      caption: 'ดู “เวลา” ของเหตุและผลก่อนเลือกโครงสร้างกริยาเสมอ — ถ้าเหตุอดีตแต่ผลปัจจุบันให้ใช้ Mixed Conditional (had V₃ → would V₁)',
    },
  ],
  'his-method-kingdoms': [
    {
      id: 'his-era-line',
      title: 'แผนภาพแปลงศักราชไทย–สากล เทียบ พ.ศ. 2475 (เปลี่ยนแปลงการปกครอง)',
      caption: 'จำตัวเลขลบจาก พ.ศ.: ค.ศ. (−543) · ม.ศ. (−621) · จ.ศ. (−1181) · ร.ศ. (−2324)',
    },
  ],
  'thai-announcement': [
    {
      id: 'thai-announcement-layout',
      title: 'ผังการจัดวางองค์ประกอบ “การเขียนประกาศทางการ” 6 ส่วนครบ',
      caption: 'ออกสอบอัตนัย 9 คะแนน (เยอะสุด!) ต้องเขียนครบทุกส่วน และใช้หลัก 5W1H ในย่อหน้าเนื้อความให้ชัดเจน',
    },
  ],
};

function SvgSkewness() {
  return (
    <svg viewBox="0 0 660 190" className="w-full h-auto" role="img" aria-label="กราฟการแจกแจงเบ้ซ้าย สมมาตร เบ้ขวา">
      {/* Left-skewed */}
      <g transform="translate(15, 16)">
        <rect x="0" y="0" width="200" height="155" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="100" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#16324f">เบ้ซ้าย (Negative Skew)</text>
        <line x1="16" y1="118" x2="184" y2="118" stroke="#94a3b8" strokeWidth="1.2" />
        <path d="M 20 118 C 55 117, 92 108, 118 75 C 138 44, 152 36, 164 62 C 173 84, 178 106, 182 118" fill="#be185d" fillOpacity="0.14" stroke="#be185d" strokeWidth="2.2" />
        <line x1="108" y1="88" x2="108" y2="118" stroke="#be185d" strokeDasharray="3 2" strokeWidth="1.4" />
        <line x1="132" y1="58" x2="132" y2="118" stroke="#0f766e" strokeDasharray="3 2" strokeWidth="1.4" />
        <line x1="150" y1="42" x2="150" y2="118" stroke="#16324f" strokeDasharray="3 2" strokeWidth="1.4" />
        <text x="104" y="132" textAnchor="end" fontSize="10" fontWeight="700" fill="#be185d">x̄</text>
        <text x="132" y="132" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f766e">Med</text>
        <text x="155" y="132" textAnchor="start" fontSize="10" fontWeight="700" fill="#16324f">Mode</text>
        <text x="100" y="148" textAnchor="middle" fontSize="10" fill="#475569">x̄ &lt; Med &lt; Mode</text>
      </g>
      {/* Symmetric */}
      <g transform="translate(230, 16)">
        <rect x="0" y="0" width="200" height="155" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="100" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#16324f">สมมาตร (Normal / ระฆังคว่ำ)</text>
        <line x1="16" y1="118" x2="184" y2="118" stroke="#94a3b8" strokeWidth="1.2" />
        <path d="M 20 118 C 52 117, 74 44, 100 40 C 126 44, 148 117, 180 118" fill="#0f766e" fillOpacity="0.14" stroke="#0f766e" strokeWidth="2.2" />
        <line x1="100" y1="40" x2="100" y2="118" stroke="#16324f" strokeDasharray="3 2" strokeWidth="1.6" />
        <text x="100" y="132" textAnchor="middle" fontSize="10" fontWeight="700" fill="#16324f">x̄ = Med = Mode</text>
        <text x="100" y="148" textAnchor="middle" fontSize="10" fill="#475569">หางซ้าย-ขวาเท่ากัน</text>
      </g>
      {/* Right-skewed */}
      <g transform="translate(445, 16)">
        <rect x="0" y="0" width="200" height="155" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="100" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#16324f">เบ้ขวา (Positive Skew)</text>
        <line x1="16" y1="118" x2="184" y2="118" stroke="#94a3b8" strokeWidth="1.2" />
        <path d="M 18 118 C 22 106, 27 84, 36 62 C 48 36, 62 44, 82 75 C 108 108, 145 117, 180 118" fill="#b45309" fillOpacity="0.14" stroke="#b45309" strokeWidth="2.2" />
        <line x1="50" y1="42" x2="50" y2="118" stroke="#16324f" strokeDasharray="3 2" strokeWidth="1.4" />
        <line x1="68" y1="58" x2="68" y2="118" stroke="#0f766e" strokeDasharray="3 2" strokeWidth="1.4" />
        <line x1="92" y1="88" x2="92" y2="118" stroke="#be185d" strokeDasharray="3 2" strokeWidth="1.4" />
        <text x="45" y="132" textAnchor="end" fontSize="10" fontWeight="700" fill="#16324f">Mode</text>
        <text x="68" y="132" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f766e">Med</text>
        <text x="96" y="132" textAnchor="start" fontSize="10" fontWeight="700" fill="#be185d">x̄</text>
        <text x="100" y="148" textAnchor="middle" fontSize="10" fill="#475569">Mode &lt; Med &lt; x̄</text>
      </g>
    </svg>
  );
}

function SvgBoxplot() {
  return (
    <svg viewBox="0 0 660 175" className="w-full h-auto" role="img" aria-label="แผนภาพกล่องแสดง Q1 Q2 Q3 IQR และ Outlier">
      <rect x="10" y="10" width="640" height="155" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
      {/* IQR brace */}
      <path d="M 190 42 L 190 34 L 440 34 L 440 42" fill="none" stroke="#be185d" strokeWidth="1.6" />
      <text x="315" y="28" textAnchor="middle" fontSize="11" fontWeight="700" fill="#be185d">IQR = Q₃ − Q₁ (ช่วงข้อมูล 50% ตรงกลาง) · Q.D. = IQR / 2</text>
      {/* Whiskers & Box */}
      <line x1="95" y1="82" x2="190" y2="82" stroke="#16324f" strokeWidth="2.4" />
      <line x1="440" y1="82" x2="535" y2="82" stroke="#16324f" strokeWidth="2.4" />
      <line x1="95" y1="68" x2="95" y2="96" stroke="#16324f" strokeWidth="2.4" />
      <line x1="535" y1="68" x2="535" y2="96" stroke="#16324f" strokeWidth="2.4" />
      <rect x="190" y="54" width="250" height="56" rx="6" fill="#16324f" fillOpacity="0.1" stroke="#16324f" strokeWidth="2.4" />
      <line x1="305" y1="54" x2="305" y2="110" stroke="#0f766e" strokeWidth="3" />
      {/* Outlier */}
      <circle cx="595" cy="82" r="5.5" fill="#be185d" />
      <text x="595" y="106" textAnchor="middle" fontSize="10" fontWeight="700" fill="#be185d">Outlier</text>
      <text x="595" y="120" textAnchor="middle" fontSize="9.5" fill="#64748b">&gt; Q₃+1.5·IQR</text>
      {/* Percentages */}
      <text x="142" y="75" textAnchor="middle" fontSize="10" fill="#475569">25%</text>
      <text x="247" y="86" textAnchor="middle" fontSize="11" fontWeight="600" fill="#16324f">25%</text>
      <text x="372" y="86" textAnchor="middle" fontSize="11" fontWeight="600" fill="#16324f">25%</text>
      <text x="488" y="75" textAnchor="middle" fontSize="10" fill="#475569">25%</text>
      {/* Bottom labels */}
      <text x="95" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="#16324f">Min</text>
      <text x="190" y="129" textAnchor="middle" fontSize="11" fontWeight="700" fill="#16324f">Q₁</text>
      <text x="190" y="143" textAnchor="middle" fontSize="9.5" fill="#64748b">(P₂₅)</text>
      <text x="305" y="129" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">Q₂ = Med</text>
      <text x="305" y="143" textAnchor="middle" fontSize="9.5" fill="#64748b">(D₅ = P₅₀)</text>
      <text x="440" y="129" textAnchor="middle" fontSize="11" fontWeight="700" fill="#16324f">Q₃</text>
      <text x="440" y="143" textAnchor="middle" fontSize="9.5" fill="#64748b">(P₇₅)</text>
      <text x="535" y="116" textAnchor="middle" fontSize="11" fontWeight="700" fill="#16324f">Max</text>
    </svg>
  );
}

function SvgNormalCurve() {
  return (
    <svg viewBox="0 0 660 205" className="w-full h-auto" role="img" aria-label="โค้งปกติมาตรฐานและกฎ 68 95 99.7">
      <rect x="10" y="8" width="640" height="189" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
      {/* Shaded 68% band */}
      <path d="M 245 142 L 245 92 C 275 56, 300 38, 330 38 C 360 38, 385 56, 415 92 L 415 142 Z" fill="#16324f" fillOpacity="0.16" />
      {/* Bell curve */}
      <path d="M 45 142 C 110 142, 160 138, 200 120 C 235 104, 275 38, 330 38 C 385 38, 425 104, 460 120 C 500 138, 550 142, 615 142" fill="#0f766e" fillOpacity="0.08" stroke="#16324f" strokeWidth="2.4" />
      {/* Axis */}
      <line x1="45" y1="142" x2="615" y2="142" stroke="#64748b" strokeWidth="1.4" />
      {/* Vertical markers */}
      {[100, 175, 245, 330, 415, 485, 560].map((x, i) => (
        <line
          key={x}
          x1={x}
          y1={i === 3 ? 38 : i === 2 || i === 4 ? 92 : i === 1 || i === 5 ? 128 : 139}
          x2={x}
          y2="146"
          stroke={i === 3 ? '#be185d' : '#64748b'}
          strokeDasharray={i === 3 ? '4 2' : '2 2'}
          strokeWidth={i === 3 ? 1.8 : 1.1}
        />
      ))}
      {/* Labels inside curve */}
      <text x="287" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#16324f">34.1%</text>
      <text x="373" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#16324f">34.1%</text>
      <text x="210" y="135" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0f766e">13.6%</text>
      <text x="450" y="135" textAnchor="middle" fontSize="10" fontWeight="600" fill="#0f766e">13.6%</text>
      <text x="138" y="135" textAnchor="middle" fontSize="9.5" fill="#475569">2.1%</text>
      <text x="522" y="135" textAnchor="middle" fontSize="9.5" fill="#475569">2.1%</text>
      {/* Top Empirical Brackets */}
      <line x1="245" y1="26" x2="415" y2="26" stroke="#16324f" strokeWidth="1.5" />
      <text x="330" y="21" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#16324f">≈ 68% (±1 SD)</text>
      <text x="330" y="177" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0f766e">← ±2 SD ≈ 95%  |  ±3 SD ≈ 99.7% →</text>
      {/* Z-score scale */}
      {[
        ['Z = −3', 100],
        ['−2', 175],
        ['−1', 245],
        ['0 (x̄)', 330],
        ['+1', 415],
        ['+2', 485],
        ['+3', 560],
      ].map(([label, x]) => (
        <text key={String(label)} x={Number(x)} y="160" textAnchor="middle" fontSize="10.5" fontWeight={x === 330 ? '700' : '600'} fill={x === 330 ? '#be185d' : '#334155'}>
          {label}
        </text>
      ))}
    </svg>
  );
}

function SvgThomsonMillikan() {
  return (
    <svg viewBox="0 0 660 190" className="w-full h-auto" role="img" aria-label="การทดลองทอมสันและมิลลิแกน">
      {/* Thomson */}
      <g transform="translate(12, 12)">
        <rect x="0" y="0" width="312" height="166" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="156" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#16324f">ทอมสัน: อิเล็กตรอนวิ่งตรง (qE = qvB)</text>
        <rect x="78" y="42" width="160" height="10" rx="2" fill="#be185d" />
        <text x="158" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#be185d">แผ่นบวก (+)</text>
        <rect x="78" y="122" width="160" height="10" rx="2" fill="#16324f" />
        <text x="158" y="146" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#16324f">แผ่นลบ (−)</text>
        {/* B field crosses positioned clear of center force labels */}
        {[88, 118, 232].map((x) => (
          <text key={`top-${x}`} x={x} y="70" fontSize="12" fill="#94a3b8" textAnchor="middle">×</text>
        ))}
        {[88, 118, 232].map((x) => (
          <text key={`bot-${x}`} x={x} y="112" fontSize="12" fill="#94a3b8" textAnchor="middle">×</text>
        ))}
        <text x="260" y="70" fontSize="9" fontWeight="600" fill="#64748b" textAnchor="middle">B พุ่งเข้า</text>
        {/* Electron beam straight */}
        <line x1="25" y1="87" x2="280" y2="87" stroke="#0f766e" strokeWidth="2.6" />
        <polygon points="285,87 275,82 275,92" fill="#0f766e" />
        <circle cx="158" cy="87" r="6" fill="#0f766e" />
        <text x="158" y="90" textAnchor="middle" fontSize="8" fill="#ffffff" fontWeight="700">e⁻</text>
        {/* Forces */}
        <line x1="158" y1="80" x2="158" y2="59" stroke="#be185d" strokeWidth="2" />
        <polygon points="158,54 153.5,61 162.5,61" fill="#be185d" />
        <rect x="165" y="57" width="52" height="14" rx="3" fill="#f8fafc" fillOpacity="0.92" />
        <text x="167" y="68" fontSize="10" fontWeight="700" fill="#be185d">F_E = qE</text>
        <line x1="158" y1="94" x2="158" y2="115" stroke="#16324f" strokeWidth="2" />
        <polygon points="158,120 153.5,113 162.5,113" fill="#16324f" />
        <rect x="165" y="98" width="58" height="14" rx="3" fill="#f8fafc" fillOpacity="0.92" />
        <text x="167" y="109" fontSize="10" fontWeight="700" fill="#16324f">F_B = qvB</text>
        <text x="156" y="160" textAnchor="middle" fontSize="10" fill="#475569">→ v = E / B  และ  q/m = E / (B²R)</text>
      </g>
      {/* Millikan */}
      <g transform="translate(336, 12)">
        <rect x="0" y="0" width="312" height="166" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="156" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#16324f">มิลลิแกน: หยดน้ำมันลอยนิ่ง (qE = mg)</text>
        <rect x="78" y="42" width="160" height="10" rx="2" fill="#be185d" />
        <text x="158" y="40" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#be185d">แผ่นบน (+)</text>
        <rect x="78" y="122" width="160" height="10" rx="2" fill="#16324f" />
        <text x="158" y="146" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#16324f">แผ่นล่าง (−)</text>
        {/* d distance */}
        <line x1="60" y1="52" x2="60" y2="122" stroke="#64748b" strokeWidth="1.3" />
        <text x="48" y="91" textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">d</text>
        {/* Voltage */}
        <text x="262" y="91" textAnchor="middle" fontSize="10" fontWeight="700" fill="#16324f">E = V/d</text>
        {/* Oil droplet */}
        <circle cx="158" cy="87" r="10" fill="#b45309" fillOpacity="0.2" stroke="#b45309" strokeWidth="2.2" />
        <text x="158" y="90" textAnchor="middle" fontSize="9" fontWeight="700" fill="#b45309">−q</text>
        {/* Forces */}
        <line x1="158" y1="77" x2="158" y2="57" stroke="#be185d" strokeWidth="2.2" />
        <polygon points="158,53 153,61 163,61" fill="#be185d" />
        <text x="170" y="66" fontSize="10" fontWeight="700" fill="#be185d">F_E = qE</text>
        <line x1="158" y1="97" x2="158" y2="117" stroke="#16324f" strokeWidth="2.2" />
        <polygon points="158,121 153,113 163,113" fill="#16324f" />
        <text x="170" y="112" fontSize="10" fontWeight="700" fill="#16324f">W = mg</text>
        <text x="156" y="160" textAnchor="middle" fontSize="10" fill="#475569">→ Ne(V/d) = mg  (e = 1.6×10⁻¹⁹ C)</text>
      </g>
    </svg>
  );
}

function SvgRutherfordBlackbody() {
  return (
    <svg viewBox="0 0 660 190" className="w-full h-auto" role="img" aria-label="การกระเจิงแอลฟารัทเทอร์ฟอร์ดและกราฟวัตถุดำของวีน">
      {/* Rutherford */}
      <g transform="translate(12, 12)">
        <rect x="0" y="0" width="312" height="166" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="156" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#16324f">รัทเทอร์ฟอร์ด: ยิงแอลฟา (+2e) ชนทองคำ</text>
        <circle cx="195" cy="92" r="50" fill="none" stroke="#cbd5e1" strokeDasharray="4 3" />
        <circle cx="195" cy="92" r="11" fill="#be185d" />
        <text x="195" y="96" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">Au</text>
        {/* Straight */}
        <line x1="25" y1="54" x2="285" y2="54" stroke="#0f766e" strokeWidth="1.8" />
        <text x="27" y="49" fontSize="9" fill="#0f766e" fontWeight="600">ส่วนใหญ่ทะลุตรง</text>
        {/* Deflected */}
        <path d="M 25 76 L 160 76 Q 190 76 260 44" fill="none" stroke="#b45309" strokeWidth="1.8" />
        {/* Head-on bounce */}
        <path d="M 25 92 L 172 92 Q 178 92 172 100 L 42 106" fill="none" stroke="#be185d" strokeWidth="2.2" />
        <text x="115" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#be185d">สะท้อนกลับ (ระยะใกล้สุด r_min)</text>
        {/* Straight bottom */}
        <line x1="25" y1="134" x2="285" y2="134" stroke="#0f766e" strokeWidth="1.8" />
        <text x="156" y="156" textAnchor="middle" fontSize="10" fill="#475569">½mv² = kq₁q₂ / r → r = 316ke² / mv²</text>
      </g>
      {/* Blackbody */}
      <g transform="translate(336, 12)">
        <rect x="0" y="0" width="312" height="166" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="156" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#16324f">กฎของวีน: λ_max · T = 2.9×10⁻³ m·K</text>
        <line x1="42" y1="134" x2="285" y2="134" stroke="#64748b" strokeWidth="1.4" />
        <line x1="42" y1="38" x2="42" y2="134" stroke="#64748b" strokeWidth="1.4" />
        <text x="34" y="52" textAnchor="end" fontSize="9.5" fill="#475569">I</text>
        <text x="275" y="149" textAnchor="end" fontSize="9.5" fill="#475569">λ (ความยาวคลื่น)</text>
        {/* High T */}
        <path d="M 48 134 C 72 132, 92 42, 118 42 C 150 42, 190 120, 275 130" fill="none" stroke="#16324f" strokeWidth="2.2" />
        <text x="130" y="48" fontSize="9.5" fontWeight="700" fill="#16324f">T สูง (6000 K · ฟ้า)</text>
        {/* Low T */}
        <path d="M 48 134 C 95 133, 145 86, 185 88 C 222 90, 250 124, 282 132" fill="none" stroke="#be185d" strokeWidth="2.2" />
        <text x="195" y="83" fontSize="9.5" fontWeight="700" fill="#be185d">T ต่ำ (3000 K · แดง)</text>
        {/* Peak dotted */}
        <line x1="118" y1="42" x2="118" y2="134" stroke="#16324f" strokeDasharray="3 2" strokeWidth="1.2" />
        <line x1="185" y1="88" x2="185" y2="134" stroke="#be185d" strokeDasharray="3 2" strokeWidth="1.2" />
        <text x="156" y="158" textAnchor="middle" fontSize="10" fill="#475569">T สูงขึ้น → ยอดเลื่อนซ้าย (λ_max สั้นลง)</text>
      </g>
    </svg>
  );
}

function SvgBohrSeries() {
  return (
    <svg viewBox="0 0 660 215" className="w-full h-auto" role="img" aria-label="แผนภาพระดับพลังงานอะตอมไฮโดรเจนของโบว์และอนุกรม Lyman Balmer Paschen">
      <rect x="10" y="8" width="640" height="199" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
      {/* Energy levels */}
      {[
        { y: 36, n: 'n = ∞', e: '0 eV' },
        { y: 58, n: 'n = 4', e: '−0.85 eV' },
        { y: 80, n: 'n = 3', e: '−1.51 eV' },
        { y: 118, n: 'n = 2', e: '−3.40 eV' },
        { y: 180, n: 'n = 1', e: '−13.6 eV (พื้น)' },
      ].map((lvl) => (
        <g key={lvl.n}>
          <line x1="88" y1={lvl.y} x2="555" y2={lvl.y} stroke={lvl.n === 'n = 1' ? '#16324f' : '#94a3b8'} strokeWidth={lvl.n === 'n = 1' ? 2 : 1.3} strokeDasharray={lvl.n === 'n = ∞' ? '5 3' : undefined} />
          <text x="80" y={lvl.y + 4} textAnchor="end" fontSize="11" fontWeight="700" fill="#16324f">{lvl.n}</text>
          <text x="564" y={lvl.y + 4} fontSize="10.5" fontWeight="600" fill="#475569">{lvl.e}</text>
        </g>
      ))}
      {/* Lyman arrows -> n=1 */}
      {[145, 175, 205, 235].map((x, idx) => (
        <g key={`ly-${x}`}>
          <line x1={x} y1={[118, 80, 58, 36][idx]} x2={x} y2="174" stroke="#be185d" strokeWidth="2.1" />
          <polygon points={`${x},180 ${x - 4},172 ${x + 4},172`} fill="#be185d" />
        </g>
      ))}
      <text x="190" y="198" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#be185d">Lyman (UV → n=1)</text>
      {/* Balmer arrows -> n=2 */}
      {[320, 355, 390].map((x, idx) => (
        <g key={`ba-${x}`}>
          <line x1={x} y1={[80, 58, 36][idx]} x2={x} y2="112" stroke="#0f766e" strokeWidth="2.1" />
          <polygon points={`${x},118 ${x - 4},110 ${x + 4},110`} fill="#0f766e" />
        </g>
      ))}
      <text x="355" y="138" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f766e">Balmer (Visible → n=2)</text>
      <text x="355" y="152" textAnchor="middle" fontSize="9.5" fill="#475569">Hα 656 nm · Hβ 486 nm</text>
      {/* Paschen arrows -> n=3 */}
      {[475, 510].map((x, idx) => (
        <g key={`pa-${x}`}>
          <line x1={x} y1={[58, 36][idx]} x2={x} y2="74" stroke="#b45309" strokeWidth="2.1" />
          <polygon points={`${x},80 ${x - 4},72 ${x + 4},72`} fill="#b45309" />
        </g>
      ))}
      <text x="492" y="100" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#b45309">Paschen (IR → n=3)</text>
    </svg>
  );
}

function SvgPhotoelectricXray() {
  return (
    <svg viewBox="0 0 660 190" className="w-full h-auto" role="img" aria-label="กราฟโฟโตอิเล็กทริกและกราฟรังสีเอกซ์">
      {/* Photoelectric */}
      <g transform="translate(12, 12)">
        <rect x="0" y="0" width="312" height="166" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="156" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#16324f">โฟโตอิเล็กทริก: E_kmax = hf − W</text>
        <line x1="66" y1="34" x2="66" y2="148" stroke="#64748b" strokeWidth="1.4" />
        <line x1="40" y1="104" x2="285" y2="104" stroke="#64748b" strokeWidth="1.4" />
        <text x="58" y="42" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#475569">E_k</text>
        <text x="282" y="118" textAnchor="end" fontSize="9.5" fontWeight="700" fill="#475569">f (Hz)</text>
        {/* Dashed below threshold */}
        <line x1="66" y1="142" x2="132" y2="104" stroke="#be185d" strokeWidth="1.6" strokeDasharray="4 3" />
        {/* Solid emission line */}
        <line x1="132" y1="104" x2="255" y2="33" stroke="#16324f" strokeWidth="2.4" />
        {/* Intercepts */}
        <circle cx="132" cy="104" r="4" fill="#be185d" />
        <text x="132" y="120" textAnchor="middle" fontSize="10" fontWeight="700" fill="#be185d">f₀</text>
        <circle cx="66" cy="142" r="4" fill="#be185d" />
        <text x="58" y="146" textAnchor="end" fontSize="10" fontWeight="700" fill="#be185d">−W</text>
        <text x="215" y="72" fontSize="10" fontWeight="700" fill="#0f766e">ความชัน = h</text>
        <text x="215" y="85" fontSize="9" fill="#475569">(คงที่ทุกโลหะ)</text>
      </g>
      {/* X-ray */}
      <g transform="translate(336, 12)">
        <rect x="0" y="0" width="312" height="166" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="156" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#16324f">สเปกตรัมรังสีเอกซ์ (λ_min = 1240 / V nm)</text>
        <line x1="48" y1="36" x2="48" y2="136" stroke="#64748b" strokeWidth="1.4" />
        <line x1="48" y1="136" x2="285" y2="136" stroke="#64748b" strokeWidth="1.4" />
        <text x="40" y="45" textAnchor="end" fontSize="9.5" fill="#475569">I</text>
        <text x="282" y="150" textAnchor="end" fontSize="9.5" fill="#475569">λ (nm)</text>
        <path d="M 92 136 C 102 82, 122 50, 152 64 C 195 85, 232 118, 280 130" fill="#0f766e" fillOpacity="0.12" stroke="#0f766e" strokeWidth="2.2" />
        {/* Characteristic peaks */}
        <path d="M 164 70 L 168 42 L 172 75" fill="none" stroke="#be185d" strokeWidth="1.9" />
        <path d="M 192 84 L 196 58 L 200 88" fill="none" stroke="#be185d" strokeWidth="1.9" />
        <circle cx="92" cy="136" r="4" fill="#16324f" />
        <text x="92" y="152" textAnchor="middle" fontSize="10" fontWeight="700" fill="#16324f">λ_min</text>
        <text x="208" y="54" fontSize="9.5" fontWeight="700" fill="#be185d">เส้นเฉพาะธาตุ</text>
        <text x="195" y="66" fontSize="8.8" fill="#475569">(ขึ้นกับชนิดเป้า)</text>
      </g>
    </svg>
  );
}

function SvgCompton() {
  return (
    <svg viewBox="0 0 660 175" className="w-full h-auto" role="img" aria-label="การกระเจิงคอมป์ตันและคลื่นนิ่งเดอบรอยล์">
      {/* Compton */}
      <g transform="translate(12, 10)">
        <rect x="0" y="0" width="380" height="155" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="190" y="22" textAnchor="middle" fontSize="12" fontWeight="700" fill="#16324f">ปรากฏการณ์คอมป์ตัน (โฟตอนชนอิเล็กตรอน)</text>
        {/* Incoming photon */}
        <path d="M 28 84 q 6 -8 12 0 t 12 0 t 12 0 t 12 0 t 12 0 t 12 0 t 12 0 t 12 0" fill="none" stroke="#be185d" strokeWidth="2.2" />
        <text x="80" y="68" textAnchor="middle" fontSize="10" fontWeight="700" fill="#be185d">โฟตอน λ (พลังงานสูง)</text>
        {/* Electron at rest */}
        <circle cx="152" cy="84" r="10" fill="#16324f" />
        <text x="152" y="88" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">e⁻</text>
        {/* Scattered photon (longer wavelength) */}
        <path d="M 164 78 q 10 -12 20 -4 t 20 -4 t 20 -4 t 20 -4 t 20 -4" fill="none" stroke="#0f766e" strokeWidth="2.2" />
        <text x="275" y="47" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f766e">โฟตอนกระเจิง λ′ &gt; λ</text>
        {/* Recoil electron */}
        <line x1="162" y1="90" x2="275" y2="128" stroke="#16324f" strokeWidth="2" />
        <polygon points="282,130 272,123 270,132" fill="#16324f" />
        <text x="260" y="143" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#16324f">e⁻ กระเด็นได้ E_k</text>
        <text x="190" y="148" textAnchor="middle" fontSize="9.5" fill="#475569"> </text>
      </g>
      {/* de Broglie */}
      <g transform="translate(404, 10)">
        <rect x="0" y="0" width="244" height="155" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
        <text x="122" y="22" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#16324f">คลื่นนิ่งเดอบรอยล์ (n = 3)</text>
        <circle cx="122" cy="86" r="42" fill="none" stroke="#cbd5e1" strokeDasharray="3 3" strokeWidth="1.5" />
        <circle cx="122" cy="86" r="5" fill="#be185d" />
        <path d="M 122 36 C 145 36, 154 58, 170 72 C 180 82, 165 100, 158 118 C 148 134, 132 122, 122 132 C 110 122, 95 134, 86 118 C 79 100, 64 82, 74 72 C 90 58, 99 36, 122 36 Z" fill="none" stroke="#0f766e" strokeWidth="2.2" />
        <text x="122" y="148" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f766e">2πr = nλ  |  λ = h / p</text>
      </g>
    </svg>
  );
}

function SvgGalvanic() {
  return (
    <svg viewBox="0 0 660 215" className="w-full h-auto" role="img" aria-label="แผนภาพเซลล์กัลวานิก Zn Cu พร้อมสะพานเกลือ">
      <rect x="10" y="8" width="640" height="199" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
      {/* Electron wire */}
      <path d="M 145 78 L 145 34 L 515 34 L 515 78" fill="none" stroke="#16324f" strokeWidth="2.4" />
      <circle cx="330" cy="34" r="14" fill="#fff" stroke="#16324f" strokeWidth="2" />
      <text x="330" y="38" textAnchor="middle" fontSize="11" fontWeight="700" fill="#16324f">V</text>
      {/* e- arrows */}
      <polygon points="245,34 235,29 235,39" fill="#be185d" />
      <text x="235" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fill="#be185d">e⁻ ไหล →</text>
      <polygon points="435,34 425,29 425,39" fill="#be185d" />
      <text x="425" y="25" textAnchor="middle" fontSize="10" fontWeight="700" fill="#be185d">e⁻ ไหล →</text>
      {/* Left beaker Zn */}
      <rect x="92" y="102" width="160" height="80" rx="6" fill="#e2e8f0" fillOpacity="0.45" stroke="#64748b" strokeWidth="1.6" />
      <rect x="130" y="76" width="30" height="88" rx="3" fill="#475569" />
      <text x="145" y="124" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">Zn</text>
      <text x="195" y="160" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">Zn²⁺(aq)</text>
      <text x="145" y="198" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#be185d">Anode (−) ออกซิเดชัน (E°=−0.76V)</text>
      {/* Right beaker Cu */}
      <rect x="408" y="102" width="160" height="80" rx="6" fill="#0f766e" fillOpacity="0.12" stroke="#64748b" strokeWidth="1.6" />
      <rect x="500" y="76" width="30" height="88" rx="3" fill="#b45309" />
      <text x="515" y="124" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">Cu</text>
      <text x="462" y="160" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0f766e">Cu²⁺(aq)</text>
      <text x="515" y="198" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f766e">Cathode (+) รีดักชัน (E°=+0.34V)</text>
      {/* Salt bridge */}
      <path d="M 218 140 L 218 76 Q 218 64 230 64 L 430 64 Q 442 64 442 76 L 442 140" fill="none" stroke="#94a3b8" strokeWidth="14" strokeLinecap="round" />
      <path d="M 218 140 L 218 76 Q 218 64 230 64 L 430 64 Q 442 64 442 76 L 442 140" fill="none" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" />
      <text x="330" y="68" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#16324f">สะพานเกลือ (KNO₃)</text>
      <text x="275" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#be185d">← ไอออนลบ (NO₃⁻)</text>
      <text x="390" y="88" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f766e">ไอออนบวก (K⁺) →</text>
    </svg>
  );
}

function SvgElectrolytic() {
  return (
    <svg viewBox="0 0 660 155" className="w-full h-auto" role="img" aria-label="เปรียบเทียบเซลล์กัลวานิกกับเซลล์อิเล็กโทรลิติก">
      <g transform="translate(12, 12)">
        <rect x="0" y="0" width="310" height="130" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="155" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0f766e">เซลล์กัลวานิก (เกิดเองได้)</text>
        <text x="155" y="44" textAnchor="middle" fontSize="10.5" fill="#475569">เคมี → ไฟฟ้า · E°cell &gt; 0</text>
        <rect x="24" y="60" width="122" height="50" rx="8" fill="#be185d" fillOpacity="0.1" stroke="#be185d" />
        <text x="85" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#be185d">Anode (−)</text>
        <text x="85" y="98" textAnchor="middle" fontSize="10" fill="#334155">ออกซิเดชัน (จ่าย e⁻)</text>
        <rect x="164" y="60" width="122" height="50" rx="8" fill="#0f766e" fillOpacity="0.1" stroke="#0f766e" />
        <text x="225" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f766e">Cathode (+)</text>
        <text x="225" y="98" textAnchor="middle" fontSize="10" fill="#334155">รีดักชัน (รับ e⁻)</text>
      </g>
      <g transform="translate(338, 12)">
        <rect x="0" y="0" width="310" height="130" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
        <text x="155" y="24" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#16324f">เซลล์อิเล็กโทรลิติก (ต้องจ่ายไฟ)</text>
        <text x="155" y="44" textAnchor="middle" fontSize="10.5" fill="#475569">ไฟฟ้า → เคมี · E°cell &lt; 0</text>
        <rect x="24" y="60" width="122" height="50" rx="8" fill="#b45309" fillOpacity="0.12" stroke="#b45309" />
        <text x="85" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">Anode (+)</text>
        <text x="85" y="98" textAnchor="middle" fontSize="10" fill="#334155">ออกซิเดชัน (จ่าย e⁻)</text>
        <rect x="164" y="60" width="122" height="50" rx="8" fill="#16324f" fillOpacity="0.1" stroke="#16324f" />
        <text x="225" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="#16324f">Cathode (−)</text>
        <text x="225" y="98" textAnchor="middle" fontSize="10" fill="#334155">รีดักชัน (รับ e⁻)</text>
      </g>
    </svg>
  );
}

function SvgCladogram() {
  return (
    <svg viewBox="0 0 660 175" className="w-full h-auto" role="img" aria-label="แผนภาพเปรียบเทียบ Monophyletic Paraphyletic Polyphyletic">
      {[
        { x: 12, title: 'Monophyletic (Clade แท้ ✓)', color: '#0f766e', note: 'บรรพบุรุษ + ลูกหลานครบ', mode: 'mono' },
        { x: 226, title: 'Paraphyletic (ไม่ครบ)', color: '#b45309', note: 'ขาดลูกหลานบางสาย (C)', mode: 'para' },
        { x: 440, title: 'Polyphyletic (คนละบรรพบุรุษ)', color: '#be185d', note: 'รวมสายไม่เชื่อมกัน (B, C)', mode: 'poly' },
      ].map((card) => (
        <g key={card.mode} transform={`translate(${card.x}, 10)`}>
          <rect x="0" y="0" width="208" height="155" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
          <text x="104" y="21" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={card.color}>{card.title}</text>
          {/* Tree lines */}
          <path d="M 35 122 L 80 78 L 125 46 M 80 78 L 170 112 M 125 46 L 170 68" fill="none" stroke="#64748b" strokeWidth="2" />
          {/* Highlight boxes */}
          {card.mode === 'mono' && (
            <ellipse cx="132" cy="58" rx="56" ry="26" fill={card.color} fillOpacity="0.16" stroke={card.color} strokeWidth="1.6" strokeDasharray="3 2" />
          )}
          {card.mode === 'para' && (
            <path d="M 24 126 Q 60 66 135 38 Q 146 58 84 96 L 176 108 Q 178 126 118 126 Z" fill={card.color} fillOpacity="0.14" stroke={card.color} strokeWidth="1.4" strokeDasharray="3 2" />
          )}
          {card.mode === 'poly' && (
            <ellipse cx="164" cy="90" rx="26" ry="34" fill={card.color} fillOpacity="0.14" stroke={card.color} strokeWidth="1.6" strokeDasharray="3 2" />
          )}
          <circle cx="125" cy="46" r="4" fill="#16324f" />
          <text x="115" y="42" fontSize="10" fontWeight="700" fill="#16324f">A</text>
          <text x="176" y="72" fontSize="10" fontWeight="700" fill="#16324f">B</text>
          <text x="176" y="116" fontSize="10" fontWeight="700" fill="#16324f">C</text>
          <text x="104" y="146" textAnchor="middle" fontSize="9.5" fill="#475569">{card.note}</text>
        </g>
      ))}
    </svg>
  );
}

function SvgPlantAlt() {
  return (
    <svg viewBox="0 0 660 155" className="w-full h-auto" role="img" aria-label="วัฏจักรชีวิตแบบสลับของพืช">
      <rect x="10" y="10" width="640" height="135" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
      <rect x="36" y="48" width="136" height="58" rx="10" fill="#16324f" fillOpacity="0.1" stroke="#16324f" strokeWidth="1.8" />
      <text x="104" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#16324f">Sporophyte (2n)</text>
      <text x="104" y="90" textAnchor="middle" fontSize="9.5" fill="#475569">เด่นในเฟิร์น / พืชมีดอก</text>

      <rect x="206" y="48" width="96" height="58" rx="10" fill="#0f766e" fillOpacity="0.1" stroke="#0f766e" strokeWidth="1.6" />
      <text x="254" y="73" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f766e">Spore (n)</text>
      <text x="254" y="90" textAnchor="middle" fontSize="9.5" fill="#475569">สร้างแบบไมโอซิส</text>

      <rect x="338" y="48" width="140" height="58" rx="10" fill="#b45309" fillOpacity="0.12" stroke="#b45309" strokeWidth="1.8" />
      <text x="408" y="72" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#b45309">Gametophyte (n)</text>
      <text x="408" y="90" textAnchor="middle" fontSize="9.5" fill="#475569">เด่นในมอสส์ (Bryophyta)</text>

      <rect x="514" y="48" width="110" height="58" rx="10" fill="#be185d" fillOpacity="0.1" stroke="#be185d" strokeWidth="1.6" />
      <text x="569" y="73" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#be185d">Gametes (n)</text>
      <text x="569" y="90" textAnchor="middle" fontSize="9.5" fill="#475569">ไข่ + สเปิร์ม</text>

      {/* Forward arrows */}
      <text x="189" y="42" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0f766e">Meiosis →</text>
      <text x="320" y="42" textAnchor="middle" fontSize="9" fontWeight="700" fill="#b45309">Mitosis →</text>
      <text x="496" y="42" textAnchor="middle" fontSize="9" fontWeight="700" fill="#be185d">Mitosis →</text>
      {/* Return arrow */}
      <path d="M 569 106 L 569 124 L 104 124 L 104 112" fill="none" stroke="#16324f" strokeWidth="2" />
      <polygon points="104,107 99,115 109,115" fill="#16324f" />
      <text x="336" y="138" textAnchor="middle" fontSize="10" fontWeight="700" fill="#16324f">Fertilization (ปฏิสนธิ) → Zygote (2n)</text>
    </svg>
  );
}

function SvgAnimalBodyplan() {
  return (
    <svg viewBox="0 0 660 175" className="w-full h-auto" role="img" aria-label="เปรียบเทียบช่องลำตัวสัตว์ Acoelomate Pseudocoelomate Coelomate">
      {[
        { x: 12, label: 'Acoelomate (ไม่มีช่อง)', ex: 'เช่น หนอนตัวแบน', type: 'a' },
        { x: 226, label: 'Pseudocoelomate (ช่องเทียม)', ex: 'เช่น หนอนตัวกลม', type: 'p' },
        { x: 440, label: 'Coelomate (ช่องลำตัวแท้)', ex: 'เช่น ไส้เดือน / สัตว์มีกระดูกสันหลัง', type: 'c' },
      ].map((b) => (
        <g key={b.type} transform={`translate(${b.x}, 10)`}>
          <rect x="0" y="0" width="208" height="155" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
          <text x="104" y="21" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#16324f">{b.label}</text>
          {/* Ectoderm outer */}
          <circle cx="104" cy="78" r="46" fill="#16324f" fillOpacity="0.2" stroke="#16324f" strokeWidth="3" />
          {/* Mesoderm */}
          {b.type === 'a' && <circle cx="104" cy="78" r="38" fill="#be185d" fillOpacity="0.25" />}
          {b.type === 'p' && (
            <>
              <circle cx="104" cy="78" r="38" fill="#ffffff" stroke="#be185d" strokeWidth="8" />
              <circle cx="104" cy="78" r="30" fill="#f8fafc" />
            </>
          )}
          {b.type === 'c' && (
            <>
              <circle cx="104" cy="78" r="38" fill="#ffffff" stroke="#be185d" strokeWidth="7" />
              <circle cx="104" cy="78" r="19" fill="#be185d" fillOpacity="0.35" stroke="#be185d" strokeWidth="3" />
            </>
          )}
          {/* Endoderm (gut) */}
          <circle cx="104" cy="78" r="13" fill="#b45309" fillOpacity="0.35" stroke="#b45309" strokeWidth="2.4" />
          <text x="104" y="81" textAnchor="middle" fontSize="8" fontWeight="700" fill="#7c2d12">ทางเดินอาหาร</text>
          <text x="104" y="140" textAnchor="middle" fontSize="9.5" fill="#475569">{b.ex}</text>
        </g>
      ))}
    </svg>
  );
}

function SvgDataScienceCycle() {
  const steps = [
    { n: '1', t: 'ตั้งคำถาม', s: 'Ask', c: '#16324f' },
    { n: '2', t: 'เก็บข้อมูล', s: 'Collect', c: '#0f766e' },
    { n: '3', t: 'สำรวจ/ล้าง', s: 'Clean', c: '#be185d' },
    { n: '4', t: 'วิเคราะห์', s: 'Analyze', c: '#b45309' },
    { n: '5', t: 'สื่อสารผล', s: 'Share', c: '#16324f' },
  ];
  return (
    <svg viewBox="0 0 660 125" className="w-full h-auto" role="img" aria-label="กระบวนการวิทยาการข้อมูล 5 ขั้นตอน">
      <rect x="10" y="8" width="640" height="109" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
      {steps.map((st, idx) => {
        const x = 26 + idx * 124;
        return (
          <g key={st.n}>
            <rect x={x} y="30" width="106" height="62" rx="10" fill={st.c} fillOpacity="0.1" stroke={st.c} strokeWidth="1.8" />
            <text x={x + 53} y="53" textAnchor="middle" fontSize="11" fontWeight="700" fill={st.c}>{st.n}. {st.t}</text>
            <text x={x + 53} y="73" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">{st.s}</text>
            {idx < 4 && (
              <text x={x + 115} y="66" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">→</text>
            )}
          </g>
        );
      })}
      <text x="330" y="108" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#be185d">ขั้นที่ 3 (Data Cleaning) ใช้เวลาจริงนานสุด · DIKW: Data → Information → Knowledge → Wisdom</text>
    </svg>
  );
}

function SvgEssayStructure() {
  return (
    <svg viewBox="0 0 660 175" className="w-full h-auto" role="img" aria-label="โครงสร้าง 5-Paragraph Essay">
      <rect x="10" y="8" width="640" height="159" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
      <rect x="26" y="30" width="184" height="114" rx="10" fill="#16324f" fillOpacity="0.1" stroke="#16324f" strokeWidth="1.8" />
      <text x="118" y="52" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#16324f">1. Introduction</text>
      <text x="118" y="74" textAnchor="middle" fontSize="10" fill="#334155">• Hook (ดึงความสนใจ)</text>
      <text x="118" y="94" textAnchor="middle" fontSize="10" fill="#334155">• Background Info</text>
      <text x="118" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="#be185d">• Thesis + 3 Points</text>

      <rect x="234" y="24" width="192" height="126" rx="10" fill="#0f766e" fillOpacity="0.1" stroke="#0f766e" strokeWidth="1.8" />
      <text x="330" y="45" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0f766e">2–4. Body (3 Paragraphs)</text>
      {['Body 1: Point 1 + E&E', 'Body 2: Point 2 + E&E', 'Body 3: Point 3 + E&E'].map((t, i) => (
        <g key={t}>
          <rect x="248" y={56 + i * 29} width="164" height="23" rx="6" fill="#fff" stroke="#0f766e" strokeOpacity="0.5" />
          <text x="330" y={71 + i * 29} textAnchor="middle" fontSize="9.8" fontWeight="600" fill="#16324f">{t}</text>
        </g>
      ))}

      <rect x="450" y="30" width="184" height="114" rx="10" fill="#b45309" fillOpacity="0.12" stroke="#b45309" strokeWidth="1.8" />
      <text x="542" y="52" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#b45309">5. Conclusion</text>
      <text x="542" y="74" textAnchor="middle" fontSize="10" fill="#334155">• Restate Thesis</text>
      <text x="542" y="94" textAnchor="middle" fontSize="10" fill="#334155">• Summary of 3 Points</text>
      <text x="542" y="114" textAnchor="middle" fontSize="10" fontWeight="700" fill="#b45309">• Call to Action</text>

      <text x="222" y="92" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">→</text>
      <text x="438" y="92" textAnchor="middle" fontSize="14" fontWeight="700" fill="#64748b">→</text>
    </svg>
  );
}

function SvgConditionalsTimeline() {
  return (
    <svg viewBox="0 0 660 165" className="w-full h-auto" role="img" aria-label="เส้นเวลาเปรียบเทียบประโยคเงื่อนไข If-Clause">
      <rect x="10" y="8" width="640" height="149" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
      {[
        { y: 34, label: 'Type 0 (จริงเสมอ)', rule: 'If + V₁ , V₁', c: '#475569' },
        { y: 60, label: 'Type 1 (เป็นไปได้)', rule: 'If + V₁ , will + V₁', c: '#0f766e' },
        { y: 86, label: 'Type 2 (สมมติปัจจุบัน)', rule: 'If + V₂ / were , would + V₁', c: '#16324f' },
        { y: 112, label: 'Type 3 (สมมติอดีต)', rule: 'If + had V₃ , would have + V₃', c: '#be185d' },
        { y: 138, label: 'Mixed (อดีต → ปัจจุบัน)', rule: 'If + had V₃ , would + V₁ (now)', c: '#b45309' },
      ].map((r) => (
        <g key={r.label}>
          <rect x="26" y={r.y - 14} width="178" height="22" rx="5" fill={r.c} fillOpacity="0.12" />
          <text x="36" y={r.y + 1} fontSize="10.5" fontWeight="700" fill={r.c}>{r.label}</text>
          <text x="220" y={r.y + 1} fontSize="11" fontFamily="monospace" fontWeight="700" fill="#1e293b">{r.rule}</text>
        </g>
      ))}
    </svg>
  );
}

function SvgEraLine() {
  return (
    <svg viewBox="0 0 660 135" className="w-full h-auto" role="img" aria-label="เส้นเทียบศักราชไทยและสากลกับ พ.ศ. 2475">
      <rect x="10" y="8" width="640" height="119" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
      <text x="330" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="#16324f">เทียบปีเปลี่ยนแปลงการปกครอง พ.ศ. 2475 กับศักราชต่าง ๆ</text>
      {[
        { x: 26, title: 'ค.ศ. (สากล)', val: '1932', formula: 'พ.ศ. − 543', c: '#16324f' },
        { x: 184, title: 'ม.ศ. (มหาศักราช)', val: '1854', formula: 'พ.ศ. − 621', c: '#0f766e' },
        { x: 342, title: 'จ.ศ. (จุลศักราช)', val: '1294', formula: 'พ.ศ. − 1181', c: '#b45309' },
        { x: 500, title: 'ร.ศ. (รัตนโกสินทรศก)', val: '151', formula: 'พ.ศ. − 2324', c: '#be185d' },
      ].map((e) => (
        <g key={e.title}>
          <rect x={e.x} y="44" width="136" height="68" rx="9" fill={e.c} fillOpacity="0.1" stroke={e.c} strokeWidth="1.6" />
          <text x={e.x + 68} y="64" textAnchor="middle" fontSize="10" fontWeight="700" fill={e.c}>{e.title}</text>
          <text x={e.x + 68} y="86" textAnchor="middle" fontSize="16" fontWeight="800" fill="#0f172a">{e.val}</text>
          <text x={e.x + 68} y="103" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#475569">{e.formula}</text>
        </g>
      ))}
    </svg>
  );
}

function SvgAnnouncementLayout() {
  return (
    <svg viewBox="0 0 660 215" className="w-full h-auto" role="img" aria-label="ผังองค์ประกอบการเขียนประกาศทางการ 6 ส่วน">
      <rect x="140" y="10" width="380" height="195" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.6" />
      <rect x="200" y="22" width="260" height="22" rx="4" fill="#16324f" fillOpacity="0.1" />
      <text x="330" y="37" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#16324f">1. ประกาศ [ชื่อหน่วยงาน]</text>
      <text x="330" y="57" textAnchor="middle" fontSize="10" fontWeight="700" fill="#be185d">2. เรื่อง [ระบุสั้นชัดเจนว่าเรื่องอะไร]</text>
      <line x1="175" y1="65" x2="485" y2="65" stroke="#e2e8f0" strokeWidth="1.2" />
      <rect x="175" y="73" width="310" height="22" rx="4" fill="#f8fafc" stroke="#cbd5e1" />
      <text x="184" y="88" fontSize="9.5" fill="#334155">3. เหตุผล/ที่มา: ด้วย / เนื่องจาก …</text>
      <rect x="175" y="101" width="310" height="44" rx="4" fill="#0f766e" fillOpacity="0.08" stroke="#0f766e" strokeOpacity="0.4" />
      <text x="184" y="119" fontSize="9.5" fontWeight="700" fill="#0f766e">4. เนื้อความรายละเอียด (5W1H):</text>
      <text x="184" y="135" fontSize="9" fill="#334155">ใคร · ทำอะไร · ที่ไหน · วันเวลา · อย่างไร · ติดต่อสอบถาม</text>
      <text x="330" y="162" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#475569">5. ประกาศ ณ วันที่ … เดือน … พ.ศ. 2569</text>
      <text x="415" y="180" textAnchor="middle" fontSize="9.5" fill="#334155">(ลงชื่อ) …………………</text>
      <text x="415" y="194" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#16324f">6. (ชื่อ–สกุล) + ตำแหน่ง</text>
    </svg>
  );
}

function SvgNernstConc() {
  return (
    <svg viewBox="0 0 660 208" className="w-full h-auto" role="img" aria-label="เซลล์ความเข้มข้นและกราฟสมการ Nernst">
      <rect x="8" y="8" width="644" height="192" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
      {/* Left: Concentration cell */}
      <text x="176" y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#16324f">เซลล์ความเข้มข้น (Cu | Cu²⁺ 0.01 M || 1.0 M | Cu)</text>
      {/* Anode beaker (bar on outer left) */}
      <rect x="34" y="92" width="122" height="74" rx="6" fill="#0f766e" fillOpacity="0.1" stroke="#0f766e" strokeWidth="1.6" />
      <rect x="44" y="64" width="16" height="82" rx="3" fill="#b45309" stroke="#78350f" strokeWidth="1.3" />
      <text x="108" y="124" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0f766e">เจือจาง</text>
      <text x="108" y="138" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#0f766e">0.01 M</text>
      <text x="108" y="155" textAnchor="middle" fontSize="8.2" fill="#334155">Cu → Cu²⁺+2e⁻</text>
      <text x="95" y="185" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#be185d">Anode (−) ละลาย</text>
      {/* Cathode beaker (bar on outer right) */}
      <rect x="196" y="92" width="122" height="74" rx="6" fill="#0f766e" fillOpacity="0.26" stroke="#0f766e" strokeWidth="1.6" />
      <rect x="292" y="64" width="16" height="82" rx="3" fill="#b45309" stroke="#78350f" strokeWidth="1.3" />
      <text x="244" y="124" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#16324f">เข้มข้น</text>
      <text x="244" y="138" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#16324f">1.0 M</text>
      <text x="244" y="155" textAnchor="middle" fontSize="8.2" fill="#1e293b">Cu²⁺+2e⁻ → Cu</text>
      <text x="257" y="185" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#0f766e">Cathode (+) เกาะเพิ่ม</text>
      {/* Wire & voltmeter */}
      <path d="M 52 64 L 52 49 L 300 49 L 300 64" fill="none" stroke="#16324f" strokeWidth="2" />
      <circle cx="176" cy="49" r="19" fill="#ffffff" stroke="#16324f" strokeWidth="1.8" />
      <text x="176" y="52.5" textAnchor="middle" fontSize="8.8" fontWeight="800" fill="#16324f">+0.06V</text>
      <text x="114" y="44" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#be185d">e⁻ →</text>
      {/* Salt bridge */}
      <path d="M 140 107 L 140 80 L 212 80 L 212 107" fill="none" stroke="#475569" strokeWidth="10" strokeLinecap="round" strokeOpacity="0.32" />
      <rect x="150" y="72" width="52" height="15" rx="7" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
      <text x="176" y="82.5" textAnchor="middle" fontSize="7.8" fontWeight="700" fill="#334155">สะพานเกลือ</text>

      {/* Divider */}
      <line x1="340" y1="24" x2="340" y2="188" stroke="#cbd5e1" strokeDasharray="4 3" />

      {/* Right: Nernst Graph */}
      <text x="496" y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#16324f">กราฟ Nernst: E_cell = E°cell − (0.0592/n) log Q</text>
      <line x1="376" y1="142" x2="614" y2="142" stroke="#475569" strokeWidth="1.6" />
      <line x1="420" y1="53" x2="420" y2="169" stroke="#475569" strokeWidth="1.6" />
      <text x="619" y="145.5" fontSize="9.2" fontWeight="700" fill="#334155">log Q</text>
      <text x="420" y="46" textAnchor="middle" fontSize="9.2" fontWeight="700" fill="#334155">E_cell (V)</text>
      <line x1="386" y1="68" x2="604" y2="162" stroke="#be185d" strokeWidth="2.6" />
      <circle cx="420" cy="82.7" r="4.5" fill="#16324f" />
      <text x="432" y="76" fontSize="8.9" fontWeight="700" fill="#16324f">E°cell (Q = 1, log Q = 0)</text>
      <circle cx="557.6" cy="142" r="4.5" fill="#be185d" />
      <line x1="557.6" y1="137" x2="574" y2="123" stroke="#be185d" strokeWidth="1" strokeDasharray="2 2" />
      <text x="588" y="119" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#be185d">สมดุล: Q = K (E = 0)</text>
      <text x="506" y="185" textAnchor="middle" fontSize="9.2" fontWeight="600" fill="#0f766e">ความชัน (Slope) = −0.0592 / n ที่ 25°C</text>
    </svg>
  );
}

function SvgRustingCathodic() {
  return (
    <svg viewBox="0 0 660 202" className="w-full h-auto" role="img" aria-label="กลไกสนิมเหล็กบนหยดน้ำและการป้องกันด้วย Sacrificial Anode">
      <rect x="8" y="8" width="644" height="186" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
      {/* Left: Rust droplet */}
      <text x="172" y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#16324f">กลไกสนิมเหล็กในหยดน้ำ (Corrosion Droplet)</text>
      <rect x="30" y="134" width="284" height="28" rx="4" fill="#64748b" />
      <text x="172" y="152" textAnchor="middle" fontSize="10" fontWeight="700" fill="#f8fafc">แผ่นเหล็ก (Fe)</text>
      <path d="M 52 134 Q 172 34 292 134 Z" fill="#0ea5e9" fillOpacity="0.18" stroke="#0284c7" strokeWidth="1.8" />
      {/* Anode center */}
      <circle cx="172" cy="131" r="5.5" fill="#be185d" />
      <text x="172" y="106" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#be185d">กลางหยดน้ำ (O₂ น้อย)</text>
      <text x="172" y="119" textAnchor="middle" fontSize="8.3" fill="#1e293b">Anode: Fe → Fe²⁺ + 2e⁻</text>
      {/* Cathode rim labels above droplet arch */}
      <circle cx="70" cy="130" r="4.8" fill="#ec4899" />
      <circle cx="274" cy="130" r="4.8" fill="#ec4899" />
      <line x1="66" y1="80" x2="70" y2="123" stroke="#0f766e" strokeWidth="1" strokeDasharray="2 2" />
      <line x1="276" y1="80" x2="274" y2="123" stroke="#0f766e" strokeWidth="1" strokeDasharray="2 2" />
      <text x="66" y="61" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#0f766e">O₂ มาก (ขอบ)</text>
      <text x="66" y="74" textAnchor="middle" fontSize="8.2" fontWeight="600" fill="#be185d">OH⁻ สีชมพู!</text>
      <text x="276" y="61" textAnchor="middle" fontSize="8.6" fontWeight="700" fill="#0f766e">Cathode (ขอบ)</text>
      <text x="276" y="74" textAnchor="middle" fontSize="7.9" fill="#1e293b">O₂+2H₂O+4e⁻→4OH⁻</text>
      <text x="172" y="182" textAnchor="middle" fontSize="9" fontWeight="600" fill="#b45309">Fe²⁺ + O₂ + H₂O → Fe₂O₃·nH₂O (สนิมสีน้ำตาลแดง)</text>

      {/* Divider */}
      <line x1="340" y1="24" x2="340" y2="178" stroke="#cbd5e1" strokeDasharray="4 3" />

      {/* Right: Zn vs Sn */}
      <text x="498" y="27" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#16324f">เมื่อผิวเคลือบเป็นรอยขีดข่วน: Zn vs Sn</text>
      {/* Zn box */}
      <rect x="358" y="48" width="132" height="124" rx="8" fill="#0f766e" fillOpacity="0.08" stroke="#0f766e" strokeWidth="1.5" />
      <text x="424" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f766e">Galvanized (Zn)</text>
      <rect x="372" y="98" width="104" height="22" fill="#64748b" />
      <rect x="372" y="86" width="44" height="12" fill="#14b8a6" />
      <rect x="432" y="86" width="44" height="12" fill="#14b8a6" />
      <text x="424" y="113" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">Fe (ปลอดภัย!)</text>
      <text x="424" y="139" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#0f766e">Zn (−0.76 V) &lt; Fe (−0.44 V)</text>
      <text x="424" y="155" textAnchor="middle" fontSize="8.5" fill="#334155">Zn ยอมผุแทนเหล็ก ✓</text>

      {/* Sn box */}
      <rect x="506" y="48" width="132" height="124" rx="8" fill="#be185d" fillOpacity="0.08" stroke="#be185d" strokeWidth="1.5" />
      <text x="572" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="#be185d">Tinplate (Sn)</text>
      <rect x="520" y="98" width="104" height="22" fill="#64748b" />
      <rect x="520" y="86" width="44" height="12" fill="#d97706" />
      <rect x="580" y="86" width="44" height="12" fill="#d97706" />
      <text x="572" y="113" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">Fe (ผุเร็ว!)</text>
      <text x="572" y="139" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#be185d">Sn (−0.14 V) &gt; Fe (−0.44 V)</text>
      <text x="572" y="155" textAnchor="middle" fontSize="8.5" fill="#334155">Fe ผุแทนดีบุกเร็วขึ้น ✗</text>
    </svg>
  );
}

function SvgSentenceErrors() {
  return (
    <svg viewBox="0 0 660 185" className="w-full h-auto" role="img" aria-label="สรุปข้อผิดพลาดประโยค Run-on Fragment และ Dangling Modifier">
      <rect x="8" y="8" width="644" height="169" rx="10" fill="#f8fafc" stroke="#e2e8f0" />
      {/* Card 1: Run-on */}
      <rect x="22" y="24" width="198" height="138" rx="9" fill="#16324f" fillOpacity="0.07" stroke="#16324f" strokeWidth="1.6" />
      <text x="121" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#16324f">1. Run-on / Comma Splice</text>
      <text x="121" y="65" textAnchor="middle" fontSize="8.8" fill="#475569">2 ประโยค S+V ชนกัน / ใช้ , เดี่ยว</text>
      <rect x="32" y="75" width="178" height="30" rx="5" fill="#fff1f2" stroke="#fda4af" />
      <text x="121" y="94" textAnchor="middle" fontSize="8.6" fontWeight="600" fill="#be123c">✗ It rained, we stayed home.</text>
      <rect x="32" y="112" width="178" height="38" rx="5" fill="#f0fdfa" stroke="#5eead4" />
      <text x="121" y="128" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0f766e">แก้ 4 ทาง: (.) · (;) · , FANBOYS</text>
      <text x="121" y="142" textAnchor="middle" fontSize="8.5" fill="#1e293b">✓ It rained; we stayed home.</text>

      {/* Card 2: Fragment */}
      <rect x="231" y="24" width="198" height="138" rx="9" fill="#b45309" fillOpacity="0.08" stroke="#b45309" strokeWidth="1.6" />
      <text x="330" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#b45309">2. Sentence Fragment</text>
      <text x="330" y="65" textAnchor="middle" fontSize="8.8" fill="#475569">ขาด S / ขาด V แท้ / ติด Because ลอย</text>
      <rect x="241" y="75" width="178" height="30" rx="5" fill="#fff1f2" stroke="#fda4af" />
      <text x="330" y="94" textAnchor="middle" fontSize="8.6" fontWeight="600" fill="#be123c">✗ Because the library closed.</text>
      <rect x="241" y="112" width="178" height="38" rx="5" fill="#f0fdfa" stroke="#5eead4" />
      <text x="330" y="128" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0f766e">เชื่อมประโยคหลัก / ตัดคำรอง</text>
      <text x="330" y="142" textAnchor="middle" fontSize="8.5" fill="#1e293b">✓ The library closed.</text>

      {/* Card 3: Dangling */}
      <rect x="440" y="24" width="198" height="138" rx="9" fill="#be185d" fillOpacity="0.08" stroke="#be185d" strokeWidth="1.6" />
      <text x="539" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#be185d">3. Dangling Modifier</text>
      <text x="539" y="65" textAnchor="middle" fontSize="8.8" fill="#475569">วลีหน้าไม่ตรงกับประธานหลัง comma</text>
      <rect x="450" y="75" width="178" height="30" rx="5" fill="#fff1f2" stroke="#fda4af" />
      <text x="539" y="94" textAnchor="middle" fontSize="8.4" fontWeight="600" fill="#be123c">✗ Walking home, the bell rang.</text>
      <rect x="450" y="112" width="178" height="38" rx="5" fill="#f0fdfa" stroke="#5eead4" />
      <text x="539" y="128" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0f766e">แก้ผู้กระทำให้ตรง (ไม่เพิ่มเนื้อหา!)</text>
      <text x="539" y="142" textAnchor="middle" fontSize="8.2" fill="#1e293b">✓ While I walked home, the bell…</text>
    </svg>
  );
}

function renderSvgById(id: string): React.ReactNode {
  switch (id) {
    case 'math-skewness':
      return <SvgSkewness />;
    case 'math-boxplot':
      return <SvgBoxplot />;
    case 'math-normal-curve':
      return <SvgNormalCurve />;
    case 'phy-thomson-millikan':
      return <SvgThomsonMillikan />;
    case 'phy-rutherford-blackbody':
      return <SvgRutherfordBlackbody />;
    case 'phy-bohr-series':
      return <SvgBohrSeries />;
    case 'phy-photoelectric-xray':
      return <SvgPhotoelectricXray />;
    case 'phy-compton':
      return <SvgCompton />;
    case 'chem-galvanic':
      return <SvgGalvanic />;
    case 'chem-nernst-conc':
      return <SvgNernstConc />;
    case 'chem-electrolytic':
      return <SvgElectrolytic />;
    case 'chem-rusting-cathodic':
      return <SvgRustingCathodic />;
    case 'bio-cladogram':
      return <SvgCladogram />;
    case 'bio-plant-alt':
      return <SvgPlantAlt />;
    case 'bio-animal-bodyplan':
      return <SvgAnimalBodyplan />;
    case 'cs-data-cycle':
      return <SvgDataScienceCycle />;
    case 'eng-essay-structure':
      return <SvgEssayStructure />;
    case 'eng-sentence-errors':
      return <SvgSentenceErrors />;
    case 'eng-conditionals-timeline':
      return <SvgConditionalsTimeline />;
    case 'his-era-line':
      return <SvgEraLine />;
    case 'thai-announcement-layout':
      return <SvgAnnouncementLayout />;
    default:
      return null;
  }
}

export function getTopicDiagrams(topicId: string): DiagramMeta[] {
  return TOPIC_DIAGRAM_MAP[topicId] ?? [];
}

export function TopicDiagrams({ topicId }: { topicId: string }) {
  const diagrams = getTopicDiagrams(topicId);
  if (diagrams.length === 0) return null;

  return (
    <section className="space-y-3 border-t border-slate-100 pt-6">
      <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
        <ImageIcon className="h-4 w-4 text-[#16324f]" aria-hidden="true" />
        แผนภาพประกอบความเข้าใจ
      </h3>
      {diagrams.map((d) => (
        <figure key={d.id} className="rounded-xl border border-slate-200 bg-white p-3.5 sm:p-4 space-y-2.5">
          <p className="text-xs font-bold text-[#16324f]">{d.title}</p>
          <div className="overflow-x-auto">
            <div className="min-w-[520px] sm:min-w-0">{renderSvgById(d.id)}</div>
          </div>
          <figcaption className="text-[11px] sm:text-xs leading-relaxed text-slate-600 border-t border-slate-100 pt-2">
            {d.caption}
          </figcaption>
        </figure>
      ))}
    </section>
  );
}
