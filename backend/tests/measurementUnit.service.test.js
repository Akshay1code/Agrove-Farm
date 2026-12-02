const test = require('node:test');
const assert = require('node:assert/strict');
const {
  DEFAULT_UNITS,
  resolveUnit,
  convertMeasurement,
} = require('../services/measurementUnit.service');

const findDefault = (category, code) => DEFAULT_UNITS.find((u) => u.category === category && u.code === code);

test('converts 1 hectare to 2.47105 acres', () => {
  const ha = findDefault('area', 'hectares');
  const ac = findDefault('area', 'acres');
  const result = convertMeasurement(1, ha, ac);
  assert.ok(Math.abs(result - 2.47105) < 0.0001, `Expected ~2.47105, got ${result}`);
});

test('converts 1 acre to 0.404686 hectares', () => {
  const ha = findDefault('area', 'hectares');
  const ac = findDefault('area', 'acres');
  const result = convertMeasurement(1, ac, ha);
  assert.equal(result, 0.404686);
});

test('converts hectares to square metres and back without drift', () => {
  const ha = findDefault('area', 'hectares');
  const m2 = findDefault('area', 'square_metres');
  const inM2 = convertMeasurement(2.5, ha, m2);
  assert.equal(inM2, 25000);
  const backToHa = convertMeasurement(inM2, m2, ha);
  assert.equal(backToHa, 2.5);
});

test('converts mass, volume, length, and yield units accurately', () => {
  assert.equal(convertMeasurement(2.5, findDefault('mass', 'tonnes'), findDefault('mass', 'kg')), 2500);
  assert.equal(convertMeasurement(500, findDefault('mass', 'g'), findDefault('mass', 'kg')), 0.5);
  assert.equal(convertMeasurement(2, findDefault('volume', 'm3'), findDefault('volume', 'litres')), 2000);
  assert.equal(convertMeasurement(250, findDefault('length', 'cm'), findDefault('length', 'm')), 2.5);
  assert.equal(convertMeasurement(100, findDefault('yield', 'kg_per_acre'), findDefault('yield', 'kg_per_hectare')), 247.105);
});

test('resolveUnit validates against active units and rejects unknown units', async () => {
  const resolved = await resolveUnit('area', 'acres');
  assert.equal(resolved.code, 'acres');
  await assert.rejects(() => resolveUnit('area', 'bigha'), /Unsupported area unit/);
});
