// Semua fungsi untuk mengambil data dari Open-Meteo API (gratis, tanpa API key)
// Dokumentasi: https://open-meteo.com/en/docs

const FORECAST_BASE = "https://api.open-meteo.com/v1/forecast";
const AIR_QUALITY_BASE = "https://air-quality-api.open-meteo.com/v1/air-quality";
const GEOCODING_BASE = "https://geocoding-api.open-meteo.com/v1/search";
const REVERSE_GEOCODING_BASE = "https://api.bigdatacloud.net/data/reverse-geocode-client";

/**
 * Mengambil data cuaca lengkap: current, hourly (24 jam ke depan), daily (7 hari)
 */
export async function fetchWeather(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: [
      "temperature_2m",
      "relative_humidity_2m",
      "apparent_temperature",
      "is_day",
      "precipitation",
      "weather_code",
      "surface_pressure",
      "wind_speed_10m",
      "wind_direction_10m",
      "wind_gusts_10m",
    ].join(","),
    hourly: [
      "temperature_2m",
      "precipitation_probability",
      "weather_code",
      "wind_speed_10m",
    ].join(","),
    daily: [
      "weather_code",
      "temperature_2m_max",
      "temperature_2m_min",
      "precipitation_probability_max",
      "sunrise",
      "sunset",
      "uv_index_max",
    ].join(","),
    timezone: "auto",
    forecast_days: "7",
  });

  const res = await fetch(`${FORECAST_BASE}?${params.toString()}`);
  if (!res.ok) throw new Error("Gagal mengambil data cuaca");
  return res.json();
}

/**
 * Mengambil data kualitas udara
 */
export async function fetchAirQuality(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: [
      "european_aqi",
      "us_aqi",
      "pm10",
      "pm2_5",
      "carbon_monoxide",
      "nitrogen_dioxide",
      "ozone",
      "sulphur_dioxide",
    ].join(","),
    hourly: ["european_aqi", "pm2_5"].join(","),
    timezone: "auto",
  });

  const res = await fetch(`${AIR_QUALITY_BASE}?${params.toString()}`);
  if (!res.ok) throw new Error("Gagal mengambil data kualitas udara");
  return res.json();
}

/**
 * Mencari lokasi berdasarkan nama kota (geocoding)
 */
export async function searchLocation(query) {
  const params = new URLSearchParams({
    name: query,
    count: "8",
    language: "id",
    format: "json",
  });

  const res = await fetch(`${GEOCODING_BASE}?${params.toString()}`);
  if (!res.ok) throw new Error("Gagal mencari lokasi");
  const data = await res.json();
  return data.results || [];
}

/**
 * Reverse geocoding: dari koordinat -> nama tempat (menggunakan BigDataCloud, gratis tanpa API key)
 */
export async function reverseGeocode(lat, lon) {
  try {
    const params = new URLSearchParams({
      latitude: lat,
      longitude: lon,
      localityLanguage: "id",
    });
    const res = await fetch(`${REVERSE_GEOCODING_BASE}?${params.toString()}`);
    if (!res.ok) throw new Error("Gagal reverse geocoding");
    const data = await res.json();
    return {
      name: data.city || data.locality || data.principalSubdivision || "Lokasi Anda",
      country: data.countryName || "",
    };
  } catch (e) {
    return { name: "Lokasi Anda", country: "" };
  }
}
