import React from 'react';
import { FiDroplet, FiWind, FiCompass, FiThermometer, FiTrendingUp, FiCalendar } from 'react-icons/fi';
import { WiDaySunny, WiCloudy, WiRain, WiSnow, WiThunderstorm } from 'react-icons/wi';

const getWeatherIcon = (code) => {
  if (code === 0) return <WiDaySunny className="text-amber-400 text-6xl drop-shadow-[0_0_8px_rgba(251,191,36,0.4)]" />;
  if ([1, 2, 3].includes(code)) return <WiCloudy className="text-slate-300 text-6xl" />;
  if ([51, 53, 55, 61, 63, 65, 80, 81, 82].includes(code)) return <WiRain className="text-blue-400 text-6xl" />;
  if ([71, 73, 75, 77, 85, 86].includes(code)) return <WiSnow className="text-sky-300 text-6xl" />;
  if ([95, 96, 99].includes(code)) return <WiThunderstorm className="text-purple-400 text-6xl" />;
  return <WiCloudy className="text-slate-400 text-6xl" />;
};

export default function WeatherCard({ city, weather }) {
  const current = weather.current;
  const daily = weather.daily;

  const getTrendAnalysis = () => {
    if (!daily || daily.temperature_2m_max.length < 3) return "Stable weather pattern.";
    const diff = daily.temperature_2m_max[2] - daily.temperature_2m_max[0];
    if (diff > 1.5) return "Temperatures are projected to rise over the next few days.";
    if (diff < -1.5) return "A cooling trend is approaching.";
    return "Consistently stable temperatures ahead.";
  };

  return (
    <div className="border-t border-white/10 mt-6 pt-6 animate-fade-in">
      {/* Current Overview */}
      <div className="flex flex-col items-center mb-6">
        <h2 className="text-2xl font-bold tracking-wide text-slate-100">{city}</h2>
        <div className="flex items-center gap-4 mt-3">
          {getWeatherIcon(current.weather_code || daily?.weather_code[0])}
          <h1 className="text-6xl font-black tracking-tighter text-white">{Math.round(current.temperature_2m)}°C</h1>
        </div>
        <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest mt-2">Current Conditions</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-white/5 border border-white/5 rounded-2xl p-3.5 flex items-center gap-3 hover:bg-white/10 transition-all">
          <FiDroplet className="text-teal-400 text-xl shrink-0" />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Humidity</p>
            <p className="text-base font-bold text-slate-100">{current.relative_humidity_2m}%</p>
          </div>
        </div>
        <div className="bg-white/5 border border-white/5 rounded-2xl p-3.5 flex items-center gap-3 hover:bg-white/10 transition-all">
          <FiWind className="text-blue-400 text-xl shrink-0" />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Wind Speed</p>
            <p className="text-base font-bold text-slate-100">{current.wind_speed_10m} km/h</p>
          </div>
        </div>
        <div className="bg-white/5 border border-white/5 rounded-2xl p-3.5 flex items-center gap-3 hover:bg-white/10 transition-all">
          <FiThermometer className="text-orange-400 text-xl shrink-0" />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Feels Like</p>
            <p className="text-base font-bold text-slate-100">{Math.round(current.apparent_temperature)}°C</p>
          </div>
        </div>
        <div className="bg-white/5 border border-white/5 rounded-2xl p-3.5 flex items-center gap-3 hover:bg-white/10 transition-all">
          <FiCompass className="text-indigo-400 text-xl shrink-0" />
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Pressure</p>
            <p className="text-base font-bold text-slate-100">{Math.round(current.surface_pressure)} hPa</p>
          </div>
        </div>
      </div>

      {/* Weather Trend Panel */}
      {daily && (
        <div className="bg-gradient-to-r from-blue-500/10 to-teal-500/10 border border-blue-500/20 rounded-2xl p-4 mb-6 flex items-start gap-3">
          <FiTrendingUp className="text-teal-400 text-lg mt-0.5 shrink-0" />
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Weather Trend</h4>
            <p className="text-sm text-slate-300 mt-1 leading-relaxed">{getTrendAnalysis()}</p>
          </div>
        </div>
      )}

      {/* 5-Day Upcoming Forecast */}
      {daily && (
        <div>
          <div className="flex items-center gap-2 mb-3 px-1">
            <FiCalendar className="text-slate-400 text-sm" />
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Upcoming Forecast</h3>
          </div>
          <div className="space-y-2.5">
            {daily.time.slice(1, 6).map((date, index) => {
              const adjustedIndex = index + 1;
              const dayName = new Date(date).toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' });
              return (
                <div key={date} className="flex items-center justify-between bg-white/5 border border-white/5 rounded-xl px-4 py-3 hover:bg-white/10 transition-all">
                  <p className="text-sm font-semibold text-slate-200 w-24">{dayName}</p>
                  <div className="flex items-center justify-center shrink-0 scale-75 -my-2">
                    {getWeatherIcon(daily.weather_code[adjustedIndex])}
                  </div>
                  <div className="flex items-center gap-2 text-sm justify-end w-24">
                    <span className="font-bold text-slate-100">{Math.round(daily.temperature_2m_max[adjustedIndex])}°</span>
                    <span className="text-slate-500 text-xs">{Math.round(daily.temperature_2m_min[adjustedIndex])}°</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}