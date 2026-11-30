const test = require('node:test');
const assert = require('node:assert/strict');
const { normalizeWeather } = require('../services/weatherNormalizer.js');
const { evaluate } = require('../services/weatherRuleEngine.js');
const { generate, overallRisk } = require('../services/advisoryGenerator.js');

test('normalizes zero rainfall without treating it as missing', () => { const weather = normalizeWeather({ current: { precipitation: 0, relative_humidity_2m: 60 }, daily: { precipitation_sum: [0], temperature_2m_max: [28] } }); assert.equal(weather.current.precipitation, 0); assert.equal(weather.daily.precipitationMax, 0); });
test('matches combined rain and wind conditions', () => { const weather = normalizeWeather({ current: { precipitation: 12, wind_speed_10m: 30 }, daily: { precipitation_sum: [12], temperature_2m_max: [28], temperature_2m_min: [18] } }); const matches = evaluate(weather, { mainCrops: ['Wheat'] }); const advisories = generate(matches); assert.ok(advisories.some((item) => item.title === 'Rain and strong wind')); assert.equal(overallRisk(advisories), 'severe'); });
test('returns a meaningful advisory when no high-risk rule matches', () => { const weather = normalizeWeather({ current: { precipitation: 0, relative_humidity_2m: 50, wind_speed_10m: 4 }, daily: { precipitation_sum: [0], temperature_2m_max: [25], temperature_2m_min: [16] } }); const advisories = generate(evaluate(weather, { mainCrops: ['Wheat'] })); assert.equal(advisories.length, 1); assert.equal(advisories[0].id, 'no-rain'); });
test('ignores missing optional values safely', () => { const weather = normalizeWeather({ current: {}, daily: {} }); assert.deepEqual(evaluate(weather, {}), []); });
