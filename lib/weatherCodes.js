// Mapping kode cuaca WMO (dipakai Open-Meteo) ke deskripsi Bahasa Indonesia & icon
// Referensi: https://open-meteo.com/en/docs (WMO Weather interpretation codes)

export const weatherCodeMap = {
  0: { label: "Cerah", icon: "sun" },
  1: { label: "Cerah Berawan Sebagian", icon: "cloud-sun" },
  2: { label: "Berawan Sebagian", icon: "cloud-sun" },
  3: { label: "Berawan Penuh", icon: "cloud" },
  45: { label: "Berkabut", icon: "cloud-fog" },
  48: { label: "Kabut Beku", icon: "cloud-fog" },
  51: { label: "Gerimis Ringan", icon: "cloud-drizzle" },
  53: { label: "Gerimis Sedang", icon: "cloud-drizzle" },
  55: { label: "Gerimis Lebat", icon: "cloud-drizzle" },
  56: { label: "Gerimis Beku Ringan", icon: "cloud-drizzle" },
  57: { label: "Gerimis Beku Lebat", icon: "cloud-drizzle" },
  61: { label: "Hujan Ringan", icon: "cloud-rain" },
  63: { label: "Hujan Sedang", icon: "cloud-rain" },
  65: { label: "Hujan Lebat", icon: "cloud-rain-wind" },
  66: { label: "Hujan Beku Ringan", icon: "cloud-rain-wind" },
  67: { label: "Hujan Beku Lebat", icon: "cloud-rain-wind" },
  71: { label: "Salju Ringan", icon: "cloud-snow" },
  73: { label: "Salju Sedang", icon: "cloud-snow" },
  75: { label: "Salju Lebat", icon: "cloud-snow" },
  77: { label: "Butiran Salju", icon: "cloud-snow" },
  80: { label: "Hujan Lokal Ringan", icon: "cloud-rain" },
  81: { label: "Hujan Lokal Sedang", icon: "cloud-rain" },
  82: { label: "Hujan Lokal Lebat", icon: "cloud-rain-wind" },
  85: { label: "Hujan Salju Lokal Ringan", icon: "cloud-snow" },
  86: { label: "Hujan Salju Lokal Lebat", icon: "cloud-snow" },
  95: { label: "Badai Petir", icon: "cloud-lightning" },
  96: { label: "Badai Petir + Hujan Es Ringan", icon: "cloud-lightning" },
  99: { label: "Badai Petir + Hujan Es Lebat", icon: "cloud-lightning" },
};

export function getWeatherInfo(code) {
  return weatherCodeMap[code] || { label: "Tidak Diketahui", icon: "help-circle" };
}

// Index kualitas udara (European AQI) -> label & warna
export function getAqiInfo(aqi) {
  if (aqi === null || aqi === undefined) return { label: "N/A", color: "#9ca3af" };
  if (aqi <= 20) return { label: "Baik", color: "#22c55e" };
  if (aqi <= 40) return { label: "Cukup Baik", color: "#84cc16" };
  if (aqi <= 60) return { label: "Sedang", color: "#eab308" };
  if (aqi <= 80) return { label: "Buruk", color: "#f97316" };
  if (aqi <= 100) return { label: "Sangat Buruk", color: "#ef4444" };
  return { label: "Berbahaya", color: "#7f1d1d" };
}
