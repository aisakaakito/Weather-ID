"use client";

import { format } from "date-fns";
import { id } from "date-fns/locale";
import { Droplets } from "lucide-react";
import WeatherIcon from "./WeatherIcon";
import { getWeatherInfo } from "@/lib/weatherCodes";

export default function HourlyForecast({ weather }) {
  if (!weather) return null;
  const { hourly } = weather;

  // Ambil 24 jam ke depan dari sekarang
  const nowIndex = hourly.time.findIndex((t) => new Date(t) >= new Date());
  const startIndex = nowIndex === -1 ? 0 : nowIndex;
  const items = hourly.time.slice(startIndex, startIndex + 24).map((time, i) => {
    const idx = startIndex + i;
    return {
      time,
      temp: hourly.temperature_2m[idx],
      code: hourly.weather_code[idx],
      precipitation: hourly.precipitation_probability[idx],
      wind: hourly.wind_speed_10m[idx],
    };
  });

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 md:p-6 border border-white/15 text-white">
      <h3 className="text-lg font-semibold mb-4">Prakiraan 24 Jam</h3>
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1">
        {items.map((item, i) => {
          const info = getWeatherInfo(item.code);
          const hour = new Date(item.time);
          return (
            <div
              key={item.time}
              className="flex flex-col items-center gap-2 bg-white/10 rounded-2xl px-4 py-3 min-w-[85px] shrink-0"
            >
              <span className="text-xs text-white/70">
                {i === 0 ? "Sekarang" : format(hour, "HH:mm")}
              </span>
              <WeatherIcon icon={info.icon} className="w-7 h-7" strokeWidth={1.5} />
              <span className="font-semibold text-sm">{Math.round(item.temp)}°</span>
              <div className="flex items-center gap-1 text-[11px] text-sky-200">
                <Droplets className="w-3 h-3" />
                <span>{item.precipitation}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
