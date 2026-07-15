"use client";

import { getAqiInfo } from "@/lib/weatherCodes";
import { Wind } from "lucide-react";

export default function AirQuality({ airQuality }) {
  if (!airQuality) return null;
  const { current } = airQuality;
  const aqi = current.european_aqi;
  const info = getAqiInfo(aqi);

  const pollutants = [
    { label: "PM2.5", value: current.pm2_5, unit: "µg/m³" },
    { label: "PM10", value: current.pm10, unit: "µg/m³" },
    { label: "Ozon (O₃)", value: current.ozone, unit: "µg/m³" },
    { label: "NO₂", value: current.nitrogen_dioxide, unit: "µg/m³" },
    { label: "SO₂", value: current.sulphur_dioxide, unit: "µg/m³" },
    { label: "CO", value: current.carbon_monoxide, unit: "µg/m³" },
  ];

  const gaugePct = Math.min(100, (aqi / 150) * 100);

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 md:p-6 border border-white/15 text-white space-y-6">
      <div className="flex items-center gap-2">
        <Wind className="w-5 h-5" />
        <h3 className="text-lg font-semibold">Kualitas Udara</h3>
      </div>

      <div className="flex items-center gap-6 flex-wrap">
        <div
          className="w-28 h-28 rounded-full flex flex-col items-center justify-center border-4 shrink-0"
          style={{ borderColor: info.color }}
        >
          <span className="text-3xl font-bold">{aqi ?? "-"}</span>
          <span className="text-[10px] text-white/60">European AQI</span>
        </div>
        <div>
          <p className="text-xl font-semibold" style={{ color: info.color }}>
            {info.label}
          </p>
          <p className="text-sm text-white/70 mt-1 max-w-xs">
            {aqiAdvice(info.label)}
          </p>
        </div>
      </div>

      <div className="w-full h-2 bg-white/15 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${gaugePct}%`, backgroundColor: info.color }}
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {pollutants.map((p) => (
          <div key={p.label} className="bg-white/10 rounded-xl p-3">
            <p className="text-xs text-white/60">{p.label}</p>
            <p className="text-lg font-semibold">
              {p.value !== undefined && p.value !== null ? p.value.toFixed(1) : "-"}
              <span className="text-xs text-white/50 ml-1">{p.unit}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function aqiAdvice(label) {
  switch (label) {
    case "Baik":
      return "Kualitas udara baik, aman untuk aktivitas luar ruangan.";
    case "Cukup Baik":
      return "Kualitas udara dapat diterima untuk sebagian besar orang.";
    case "Sedang":
      return "Kelompok sensitif sebaiknya mengurangi aktivitas luar ruangan yang berat.";
    case "Buruk":
      return "Kurangi aktivitas luar ruangan yang berkepanjangan.";
    case "Sangat Buruk":
      return "Hindari aktivitas luar ruangan jika memungkinkan.";
    case "Berbahaya":
      return "Tetap di dalam ruangan dan gunakan pemurni udara jika ada.";
    default:
      return "Data tidak tersedia.";
  }
}
