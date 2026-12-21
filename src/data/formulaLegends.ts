export interface FormulaVar {
  symbol: string;
  meaning: string;
  unit?: string;
}

/**
 * Variable meaning dictionaries for every formula rendered in lesson sections.
 * Looked up by `${topicId}:${sectionIndex}` (fallback to formula substring matching).
 */
export const FORMULA_LEGENDS_BY_KEY: Record<string, FormulaVar[]> = {
  'math-mean:0': [
    { symbol: 'x̄', meaning: 'ค่าเฉลี่ยเลขคณิต (Arithmetic Mean)', unit: 'ตามหน่วยข้อมูล' },
    { symbol: 'x₁, x₂, …, xₙ', meaning: 'ค่าของข้อมูลแต่ละตัวตั้งแต่ตัวที่ 1 ถึงตัวที่ n' },
    { symbol: 'n', meaning: 'จำนวนข้อมูลทั้งหมดในชุดข้อมูล', unit: 'ตัว / คน' },
    { symbol: 'Σx', meaning: 'ผลรวมของข้อมูลทุกตัวรวมกัน (เท่ากับ n · x̄)' },
  ],
  'math-mean:1': [
    { symbol: 'x̄ใหม่', meaning: 'ค่าเฉลี่ยเลขคณิตใหม่หลังแก้ไขค่าที่บันทึกผิด' },
    { symbol: 'x̄เดิม', meaning: 'ค่าเฉลี่ยเลขคณิตเดิมก่อนแก้ไข' },
    { symbol: 'N', meaning: 'จำนวนข้อมูลทั้งหมด' },
    { symbol: 'xผิด', meaning: 'ค่าที่บันทึกผิดเดิม (ต้องลบออก)' },
    { symbol: 'xถูก', meaning: 'ค่าที่ถูกต้องจริง (ต้องบวกกลับเข้าไป)' },
  ],
  'math-mean:2': [
    { symbol: 'x̄รวม', meaning: 'ค่าเฉลี่ยเลขคณิตรวมหรือถ่วงน้ำหนักของทุกกลุ่ม' },
    { symbol: 'n₁, n₂, …', meaning: 'จำนวนข้อมูล (หรือค่าน้ำหนัก wᵢ) ในแต่ละกลุ่ม', unit: 'ตัว / คน' },
    { symbol: 'x̄₁, x̄₂, …', meaning: 'ค่าเฉลี่ยเลขคณิตของกลุ่มที่ 1, 2, …' },
  ],
  'math-mean-grouped:0': [
    { symbol: 'x̄', meaning: 'ค่าเฉลี่ยเลขคณิตจากตารางแจกแจงความถี่' },
    { symbol: 'fᵢ', meaning: 'ความถี่ (จำนวนข้อมูล) ในอันตรภาคชั้นที่ i', unit: 'ตัว / คน' },
    { symbol: 'xᵢ', meaning: 'จุดกึ่งกลางชั้นที่ i = (ขอบล่าง + ขอบบน) / 2' },
    { symbol: 'N', meaning: 'ความถี่รวมทั้งหมด (N = Σfᵢ)', unit: 'ตัว / คน' },
  ],
  'math-mean-grouped:1': [
    { symbol: 'A', meaning: 'ค่าเฉลี่ยสมมติ (มักเลือกจุดกึ่งกลางชั้นที่อยู่ตรงกลางหรือ f สูงสุด)' },
    { symbol: 'I', meaning: 'ความกว้างของอันตรภาคชั้น (ขอบบน − ขอบล่าง)' },
    { symbol: 'dᵢ', meaning: 'ค่ารหัสเบี่ยงเบน = (xᵢ − A) / I (เป็นจำนวนเต็ม ..., −1, 0, +1, ...)' },
    { symbol: 'fᵢ, N', meaning: 'ความถี่ของชั้นที่ i และความถี่รวมทั้งหมด N = Σfᵢ' },
  ],
  'math-mean-grouped:2': [
    { symbol: 'ȳ', meaning: 'ค่าเฉลี่ยของข้อมูลชุดใหม่หลังแปลง y = ax + b' },
    { symbol: 'a, b', meaning: 'ค่าคงที่ที่ใช้คูณ (a) และบวกเพิ่ม (b) กับข้อมูลทุกตัว' },
    { symbol: 'Med, Mo', meaning: 'มัธยฐาน (Median) และฐานนิยม (Mode) ใช้เทียบความเบ้กับ x̄' },
  ],
  'math-position:1': [
    { symbol: 'Qₖ', meaning: 'ควอร์ไทล์ที่ k (แบ่งข้อมูลเป็น 4 ส่วนเท่า ๆ กัน, k = 1, 2, 3)' },
    { symbol: 'Dₖ', meaning: 'เดไซล์ที่ k (แบ่งข้อมูลเป็น 10 ส่วนเท่า ๆ กัน, k = 1–9)' },
    { symbol: 'Pₖ', meaning: 'เปอร์เซ็นไทล์ที่ k (แบ่งข้อมูลเป็น 100 ส่วนเท่า ๆ กัน, k = 1–99)' },
    { symbol: 'N', meaning: 'จำนวนข้อมูลดิบทั้งหมด (ต้องเรียงน้อย → มากก่อนเสมอ)', unit: 'ตัว' },
  ],
  'math-position:2': [
    { symbol: 'r', meaning: 'อันดับเปอร์เซ็นไทล์ที่ข้อมูลนั้นตกอยู่ (Pᵣ)' },
    { symbol: 'Pos', meaning: 'ลำดับตำแหน่งของข้อมูลที่สนใจเมื่อเรียงจากน้อยไปมาก' },
    { symbol: 'N', meaning: 'จำนวนข้อมูลดิบทั้งหมด' },
  ],
  'math-position-grouped:0': [
    { symbol: 'Pos', meaning: 'ตำแหน่งข้อมูลจากตารางแจกแจงความถี่ = (r · N) / m' },
    { symbol: 'm', meaning: 'จำนวนส่วนแบ่ง (Q = 4, D = 10, P = 100)' },
    { symbol: 'L', meaning: 'ขอบล่างที่แท้จริงของชั้นที่ตำแหน่งตกอยู่ (เช่น 10–19 → L = 9.5)' },
    { symbol: 'Fก่อน', meaning: 'ความถี่สะสมของทุกชั้นก่อนหน้าชั้นเป้าหมาย' },
    { symbol: 'f, I', meaning: 'ความถี่ของชั้นเป้าหมาย (f) และความกว้างอันตรภาคชั้น (I)' },
  ],
  'math-position-grouped:2': [
    { symbol: 'Pos', meaning: 'ตำแหน่งโดยประมาณของค่าคะแนน x ภายในตารางความถี่' },
    { symbol: 'Fก่อน, f', meaning: 'ความถี่สะสมก่อนชั้นเป้าหมาย และความถี่ของชั้นเป้าหมาย' },
    { symbol: 'x, L, I', meaning: 'คะแนนที่สนใจ, ขอบล่างจริงของชั้นนั้น, และความกว้างชั้น' },
    { symbol: 'r', meaning: 'อันดับเปอร์เซ็นไทล์ของคะแนน x = (Pos / N) × 100' },
  ],
  'math-abs-dispersion:0': [
    { symbol: 'R', meaning: 'พิสัย = ค่าสูงสุด (x_max) − ค่าต่ำสุด (x_min)' },
    { symbol: 'IQR', meaning: 'พิสัยระหว่างควอร์ไทล์ = Q₃ − Q₁ (ช่วงกลาง 50%)' },
    { symbol: 'Q.D.', meaning: 'ส่วนเบี่ยงเบนควอร์ไทล์ = (Q₃ − Q₁) / 2' },
    { symbol: 'Q₁, Q₃', meaning: 'ควอร์ไทล์ที่ 1 และควอร์ไทล์ที่ 3' },
  ],
  'math-abs-dispersion:1': [
    { symbol: 'M.D.', meaning: 'ส่วนเบี่ยงเบนเฉลี่ย (Mean Deviation)' },
    { symbol: 'fᵢ', meaning: 'ความถี่ของข้อมูลหรือชั้นที่ i (ข้อมูลดิบใช้ fᵢ = 1)' },
    { symbol: 'xᵢ, x̄', meaning: 'ค่าข้อมูล/จุดกึ่งกลางชั้น และค่าเฉลี่ยเลขคณิต' },
    { symbol: 'N', meaning: 'จำนวนข้อมูลทั้งหมด' },
  ],
  'math-abs-dispersion:2': [
    { symbol: 'Rᵧ, Q.D.ᵧ, M.D.ᵧ', meaning: 'ค่าวัดการกระจายสัมบูรณ์ชุดใหม่หลังแปลง y = ax + b' },
    { symbol: '|a|', meaning: 'ค่าสัมบูรณ์ของตัวคูณหน้า x (ส่วนค่าบวก b ไม่กระทบการกระจาย)' },
  ],
  'math-variance-sd:0': [
    { symbol: 'σ², σ', meaning: 'ความแปรปรวนและส่วนเบี่ยงเบนมาตรฐานของประชากร (หารด้วย N)' },
    { symbol: 's², s', meaning: 'ความแปรปรวนและส่วนเบี่ยงเบนมาตรฐานของกลุ่มตัวอย่าง (หารด้วย n − 1)' },
    { symbol: 'μ, x̄', meaning: 'ค่าเฉลี่ยของประชากร (μ) และของกลุ่มตัวอย่าง (x̄)' },
    { symbol: 'N, n', meaning: 'ขนาดประชากร (N) และขนาดกลุ่มตัวอย่าง (n)' },
  ],
  'math-variance-sd:1': [
    { symbol: 'Σx²', meaning: 'ผลรวมของข้อมูลแต่ละตัวยกกำลังสอง (หรือ Σfᵢxᵢ² สำหรับตาราง)' },
    { symbol: 'μ, x̄', meaning: 'ค่าเฉลี่ยของข้อมูลชุดนั้น' },
    { symbol: 'N, n', meaning: 'ขนาดประชากร (N) หรือกลุ่มตัวอย่าง (n)' },
  ],
  'math-variance-sd:2': [
    { symbol: 'sᵧ, sᵧ²', meaning: 'SD และความแปรปรวนใหม่หลังแปลง y = ax + b' },
    { symbol: '|a|, a²', meaning: 'SD คูณด้วย |a| · ความแปรปรวนคูณด้วย a² (ค่า +b ไม่มีผล)' },
    { symbol: 'n', meaning: 'จำนวนพจน์สำหรับสูตรลัดเลขเรียงติดกัน σ² = (n² − 1) / 12' },
  ],
  'math-rel-dispersion:1': [
    { symbol: 'C.V.', meaning: 'สัมประสิทธิ์การแปรผัน = s / x̄ (หรือ × 100%)', unit: 'ไม่มีหน่วย / %' },
    { symbol: 'sₓ, x̄', meaning: 'ส่วนเบี่ยงเบนมาตรฐานและค่าเฉลี่ยของข้อมูลเดิม x' },
    { symbol: 'a, b', meaning: 'ค่าคงที่ในการแปลง y = ax + b (บวก b ทำให้ C.V. เปลี่ยน!)' },
  ],
  'math-zscore:0': [
    { symbol: 'Z', meaning: 'ค่ามาตรฐาน (Z-score) บอกว่าห่างจากค่าเฉลี่ยกี่เท่าของ SD', unit: 'ไม่มีหน่วย' },
    { symbol: 'x', meaning: 'คะแนนดิบของข้อมูลที่ต้องการเทียบ' },
    { symbol: 'x̄, s', meaning: 'ค่าเฉลี่ยเลขคณิตและส่วนเบี่ยงเบนมาตรฐานของกลุ่ม (หรือ μ, σ)' },
    { symbol: 'ΣZ', meaning: 'ผลรวมค่ามาตรฐานทุกตัวในชุดข้อมูล = 0 เสมอ' },
  ],
  'math-zscore:1': [
    { symbol: 'x₁, x₂', meaning: 'คะแนนดิบ 2 ค่าที่ทราบคู่ค่ามาตรฐาน' },
    { symbol: 'Z₁, Z₂', meaning: 'ค่ามาตรฐานที่สอดคล้องกับคะแนน x₁ และ x₂' },
    { symbol: 's', meaning: 'ส่วนเบี่ยงเบนมาตรฐานของชุดข้อมูล' },
  ],
  'math-zscore:2': [
    { symbol: 'T', meaning: 'คะแนนมาตรฐาน T-score (แปลงจาก Z เพื่อเลี่ยงเลขติดลบและทศนิยม)' },
    { symbol: 'Z', meaning: 'ค่ามาตรฐาน (Z-score) ของคะแนนนั้น' },
  ],
  'phy-electron-millikan:0': [
    { symbol: 'q/m', meaning: 'อัตราส่วนประจุต่อมวลของอิเล็กตรอน (ค่าคงที่ทอมสัน)', unit: 'C/kg' },
    { symbol: 'E', meaning: 'ขนาดสนามไฟฟ้าตั้งฉากกับสนามแม่เหล็ก', unit: 'N/C หรือ V/m' },
    { symbol: 'B', meaning: 'ขนาดสนามแม่เหล็ก', unit: 'T (เทสลา)' },
    { symbol: 'R', meaning: 'รัศมีความโค้งทางเดินอิเล็กตรอนในสนามแม่เหล็ก', unit: 'm' },
    { symbol: 'v', meaning: 'อัตราเร็วอิเล็กตรอน (เมื่อวิ่งตรง v = E/B)', unit: 'm/s' },
    { symbol: 'V', meaning: 'ความต่างศักย์ที่ใช้เร่งอิเล็กตรอน', unit: 'V (โวลต์)' },
  ],
  'phy-electron-millikan:1': [
    { symbol: 'q', meaning: 'ประจุไฟฟ้าสุทธิบนหยดน้ำมัน (q = Ne)', unit: 'C (คูลอมบ์)' },
    { symbol: 'N', meaning: 'จำนวนอิเล็กตรอนที่เกาะติดบนหยดน้ำมัน', unit: 'ตัว (จำนวนเต็ม)' },
    { symbol: 'e', meaning: 'ประจุอิเล็กตรอน 1 ตัว = 1.6 × 10⁻¹⁹', unit: 'C' },
    { symbol: 'E, V, d', meaning: 'สนามไฟฟ้า (E = V/d), ความต่างศักย์ (V), ระยะห่างแผ่นโลหะ (d)', unit: 'V/m, V, m' },
    { symbol: 'm, g', meaning: 'มวลหยดน้ำมัน (kg) และความเร่งโน้มถ่วงโลก (≈ 9.8 หรือ 10)', unit: 'kg, m/s²' },
  ],
  'phy-rutherford-blackbody:0': [
    { symbol: 'm, v', meaning: 'มวล (≈ 6.64×10⁻²⁷ kg) และอัตราเร็วเริ่มต้นของอนุภาคแอลฟา', unit: 'kg, m/s' },
    { symbol: 'k', meaning: 'ค่าคงที่คูลอมบ์ = 9 × 10⁹', unit: 'N·m²/C²' },
    { symbol: 'q₁, q₂', meaning: 'ประจุแอลฟา (+2e) และประจุนิวเคลียสทองคำ (+79e)', unit: 'C' },
    { symbol: 'r', meaning: 'ระยะเข้าใกล้นิวเคลียสมากที่สุด (Closest Approach)', unit: 'm' },
  ],
  'phy-rutherford-blackbody:1': [
    { symbol: 'λ', meaning: 'ความยาวคลื่นแสงในอนุกรมบัลเมอร์ (ช่วงตามองเห็น)', unit: 'nm หรือ m' },
    { symbol: 'b', meaning: 'ค่าคงที่บัลเมอร์ = 364.56', unit: 'nm' },
    { symbol: 'n', meaning: 'ระดับพลังงานชั้นเริ่มต้นที่ตกลงมา n = 3, 4, 5, … (สู่ชั้น n = 2)' },
  ],
  'phy-rutherford-blackbody:2': [
    { symbol: 'λ_max', meaning: 'ความยาวคลื่นที่วัตถุดำแผ่รังสีเข้มสุด (ยอดกราฟ)', unit: 'm' },
    { symbol: 'T', meaning: 'อุณหภูมิสัมบูรณ์ของผิวดาวหรือวัตถุ (T = °C + 273)', unit: 'K (เคลวิน)' },
    { symbol: 'E', meaning: 'พลังงานของคลื่นแม่เหล็กไฟฟ้า / โฟตอน', unit: 'J (จูล)' },
    { symbol: 'n', meaning: 'จำนวนโฟตอนหรือเลขควอนตัม (n = 1, 2, 3, …)' },
    { symbol: 'h, f', meaning: 'ค่าคงที่พลังค์ (6.626×10⁻³⁴ J·s) และความถี่แสง (f)', unit: 'J·s, Hz' },
  ],
  'phy-bohr-series:0': [
    { symbol: 'rₙ', meaning: 'รัศมีวงโคจรอิเล็กตรอนชั้นที่ n ในอะตอมไฮโดรเจน', unit: 'm' },
    { symbol: 'vₙ', meaning: 'อัตราเร็วอิเล็กตรอนในวงโคจรชั้นที่ n', unit: 'm/s' },
    { symbol: 'Eₙ', meaning: 'ระดับพลังงานรวมของอิเล็กตรอนในชั้นที่ n (สถานะพื้น n=1 → −13.6)', unit: 'eV' },
    { symbol: 'n', meaning: 'เลขควอนตัมหลัก / ชั้นพลังงาน (n = 1, 2, 3, …)' },
  ],
  'phy-fh-xray-photo:0': [
    { symbol: 'e', meaning: 'ประจุอิเล็กตรอน = 1.6 × 10⁻¹⁹', unit: 'C' },
    { symbol: 'V', meaning: 'ความต่างศักย์ที่ใช้เร่งอิเล็กตรอนในหลอดรังสีเอกซ์', unit: 'V (โวลต์)' },
    { symbol: 'h, c', meaning: 'ค่าคงที่พลังค์ (6.626×10⁻³⁴ J·s) และอัตราเร็วแสง (3×10⁸ m/s)' },
    { symbol: 'λ_min', meaning: 'ความยาวคลื่นสั้นที่สุดของรังสีเอกซ์ (จุดตัดแกน X ของกราฟ)', unit: 'nm (หรือ m)' },
  ],
  'phy-duality-quantum:0': [
    { symbol: 'λ', meaning: 'ความยาวคลื่นสสารของเดอบรอยล์ (de Broglie wavelength)', unit: 'm' },
    { symbol: 'h', meaning: 'ค่าคงที่พลังค์ = 6.626 × 10⁻³⁴', unit: 'J·s' },
    { symbol: 'p = mv', meaning: 'โมเมนตัมของอนุภาค (มวล m × อัตราเร็ว v)', unit: 'kg·m/s' },
    { symbol: 'E_k, V', meaning: 'พลังงานจลน์ (J) และความต่างศักย์เร่งอนุภาคประจุ e (V)' },
  ],
  'phy-duality-quantum:1': [
    { symbol: 'Δx', meaning: 'ความไม่แน่นอนในการวัดตำแหน่งของอนุภาค', unit: 'm' },
    { symbol: 'Δp', meaning: 'ความไม่แน่นอนในการวัดโมเมนตัมของอนุภาค', unit: 'kg·m/s' },
    { symbol: 'ΔE', meaning: 'ความไม่แน่นอนของพลังงาน', unit: 'J' },
    { symbol: 'Δt', meaning: 'ช่วงเวลาที่อนุภาคอยู่ในสถานะนั้น', unit: 's' },
    { symbol: 'ħ', meaning: 'ค่าคงที่พลังค์แบบลดรูป (Reduced Planck = h / 2π)', unit: 'J·s' },
  ],
  'ah-unit7:2': [
    { symbol: 'Hardly / No sooner', meaning: 'คำเชิงลบขึ้นต้นประโยค ต้องสลับกริยาช่วย (Inversion)' },
    { symbol: 'S + V₃', meaning: 'เหตุการณ์ที่เกิดก่อน (Past Perfect: had + S + V₃)' },
    { symbol: 'S + V₂', meaning: 'เหตุการณ์ที่เกิดตามมาทีหลัง (Past Simple)' },
    { symbol: 'when / than', meaning: 'คู่คำเชื่อมบังคับ: Hardly…when / No sooner…than' },
  ],
};

export function getFormulaLegend(topicId: string, sectionIndex: number, formula?: string): FormulaVar[] | null {
  const direct = FORMULA_LEGENDS_BY_KEY[`${topicId}:${sectionIndex}`];
  if (direct) return direct;
  if (!formula) return null;
  if (formula.includes('Hardly had S + V₃')) {
    return FORMULA_LEGENDS_BY_KEY['ah-unit7:2'];
  }
  return null;
}
