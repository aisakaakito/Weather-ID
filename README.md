# Cuaca Real-Time — Weather App (Next.js)

Aplikasi web informasi cuaca real-time dengan peta interaktif, dibangun dengan Next.js 15 (App Router) + Tailwind CSS + Leaflet.

## Fitur

- **Tab Sekarang**: suhu, kondisi cuaca, kelembaban, angin, tekanan udara, matahari terbit/terbenam
- **Tab Prakiraan**: forecast per jam (24 jam) & harian (7 hari)
- **Tab Peta**: peta interaktif (Leaflet/OpenStreetMap) — klik atau geser marker untuk ganti lokasi
- **Tab Kualitas Udara**: European AQI, PM2.5, PM10, O3, NO2, SO2, CO
- **Pencarian kota**: autocomplete real-time via Open-Meteo Geocoding API
- **Lokasi saat ini**: menggunakan Geolocation API browser

## Sumber Data (100% gratis, tanpa API key)

- Cuaca & Forecast: [Open-Meteo Forecast API](https://open-meteo.com/en/docs)
- Kualitas Udara: [Open-Meteo Air Quality API](https://open-meteo.com/en/docs/air-quality-api)
- Pencarian kota: [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- Reverse geocoding (klik peta): [BigDataCloud Reverse Geocode](https://www.bigdatacloud.com/geocoding-apis/free-reverse-geocode-to-city-api)
- Peta: [OpenStreetMap](https://www.openstreetmap.org/) via [Leaflet](https://leafletjs.com/)

Semua API di atas gratis dan tidak memerlukan API key/registrasi, jadi aplikasi ini bisa langsung dijalankan tanpa konfigurasi tambahan.

## Cara Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000 di browser.

## Build Production

```bash
npm run build
npm start
```

## Struktur Project

```
app/
  layout.js         # Root layout
  page.js           # Halaman utama (state, fetch data, render tab)
  globals.css       # Styling global + Leaflet CSS
components/
  SearchBar.jsx         # Pencarian kota + tombol lokasi saat ini
  TabNavigation.jsx     # Navigasi antar tab
  CurrentWeather.jsx    # Tab cuaca sekarang
  HourlyForecast.jsx    # Prakiraan per jam
  DailyForecast.jsx     # Prakiraan 7 hari
  AirQuality.jsx        # Tab kualitas udara
  WeatherMap.jsx        # Peta Leaflet (dynamic import, client-only)
  WeatherIcon.jsx       # Mapping icon cuaca
lib/
  weatherApi.js       # Fungsi fetch ke Open-Meteo & reverse geocoding
  weatherCodes.js     # Mapping kode cuaca WMO & AQI ke label/warna
```

## Catatan Teknis

- Peta menggunakan `next/dynamic` dengan `ssr: false` karena Leaflet butuh akses ke `window`.
- Lokasi default jika user menolak izin geolocation: Jakarta, Indonesia.
- Semua request API terjadi di sisi client (browser), sehingga membutuhkan koneksi internet aktif saat aplikasi dibuka.
