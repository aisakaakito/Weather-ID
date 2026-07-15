"use client";

import { format, isToday } from "date-fns";
import { id } from "date-fns/locale";
import { Droplets, Sun } from "lucide-react";
import WeatherIcon from "./WeatherIcon";
import { getWeatherInfo } from "@/lib/weatherCodes";

export default function DailyForecast({ weather }) {
  if (!weather) return null;
  const { daily } = weather;

  // Cari suhu min/max global untuk skala bar
  const allMin = Math.min(...daily.temperature_2m_min);
  const allMax = Math.max(...daily.temperature_2m_max);
  const range = allMax - allMin || 1;

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 md:p-6 border border-white/15 text-white">
      <h3 className="text-lg font-semibold mb-4">Prakiraan 7 Hari</h3>
      <div className="space-y-1">
        {daily.time.map((day, i) => {
          const info = getWeatherInfo(daily.weather_code[i]);
          const date = new Date(day);
          const min = daily.temperature_2m_min[i];
          const max = daily.temperature_2m_max[i];
          const leftPct = ((min - allMin) / range) * 100;
          const widthPct = ((max - min) / range) * 100;

          return (
            <div
              key={day}
              className="flex items-center gap-3 md:gap-4 py-3 border-b border-white/10 last:border-0"
            >
              <span className="w-20 md:w-24 text-sm font-medium shrink-0">
                {isToday(date) ? "Hari ini" : format(date, "EEE, d MMM", { locale: id })}
              </span>

              <div className="flex items-center gap-2 w-16 shrink-0">
                <WeatherIcon icon={info.icon} className="w-6 h-6" strokeWidth={1.5} />
              </div>

              <div className="flex items-center gap-1 w-14 shrink-0 text-sky-200 text-xs">
                <Droplets className="w-3 h-3" />
                <span>{daily.precipitation_probability_max[i]}%</span>
              </div>

              <span className="w-8 text-right text-sm text-white/60 shrink-0">
                {Math.round(min)}°
              </span>

              <div className="flex-1 h-1.5 bg-white/15 rounded-full relative min-w-[50px]">
                <div
                  className="absolute h-full bg-gradient-to-r from-sky-300 to-orange-300 rounded-full"
                  style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                />
              </div>

              <span className="w-8 text-sm font-semibold shrink-0">{Math.round(max)}°</span>

              <div className="hidden md:flex items-center gap-1 w-16 shrink-0 text-amber-200 text-xs">
                <Sun className="w-3 h-3" />
                <span>UV {Math.round(daily.uv_index_max[i])}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
