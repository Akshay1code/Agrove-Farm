import { useCallback, useEffect, useState } from 'react';
import { RefreshCw, Wind } from 'lucide-react';
import { fetchWeather, describeWeatherCode, getFarmTips } from '../services/weatherService';
import '../styles/weather.css';

export default function WeatherCard({ location, onCurrent }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(Boolean(location));
  const [failed, setFailed] = useState(false);
  const load = useCallback(async () => { if (!location) { setLoading(false); setWeather(null); return; } setLoading(true); setFailed(false); const result = await fetchWeather(location); const usable = Boolean(result?.current && Array.isArray(result.daily)); setWeather(usable ? result : null); setFailed(!usable); setLoading(false); if (usable) onCurrent?.(result.current); }, [location, onCurrent]);
  useEffect(() => { load(); }, [load]);
  if (loading) return <section className="weather ag-card weather--loading" aria-label="Loading weather"><div /><div /><div /></section>;
  if (!location) return <section className="weather ag-card"><p className="weather__muted">Add your farm location in your profile to see the forecast.</p></section>;
  if (failed || !weather?.current || !Array.isArray(weather?.daily)) return <section className="weather ag-card"><p className="weather__muted">Weather is temporarily unavailable.</p><button type="button" className="ag-btn ag-btn--white" onClick={load}><RefreshCw size={15} /> Retry</button></section>;
  const tips = getFarmTips(weather.daily, weather.current);
  const currentInfo = describeWeatherCode(weather.current.code);
  const CurrentIcon = currentInfo.icon;
  return <section className="weather ag-card"><header className="weather__head"><div><p className="panel__title">Weather near {weather.place}</p><p className="panel__sub">Live forecast from Open-Meteo</p></div><div className="weather__current"><CurrentIcon size={30} aria-label={currentInfo.label} /><strong>{Math.round(weather.current.temperature)}°C</strong><span>{weather.current.humidity}% humidity · {Math.round(weather.current.windKmh)} km/h</span></div></header><ul className="weather__days" aria-label="7-day forecast">{weather.daily.map((day) => { const info = describeWeatherCode(day.code); const Icon = info.icon; return <li key={day.date}><strong>{new Date(day.date).toLocaleDateString('en-IN', { weekday: 'short' })}</strong><Icon size={22} aria-label={info.label} /><span>{Math.round(day.tMax)}° / {Math.round(day.tMin)}°</span><small>{day.rainChance ?? 0}% rain</small></li>; })}</ul>{tips.length > 0 && <div className="weather__tips"><Wind size={16} /><div>{tips.map((tip) => <p key={tip}>{tip}</p>)}</div></div>}</section>;
}
