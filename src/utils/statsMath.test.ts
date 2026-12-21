import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeRawStats,
  computeGroupedStats,
  computeBohrTransition,
  computePhotoelectric,
  computeWienPeakNm,
  percentileRawThai,
  parseNumberList,
} from './statsMath';

test('a one-value data set reports that only value as its mode', () => {
  const result = computeRawStats([7]);
  assert.ok(result);
  assert.deepEqual(result.modes, [7]);
});

test('parseNumberList handles spaces, commas, semicolons, and ignores blanks', () => {
  assert.deepEqual(parseNumberList('10, 20; 30   40\n50'), [10, 20, 30, 40, 50]);
});

test('computeRawStats matches exact Thai M.6 textbook values for [10, 12, 15, 18, 20, 25]', () => {
  const res = computeRawStats([20, 10, 25, 12, 18, 15]);
  assert.ok(res);
  assert.equal(res.n, 6);
  assert.equal(res.sum, 100);
  assert.ok(Math.abs(res.mean - 100 / 6) < 1e-9);
  assert.equal(res.median, 16.5);
  assert.equal(res.range, 15);
  // Q1 position = 1*(6+1)/4 = 1.75 => 10 + 0.75*(12-10) = 11.5
  assert.ok(Math.abs(res.q1 - 11.5) < 1e-9);
  // Q3 position = 3*(6+1)/4 = 5.25 => 20 + 0.25*(25-20) = 21.25
  assert.ok(Math.abs(res.q3 - 21.25) < 1e-9);
  assert.ok(Math.abs(res.qd - (21.25 - 11.5) / 2) < 1e-9);
  // Population variance = sum((x - 16.6667)^2) / 6 = 25.2222...
  assert.ok(Math.abs(res.popVariance - 151.3333333333 / 6) < 1e-6);
  // Sample variance = 151.3333333333 / 5 = 30.2666666...
  assert.ok(Math.abs(res.sampleVariance - 151.3333333333 / 5) < 1e-6);
  assert.equal(res.outliers.length, 0);
});

test('percentileRawThai calculates D_k and P_k accurately', () => {
  const sorted = [10, 20, 30, 40, 50, 60, 70, 80, 90];
  // n=9 => P50 pos = 50*10/100 = 5 => 50
  assert.equal(percentileRawThai(sorted, 50, 100), 50);
  // Q1 pos = 1*10/4 = 2.5 => 25
  assert.equal(percentileRawThai(sorted, 1, 4), 25);
  // D3 pos = 3*10/10 = 3 => 30
  assert.equal(percentileRawThai(sorted, 3, 10), 30);
});

test('computeGroupedStats computes mean, median, Q1, Q3, mode, variance, SD for frequency table', () => {
  const res = computeGroupedStats([
    { lower: 10, upper: 19, frequency: 4 },
    { lower: 20, upper: 29, frequency: 6 },
    { lower: 30, upper: 39, frequency: 10 },
    { lower: 40, upper: 49, frequency: 6 },
    { lower: 50, upper: 59, frequency: 4 },
  ]);
  assert.ok(res);
  assert.equal(res.totalN, 30);
  // Symmetric table => mean = median = mode = 34.5
  assert.ok(Math.abs(res.mean - 34.5) < 1e-9);
  assert.ok(Math.abs(res.median - 34.5) < 1e-9);
  assert.ok(Math.abs(res.mode - 34.5) < 1e-9);
  // Q1 target = 7.5 => class 20-29 (lowerBoundary 19.5, prevCF 4, f 6, width 10)
  assert.ok(Math.abs(res.q1 - (19.5 + (3.5 / 6) * 10)) < 1e-9);
  assert.ok(res.popSD > 0 && res.sampleSD > res.popSD);
});

test('computeBohrTransition identifies Balmer H-alpha (3->2) around 656 nm', () => {
  const tr = computeBohrTransition(3, 2);
  assert.equal(tr.action, 'emit');
  assert.ok(tr.seriesName.includes('Balmer'));
  assert.ok(tr.deltaEEv > 1.88 && tr.deltaEEv < 1.9);
  assert.ok(tr.wavelengthNm > 650 && tr.wavelengthNm < 662);
});

test('computePhotoelectric matches Teacher Piya Homework 14 (400nm, W=1.8eV -> Ek=1.3eV)', () => {
  const pe = computePhotoelectric(400, 1.8);
  assert.equal(pe.emits, true);
  assert.ok(Math.abs(pe.photonEnergyEv - 3.1) < 1e-9);
  assert.ok(Math.abs(pe.kMaxEv - 1.3) < 1e-9);
});

test('computeWienPeakNm matches Betelgeuse / human body 310K', () => {
  const w = computeWienPeakNm(310);
  assert.ok(w.wavelengthNm > 9300 && w.wavelengthNm < 9400);
  assert.ok(w.region.includes('อินฟราเรด'));
});
