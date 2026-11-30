const BASE_URL = 'https://api.weatherapi.com/v1';
const fetchWeatherApi = async (latitude, longitude) => {
  if (!process.env.WEATHERAPI_KEY) return null;
  const params = new URLSearchParams({ key: process.env.WEATHERAPI_KEY, q: `${latitude},${longitude}`, days: '7', aqi: 'no', alerts: 'no' });
  const response = await fetch(`${BASE_URL}/forecast.json?${params}`);
  if (!response.ok) throw new Error(`WeatherAPI returned ${response.status}`);
  const payload = await response.json();
  return { provider: 'WeatherAPI.com', place: payload.location?.name, current: { temperature_2m: payload.current?.temp_c, relative_humidity_2m: payload.current?.humidity, precipitation: payload.current?.precip_mm, weather_code: null, wind_speed_10m: payload.current?.wind_kph }, daily: payload.forecast?.forecastday?.map((day) => ({ date: day.date, temperature_2m_max: day.day?.maxtemp_c, temperature_2m_min: day.day?.mintemp_c, precipitation_sum: day.day?.totalprecip_mm, precipitation_probability_max: day.day?.daily_chance_of_rain, weather_code: null })) || [], hourly: [], units: { temperature: '°C', precipitation: 'mm', wind: 'km/h' } };
};
module.exports = { fetchWeatherApi };
