"use client";

import { useState, useEffect, useCallback } from "react";
import dynamic from "next/dynamic";
import { Loader2, AlertTriangle, CloudSun } from "lucide-react";

import SearchBar from "@/components/SearchBar";
import TabNavigation from "@/components/TabNavigation";
import CurrentWeather from "@/components/CurrentWeather";
import HourlyForecast from "@/components/HourlyForecast";
import DailyForecast from "@/components/DailyForecast";
import AirQuality from "@/components/AirQuality";
import { fetchWeather, fetchAirQuality, reverseGeocode } from "@/lib/weatherApi";
import { getWeatherInfo } from "@/lib/weatherCodes";

// Leaflet butuh akses ke window, jadi harus di-load hanya di client (no SSR)
const WeatherMap = dynamic(() => import("@/components/WeatherMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[420px] md:h-[520px] rounded-3xl bg-white/10 flex items-center justify-center">
      <Loader2 className="w-8 h-8 text-white animate-spin" />
    </div>
  ),
});

const DEFAULT_LOCATION = {
  lat: -6.2088,
  lon: 106.8456,
  name: "Jakarta",
  country: "Indonesia",
  admin1: "",
};

export default function Home() {
  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const [weather, setWeather] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [loading, setLoading] = useState(true);
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("current");

  const loadData = useCallback(async (lat, lon) => {
    setLoading(true);
    setError(null);
    try {
      const [weatherData, airQualityData] = await Promise.all([
        fetchWeather(lat, lon),
        fetchAirQuality(lat, lon),
      ]);
      setWeather(weatherData);
      setAirQuality(airQualityData);
    } catch (e) {
      setError("Gagal mengambil data cuaca. Periksa koneksi internet Anda.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData(location.lat, location.lon);
  }, [location.lat, location.lon, loadData]);

  function handleSelectLocation(loc) {
    setLocation(loc);
  }

  async function handleMapClick(lat, lon) {
    const geo = await reverseGeocode(lat, lon);
    setLocation({ lat, lon, name: geo.name, country: geo.country, admin1: "" });
  }

  function handleUseCurrentLocation() {
    if (!navigator.geolocation) {
      setError("Geolocation tidak didukung browser ini.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        const geo = await reverseGeocode(latitude, longitude);
        setLocation({ lat: latitude, lon: longitude, name: geo.name, country: geo.country, admin1: "" });
        setLocating(false);
      },
      () => {
        setError("Tidak dapat mengakses lokasi Anda. Periksa izin lokasi browser.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }

  const locationLabel = [location.name, location.admin1, location.country]
    .filter(Boolean)
    .filter((v, i, arr) => arr.indexOf(v) === i)
    .join(", ");

  const bgGradient = getBgGradient(weather);

  return (
    <div className={`min-h-screen w-full transition-colors duration-700 ${bgGradient}`}>
      <div className="max-w-4xl mx-auto px-4 py-6 md:py-10 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-2 justify-center text-white mb-2">
          <CloudSun className="w-7 h-7" />
          <h1 className="text-2xl font-bold">Cuaca Real-Time</h1>
        </div>

        <SearchBar
          onSelectLocation={handleSelectLocation}
          onUseCurrentLocation={handleUseCurrentLocation}
          locating={locating}
        />

        {error && (
          <div className="flex items-center gap-2 bg-red-500/20 border border-red-300/30 text-white rounded-xl px-4 py-3 text-sm">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <TabNavigation active={activeTab} onChange={setActiveTab} />

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 text-white gap-3">
            <Loader2 className="w-10 h-10 animate-spin" />
            <p className="text-sm text-white/70">Mengambil data cuaca...</p>
          </div>
        ) : (
          <div>
            {activeTab === "current" && (
              <CurrentWeather weather={weather} locationName={locationLabel} />
            )}
            {activeTab === "forecast" && (
              <div className="space-y-6">
                <HourlyForecast weather={weather} />
                <DailyForecast weather={weather} />
              </div>
            )}
            {activeTab === "map" && (
              <WeatherMap
                lat={location.lat}
                lon={location.lon}
                locationName={locationLabel}
                weather={weather}
                onMapClick={handleMapClick}
              />
            )}
            {activeTab === "air" && <AirQuality airQuality={airQuality} />}
          </div>
        )}

        <footer className="text-center text-white/50 text-xs pt-6 pb-2">
          Data cuaca oleh{" "}
          <a href="https://open-meteo.com" target="_blank" rel="noopener noreferrer" className="underline">
            Open-Meteo
          </a>{" "}
          · Peta oleh{" "}
          <a href="https://www.openstreetmap.org" target="_blank" rel="noopener noreferrer" className="underline">
            OpenStreetMap
          </a>
        </footer>
      </div>
    </div>
  );
}

function getBgGradient(weather) {
  if (!weather) return "bg-gradient-to-br from-sky-500 to-blue-700";
  const code = weather.current.weather_code;
  const isDay = weather.current.is_day === 1;

  if (!isDay) return "bg-gradient-to-br from-slate-800 via-slate-900 to-black";
  if (code === 0) return "bg-gradient-to-br from-sky-400 to-blue-600";
  if ([1, 2, 3].includes(code)) return "bg-gradient-to-br from-slate-400 to-slate-600";
  if ([45, 48].includes(code)) return "bg-gradient-to-br from-gray-400 to-gray-600";
  if ([61, 63, 65, 80, 81, 82, 51, 53, 55, 56, 57].includes(code))
    return "bg-gradient-to-br from-slate-500 to-blue-800";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "bg-gradient-to-br from-slate-300 to-slate-500";
  if ([95, 96, 99].includes(code)) return "bg-gradient-to-br from-slate-700 to-indigo-900";
  return "bg-gradient-to-br from-sky-500 to-blue-700";
}
