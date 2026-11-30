import { Cloud, CloudRain, CloudSnow, CloudSun, Cloudy, Droplets, Sun, Thermometer, Zap } from 'lucide-react';
import { apiRequest } from './apiClient.js';

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
const CACHE_MS = 30 * 60 * 1000;
const isUsableWeather = (data) => Boolean(data?.current && Array.isArray(data.daily));
export async function fetchFieldWeather(fieldId) {
  const data = await apiRequest(`/farm/weather/field/${fieldId}`, { method: 'GET', credentials: 'include', suppressGlobalError: true });
  return data.result;
}
export async function fetchFarmWeatherAdvisories(farmId) {
  const data = await apiRequest(`/farm/weather/farm/${farmId}/advisories`, { method: 'GET', credentials: 'include', suppressGlobalError: true });
  return data.result;
}

export function describeWeatherCode(code) {
  if (code === 0) return { label: 'Clear sky', icon: Sun };
  if ([1, 2].includes(code)) return { label: 'Partly cloudy', icon: CloudSun };
  if (code === 3) return { label: 'Overcast', icon: Cloudy };
  if ([45, 48].includes(code)) return { label: 'Foggy', icon: Cloud };
  if ([51, 53, 55, 56, 57].includes(code)) return { label: 'Drizzle', icon: Droplets };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { label: 'Rain', icon: CloudRain };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: 'Snow', icon: CloudSnow };
  if ([95, 96, 99].includes(code)) return { label: 'Thunderstorm', icon: Zap };
  return { label: 'Weather conditions', icon: Thermometer };
}

export function getFarmTips(daily = [], current = {}) {
  const tips = [];
  if (daily.slice(0, 2).some((day) => day.rainMm >= 5 || day.rainChance >= 60)) tips.push('Rain expected — consider postponing irrigation and spraying.');
  if (daily.slice(0, 3).every((day) => day.rainMm < 1 && day.tMax >= 35)) tips.push('Hot, dry spell — plan extra irrigation.');
  if (daily.some((day) => day.tMin <= 4) || current.temperature <= 4) tips.push('Frost risk — protect young crops.');
  if (current.windKmh >= 25 || daily.some((day) => day.windKmh >= 25)) tips.push('High wind — avoid pesticide spraying.');
  return tips.slice(0, 2);
}

export function getWeatherAdvisory(daily = [], current = {}) {
  const impacts = [];
  if (daily.slice(0, 2).some((day) => day.rainMm >= 5 || day.rainChance >= 60)) impacts.push({ tone: 'rain', title: 'Rain impact', text: 'Delay irrigation and spraying; check drainage around low-lying fields.' });
  if (daily.slice(0, 3).every((day) => day.rainMm < 1 && day.tMax >= 35)) impacts.push({ tone: 'heat', title: 'Heat and water stress', text: 'Plan early-morning irrigation and monitor young crops for wilting.' });
  if (daily.some((day) => day.tMin <= 4) || current.temperature <= 4) impacts.push({ tone: 'frost', title: 'Frost risk', text: 'Protect sensitive crops and avoid overnight field operations.' });
  if (current.windKmh >= 25 || daily.some((day) => day.windKmh >= 25)) impacts.push({ tone: 'wind', title: 'Wind impact', text: 'Avoid spraying and secure exposed crop supports.' });
  return impacts.slice(0, 3);
}

async function getJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error('Weather request failed');
  return response.json();
}

export async function fetchWeather(locationText) {
  if (!locationText?.trim()) return null;
  const cacheKey = `agrove-weather:${locationText.trim().toLowerCase()}`;
  try {
    const cached = JSON.parse(sessionStorage.getItem(cacheKey) || 'null');
    if (cached && Date.now() - cached.savedAt < CACHE_MS && isUsableWeather(cached.data)) return cached.data;
  } catch { /* storage is optional */ }
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const firstPart = locationText.split(',')[0].trim();
    let geo = await getJson(`${GEO_URL}?name=${encodeURIComponent(firstPart)}&count=1`, controller.signal);
    if (!geo.results?.length && firstPart !== locationText.trim()) geo = await getJson(`${GEO_URL}?name=${encodeURIComponent(locationText.trim())}&count=1`, controller.signal);
    const place = geo.results?.[0];
    if (!place) return null;
    const params = new URLSearchParams({ latitude: place.latitude, longitude: place.longitude, current: 'temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code', daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max', timezone: 'auto', forecast_days: '7' });
    const forecast = await getJson(`${FORECAST_URL}?${params}`, controller.signal);
    const data = { place: place.name || locationText, current: { temperature: forecast.current.temperature_2m, humidity: forecast.current.relative_humidity_2m, windKmh: forecast.current.wind_speed_10m, precipitationMm: forecast.current.precipitation, code: forecast.current.weather_code }, daily: forecast.daily.time.map((date, index) => ({ date, code: forecast.daily.weather_code[index], tMax: forecast.daily.temperature_2m_max[index], tMin: forecast.daily.temperature_2m_min[index], rainMm: forecast.daily.precipitation_sum[index], rainChance: forecast.daily.precipitation_probability_max[index] })) };
    try { sessionStorage.setItem(cacheKey, JSON.stringify({ savedAt: Date.now(), data })); } catch { /* storage is optional */ }
    return isUsableWeather(data) ? data : null;
  } catch { return null; } finally { clearTimeout(timeout); }
}
