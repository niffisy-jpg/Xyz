import type { Question, Topic } from '../types/study';

const TOPIC_FALLBACK_HINTS: Record<string, string> = {
  'math-mean': 'เปลี่ยน “ค่าเฉลี่ย” ให้เป็น “ผลรวม” ก่อนเสมอด้วย Σx = n · x̄ แล้วค่อยแก้ค่าผิดหรือรวมกลุ่มด้วยน้ำหนักจำนวนคน',
  'math-mean-grouped': 'หาจุดกึ่งกลางชั้น xᵢ = (Lᵢ + Uᵢ)/2 ก่อน หรือใช้ Coding dᵢ = (xᵢ − A)/I เพื่อย่อตัวเลข แล้วค่อยแทน x̄ = A + I·(Σfd/N)',
  'math-position': 'เรียงข้อมูลจากน้อยไปมากก่อนเสมอ แล้วใช้สูตรข้อมูลดิบ k(N+1)/m (Q: m=4, D: m=10, P: m=100)',
  'math-position-grouped': 'ตารางแจกแจงความถี่ใช้ตำแหน่ง kN/m (ไม่ใช่ N+1!) แล้วเช็กขอบล่างจริง L และความถี่สะสมก่อนชั้นนั้น (Fก่อน) ก่อนแทนสูตร',
  'math-abs-dispersion': 'เช็กว่าถาม R (xₘₐₓ − xₘᵢₙ), IQR (Q₃ − Q₁), Q.D. (หาร 2) หรือ M.D. (|x − x̄|); จำไว้ว่า +b ใน y = ax + b ไม่มีผลต่อการกระจาย!',
  'math-variance-sd': 'แยกให้ชัดว่าโจทย์ถามประชากร (หาร N) หรือกลุ่มตัวอย่าง (หาร n−1) และระวังว่า s² คูณ a² ส่วน s คูณ |a|',
  'math-rel-dispersion': 'ใช้เปรียบเทียบกลุ่มที่หน่วยหรือค่าเฉลี่ยต่างกัน สูตรหลักคือ C.V. = (s / x̄) × 100% — ยิ่งน้อยยิ่งเกาะกลุ่มสม่ำเสมอ',
  'math-zscore': 'เทียบต่างวิชาต้องแปลงเป็น Z = (x − x̄)/s ก่อนเสมอ อย่าเทียบคะแนนดิบตรง ๆ และจำว่าโค้งปกติสมมาตรมีพื้นที่รวม = 1',
  'phy-electron-millikan': 'เช็กสมดุลแรงให้ถูก: ถ้าวิ่งตรงใช้ qE = qvB → v = E/B ถ้าลอยนิ่งใช้ qE = mg โดย q = Ne และ E = V/d',
  'phy-rutherford-blackbody': 'อนุภาคแอลฟามี q = +2e; กฎของวีน λ_max·T = 2.9×10⁻³ m·K (อย่าลืมแปลง °C → K ด้วย +273!)',
  'phy-bohr-series': 'ใช้ Eₙ = −13.6/n² eV และอนุกรม Lyman→n=1 (UV), Balmer→n=2 (มองเห็น), Paschen→n=3 (IR) โดย ΔE(eV) = 1240/λ(nm)',
  'phy-fh-xray-photo': 'โฟโตอิเล็กทริก: E_kmax = hf − W = eV_s (ความเข้มเพิ่มเฉพาะจำนวน e⁻ ส่วนความถี่คุมพลังงานจลน์) รังสีเอกซ์: λ_min(nm) = 1240/V',
  'phy-duality-quantum': 'เดอบรอยล์ λ = h/p = h/(mv) = h/√(2mE_k); ยิ่งมวลหรือพลังงานมาก λ ยิ่งสั้น ส่วนคอมป์ตันหลังชน λ จะยาวขึ้น',
  'chem-ox-redox': 'จำกฎ ON: ธาตุอิสระ = 0, O = −2 (ยกเว้น H₂O₂ = −1, KO₂ = −½, OF₂ = +2), H = +1 (Metal Hydride = −1); สารอินทรีย์นับพันธะ C–H (−1) และ C–O (+1)',
  'chem-redox-types': 'สแกนหาธาตุอิสระโผล่ข้างเดียว = รีดอกซ์! ส่วน "ตัวออกซิไดส์" = ON ลด (รับ e⁻) และ "ตัวรีดิวซ์" = ON เพิ่ม (จ่าย e⁻) โดยตอบสารตั้งต้นฝั่งซ้ายเท่านั้น',
  'chem-balancing-redox': 'ดุลครึ่งปฏิกิริยาตามลำดับ (ธาตุหลัก → O เติม H₂O → H เติม H⁺ → ประจุเติม e⁻; เบสเติม OH⁻ สองฝั่ง) ไทเทรตใช้ n₁·M₁·V₁ = n₂·M₂·V₂',
  'chem-oa-ra-compare': 'เช็กสี 3 แก๊งในชีท: Fe³⁺+KI (K₃[Fe(CN)₆]→น้ำเงิน Fe²⁺, แป้ง→ม่วงดำ I₂, SCN⁻→แดงเลือด Fe³⁺), แฮโลเจนใน CCl₄ (Cl₂ ใส · Br₂ ส้ม · I₂ ม่วงชมพู), โครเมียม (ส้ม/เหลือง/เขียว)',
  'chem-galvanic': 'ขั้ว E° สูงกว่าเป็น Cathode (+) รับ e⁻, E° ต่ำกว่าเป็น Anode (−) จ่าย e⁻; ห้ามคูณโมลเข้าค่า E° และรวมต่างขั้นใช้ Latimer E°₃ = (n₁E°₁ + n₂E°₂)/n₃',
  'chem-spontaneity-nernst': 'เกิดเองได้เมื่อ E°cell > 0 (ΔG° = −nFE° < 0, K > 1); นอกสภาวะมาตรฐานใช้ Nernst E = E° − (0.0592/n) log Q โดยเซลล์ความเข้มข้นฝั่งเจือจางเป็น Anode (−)',
  'chem-electrolysis-apps': 'อิเล็กโทรลิติกมีขั้ว Anode (+) / Cathode (−); NaCl เข้มข้นได้ Cl₂ แทน O₂ เพราะ Overvoltage ของน้ำ! แยกน้ำได้ H₂:O₂ = 2:1',
  'chem-plating-faraday': 'ชุบโลหะ: ของถูกชุบ=Cathode (−), แท่งชุบ=Anode (+), ใช้ไฟ DC เท่านั้น! ฟาราเดย์ใช้ mol e⁻ = (I·t)/96,500 (t เป็นวินาที) และต่ออนุกรม n₁z₁ = n₂z₂',
  'chem-batteries-corrosion': 'ตะกั่ว-กรดตอนคายประจุกรดเจือจางลง (PbSO₄ เกิดทั้งคู่); สนิมเหล็ก Anode กลางหยดน้ำ/Cathode ขอบหยดน้ำ (OH⁻ ชมพู); กันสนิมต้องใช้โลหะที่ E° ต่ำกว่า Fe (Mg, Zn)',
  'bio-taxonomy': 'ลำดับขั้น K-P-C-O-F-G-S; ชื่อวิทยาศาสตร์พิมพ์ตัวเอียง (Genus ตัวใหญ่, species ตัวเล็ก) และ Clade แท้ (Monophyletic) ต้องรวมบรรพบุรุษและลูกหลานทั้งหมด',
  'bio-origin': 'แยกให้ออกระหว่าง Abiogenesis กับ Biogenesis (Pasteur), RNA World (ริโบไซม์เป็นทั้งตัวเร่งและสารพันธุกรรม) และ Endosymbiosis (ไมโทคอนเดรีย/คลอโรพลาสต์)',
  'bio-prokaryote': 'แยก Archaea กับ Bacteria ที่ผนังเซลล์ (Peptidoglycan มีใน Bacteria เท่านั้น!) และแกรมบวก(ม่วง/หนา) vs แกรมลบ(ชมพู/บาง+LPS)',
  'bio-protists': 'ดูออร์แกเนลล์และโครงสร้างเคลื่อนที่เด่น ๆ เช่น แฟลเจลลา ซีเลีย เท้าเทียม (Pseudopodia) และลักษณะการดำรงชีวิต (ออโตโทรฟ/เฮเทอโรโทรฟ)',
  'bio-plant': 'ไล่สายวิวัฒนาการ: ไม่มีท่อลำเลียง (Bryophyta: Gametophyte เด่น) → มีท่อไม่มีเมล็ด (Pterophyta) → เมล็ดเปลือย (Gymnosperm) → มีดอกผล (Angiosperm)',
  'bio-fungi': 'ผนังเซลล์ฟังไจเป็น Chitin (ไม่ใช่ Cellulose!) และแยกกลุ่มตามโครงสร้างสร้างสปอร์อาศัยเพศ: Zygomycota, Ascomycota, Basidiomycota',
  'bio-animal': 'เช็ก 3 เกณฑ์หลัก: สมมาตรร่างกาย, จำนวนชั้นเนื้อเยื่อ/ช่องลำตัว (Acoelomate / Pseudocoelomate / Coelomate) และลักษณะเด่นเฉพาะไฟลัม',
  'cs-intro-digital': 'แยก 4 เสาหลัก CT (D-P-A-A): ย่อยปัญหา / หารูปแบบซ้ำ / ตัดสิ่งไม่สำคัญออก (Abstraction) / ลำดับขั้นตอน; ไฟล์ Lossy เล็กลงแต่เสียข้อมูล',
  'cs-value-history': 'ไล่ระดับ DIKW: ข้อมูลดิบ (Data) → สารสนเทศมีบริบท (Information) → ความรู้เชื่อมโยง (Knowledge) → ปัญญาตัดสินใจ (Wisdom)',
  'cs-data-science': 'ลำดับ 5 ขั้น: ตั้งคำถาม → เก็บข้อมูล → สำรวจ/ล้างข้อมูล → วิเคราะห์ → สื่อสาร และระวัง Correlation ≠ Causation',
  'cs-collection': 'แยกข้อมูลปฐมภูมิ (เก็บเอง) vs ทุติยภูมิ (นำจากแหล่งอื่น), เชิงปริมาณ (คำนวณได้) vs เชิงคุณภาพ (บรรยาย/จัดหมวด)',
  'ah-unit7': 'เช็กบริบทสำนวนการเดินทางและโครงสร้าง Inversion หลังคำเชิงลบ (Hardly/No sooner... had + S + V₃) รวมถึงคำศัพท์ประจำ Unit 7',
  'ah-unit8': 'สังเกตความหมายคำศัพท์เรื่องอาหาร/รสชาติ/ไลฟ์สไตล์ และเช็กความสอดคล้องของรูปประโยคในบริบท (Collocation & Grammar)',
  'ah-unit9': 'จับใจความข่าวและจุดประสงค์ผู้เขียน (Fact vs Opinion) พร้อมตรวจคำศัพท์เรื่องสื่อ/สังคมและ Error Identification ทีละส่วน',
  'cc-conv-vocab': 'อ่านประโยคก่อนและหลังช่องว่างให้จบเพื่อดูอารมณ์ น้ำเสียงผู้พูด และคำเหมือน/คำตรงข้ามที่เข้ากับบริบทเมืองหรือสถานการณ์จริง',
  'cc-conditionals': 'เช็ก “เวลา” ของเงื่อนไขและผลลัพธ์: จริง/เป็นไปได้ (1st) · สมมติปัจจุบัน (2nd: were/V₂ + would V₁) · สมมติอดีต (3rd: had V₃ + would have V₃) · ข้ามเวลา (Mixed)',
  'cc-noun-clauses': 'ใน Noun Clause ต้องเรียงแบบ “ประโยคบอกเล่า (S + V)” ห้ามสลับ V มาหน้า S และห้ามมี do/does/did ซ้ำ รวมถึงเช็กเครื่องหมายวรรคตอนท้ายประโยค',
  'es-academic-structure': 'เช็ก Five-Paragraph Essay & Hamburger Model: Intro (Hook→Background→Thesis) → Body 1–3 (TS→E&E→CS) → Conclusion (Restate→Summary→Final Thought, ห้ามเพิ่มเรื่องใหม่!) และ Rule of Three',
  'es-outline-thesis': 'เช็ก Parallel Structure ให้ทั้ง 3 เหตุผลมีรูปไวยากรณ์เหมือนกันเป๊ะ (Noun / V-ing / to+V / Adj / V / Clause) และเขียน Outline เป็นประโยคสมบูรณ์ (S+V+.) เรียงตามลำดับใน Thesis',
  'es-coherence-transitions': 'จับสัญญาณเชื่อมโยงเพื่อแยกหน้าที่/เรียงประโยค: กว้าง→แคบ, ตามคำนาม→สรรพนาม (this/these/they), For example ตามหลัง TS, despite + N (ห้าม of!), ; nevertheless, + S+V',
  'es-sentence-errors': 'แยก 3 จุดผิดให้ชัด: Run-on/Comma Splice (S+V ชนกันหรือคั่นด้วย , เดี่ยว) · Fragment (ขาด S/V แท้ หรือติด Because ลอย) · Dangling Modifier (ประธานหลัง , ต้องเป็นผู้กระทำ!) และห้ามเพิ่มเนื้อหาใหม่',
  'thai-khunchang': 'ยึดลำดับเหตุการณ์ตอนขุนช้างถวายฎีกา (ร.2) และแยก 4 รสวรรณคดี: ชมงาม=เสาวรจนี, เกี้ยว=นารีปราโมทย์, กริ้ว=พิโรธวาทัง, เศร้า=สัลลาปังคพิสัย',
  'thai-register': 'เทียบคู่บริบทผู้พูด-ผู้ฟัง-สถานการณ์: พิธีการ → ทางการ → กึ่งทางการ → สนทนา → กันเอง โดยดูคำสรรพนามและคำกริยาสำคัญ',
  'thai-royal': 'ระวังกับดัก “ทรง” ห้ามนำหน้ากริยาราชาศัพท์แท้ (เสวย/บรรทม/เสด็จ/ตรัส) และแยก “ทูลเกล้าฯ ถวาย” (ของเล็กยกได้) vs “น้อมเกล้าฯ ถวาย” (ของใหญ่ยกไม่ไหว)',
  'thai-announcement': 'เช็ก 6 องค์ประกอบของประกาศทางการ: ชื่อหน่วยงาน/ประกาศ → เรื่อง → เหตุผล(ด้วย/เนื่องจาก) → รายละเอียด 5W1H → วันที่ → ลงชื่อและตำแหน่ง',
  'his-method-kingdoms': 'เรียง 5 ขั้นตอนประวัติศาสตร์ (กำหนดเรื่อง→รวบรวม→ประเมินนอก/ใน→วิเคราะห์→นำเสนอ) และเช็กสูตรแปลงศักราช: ค.ศ. = พ.ศ. − 543, ร.ศ. = พ.ศ. − 2324',
  'his-lanna-sukhothai': 'จำไทม์ไลน์พญามังราย (1805 เชียงราย → 1830 มิตร → 1835 ลำพูน → 1839 เชียงใหม่) และแยก 3 ระบบน้ำสุโขทัย: สรีดภงส์ · ตระพัง · ถนนพระร่วง',
  'his-ayutthaya-thonburi': 'จำอยุธยา: 3 แม่น้ำ (เจ้าพระยา·ป่าสัก·ลพบุรี), อู่ทองตั้งจตุสดมภ์ ส่วนบรมไตรโลกนาถแยกกลาโหม/นายกและตราศักดินา',
  'his-r5-2475': 'เชื่อมโยงปฏิรูป 3 ระดับสมัย ร.5: ส่วนกลาง 12 กระทรวง (2435) · ส่วนภูมิภาคมณฑลเทศาภิบาล (กบฏใต้/อีสาน/เหนือ) · ส่วนท้องถิ่นสุขาภิบาลท่าฉลอม (2448)',
  'his-r5-slavery-corvee': 'จำปีทอง ร.ศ. 124 (พ.ศ. 2448) = เกณฑ์ทหาร (อายุ 18–20 ประจำการ 2 ปี) + เลิกทาสสมบูรณ์ | ลูกทาส 2417 เป็นไทเมื่ออายุ 21 ปี',
  'his-r5-royal-tours': 'จับคู่ภาพ 6 ใบหน้า 13 และ 5 ประเทศ: รัสเซีย(สนิทก่อน) · อิตาลี(3 ครั้ง/เรือกลับ) · ฝรั่งเศส(เขตแดน) · อังกฤษ(พระอาจารย์) · เยอรมนี(บิสมาร์ก/คู่แข่ง)',
  'his-2475-revolution': 'เช็ก 3 วันที่สำคัญปี 2475 (24 มิ.ย. ยึด · 27 มิ.ย. ชั่วคราว · 10 ธ.ค. ถาวร) และหลัก 6 ประการ เอ-ปอด-กิจ-ภาค-รี-ษา (ไม่มีภราดรภาพ!)',
  'his-women-figures': 'จำผู้สำเร็จราชการหญิง 2 พระองค์ (เสาวภาผ่องศรี ร.5 · สิริกิติ์ ร.9), 3 วีรสตรี (สุริโยทัย/ถลาง ร.1/ย่าโม ร.3) และ UNESCO (ดำรงฯ 2505 คนแรก)',
  'rel-days-rituals': 'แยกวันสำคัญทางศาสนาพุทธจากเหตุการณ์ “ก่อน/หลัง” (มาฆ=จาตุรงคสันนิบาต, วิสาข=ประสูติ/ตรัสรู้/ปรินิพพาน, อาสาฬห=ปฐมเทศนา, เข้า/ออกพรรษา)',
  'rel-problem-solving': 'ผูกหลักธรรมให้ตรงบริบทปัญหา: แก้ปัญหาอย่างเป็นระบบ=อริยสัจ 4, สู่ความสำเร็จ=อิทธิบาท 4, อยู่ร่วมกันในสังคม=สังคหวัตถุ 4 / พรหมวิหาร 4',
};

const PROMPT_KEYWORD_RULES: Array<{ test: RegExp; hint: string }> = [
  // Physics
  { test: /มิลลิแกน|หยดน้ำมัน/, hint: 'ตั้งสมดุลแรงหยดน้ำมันลอยนิ่ง: qE = mg โดยแทน q = Ne และ E = V/d (อย่าลืมแปลง cm → m!)' },
  { test: /ทอมสัน|q\/m|วิ่งตรง/, hint: 'เมื่อลำอิเล็กตรอนไม่เบี่ยงเบน แรงไฟฟ้าเท่ากับแรงแม่เหล็ก: qE = qvB → ได้ v = E/B ก่อนนำไปแทนต่อ' },
  { test: /รัทเทอร์ฟอร์ด|แอลฟา|เข้าใกล้/, hint: 'ใช้กฎอนุรักษ์พลังงาน: ½mv² = kq₁q₂/r โดยอนุภาคแอลฟามีประจุ q₁ = +2e' },
  { test: /วัตถุดำ|กฎของวีน|λ_?max/i, hint: 'ใช้กฎการกระจัดของวีน: λ_max · T = 2.9 × 10⁻³ m·K (หากให้ °C ต้องบวก 273 เป็นเคลวินก่อน!)' },
  { test: /Lyman|Balmer|Paschen|อนุกรม/i, hint: 'จำชั้นปลายทาง: Lyman → n=1 (UV) · Balmer → n=2 (แสงมองเห็น) · Paschen → n=3 (IR)' },
  { test: /โฟโตอิเล็กทริก|ฟังก์ชันงาน|ศักย์หยุดยั้ง/, hint: 'ตั้งสมการไอน์สไตน์: E_kmax = hf − W = eV_s (หน่วย eV ใช้ 1240/λ(nm) จะคิดไวที่สุด!)' },
  { test: /รังสีเอกซ์|X-?ray|λ_?min/i, hint: 'พลังงานจลน์อิเล็กตรอนสูงสุดเปลี่ยนเป็นโฟตอน: eV = hc/λ_min หรือ λ_min(nm) = 1240 / V(โวลต์)' },
  { test: /เดอบรอยล์|de Broglie/i, hint: 'ความยาวคลื่นสสาร λ = h/p = h/(mv) = h/√(2mE_k) — เทียบมวลและพลังงานจลน์ที่อยู่ในรูทให้แม่น!' },
  { test: /คอมป์ตัน|Compton/i, hint: 'หลังโฟตอนชนอิเล็กตรอน โฟตอนสูญเสียพลังงานบางส่วน → ความถี่ลดลง และความยาวคลื่น λ′ ยาวขึ้น!' },
  { test: /ไฮเซนเบิร์ก|ไม่แน่นอน|uncertainty/i, hint: 'ใช้หลักความไม่แน่นอน: Δx·Δp ≥ ħ/2 และ ΔE·Δt ≥ ħ/2 (วัดตำแหน่งแม่น Δx เล็ก → Δp ยิ่งกว้าง!)' },
  // Biology
  { test: /Monophyletic|Paraphyletic|Polyphyletic|Clad/i, hint: 'Monophyletic (Clade แท้) = มีบรรพบุรุษร่วม 1 จุดและรวมลูกหลานทั้งหมดไม่ตกหล่นใคร!' },
  { test: /ชื่อวิทยาศาสตร์|ทวินาม|Binomial/i, hint: 'เช็กรูปแบบ: Genus ตัวพิมพ์ใหญ่ตัวแรก · species ตัวเล็กหมด · พิมพ์เอียงหรือขีดเส้นใต้แยก 2 คำ!' },
  { test: /Endosymbiosis|เยื่อหุ้มสองชั้น/i, hint: 'หลักฐานไมโทคอนเดรีย/คลอโรพลาสต์เคยเป็นโปรคาริโอต: มี DNA วงกลม, ไรโบโซม 70S และเยื่อหุ้ม 2 ชั้น' },
  { test: /แกรมบวก|แกรมลบ|Peptidoglycan/i, hint: 'แกรมบวก = Peptidoglycan หนา ติดสีม่วง | แกรมลบ = บาง + มีเยื่อชั้นนอก/LPS ติดสีชมพูแดง' },
  { test: /Archaea|Bacteria/i, hint: 'แยก 2 โดเมนนี้ให้ชัด: Bacteria มี Peptidoglycan ส่วน Archaea ไม่มีและอาศัยในสภาวะสุดขั้วได้' },
  { test: /Gametophyte|Sporophyte|มอส|เฟิร์น/, hint: 'จำจุดเปลี่ยนวิวัฒนาการ: มอสส์มี Gametophyte (n) เด่น · เฟิร์นขึ้นไปมี Sporophyte (2n) เด่น!' },
  { test: /Chitin|ไคทิน|รา|ยีสต์|ฟังไจ/, hint: 'ฟังไจไม่ใช่พืช — ผนังเซลล์เป็น Chitin และดูดซึมสารอาหารแบบ Heterotroph (ย่อยนอกเซลล์)' },
  { test: /Acoelomate|Pseudocoelomate|Coelomate|ช่องลำตัว/i, hint: 'ดูการบุด้วย Mesoderm: ไม่มีช่อง=Acoelomate · บุไม่ครบ=Pseudocoelomate · บุครบทั้ง 2 ด้าน=Coelomate' },
  // Computer Science
  { test: /Decomposition|Pattern|Abstraction|Algorithm/i, hint: 'แยก 4 เสาหลัก CT: ย่อยปัญหา=Decomposition · ซ้ำคล้าย=Pattern · ตัดรายละเอียด=Abstraction · ขั้นตอน=Algorithm' },
  { test: /Lossy|Lossless/i, hint: 'Lossy บีบอัดแล้วข้อมูลเดิมหายบางส่วน (เล็กมาก เช่น JPEG/MP3) · Lossless กู้กลับได้ครบ 100% (PNG/ZIP)' },
  { test: /DIKW|สารสนเทศ|ปัญญา/, hint: 'ไล่ 4 ชั้น: Data (ดิบ) → Information (มีบริบท) → Knowledge (เชื่อมโยง) → Wisdom (ตัดสินใจ)' },
  { test: /Correlation|Causation|สหสัมพันธ์/i, hint: 'ตัวแปรสองตัวขยับตามกัน (Correlation) ไม่ได้แปลว่าตัวหนึ่งเป็น "สาเหตุ" ของอีกตัวเสมอไป!' },
  { test: /ปฐมภูมิ|ทุติยภูมิ/, hint: 'ปฐมภูมิ = เก็บเองจากแหล่งกำเนิดโดยตรง (แบบสอบถาม/ทดลอง) · ทุติยภูมิ = นำข้อมูลที่มีคนเก็บไว้แล้วมาใช้' },
  // English Essay / Reading-Writing
  { test: /Run-on|Comma Splice/i, hint: 'หาจุดที่ประโยคสมบูรณ์ (S+V) สองท่อนชนกันโดยไม่มีคำเชื่อม หรือใช้แค่จุลภาค (,) คั่นเฉย ๆ!' },
  { test: /Fragment/i, hint: 'เช็กว่าประโยคนั้นขาดประธาน/กริยาแท้ หรือมีคำนำอนุประโยค (Because/Although/Which) ลอยค้างไว้ไหม' },
  { test: /Dangling|Modifier/i, hint: 'ดูคำนามตัวแรกหลังเครื่องหมายจุลภาค (,) ว่ามันเป็น "ผู้กระทำ" กริยาในวลีขยายข้างหน้าจริงหรือไม่!' },
  { test: /Parallel/i, hint: 'ขีดเส้นใต้เหตุผลทั้ง 3 ข้อแล้วเช็กว่ารูปไวยากรณ์เหมือนกันทุกข้อ (N / V-ing / to+V / Adj / Clause)!' },
  { test: /Hamburger|Rule of Three|Five-Paragraph/i, hint: 'Intro (ขนมปังบน) = Hook → Background → Thesis | Body 3 ก้อน = TS → E&E → CS | Conclusion = Restate + Summary + Final thought' },
  { test: /despite|in spite of|nevertheless|however/i, hint: 'เช็กไวยากรณ์หลังคำเชื่อม: despite/in spite of + คำนาม (ห้าม of หลัง despite!) · ; nevertheless, + ประโยค S+V' },
  // English Cross-Cultural
  { test: /Unless/i, hint: 'Unless แปลว่า "if ... not" อยู่แล้ว จึงมักตามด้วยกริยาบอกเล่า Present Simple (ห้ามซ้อน not!)' },
  { test: /Noun clause|indirect question|whether/i, hint: 'เรียงลำดับเป็น "ประโยคบอกเล่า (S + V)" ห้ามสลับกริยาช่วยมาหน้าประธาน และตัด do/does/did ที่ซ้อนออก!' },
  { test: /If.*had|would have/i, hint: '3rd Conditional (สมมติอดีต): If + S + had V₃, S + would/could/might have + V₃' },
  // English Aim High
  { test: /Hardly|No sooner|Seldom|Never/i, hint: 'คำเชิงลบขึ้นต้นประโยคต้องใช้ Inversion (สลับกริยาช่วยมาหน้าประธาน) และเช็กคู่ Hardly…when / No sooner…than!' },
  // Thai Language
  { test: /ทรง/, hint: 'จำกฎราชาศัพท์: ห้ามใส่ "ทรง" นำหน้ากริยาราชาศัพท์แท้ (เช่น เสวย บรรทม เสด็จ ตรัส พระราชทาน)!' },
  { test: /ทูลเกล้า|น้อมเกล้า/, hint: 'แยกขนาดของ: ยกขึ้นถวายไหว (ของเล็ก) = ทูลเกล้าฯ ถวาย · ยกไม่ไหว (ของใหญ่/ที่ดิน/รถ) = น้อมเกล้าฯ ถวาย' },
  { test: /เสาวรจนี|นารีปราโมทย์|พิโรธวาทัง|สัลลาปังคพิสัย/, hint: 'จับคู่ 4 รสวรรณคดี: ชมงาม=เสาวรจนี · เกี้ยวพาราสี=นารีปราโมทย์ · โกรธกริ้ว=พิโรธวาทัง · โศกเศร้า=สัลลาปังคพิสัย' },
  { test: /พิธีการ|ทางการ|กึ่งทางการ|สนทนา|กันเอง/, hint: 'สังเกตคำสรรพนาม คำกริยา และโครงสร้างประโยคว่าอยู่ในสถานการณ์เป็นทางการหรือพูดคุยทั่วไป' },
  // History
  { test: /พ\.ศ\.|ค\.ศ\.|ร\.ศ\.|ศักราช/, hint: 'เช็กสูตรแปลงศักราช: ค.ศ. = พ.ศ. − 543 | ร.ศ. = พ.ศ. − 2324 | ม.ศ. = พ.ศ. − 621 | จ.ศ. = พ.ศ. − 1181' },
  { test: /ร\.5|เลิกทาส|จตุสดมภ์|2475/, hint: 'เชื่อมโยงเหตุการณ์สำคัญกับผลกระทบด้านการปกครอง เศรษฐกิจ หรือสังคมในยุคนั้น' },
  // Religion
  { test: /มาฆบูชา|วิสาขบูชา|อาสาฬหบูชา|เข้าพรรษา|ออกพรรษา/, hint: 'แยกเหตุการณ์เด่น: มาฆ=โอวาทปาติโมกข์/1,250 รูป · วิสาข=ประสูติ-ตรัสรู้-ปรินิพพาน · อาสาฬห=ปฐมเทศนา/พระสงฆ์รูปแรก' },
  { test: /อริยสัจ|อิทธิบาท|สังคหวัตถุ|พรหมวิหาร/, hint: 'จับคู่หลักธรรมให้ตรงเป้าหมาย: แก้ปัญหา=อริยสัจ 4 · ทำงานสำเร็จ=อิทธิบาท 4 · ผูกใจคน=สังคหวัตถุ 4 · เมตตา=พรหมวิหาร 4' },
];

function sanitizeClueText(raw: string, correctOption: string): string {
  let clue = raw
    .replace(/^ทริค(?:จำ)?\s*[:：]\s*/i, '')
    .replace(/เฉลย\s*(?:คือ)?\s*(?:ข้อ\s*)?[กขคงABCD1-4][\.\)\s]*/gi, '')
    .replace(/ตอบ\s*(?:ข้อ\s*)?[กขคงABCD]\b[\.\)\s]*/gi, '')
    .replace(/\*\*/g, '')
    .replace(/`/g, '')
    .trim();

  // Avoid leaking exact correct option text inside a hint when it is distinctive enough
  const trimmedOpt = correctOption.trim();
  if (trimmedOpt.length >= 3 && clue.toLowerCase().includes(trimmedOpt.toLowerCase())) {
    const escaped = trimmedOpt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    clue = clue.replace(new RegExp(escaped, 'gi'), '…');
  }
  return clue.trim();
}

function extractStepOneHint(q: Question): string | null {
  const first = q.explanation?.[0];
  if (!first) return null;
  const correctOpt = (q.options[q.correctIndex] ?? '').trim();

  // Take only the opening reasoning segment before computed result arrows/words
  const cut = first.split(/→|⇒|ดังนั้น|จึง(?:ได้|เป็น|สรุป|ต้อง|ตอบ|ควร)|เพราะฉะนั้น|สรุป(?:ว่า|ได้)?|ตอบ(?:\s|$|ข้อ)/)[0]?.trim();
  if (!cut) return null;

  // For equation lines, keep only the left-hand setup (avoid giving away computed RHS)
  let step = cut;
  if (step.includes('=') && step.length > 24) {
    const parts = step.split('=');
    const left = parts[0].trim();
    if (left.length >= 8) {
      step = `เริ่มจากพิจารณา ${left}`;
    } else {
      return null;
    }
  }

  const cleaned = sanitizeClueText(step, correctOpt);
  if (cleaned.length < 18 || cleaned.includes('…')) return null;

  // Extra guard: don't leak exact numeric answers or short exact keywords that match correctOption uniquely
  if (correctOpt.length >= 2 && cleaned.toLowerCase().includes(correctOpt.toLowerCase())) {
    return null;
  }

  // Cap length so hint remains crisp and scannable
  const finalStep = cleaned.length > 130 ? `${cleaned.slice(0, 127).trim()}…` : cleaned;
  return `ก้าวแรก: ${finalStep}`;
}

/**
 * Guarantees a specific, genuinely helpful, non-spoiler Thai hint for every question.
 * Priority:
 * 1) Explicit hand-written q.hint
 * 2) Safe sanitized q.trick
 * 3) Prompt-keyword rule hint tailored to what the question asks
 * 4) Smart Step-1 extractor from q.explanation[0] (non-spoiler)
 * 5) Topic fallback hint
 */
export function getQuestionHint(q: Question, topic?: Topic): string {
  if (q.hint && q.hint.trim().length > 0) {
    return q.hint.trim().replace(/\*\*/g, '').replace(/`/g, '');
  }

  const correctOption = q.options[q.correctIndex] ?? '';

  if (q.trick && q.trick.trim().length > 0) {
    const cleaned = sanitizeClueText(q.trick, correctOption);
    if (cleaned.length >= 12 && !cleaned.includes('…')) {
      return `แนวคิดช่วยจำ: ${cleaned}`;
    }
  }

  const stepOne = extractStepOneHint(q);
  if (stepOne) {
    return stepOne;
  }

  for (const rule of PROMPT_KEYWORD_RULES) {
    if (rule.test.test(q.prompt)) {
      const cleaned = sanitizeClueText(rule.hint, correctOption);
      if (cleaned.length >= 12 && !cleaned.includes('…')) {
        return cleaned;
      }
    }
  }

  if (TOPIC_FALLBACK_HINTS[q.topicId]) {
    return TOPIC_FALLBACK_HINTS[q.topicId];
  }

  if (topic?.shortcuts && topic.shortcuts.length > 0) {
    const sc = topic.shortcuts[0];
    const cleaned = sanitizeClueText(`${sc.title}: ${sc.formula}`, correctOption);
    if (cleaned.length >= 10) {
      return `ลองนึกถึงสูตรลัด — ${cleaned}`;
    }
  }

  if (topic?.memoryTricks && topic.memoryTricks.length > 0) {
    const tr = topic.memoryTricks[0];
    const cleaned = sanitizeClueText(`${tr.title}: ${tr.phrase}`, correctOption);
    if (cleaned.length >= 10) {
      return `ทริคช่วยคิด — ${cleaned}`;
    }
  }

  return 'อ่านคำสำคัญในโจทย์ให้ครบ แล้วตัดตัวเลือกที่ไม่สอดคล้องกับเงื่อนไขหรือหน่วยออกก่อนเลือกคำตอบ';
}
