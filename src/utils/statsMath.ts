export interface RawStatsResult {
  sorted: number[];
  n: number;
  sum: number;
  mean: number;
  median: number;
  modes: number[];
  min: number;
  max: number;
  range: number;
  q1: number;
  q2: number;
  q3: number;
  iqr: number;
  qd: number;
  md: number;
  popVariance: number;
  popSD: number;
  sampleVariance: number;
  sampleSD: number;
  cvPopulation: number;
  cvSample: number;
  coeffRange: number;
  coeffQD: number;
  coeffMD: number;
  zScoresSample: { value: number; z: number }[];
  zScoresPop: { value: number; z: number }[];
  lowerFence: number;
  upperFence: number;
  outliers: number[];
}

export interface FrequencyRow {
  lower: number;
  upper: number;
  frequency: number;
}

export interface GroupedClassComputed {
  lower: number;
  upper: number;
  lowerBoundary: number;
  upperBoundary: number;
  width: number;
  midpoint: number;
  frequency: number;
  cumulativeFrequency: number;
  fx: number;
  fx2: number;
}

export interface GroupedStatsResult {
  rows: GroupedClassComputed[];
  totalN: number;
  sumFx: number;
  sumFx2: number;
  mean: number;
  median: number;
  mode: number;
  q1: number;
  q2: number;
  q3: number;
  iqr: number;
  qd: number;
  md: number;
  popVariance: number;
  popSD: number;
  sampleVariance: number;
  sampleSD: number;
  cvPopulation: number;
  cvSample: number;
  range: number;
}

export function roundTo(value: number, decimals = 4): number {
  if (!Number.isFinite(value)) return 0;
  const factor = Math.pow(10, decimals);
  return Math.round((value + Number.EPSILON) * factor) / factor;
}

export function parseNumberList(input: string): number[] {
  return input
    .split(/[\s,;]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .map((s) => Number(s))
    .filter((n) => Number.isFinite(n));
}

/**
 * Thai M.6 Curriculum formula for position r of P_k / Q_k / D_k in raw data:
 * pos = r * (n + 1) / totalParts, then linear interpolation between floor and ceil.
 */
export function percentileRawThai(sorted: number[], k: number, totalParts = 100): number {
  const n = sorted.length;
  if (n === 0) return NaN;
  if (n === 1) return sorted[0];
  const pos = (k * (n + 1)) / totalParts;
  if (pos <= 1) return sorted[0];
  if (pos >= n) return sorted[n - 1];
  const lowerIdx = Math.floor(pos) - 1;
  const frac = pos - Math.floor(pos);
  return sorted[lowerIdx] + frac * (sorted[lowerIdx + 1] - sorted[lowerIdx]);
}

export function computeRawStats(values: number[]): RawStatsResult | null {
  const clean = values.filter((v) => Number.isFinite(v));
  if (clean.length === 0) return null;

  const sorted = [...clean].sort((a, b) => a - b);
  const n = sorted.length;
  const sum = sorted.reduce((acc, v) => acc + v, 0);
  const mean = sum / n;
  const min = sorted[0];
  const max = sorted[n - 1];
  const range = max - min;

  // Modes (only if max frequency > 1, or all identical when n === 1)
  const counts = new Map<number, number>();
  for (const v of sorted) {
    counts.set(v, (counts.get(v) ?? 0) + 1);
  }
  let maxFreq = 0;
  for (const freq of counts.values()) {
    if (freq > maxFreq) maxFreq = freq;
  }
  const modes =
    maxFreq > 1 || n === 1
      ? Array.from(counts.entries())
          .filter(([, freq]) => freq === maxFreq)
          .map(([val]) => val)
      : [];

  const q1 = percentileRawThai(sorted, 1, 4);
  const q2 = percentileRawThai(sorted, 2, 4);
  const q3 = percentileRawThai(sorted, 3, 4);
  const median = q2;
  const iqr = q3 - q1;
  const qd = iqr / 2;

  const md = sorted.reduce((acc, v) => acc + Math.abs(v - mean), 0) / n;
  const sumSq = sorted.reduce((acc, v) => acc + (v - mean) ** 2, 0);
  const popVariance = sumSq / n;
  const popSD = Math.sqrt(popVariance);
  const sampleVariance = n > 1 ? sumSq / (n - 1) : 0;
  const sampleSD = Math.sqrt(sampleVariance);

  const cvPopulation = mean !== 0 ? (popSD / Math.abs(mean)) * 100 : 0;
  const cvSample = mean !== 0 ? (sampleSD / Math.abs(mean)) * 100 : 0;
  const coeffRange = max + min !== 0 ? (max - min) / (max + min) : 0;
  const coeffQD = q3 + q1 !== 0 ? (q3 - q1) / (q3 + q1) : 0;
  const coeffMD = mean !== 0 ? md / Math.abs(mean) : 0;

  const lowerFence = q1 - 1.5 * iqr;
  const upperFence = q3 + 1.5 * iqr;
  const outliers = sorted.filter((v) => v < lowerFence || v > upperFence);

  const zScoresSample = sorted.map((value) => ({
    value,
    z: sampleSD > 0 ? (value - mean) / sampleSD : 0,
  }));
  const zScoresPop = sorted.map((value) => ({
    value,
    z: popSD > 0 ? (value - mean) / popSD : 0,
  }));

  return {
    sorted,
    n,
    sum,
    mean,
    median,
    modes,
    min,
    max,
    range,
    q1,
    q2,
    q3,
    iqr,
    qd,
    md,
    popVariance,
    popSD,
    sampleVariance,
    sampleSD,
    cvPopulation,
    cvSample,
    coeffRange,
    coeffQD,
    coeffMD,
    zScoresSample,
    zScoresPop,
    lowerFence,
    upperFence,
    outliers,
  };
}

export function percentileGroupedThai(rows: GroupedClassComputed[], k: number, totalParts = 100): number {
  const n = rows.length > 0 ? rows[rows.length - 1].cumulativeFrequency : 0;
  if (n <= 0) return NaN;
  const targetPos = (k * n) / totalParts;
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    if (row.cumulativeFrequency >= targetPos) {
      const prevCF = i === 0 ? 0 : rows[i - 1].cumulativeFrequency;
      if (row.frequency === 0) return row.lowerBoundary;
      return row.lowerBoundary + ((targetPos - prevCF) / row.frequency) * row.width;
    }
  }
  return rows[rows.length - 1].upperBoundary;
}

export function computeGroupedStats(inputRows: FrequencyRow[]): GroupedStatsResult | null {
  const valid = inputRows
    .filter((r) => Number.isFinite(r.lower) && Number.isFinite(r.upper) && Number.isFinite(r.frequency) && r.frequency >= 0 && r.upper >= r.lower)
    .sort((a, b) => a.lower - b.lower);

  if (valid.length === 0) return null;

  // Detect continuous vs integer class gap (e.g. 10-19, 20-29 -> gap = 1 -> half = 0.5)
  let halfGap = 0.5;
  if (valid.length > 1) {
    const gap = valid[1].lower - valid[0].upper;
    halfGap = gap > 0 ? gap / 2 : 0;
  } else {
    const isInt = Number.isInteger(valid[0].lower) && Number.isInteger(valid[0].upper);
    halfGap = isInt ? 0.5 : 0;
  }

  let runningCF = 0;
  const rows: GroupedClassComputed[] = valid.map((r) => {
    const lowerBoundary = r.lower - halfGap;
    const upperBoundary = r.upper + halfGap;
    const width = upperBoundary - lowerBoundary;
    const midpoint = (r.lower + r.upper) / 2;
    runningCF += r.frequency;
    const fx = r.frequency * midpoint;
    const fx2 = r.frequency * midpoint * midpoint;
    return {
      lower: r.lower,
      upper: r.upper,
      lowerBoundary,
      upperBoundary,
      width,
      midpoint,
      frequency: r.frequency,
      cumulativeFrequency: runningCF,
      fx,
      fx2,
    };
  });

  const totalN = runningCF;
  if (totalN <= 0) return null;

  const sumFx = rows.reduce((acc, r) => acc + r.fx, 0);
  const sumFx2 = rows.reduce((acc, r) => acc + r.fx2, 0);
  const mean = sumFx / totalN;

  const q1 = percentileGroupedThai(rows, 1, 4);
  const q2 = percentileGroupedThai(rows, 2, 4);
  const q3 = percentileGroupedThai(rows, 3, 4);
  const median = q2;
  const iqr = q3 - q1;
  const qd = iqr / 2;

  // Mode class
  let modeIdx = 0;
  for (let i = 1; i < rows.length; i++) {
    if (rows[i].frequency > rows[modeIdx].frequency) modeIdx = i;
  }
  const mRow = rows[modeIdx];
  const prevFreq = modeIdx > 0 ? rows[modeIdx - 1].frequency : 0;
  const nextFreq = modeIdx < rows.length - 1 ? rows[modeIdx + 1].frequency : 0;
  const d1 = mRow.frequency - prevFreq;
  const d2 = mRow.frequency - nextFreq;
  const mode = d1 + d2 > 0 ? mRow.lowerBoundary + (d1 / (d1 + d2)) * mRow.width : mRow.midpoint;

  const md = rows.reduce((acc, r) => acc + r.frequency * Math.abs(r.midpoint - mean), 0) / totalN;
  const sumSq = rows.reduce((acc, r) => acc + r.frequency * (r.midpoint - mean) ** 2, 0);
  const popVariance = sumSq / totalN;
  const popSD = Math.sqrt(popVariance);
  const sampleVariance = totalN > 1 ? sumSq / (totalN - 1) : 0;
  const sampleSD = Math.sqrt(sampleVariance);

  const cvPopulation = mean !== 0 ? (popSD / Math.abs(mean)) * 100 : 0;
  const cvSample = mean !== 0 ? (sampleSD / Math.abs(mean)) * 100 : 0;
  const range = rows[rows.length - 1].upperBoundary - rows[0].lowerBoundary;

  return {
    rows,
    totalN,
    sumFx,
    sumFx2,
    mean,
    median,
    mode,
    q1,
    q2,
    q3,
    iqr,
    qd,
    md,
    popVariance,
    popSD,
    sampleVariance,
    sampleSD,
    cvPopulation,
    cvSample,
    range,
  };
}

export function zScore(x: number, mean: number, sd: number): number {
  if (sd <= 0) return 0;
  return (x - mean) / sd;
}

export function valueFromZ(z: number, mean: number, sd: number): number {
  return mean + z * sd;
}

// Atomic Physics pure calculators matching S1–S5 PDFs
export const PHYSICS_CONST = {
  h: 6.626e-34, // J·s
  c: 3e8, // m/s
  e: 1.6e-19, // C
  me: 9.11e-31, // kg
  hcEvNm: 1240, // eV·nm shortcut from Teacher Piya S3/S4
  bohrRadiusM: 5.3e-11,
  bohrSpeed1: 2.2e6,
  wienB: 2.9e-3, // m·K
  rydberg: 1.097e7, // m^-1
};

export interface BohrTransitionResult {
  nInitial: number;
  nFinal: number;
  action: 'emit' | 'absorb' | 'none';
  eInitialEv: number;
  eFinalEv: number;
  deltaEEv: number;
  wavelengthNm: number;
  frequencyHz: number;
  seriesName: string;
  region: string;
}

export function computeBohrTransition(nInitial: number, nFinal: number): BohrTransitionResult {
  const ni = Math.max(1, Math.round(nInitial));
  const nf = Math.max(1, Math.round(nFinal));
  const eInitialEv = -13.6 / (ni * ni);
  const eFinalEv = -13.6 / (nf * nf);
  const diff = eInitialEv - eFinalEv;
  const deltaEEv = Math.abs(diff);

  const action: 'emit' | 'absorb' | 'none' = diff > 0 ? 'emit' : diff < 0 ? 'absorb' : 'none';
  const wavelengthNm = deltaEEv > 0 ? PHYSICS_CONST.hcEvNm / deltaEEv : Infinity;
  const frequencyHz = deltaEEv > 0 ? (deltaEEv * PHYSICS_CONST.e) / PHYSICS_CONST.h : 0;

  const lower = Math.min(ni, nf);
  let seriesName = 'ไม่มีการเปลี่ยนระดับ';
  let region = '-';
  if (ni !== nf) {
    if (lower === 1) {
      seriesName = 'Lyman Series (อนุกรมไลมาน)';
      region = 'อัลตราไวโอเลต (UV)';
    } else if (lower === 2) {
      seriesName = 'Balmer Series (อนุกรมบัลเมอร์)';
      region = wavelengthNm >= 380 && wavelengthNm <= 750 ? 'แสงที่ตามองเห็น (Visible)' : 'ใกล้ UV';
    } else if (lower === 3) {
      seriesName = 'Paschen Series (อนุกรมพาสเชน)';
      region = 'อินฟราเรด (IR)';
    } else if (lower === 4) {
      seriesName = 'Brackett Series (อนุกรมแบรกเกต)';
      region = 'อินฟราเรด (IR)';
    } else if (lower === 5) {
      seriesName = 'Pfund Series (อนุกรมฟุนด์)';
      region = 'อินฟราเรด (IR)';
    } else {
      seriesName = 'อนุกรมระดับสูง (n ≥ 6)';
      region = 'อินฟราเรดไกล (Far IR)';
    }
  }

  return {
    nInitial: ni,
    nFinal: nf,
    action,
    eInitialEv,
    eFinalEv,
    deltaEEv,
    wavelengthNm,
    frequencyHz,
    seriesName,
    region,
  };
}

export function computePhotoelectric(wavelengthNm: number, workFunctionEv: number) {
  const photonEnergyEv = wavelengthNm > 0 ? PHYSICS_CONST.hcEvNm / wavelengthNm : 0;
  const emits = photonEnergyEv >= workFunctionEv;
  const kMaxEv = emits ? Math.max(0, photonEnergyEv - workFunctionEv) : 0;
  const stoppingPotentialV = kMaxEv;
  const thresholdWavelengthNm = workFunctionEv > 0 ? PHYSICS_CONST.hcEvNm / workFunctionEv : Infinity;
  const thresholdFrequencyHz = (workFunctionEv * PHYSICS_CONST.e) / PHYSICS_CONST.h;
  const maxSpeedMs = kMaxEv > 0 ? Math.sqrt((2 * kMaxEv * PHYSICS_CONST.e) / PHYSICS_CONST.me) : 0;
  return {
    photonEnergyEv,
    emits,
    kMaxEv,
    stoppingPotentialV,
    thresholdWavelengthNm,
    thresholdFrequencyHz,
    maxSpeedMs,
  };
}

export function computeDeBroglieNm(massKg: number, speedMs: number): number {
  if (massKg <= 0 || speedMs <= 0) return Infinity;
  return (PHYSICS_CONST.h / (massKg * speedMs)) * 1e9;
}

export function computeWienPeakNm(tempKelvin: number): { wavelengthNm: number; region: string } {
  if (tempKelvin <= 0) return { wavelengthNm: Infinity, region: '-' };
  const wavelengthM = PHYSICS_CONST.wienB / tempKelvin;
  const wavelengthNm = wavelengthM * 1e9;
  let region = 'อินฟราเรด (IR)';
  if (wavelengthNm < 380) region = 'อัลตราไวโอเลต (UV)';
  else if (wavelengthNm <= 750) region = 'แสงที่ตามองเห็น (Visible)';
  return { wavelengthNm, region };
}
