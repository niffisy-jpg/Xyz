import { useState, useEffect, useMemo } from 'react';
import {
  Calculator,
  Atom,
  Layers,
  Plus,
  Trash2,
  RotateCcw,
  Shuffle,
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import type { FlashcardItem, StudentProfile } from '../types/study';
import {
  parseNumberList,
  computeRawStats,
  computeGroupedStats,
  percentileRawThai,
  percentileGroupedThai,
  zScore,
  valueFromZ,
  computeBohrTransition,
  computePhotoelectric,
  computeDeBroglieNm,
  computeWienPeakNm,
  roundTo,
  type FrequencyRow,
} from '../utils/statsMath';

export type ToolsTab = 'stats' | 'physics' | 'flashcards';

interface ToolsViewProps {
  initialTab?: ToolsTab;
  flashcards: FlashcardItem[];
  profile: StudentProfile;
  onToggleKnownFlashcard: (cardId: string) => void;
}

const DEFAULT_RAW_INPUT = '12, 15, 18, 20, 20, 22, 24, 25, 28, 30, 32, 48';

const DEFAULT_GROUPED_ROWS: FrequencyRow[] = [
  { lower: 40, upper: 49, frequency: 4 },
  { lower: 50, upper: 59, frequency: 7 },
  { lower: 60, upper: 69, frequency: 12 },
  { lower: 70, upper: 79, frequency: 10 },
  { lower: 80, upper: 89, frequency: 5 },
  { lower: 90, upper: 99, frequency: 2 },
];

function wienApproxHex(wavelengthNm: number): string {
  if (wavelengthNm < 380) return '#6d28d9';
  if (wavelengthNm < 450) return '#2563eb';
  if (wavelengthNm < 495) return '#0891b2';
  if (wavelengthNm < 570) return '#16a34a';
  if (wavelengthNm < 590) return '#ca8a04';
  if (wavelengthNm < 620) return '#ea580c';
  if (wavelengthNm <= 750) return '#dc2626';
  return '#7f1d1d';
}

export function ToolsView({ initialTab = 'stats', flashcards, profile, onToggleKnownFlashcard }: ToolsViewProps) {
  const [activeTab, setActiveTab] = useState<ToolsTab>(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  // --- STATS LAB STATE ---
  const [statsMode, setStatsMode] = useState<'raw' | 'grouped'>('raw');
  const [rawInput, setRawInput] = useState(DEFAULT_RAW_INPUT);
  const [groupedRows, setGroupedRows] = useState<FrequencyRow[]>(DEFAULT_GROUPED_ROWS);
  const [posType, setPosType] = useState<'P' | 'D' | 'Q'>('P');
  const [posK, setPosK] = useState(75);
  const [zInputX, setZInputX] = useState(28);
  const [zInputZ, setZInputZ] = useState(1.5);
  const [zSdMode, setZSdMode] = useState<'sample' | 'pop'>('sample');

  const rawValues = useMemo(() => parseNumberList(rawInput), [rawInput]);
  const rawResult = useMemo(() => computeRawStats(rawValues), [rawValues]);
  const groupedResult = useMemo(() => computeGroupedStats(groupedRows), [groupedRows]);

  const posParts = posType === 'P' ? 100 : posType === 'D' ? 10 : 4;
  const safeK = Math.max(1, Math.min(posParts - 1, Math.round(posK)));
  const posValue = useMemo(() => {
    if (statsMode === 'raw') {
      return rawResult ? percentileRawThai(rawResult.sorted, safeK, posParts) : NaN;
    }
    return groupedResult ? percentileGroupedThai(groupedResult.rows, safeK, posParts) : NaN;
  }, [statsMode, rawResult, groupedResult, safeK, posParts]);

  const activeMean = statsMode === 'raw' ? (rawResult?.mean ?? 0) : (groupedResult?.mean ?? 0);
  const activeSd =
    statsMode === 'raw'
      ? (zSdMode === 'sample' ? rawResult?.sampleSD ?? 0 : rawResult?.popSD ?? 0)
      : (zSdMode === 'sample' ? groupedResult?.sampleSD ?? 0 : groupedResult?.popSD ?? 0);

  // --- PHYSICS LAB STATE ---
  const [nInitial, setNInitial] = useState(3);
  const [nFinal, setNFinal] = useState(2);
  const [photoLambda, setPhotoLambda] = useState(400);
  const [workFn, setWorkFn] = useState(2.0);
  const [wienTemp, setWienTemp] = useState(5778);
  const [deBroglieMassIdx, setDeBroglieMassIdx] = useState(0);
  const [deBroglieSpeedExp, setDeBroglieSpeedExp] = useState(6);

  const bohr = useMemo(() => computeBohrTransition(nInitial, nFinal), [nInitial, nFinal]);
  const photo = useMemo(() => computePhotoelectric(photoLambda, workFn), [photoLambda, workFn]);
  const wien = useMemo(() => computeWienPeakNm(wienTemp), [wienTemp]);
  const massPresets = [
    { label: 'อิเล็กตรอน (e⁻)', mass: 9.11e-31 },
    { label: 'โปรตอน (p⁺)', mass: 1.67e-27 },
    { label: 'ลูกเบสบอล (0.145 kg)', mass: 0.145 },
  ];
  const deBroglieSpeed = Math.pow(10, deBroglieSpeedExp);
  const deBroglieNm = useMemo(
    () => computeDeBroglieNm(massPresets[deBroglieMassIdx].mass, deBroglieSpeed),
    [deBroglieMassIdx, deBroglieSpeed],
  );

  // --- FLASHCARDS STATE ---
  const categories = useMemo(
    () => ['ทั้งหมด', ...Array.from(new Set(flashcards.map((c) => c.category)))],
    [flashcards],
  );
  const [selectedCategory, setSelectedCategory] = useState('ทั้งหมด');
  const [deckOrder, setDeckOrder] = useState<string[]>([]);
  const [cardIdx, setCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const filteredCards = useMemo(() => {
    const base =
      selectedCategory === 'ทั้งหมด'
        ? flashcards
        : flashcards.filter((c) => c.category === selectedCategory);
    if (deckOrder.length === 0) return base;
    const rank = new Map(deckOrder.map((id, i) => [id, i]));
    return [...base].sort((a, b) => (rank.get(a.id) ?? 9999) - (rank.get(b.id) ?? 9999));
  }, [flashcards, selectedCategory, deckOrder]);

  const safeCardIdx = filteredCards.length > 0 ? cardIdx % filteredCards.length : 0;
  const activeCard = filteredCards[safeCardIdx];
  const knownCount = filteredCards.filter((c) => profile.knownFlashcardIds.includes(c.id)).length;

  const shuffleDeck = () => {
    const ids = filteredCards.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setDeckOrder(ids);
    setCardIdx(0);
    setIsFlipped(false);
  };

  // --- SVG Box Plot Helper for Raw Stats ---
  const renderBoxPlot = () => {
    if (!rawResult) return null;
    const w = 620;
    const h = 110;
    const padL = 44;
    const padR = 44;
    const span = rawResult.max - rawResult.min || 1;
    const toX = (val: number) => padL + ((val - rawResult.min) / span) * (w - padL - padR);

    const nonOutliers = rawResult.sorted.filter(
      (v) => v >= rawResult.lowerFence && v <= rawResult.upperFence,
    );
    const whiskerLow = nonOutliers.length > 0 ? nonOutliers[0] : rawResult.min;
    const whiskerHigh = nonOutliers.length > 0 ? nonOutliers[nonOutliers.length - 1] : rawResult.max;

    const ticks = [
      { label: 'Min', value: rawResult.min },
      { label: 'Q₁', value: rawResult.q1 },
      { label: 'Med', value: rawResult.median },
      { label: 'Q₃', value: rawResult.q3 },
      { label: 'Max', value: rawResult.max },
    ];

    return (
      <svg viewBox={`0 0 ${w} ${h}`} className="mx-auto w-full max-w-[760px] h-auto" role="img" aria-label="แผนภาพกล่อง Box Plot แสดงค่าต่ำสุด ควอร์ไทล์ มัธยฐาน ค่าสูงสุด และค่านอกเกณฑ์">
        {/* Baseline axis */}
        <line x1={padL} y1={76} x2={w - padR} y2={76} stroke="#cbd5e1" strokeWidth="1.5" />
        {/* Whiskers */}
        <line x1={toX(whiskerLow)} y1={42} x2={toX(rawResult.q1)} y2={42} stroke="#16324f" strokeWidth="2" />
        <line x1={toX(rawResult.q3)} y1={42} x2={toX(whiskerHigh)} y2={42} stroke="#16324f" strokeWidth="2" />
        <line x1={toX(whiskerLow)} y1={30} x2={toX(whiskerLow)} y2={54} stroke="#16324f" strokeWidth="2" />
        <line x1={toX(whiskerHigh)} y1={30} x2={toX(whiskerHigh)} y2={54} stroke="#16324f" strokeWidth="2" />
        {/* Box Q1-Q3 */}
        <rect
          x={toX(rawResult.q1)}
          y={22}
          width={Math.max(2, toX(rawResult.q3) - toX(rawResult.q1))}
          height={40}
          rx={4}
          fill="#16324f"
          fillOpacity="0.14"
          stroke="#16324f"
          strokeWidth="2"
        />
        {/* Median line */}
        <line
          x1={toX(rawResult.median)}
          y1={22}
          x2={toX(rawResult.median)}
          y2={62}
          stroke="#be185d"
          strokeWidth="2.5"
        />
        {/* Mean diamond */}
        <polygon
          points={`${toX(rawResult.mean)},36 ${toX(rawResult.mean) + 5},42 ${toX(rawResult.mean)},48 ${toX(rawResult.mean) - 5},42`}
          fill="#047857"
        />
        {/* Outliers */}
        {rawResult.outliers.map((val, i) => (
          <circle
            key={`${val}-${i}`}
            cx={toX(val)}
            cy={42}
            r={4.5}
            fill="#ffffff"
            stroke="#be185d"
            strokeWidth="2"
          />
        ))}
        {/* Key labels */}
        {ticks.map((t, i) => (
          <g key={`${t.label}-${i}`}>
            <line x1={toX(t.value)} y1={72} x2={toX(t.value)} y2={80} stroke="#64748b" strokeWidth="1" />
            <text
              x={toX(t.value)}
              y={i % 2 === 0 ? 94 : 106}
              textAnchor="middle"
              className="fill-slate-600 text-[10px] font-mono tabular-nums"
            >
              {t.label}:{roundTo(t.value, 1)}
            </text>
          </g>
        ))}
      </svg>
    );
  };

  // --- SVG Bohr Concentric Orbit Diagram ---
  const renderBohrDiagram = () => {
    const size = 260;
    const cx = size / 2;
    const cy = size / 2;
    const radii = [20, 38, 56, 74, 92, 108, 122];
    const rIni = radii[Math.min(6, Math.max(0, nInitial - 1))];
    const rFin = radii[Math.min(6, Math.max(0, nFinal - 1))];
    const angle = -Math.PI / 4;
    const x1 = cx + rIni * Math.cos(angle);
    const y1 = cy + rIni * Math.sin(angle);
    const x2 = cx + rFin * Math.cos(angle);
    const y2 = cy + rFin * Math.sin(angle);
    const strokeColor = bohr.action === 'emit' ? '#be185d' : bohr.action === 'absorb' ? '#0369a1' : '#64748b';

    return (
      <svg viewBox={`0 0 ${size} ${size}`} className="mx-auto w-full max-w-[260px]" role="img" aria-label="แผนภาพวงโคจรแบบจำลองอะตอมของโบร์">
        <defs>
          <marker id="bohr-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill={strokeColor} />
          </marker>
        </defs>
        {radii.map((r, idx) => {
          const level = idx + 1;
          const isHighlighted = level === nInitial || level === nFinal;
          return (
            <g key={level}>
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke={isHighlighted ? strokeColor : '#cbd5e1'}
                strokeWidth={isHighlighted ? 2 : 1}
                strokeDasharray={isHighlighted ? undefined : '3 3'}
              />
              <text
                x={cx}
                y={cy + r - 3}
                textAnchor="middle"
                className={isHighlighted ? 'fill-slate-900 text-[9px] font-bold font-mono' : 'fill-slate-400 text-[8.5px] font-mono'}
              >
                {level}
              </text>
            </g>
          );
        })}
        {/* Nucleus */}
        <circle cx={cx} cy={cy} r={8} fill="#16324f" />
        <text x={cx} y={cy + 3} textAnchor="middle" className="fill-white text-[9px] font-bold">
          H⁺
        </text>
        {/* Transition arrow */}
        {nInitial !== nFinal && (
          <line
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={strokeColor}
            strokeWidth="2.5"
            markerEnd="url(#bohr-arrow)"
          />
        )}
        {/* Initial & Final electron markers */}
        <circle cx={x1} cy={y1} r={5} fill="#0f172a" />
        <circle cx={x2} cy={y2} r={5} fill="#ffffff" stroke={strokeColor} strokeWidth="2.5" />
      </svg>
    );
  };

  // --- SVG Photoelectric Graph Ek vs f ---
  const renderPhotoGraph = () => {
    const w = 340;
    const h = 180;
    const padL = 44;
    const padR = 16;
    const padT = 18;
    const padB = 30;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const fMax = 2.2e15;
    const eMax = 7; // eV
    const f0 = photo.thresholdFrequencyHz;
    const fCur = (photo.photonEnergyEv * 1.6e-19) / 6.626e-34;

    const toX = (f: number) => padL + Math.max(0, Math.min(1, f / fMax)) * plotW;
    const toY = (ev: number) => padT + plotH - Math.max(0, Math.min(1, ev / eMax)) * plotH;

    const xF0 = toX(f0);
    const yZero = toY(0);
    const xEnd = toX(fMax);
    const yEnd = toY(Math.max(0, (6.626e-34 * fMax) / 1.6e-19 - workFn));

    return (
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="กราฟพลังงานจลน์สูงสุดเทียบกับความถี่แสง">
        <line x1={padL} y1={padT} x2={padL} y2={yZero} stroke="#94a3b8" strokeWidth="1.2" />
        <line x1={padL} y1={yZero} x2={w - padR} y2={yZero} stroke="#94a3b8" strokeWidth="1.2" />
        {/* Dashed threshold */}
        <line x1={xF0} y1={padT} x2={xF0} y2={yZero} stroke="#cbd5e1" strokeDasharray="4 4" strokeWidth="1" />
        {/* Slope line Ek = hf - W */}
        {f0 < fMax && (
          <line x1={xF0} y1={yZero} x2={xEnd} y2={yEnd} stroke="#16324f" strokeWidth="2.5" />
        )}
        {/* Current photon point */}
        <circle
          cx={toX(fCur)}
          cy={toY(photo.kMaxEv)}
          r={5.5}
          fill={photo.emits ? '#047857' : '#be185d'}
          stroke="#ffffff"
          strokeWidth="2"
        />
        <text x={xF0} y={yZero + 14} textAnchor="middle" className="fill-slate-600 text-[9px] font-mono">
          f₀={roundTo(f0 / 1e14, 1)}×10¹⁴
        </text>
        <text x={w - padR} y={h - 6} textAnchor="end" className="fill-slate-500 text-[9px]">
          ความถี่ f (Hz)
        </text>
        <text x={padL - 6} y={padT + 8} textAnchor="end" className="fill-slate-500 text-[9px] font-mono">
          {eMax}eV
        </text>
        <text x={padL - 6} y={yZero + 3} textAnchor="end" className="fill-slate-500 text-[9px] font-mono">
          0
        </text>
      </svg>
    );
  };

  const tabs: { id: ToolsTab; label: string; icon: typeof Calculator }[] = [
    { id: 'stats', label: 'แล็บสถิติ', icon: Calculator },
    { id: 'physics', label: 'แล็บฟิสิกส์อะตอม', icon: Atom },
    { id: 'flashcards', label: 'แฟลชการ์ดจำไว', icon: Layers },
  ];

  return (
    <div className="space-y-6">
      {/* Header + Tabs */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6">
        <p className="text-xs font-semibold text-[#be185d]">เครื่องมือทดลอง & ช่วยจำ</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">แล็บฝึกมือ ม.6/603</h1>
        <p className="mt-1 text-sm text-slate-600">
          คำนวณสด ทดลองจริง และทบทวนสูตรลัดด้วยแฟลชการ์ดพลิกหน้า–หลังสำหรับทุกวิชาที่สอบกลางภาค
        </p>

        <div className="mt-5 flex flex-wrap gap-2 border-b border-slate-200 pb-3" role="tablist" aria-label="เลือกเครื่องมือ">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#16324f] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* ==================== TAB 1: STATISTICS LAB ==================== */}
      {activeTab === 'stats' && (
        <div className="space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">เครื่องคำนวณสถิติ ม.6 (ค33214)</h2>
                <p className="text-xs text-slate-500">ใช้สูตรตำแหน่งหลักสูตรไทย r(n+1)/parts สำหรับข้อมูลดิบ และขอบล่าง + [(pos − F)/f]·I สำหรับตารางแจกแจง</p>
              </div>
              <div className="flex gap-1.5 rounded-lg bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setStatsMode('raw')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    statsMode === 'raw' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  ข้อมูลดิบ
                </button>
                <button
                  type="button"
                  onClick={() => setStatsMode('grouped')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    statsMode === 'grouped' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  ตารางแจกแจงความถี่
                </button>
              </div>
            </div>

            {statsMode === 'raw' ? (
              <div className="mt-5 space-y-4">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <label htmlFor="raw-stats-input" className="text-xs font-semibold text-slate-700">
                      กรอกตัวเลขคั่นด้วยจุลภาคหรือเว้นวรรค
                    </label>
                    <div className="flex flex-wrap gap-2 text-xs">
                      <button
                        type="button"
                        onClick={() => setRawInput('12, 15, 18, 20, 20, 22, 24, 25, 28, 30, 32, 48')}
                        className="text-[#0369a1] hover:underline"
                      >
                        ชุดมีค่านอกเกณฑ์
                      </button>
                      <button
                        type="button"
                        onClick={() => setRawInput('10, 12, 14, 16, 18, 20, 22, 24')}
                        className="text-[#0369a1] hover:underline"
                      >
                        ชุดสมมาตร
                      </button>
                      <button
                        type="button"
                        onClick={() => setRawInput('5, 8, 8, 9, 10, 12, 15')}
                        className="text-[#0369a1] hover:underline"
                      >
                        จำนวนคี่ (7 ตัว)
                      </button>
                    </div>
                  </div>
                  <textarea
                    id="raw-stats-input"
                    rows={2}
                    value={rawInput}
                    onChange={(e) => setRawInput(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-mono text-slate-900 focus:border-[#16324f] focus:bg-white focus:outline-none"
                  />
                </div>

                {rawResult ? (
                  <>
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
                      {[
                        { label: 'n (จำนวน)', value: `${rawResult.n}` },
                        { label: 'Σx (ผลรวม)', value: `${roundTo(rawResult.sum, 2)}` },
                        { label: 'x̄ (ค่าเฉลี่ย)', value: `${roundTo(rawResult.mean, 3)}` },
                        { label: 'Med (มัธยฐาน)', value: `${roundTo(rawResult.median, 3)}` },
                        { label: 'Mode (ฐานนิยม)', value: rawResult.modes.length ? rawResult.modes.join(', ') : 'ไม่มี' },
                        { label: 'Range (พิสัย)', value: `${roundTo(rawResult.range, 3)}` },
                        { label: 'Q₁', value: `${roundTo(rawResult.q1, 3)}` },
                        { label: 'Q₃', value: `${roundTo(rawResult.q3, 3)}` },
                        { label: 'IQR (Q₃−Q₁)', value: `${roundTo(rawResult.iqr, 3)}` },
                        { label: 'Q.D. (IQR/2)', value: `${roundTo(rawResult.qd, 3)}` },
                        { label: 'M.D.', value: `${roundTo(rawResult.md, 3)}` },
                        { label: 'C.V. (ตัวอย่าง)', value: `${roundTo(rawResult.cvSample, 2)}%` },
                        { label: 'σ² (ประชากร)', value: `${roundTo(rawResult.popVariance, 3)}` },
                        { label: 'σ (ประชากร)', value: `${roundTo(rawResult.popSD, 3)}` },
                        { label: 's² (ตัวอย่าง)', value: `${roundTo(rawResult.sampleVariance, 3)}` },
                        { label: 's (ตัวอย่าง)', value: `${roundTo(rawResult.sampleSD, 3)}` },
                        { label: 'ส.ป.ส. พิสัย (C.R.)', value: `${roundTo(rawResult.coeffRange, 4)}` },
                        { label: 'ส.ป.ส. Q.D.', value: `${roundTo(rawResult.coeffQD, 4)}` },
                      ].map((item) => (
                        <div key={item.label} className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2.5">
                          <p className="text-[11px] text-slate-500">{item.label}</p>
                          <p className="mt-0.5 text-sm font-bold font-mono tabular-nums text-slate-900">{item.value}</p>
                        </div>
                      ))}
                    </div>

                    {/* Box plot */}
                    <div className="rounded-xl border border-slate-200 p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h3 className="text-sm font-bold text-slate-900">แผนภาพกล่อง (Box Plot) & ค่านอกเกณฑ์</h3>
                        <p className="text-xs font-mono tabular-nums text-slate-500">
                          รั้วล่าง: {roundTo(rawResult.lowerFence, 2)} · รั้วบน: {roundTo(rawResult.upperFence, 2)} · Outliers:{' '}
                          <span className={rawResult.outliers.length ? 'font-bold text-[#be185d]' : 'text-emerald-700'}>
                            {rawResult.outliers.length ? rawResult.outliers.join(', ') : 'ไม่มี'}
                          </span>
                        </p>
                      </div>
                      {renderBoxPlot()}
                      <p className="mt-1 text-[11px] text-slate-500">
                        สัญลักษณ์: เส้นชมพู = มัธยฐาน (Q₂) · เพชรเขียว = ค่าเฉลี่ย (x̄) · วงกลมโปร่งชมพู = ค่านอกเกณฑ์ (&lt; Q₁ − 1.5·IQR หรือ &gt; Q₃ + 1.5·IQR)
                      </p>
                    </div>
                  </>
                ) : (
                  <p className="text-sm text-amber-700">กรุณากรอกตัวเลขอย่างน้อย 1 ตัว</p>
                )}
              </div>
            ) : (
              <div className="mt-5 space-y-5">
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full min-w-[640px] border-collapse text-sm">
                    <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
                      <tr>
                        <th className="px-3 py-2 text-left border-b border-slate-200">ขอบล่าง–บน (กรอก)</th>
                        <th className="px-3 py-2 text-right border-b border-slate-200">ความถี่ f</th>
                        <th className="px-3 py-2 text-right border-b border-slate-200">ขอบแท้</th>
                        <th className="px-3 py-2 text-right border-b border-slate-200">xᵢ</th>
                        <th className="px-3 py-2 text-right border-b border-slate-200">F สะสม</th>
                        <th className="px-3 py-2 text-right border-b border-slate-200">f·xᵢ</th>
                        <th className="px-3 py-2 text-right border-b border-slate-200">f·xᵢ²</th>
                        <th className="px-2 py-2 border-b border-slate-200 w-10" aria-label="ลบแถว" />
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-mono tabular-nums">
                      {groupedRows.map((row, idx) => {
                        const comp = groupedResult?.rows[idx];
                        return (
                          <tr key={idx} className="hover:bg-slate-50/60">
                            <td className="px-3 py-2">
                              <div className="flex items-center gap-1">
                                <input
                                  type="number"
                                  aria-label={`ขอบล่างชั้นที่ ${idx + 1}`}
                                  value={row.lower}
                                  onChange={(e) => {
                                    const next = [...groupedRows];
                                    next[idx] = { ...row, lower: Number(e.target.value) };
                                    setGroupedRows(next);
                                  }}
                                  className="w-16 rounded border border-slate-300 px-1.5 py-1 text-xs"
                                />
                                <span>–</span>
                                <input
                                  type="number"
                                  aria-label={`ขอบบนชั้นที่ ${idx + 1}`}
                                  value={row.upper}
                                  onChange={(e) => {
                                    const next = [...groupedRows];
                                    next[idx] = { ...row, upper: Number(e.target.value) };
                                    setGroupedRows(next);
                                  }}
                                  className="w-16 rounded border border-slate-300 px-1.5 py-1 text-xs"
                                />
                              </div>
                            </td>
                            <td className="px-3 py-2 text-right">
                              <input
                                type="number"
                                min={0}
                                aria-label={`ความถี่ชั้นที่ ${idx + 1}`}
                                value={row.frequency}
                                onChange={(e) => {
                                  const next = [...groupedRows];
                                  next[idx] = { ...row, frequency: Math.max(0, Number(e.target.value)) };
                                  setGroupedRows(next);
                                }}
                                className="w-16 rounded border border-slate-300 px-1.5 py-1 text-xs text-right"
                              />
                            </td>
                            <td className="px-3 py-2 text-right text-slate-600 text-xs">
                              {comp ? `${roundTo(comp.lowerBoundary, 1)}–${roundTo(comp.upperBoundary, 1)}` : '-'}
                            </td>
                            <td className="px-3 py-2 text-right text-slate-700">{comp ? roundTo(comp.midpoint, 2) : '-'}</td>
                            <td className="px-3 py-2 text-right text-slate-700">{comp ? comp.cumulativeFrequency : '-'}</td>
                            <td className="px-3 py-2 text-right text-slate-700">{comp ? roundTo(comp.fx, 1) : '-'}</td>
                            <td className="px-3 py-2 text-right text-slate-700">{comp ? roundTo(comp.fx2, 1) : '-'}</td>
                            <td className="px-2 py-2 text-center">
                              <button
                                type="button"
                                aria-label={`ลบชั้นที่ ${idx + 1}`}
                                disabled={groupedRows.length <= 2}
                                onClick={() => setGroupedRows(groupedRows.filter((_, i) => i !== idx))}
                                className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-30"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const last = groupedRows[groupedRows.length - 1];
                      const width = last ? Math.max(1, last.upper - last.lower + 1) : 10;
                      const nextLower = last ? last.upper + 1 : 0;
                      setGroupedRows([
                        ...groupedRows,
                        { lower: nextLower, upper: nextLower + width - 1, frequency: 3 },
                      ]);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    เพิ่มอันตรภาคชั้น
                  </button>
                  <button
                    type="button"
                    onClick={() => setGroupedRows(DEFAULT_GROUPED_ROWS)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    รีเซ็ตตารางตัวอย่าง
                  </button>
                </div>

                {groupedResult && (
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
                    {[
                      { label: 'N รวม', value: `${groupedResult.totalN}` },
                      { label: 'Σfxᵢ', value: `${roundTo(groupedResult.sumFx, 1)}` },
                      { label: 'x̄ (ค่าเฉลี่ย)', value: `${roundTo(groupedResult.mean, 3)}` },
                      { label: 'Med (มัธยฐาน)', value: `${roundTo(groupedResult.median, 3)}` },
                      { label: 'Mode (ฐานนิยม)', value: `${roundTo(groupedResult.mode, 3)}` },
                      { label: 'Range', value: `${roundTo(groupedResult.range, 2)}` },
                      { label: 'Q₁', value: `${roundTo(groupedResult.q1, 3)}` },
                      { label: 'Q₃', value: `${roundTo(groupedResult.q3, 3)}` },
                      { label: 'Q.D.', value: `${roundTo(groupedResult.qd, 3)}` },
                      { label: 'M.D.', value: `${roundTo(groupedResult.md, 3)}` },
                      { label: 'σ (ประชากร)', value: `${roundTo(groupedResult.popSD, 3)}` },
                      { label: 's (ตัวอย่าง)', value: `${roundTo(groupedResult.sampleSD, 3)}` },
                    ].map((item) => (
                      <div key={item.label} className="rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2.5">
                        <p className="text-[11px] text-slate-500">{item.label}</p>
                        <p className="mt-0.5 text-sm font-bold font-mono tabular-nums text-slate-900">{item.value}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Shared Percentile & Z-score Tools */}
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-3">
                <h3 className="text-sm font-bold text-slate-900">หาตำแหน่ง Qᵣ / Dᵣ / Pᵣ</h3>
                <div className="flex flex-wrap items-center gap-2">
                  <label htmlFor="pos-type" className="sr-only">ประเภทตำแหน่ง</label>
                  <select
                    id="pos-type"
                    value={posType}
                    onChange={(e) => {
                      const next = e.target.value as 'P' | 'D' | 'Q';
                      setPosType(next);
                      setPosK(next === 'P' ? 75 : next === 'D' ? 7 : 3);
                    }}
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold"
                  >
                    <option value="P">เปอร์เซ็นไทล์ (P)</option>
                    <option value="D">เดไซล์ (D)</option>
                    <option value="Q">ควอร์ไทล์ (Q)</option>
                  </select>
                  <label htmlFor="pos-k" className="text-xs text-slate-600">ลำดับ r:</label>
                  <input
                    id="pos-k"
                    type="number"
                    min={1}
                    max={posParts - 1}
                    value={safeK}
                    onChange={(e) => setPosK(Number(e.target.value))}
                    className="w-16 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs font-mono"
                  />
                </div>
                <p className="text-xs text-slate-600 math-formula">
                  ตำแหน่ง = {safeK}({statsMode === 'raw' ? `${rawResult?.n ?? 0}+1` : groupedResult?.totalN ?? 0})/{posParts} ={' '}
                  {roundTo(
                    statsMode === 'raw'
                      ? (safeK * ((rawResult?.n ?? 0) + 1)) / posParts
                      : (safeK * (groupedResult?.totalN ?? 0)) / posParts,
                    2,
                  )}
                </p>
                <p className="text-base font-bold text-[#16324f] font-mono tabular-nums">
                  {posType}<sub>{safeK}</sub> = {Number.isFinite(posValue) ? roundTo(posValue, 3) : '-'}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/50 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">แปลงค่ามาตรฐาน (Z-score)</h3>
                  <select
                    aria-label="เลือกส่วนเบี่ยงเบนมาตรฐาน"
                    value={zSdMode}
                    onChange={(e) => setZSdMode(e.target.value as 'sample' | 'pop')}
                    className="rounded border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium"
                  >
                    <option value="sample">ใช้ s (ตัวอย่าง)</option>
                    <option value="pop">ใช้ σ (ประชากร)</option>
                  </select>
                </div>
                <p className="text-[11px] font-mono text-slate-500 tabular-nums">
                  อิงจากข้อมูลด้านบน: x̄ = {roundTo(activeMean, 2)} · {zSdMode === 'sample' ? 's' : 'σ'} = {roundTo(activeSd, 2)}
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <label htmlFor="z-x-input" className="block text-slate-600 mb-1">คะแนน x → ค่า Z</label>
                    <input
                      id="z-x-input"
                      type="number"
                      value={zInputX}
                      onChange={(e) => setZInputX(Number(e.target.value))}
                      className="w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono"
                    />
                    <p className="mt-1 font-bold font-mono tabular-nums text-[#16324f]">
                      Z = {roundTo(zScore(zInputX, activeMean, activeSd), 3)}
                    </p>
                  </div>
                  <div>
                    <label htmlFor="z-val-input" className="block text-slate-600 mb-1">ค่า Z → คะแนน x</label>
                    <input
                      id="z-val-input"
                      type="number"
                      step={0.1}
                      value={zInputZ}
                      onChange={(e) => setZInputZ(Number(e.target.value))}
                      className="w-full rounded border border-slate-300 bg-white px-2 py-1 font-mono"
                    />
                    <p className="mt-1 font-bold font-mono tabular-nums text-[#047857]">
                      x = {roundTo(valueFromZ(zInputZ, activeMean, activeSd), 3)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ==================== TAB 2: ATOMIC PHYSICS LAB ==================== */}
      {activeTab === 'physics' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Bohr Transition */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">แบบจำลองอะตอมของโบร์ (ไฮโดรเจน)</h2>
              <p className="text-xs text-slate-500">เลือกชั้นเริ่มต้นและชั้นสุดท้ายเพื่อดูการคาย/ดูดโฟตอนและชื่ออนุกรม</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="bohr-ni" className="block text-xs font-semibold text-slate-700 mb-1">
                  ชั้นเริ่มต้น nᵢ = {nInitial}
                </label>
                <input
                  id="bohr-ni"
                  type="range"
                  min={1}
                  max={7}
                  value={nInitial}
                  onChange={(e) => setNInitial(Number(e.target.value))}
                  className="w-full accent-[#16324f]"
                />
              </div>
              <div>
                <label htmlFor="bohr-nf" className="block text-xs font-semibold text-slate-700 mb-1">
                  ชั้นสุดท้าย nբ = {nFinal}
                </label>
                <input
                  id="bohr-nf"
                  type="range"
                  min={1}
                  max={7}
                  value={nFinal}
                  onChange={(e) => setNFinal(Number(e.target.value))}
                  className="w-full accent-[#be185d]"
                />
              </div>
            </div>
            {renderBohrDiagram()}
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <p className="text-slate-500">ทิศทางพลังงาน</p>
                <p className={`font-bold ${bohr.action === 'emit' ? 'text-[#be185d]' : bohr.action === 'absorb' ? 'text-[#0369a1]' : 'text-slate-600'}`}>
                  {bohr.action === 'emit' ? 'คายโฟตอน (Emission)' : bohr.action === 'absorb' ? 'ดูดโฟตอน (Absorption)' : 'อยู่ชั้นเดิม'}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <p className="text-slate-500">ΔE (eV)</p>
                <p className="font-bold font-mono tabular-nums text-slate-900">{roundTo(bohr.deltaEEv, 3)} eV</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <p className="text-slate-500">ความยาวคลื่น λ (1240/ΔE)</p>
                <p className="font-bold font-mono tabular-nums text-slate-900">
                  {Number.isFinite(bohr.wavelengthNm) ? `${roundTo(bohr.wavelengthNm, 1)} nm` : '-'}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <p className="text-slate-500">อนุกรม / ช่วงคลื่น</p>
                <p className="font-bold text-slate-900 truncate" title={`${bohr.seriesName} · ${bohr.region}`}>
                  {bohr.region}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-600">{bohr.seriesName}</p>
          </section>

          {/* Photoelectric Effect */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">ปรากฏการณ์โฟโตอิเล็กทริก</h2>
              <p className="text-xs text-slate-500">สมการ Eₖ,max = hf − W = 1240/λ(nm) − W(eV)</p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              {[
                { name: 'โพแทสเซียม (2.0 eV)', w: 2.0 },
                { name: 'โซเดียม (2.3 eV)', w: 2.3 },
                { name: 'อะลูมิเนียม (4.2 eV)', w: 4.2 },
                { name: 'สังกะสี (4.3 eV)', w: 4.3 },
              ].map((m) => (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => setWorkFn(m.w)}
                  className="rounded border border-slate-300 bg-white px-2.5 py-1 text-slate-700 hover:bg-slate-100"
                >
                  {m.name}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="photo-lambda" className="block text-xs font-semibold text-slate-700 mb-1">
                  ความยาวคลื่นแสง λ = {photoLambda} nm
                </label>
                <input
                  id="photo-lambda"
                  type="range"
                  min={150}
                  max={750}
                  step={10}
                  value={photoLambda}
                  onChange={(e) => setPhotoLambda(Number(e.target.value))}
                  className="w-full accent-[#16324f]"
                />
              </div>
              <div>
                <label htmlFor="photo-w" className="block text-xs font-semibold text-slate-700 mb-1">
                  ฟังก์ชันงาน W = {roundTo(workFn, 1)} eV
                </label>
                <input
                  id="photo-w"
                  type="range"
                  min={1.5}
                  max={6.0}
                  step={0.1}
                  value={workFn}
                  onChange={(e) => setWorkFn(Number(e.target.value))}
                  className="w-full accent-[#be185d]"
                />
              </div>
            </div>
            {renderPhotoGraph()}
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <p className="text-slate-500">พลังงานโฟตอน</p>
                <p className="font-bold font-mono tabular-nums text-slate-900">{roundTo(photo.photonEnergyEv, 2)} eV</p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <p className="text-slate-500">สถานะการหลุด</p>
                <p className={`font-bold ${photo.emits ? 'text-emerald-700' : 'text-[#be185d]'}`}>
                  {photo.emits ? 'หลุดออกได้ (เกิดกระแส)' : 'ไม่หลุด (E < W)'}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <p className="text-slate-500">Eₖ,max / ศักย์หยุดยั้ง Vₛ</p>
                <p className="font-bold font-mono tabular-nums text-slate-900">
                  {roundTo(photo.kMaxEv, 2)} eV ({roundTo(photo.stoppingPotentialV, 2)} V)
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <p className="text-slate-500">ความยาวคลื่นขีดเริ่ม λ₀</p>
                <p className="font-bold font-mono tabular-nums text-slate-900">{roundTo(photo.thresholdWavelengthNm, 1)} nm</p>
              </div>
            </div>
          </section>

          {/* Wien's Law */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">กฎการกระจัดของวีน (วัตถุดำ)</h2>
              <p className="text-xs text-slate-500">λₘₐₓ · T = 2.9 × 10⁻³ m·K — อุณหภูมิสูงขึ้น ความยาวคลื่นยอดกราฟจะสั้นลง</p>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              {[
                { name: 'ร่างกาย (310 K)', t: 310 },
                { name: 'Betelgeuse (3,000 K)', t: 3000 },
                { name: 'ดวงอาทิตย์ (5,778 K)', t: 5778 },
                { name: 'Rigel (11,000 K)', t: 11000 },
              ].map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => setWienTemp(p.t)}
                  className="rounded border border-slate-300 bg-white px-2.5 py-1 text-slate-700 hover:bg-slate-100"
                >
                  {p.name}
                </button>
              ))}
            </div>
            <div>
              <label htmlFor="wien-temp" className="block text-xs font-semibold text-slate-700 mb-1">
                อุณหภูมิผิว T = {wienTemp.toLocaleString()} K
              </label>
              <input
                id="wien-temp"
                type="range"
                min={300}
                max={12000}
                step={50}
                value={wienTemp}
                onChange={(e) => setWienTemp(Number(e.target.value))}
                className="w-full accent-[#16324f]"
              />
            </div>
            <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div
                className="h-12 w-12 shrink-0 rounded-lg border border-slate-300"
                style={{ backgroundColor: wienApproxHex(wien.wavelengthNm) }}
                aria-hidden="true"
              />
              <div className="text-sm">
                <p className="font-bold font-mono tabular-nums text-slate-900">
                  λₘₐₓ = {roundTo(wien.wavelengthNm, 1)} nm
                </p>
                <p className="text-xs text-slate-600">ช่วงคลื่น: {wien.region}</p>
              </div>
            </div>
          </section>

          {/* de Broglie */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">ความยาวคลื่นเดอบรอยล์</h2>
              <p className="text-xs text-slate-500">λ = h / (mv) — ยิ่งมวลมากหรือเร็วมาก ความยาวคลื่นสสารยิ่งสั้นลง</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="db-mass" className="block text-xs font-semibold text-slate-700 mb-1">ชนิดอนุภาค</label>
                <select
                  id="db-mass"
                  value={deBroglieMassIdx}
                  onChange={(e) => setDeBroglieMassIdx(Number(e.target.value))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium"
                >
                  {massPresets.map((m, i) => (
                    <option key={m.label} value={i}>{m.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="db-speed" className="block text-xs font-semibold text-slate-700 mb-1">
                  อัตราเร็ว v = 10^{deBroglieSpeedExp} m/s
                </label>
                <input
                  id="db-speed"
                  type="range"
                  min={1}
                  max={7}
                  step={0.5}
                  value={deBroglieSpeedExp}
                  onChange={(e) => setDeBroglieSpeedExp(Number(e.target.value))}
                  className="w-full accent-[#16324f]"
                />
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs text-slate-500">ผลลัพธ์ความยาวคลื่นเดอบรอยล์</p>
              <p className="mt-1 text-lg font-bold font-mono tabular-nums text-[#16324f]">
                {deBroglieNm >= 0.001 && deBroglieNm < 1e6
                  ? `${roundTo(deBroglieNm, 4)} nm`
                  : `${(deBroglieNm * 1e-9).toExponential(3)} m`}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                {deBroglieNm >= 0.01 && deBroglieNm <= 10
                  ? 'สังเกตการเลี้ยวเบนระดับอะตอม/ผลึกได้ชัดเจน (คล้ายรังสีเอกซ์)'
                  : deBroglieNm < 1e-15
                  ? 'สั้นเกินไปจนสังเกตพฤติกรรมคลื่นในชีวิตประจำวันไม่ได้'
                  : 'ตรวจสอบขนาดเทียบกับช่องเปิดหรือระยะระหว่างอะตอม'}
              </p>
            </div>
          </section>
        </div>
      )}

      {/* ==================== TAB 3: FLASHCARDS ==================== */}
      {activeTab === 'flashcards' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">แฟลชการ์ดจำไว (พลิกหน้า–หลัง)</h2>
              <p className="text-xs text-slate-500 tabular-nums">
                จำได้แล้ว {knownCount} / {filteredCards.length} ใบ ในหมวดที่เลือก
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <label htmlFor="fc-category" className="sr-only">เลือกหมวดแฟลชการ์ด</label>
              <select
                id="fc-category"
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setCardIdx(0);
                  setIsFlipped(false);
                }}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <button
                type="button"
                onClick={shuffleDeck}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
                สลับการ์ด
              </button>
            </div>
          </div>

          {activeCard ? (
            <div className="mx-auto max-w-xl space-y-4">
              <div className="flashcard-perspective">
                <button
                  type="button"
                  onClick={() => setIsFlipped((prev) => !prev)}
                  className="relative block h-64 w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16324f] rounded-2xl"
                  aria-label={isFlipped ? 'คลิกเพื่อดูด้านหน้าคำถาม' : 'คลิกเพื่อพลิกดูคำตอบ'}
                >
                  <div className={`flashcard-inner relative h-full w-full ${isFlipped ? 'is-flipped' : ''}`}>
                    {/* Front */}
                    <div className="flashcard-face absolute inset-0 flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-semibold text-[#be185d]">{activeCard.category}</span>
                        <span className="font-mono tabular-nums">
                          {safeCardIdx + 1} / {filteredCards.length}
                        </span>
                      </div>
                      <p className="text-center text-lg font-bold text-slate-900 leading-relaxed">
                        {activeCard.front}
                      </p>
                      <p className="text-center text-xs text-slate-500">
                        {activeCard.hint ? `คำใบ้: ${activeCard.hint} · ` : ''}คลิกการ์ดเพื่อพลิกดูคำตอบ
                      </p>
                    </div>

                    {/* Back */}
                    <div className="flashcard-face flashcard-back absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#16324f] bg-[#16324f] p-6 text-white">
                      <div className="flex items-center justify-between text-xs text-slate-300">
                        <span className="font-semibold">คำตอบ / สูตรลัด</span>
                        <span className="font-mono tabular-nums">
                          {safeCardIdx + 1} / {filteredCards.length}
                        </span>
                      </div>
                      <p className="text-center text-base font-medium leading-relaxed whitespace-pre-line">
                        {activeCard.back}
                      </p>
                      <p className="text-center text-xs text-slate-300">คลิกเพื่อกลับไปดูคำถาม</p>
                    </div>
                  </div>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setCardIdx((i) => (i - 1 + filteredCards.length) % filteredCards.length);
                    setIsFlipped(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  ก่อนหน้า
                </button>

                <button
                  type="button"
                  onClick={() => onToggleKnownFlashcard(activeCard.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                    profile.knownFlashcardIds.includes(activeCard.id)
                      ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                      : 'border border-emerald-700 bg-white text-emerald-800 hover:bg-emerald-50'
                  }`}
                >
                  {profile.knownFlashcardIds.includes(activeCard.id) ? (
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Circle className="h-4 w-4" aria-hidden="true" />
                  )}
                  {profile.knownFlashcardIds.includes(activeCard.id) ? 'จำได้แล้ว' : 'ทำเครื่องหมายว่าจำได้'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCardIdx((i) => (i + 1) % filteredCards.length);
                    setIsFlipped(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  ถัดไป
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-500">ไม่พบแฟลชการ์ดในหมวดนี้</p>
          )}
        </section>
      )}
    </div>
  );
}
