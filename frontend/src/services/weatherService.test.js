import test from 'node:test';
import assert from 'node:assert/strict';
import { describeWeatherCode, getFarmTips, fetchWeather } from './weatherService.js';

test('maps clear weather code', () => assert.equal(describeWeatherCode(0).label, 'Clear sky'));
test('returns rain tip', () => assert.match(getFarmTips([{ rainMm: 8, rainChance: 70, tMax: 25, tMin: 15 }], {})[0], /Rain expected/));
test('returns heat, frost and wind tips', () => {
  assert.match(getFarmTips([{ rainMm: 0, rainChance: 0, tMax: 36, tMin: 3 }], { windKmh: 30 }).join(' '), /Hot, dry spell|Frost risk|High wind/);
});
test('returns no tip in mild weather', () => assert.deepEqual(getFarmTips([{ rainMm: 0, rainChance: 10, tMax: 26, tMin: 15 }], { temperature: 20, windKmh: 8 }), []));
test('returns null for empty geocoding result', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => ({ ok: true, json: async () => ({ results: [] }) });
  assert.equal(await fetchWeather('Unknown Place'), null);
  globalThis.fetch = originalFetch;
});
test('returns null on network failure', async () => {
  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () => { throw new Error('offline'); };
  assert.equal(await fetchWeather('Pune'), null);
  globalThis.fetch = originalFetch;
});
