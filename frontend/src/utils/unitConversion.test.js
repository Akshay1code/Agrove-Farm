import test from 'node:test';
import assert from 'node:assert/strict';
import {
  convertValue,
  findUnit,
  getDefaultUnitCode,
  formatMeasurement,
} from './unitConversion.js';

const grouped = {
  area: [
    { category: 'area', code: 'hectares', name: 'Hectares', symbol: 'ha', baseUnit: 'hectares', toBaseFactor: 1, isDefault: true },
    { category: 'area', code: 'acres', name: 'Acres', symbol: 'ac', baseUnit: 'hectares', toBaseFactor: 0.404686, isDefault: false },
    { category: 'area', code: 'square_metres', name: 'Square Metres', symbol: 'm²', baseUnit: 'hectares', toBaseFactor: 0.0001, isDefault: false },
  ],
  mass: [
    { category: 'mass', code: 'kg', name: 'Kilogram', symbol: 'kg', baseUnit: 'kg', toBaseFactor: 1, isDefault: true },
    { category: 'mass', code: 'tonnes', name: 'Tonne', symbol: 't', baseUnit: 'kg', toBaseFactor: 1000, isDefault: false },
  ],
};

test('convertValue converts hectares to acres and acres to hectares', () => {
  const acres = convertValue(10, 'hectares', 'acres', grouped, 'area');
  assert.ok(Math.abs(acres - 24.7105) < 0.001);
  const hectares = convertValue(10, 'acres', 'hectares', grouped, 'area');
  assert.equal(hectares, 4.04686);
});

test('getDefaultUnitCode and findUnit resolve from DB-configured groups', () => {
  assert.equal(getDefaultUnitCode(grouped, 'area'), 'hectares');
  assert.equal(findUnit(grouped, 'mass', 'tonnes')?.symbol, 't');
});

test('formatMeasurement trims trailing zeros cleanly', () => {
  assert.equal(formatMeasurement(10.00, 2), '10');
  assert.equal(formatMeasurement(2.47105, 2), '2.47');
});
