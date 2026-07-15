"use client";

import { Droplets, Wind, Gauge, Sunrise, Sunset, Thermometer, Navigation } from "lucide-react";
import WeatherIcon from "./WeatherIcon";
import { getWeatherInfo } from "@/lib/weatherCodes";
import { format } from "date-fns";
import { id } from "date-fns/locale";

export default function CurrentWeather({ weather, locationName }) {
  if (!weather) return null;

  const { current, daily } = weather;
  const info = getWeatherInfo(current.weather_code);
  const isDay = current.is_day === 1;

  const sunrise = daily?.sunrise?.[0] ? format(new Date(daily.sunrise[0]), "HH:mm") : "-";
  const sunset = daily?.sunset?.[0] ? format(new Date(daily.sunset[0]), "HH:mm") : "-";
  const now = format(new Date(), "EEEE, d MMMM yyyy · HH:mm", { locale: id });

  return (
    <div className="space-y-6">
      {/* Card utama */}
      <div className="bg-gradient-to-br from-sky-400/30 to-blue-600/30 backdrop-blur-md rounded-3xl p-6 md:p-8 border border-white/20 shadow-xl text-white">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold">{locationName}</h2>
            <p className="text-white/70 text-sm mt-1">{now}</p>
          </div>
          <WeatherIcon icon={info.icon} isDay={isDay} className="w-20 h-20 md:w-24 md:h-24" strokeWidth={1.25} />
        </div>

        <div className="mt-6 flex items-end gap-4 flex-wrap">
          <span className="text-6xl md:text-7xl font-bold leading-none">
            {Math.round(current.temperature_2m)}°
          </span>
          <div className="pb-2">
            <p className="text-lg font-medium">{info.label}</p>
            <p className="text-white/70 text-sm">
              Terasa seperti {Math.round(current.apparent_temperature)}°
            </p>
          </div>
        </div>
      </div>

      {/* Grid detail */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <DetailCard
          icon={<Droplets className="w-5 h-5" />}
          label="Kelembaban"
          value={`${current.relative_humidity_2m}%`}
        />
        <DetailCard
          icon={<Wind className="w-5 h-5" />}
          label="Kecepatan Angin"
          value={`${Math.round(current.wind_speed_10m)} km/j`}
        />
        <DetailCard
          icon={<Navigation className="w-5 h-5" style={{ transform: `rotate(${current.wind_direction_10m}deg)` }} />}
          label="Arah Angin"
          value={`${current.wind_direction_10m}°`}
        />
        <DetailCard
          icon={<Gauge className="w-5 h-5" />}
          label="Tekanan Udara"
          value={`${Math.round(current.surface_pressure)} hPa`}
        />
        <DetailCard
          icon={<Sunrise className="w-5 h-5" />}
          label="Matahari Terbit"
          value={sunrise}
        />
        <DetailCard
          icon={<Sunset className="w-5 h-5" />}
          label="Matahari Terbenam"
          value={sunset}
        />
      </div>
    </div>
  );
}

function DetailCard({ icon, label, value }) {
  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15 text-white">
      <div className="flex items-center gap-2 text-white/70 text-xs mb-2">
        {icon}
        <span>{label}</span>
      </div>
      <p className="text-xl font-semibold">{value}</p>
    </div>
  );
}
