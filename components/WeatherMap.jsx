"use client";

import { useEffect, useRef } from "react";
import { getWeatherInfo } from "@/lib/weatherCodes";

export default function WeatherMap({ lat, lon, locationName, weather, onMapClick }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);
  const leafletRef = useRef(null);

  // Inisialisasi peta sekali saja
  useEffect(() => {
    let isMounted = true;

    async function initMap() {
      const L = (await import("leaflet")).default;
      leafletRef.current = L;

      if (!isMounted || !mapContainerRef.current || mapInstanceRef.current) return;

      // Fix icon default leaflet yang rusak di bundler
      delete L.Icon.Default.prototype._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      const map = L.map(mapContainerRef.current, {
        center: [lat, lon],
        zoom: 10,
        zoomControl: true,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      const marker = L.marker([lat, lon], { draggable: true }).addTo(map);
      marker.bindPopup(popupContent(locationName, weather)).openPopup();

      marker.on("dragend", () => {
        const pos = marker.getLatLng();
        onMapClick(pos.lat, pos.lng);
      });

      map.on("click", (e) => {
        onMapClick(e.latlng.lat, e.latlng.lng);
      });

      mapInstanceRef.current = map;
      markerRef.current = marker;
    }

    initMap();

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update posisi marker & view saat lat/lon berubah dari luar (search bar / geolocation)
  useEffect(() => {
    if (mapInstanceRef.current && markerRef.current) {
      markerRef.current.setLatLng([lat, lon]);
      markerRef.current.setPopupContent(popupContent(locationName, weather));
      mapInstanceRef.current.setView([lat, lon], mapInstanceRef.current.getZoom());
    }
  }, [lat, lon, locationName, weather]);

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-3 md:p-4 border border-white/15 text-white">
      <div className="flex items-center justify-between px-2 pb-3">
        <h3 className="text-lg font-semibold">Peta Lokasi</h3>
        <p className="text-xs text-white/60">Klik peta atau geser marker untuk ganti lokasi</p>
      </div>
      <div
        ref={mapContainerRef}
        className="w-full h-[420px] md:h-[520px] rounded-2xl overflow-hidden z-0"
      />
    </div>
  );
}

function popupContent(locationName, weather) {
  if (!weather) return `<b>${locationName}</b>`;
  const info = getWeatherInfo(weather.current.weather_code);
  return `<div style="font-family:inherit"><b>${locationName}</b><br/>${Math.round(
    weather.current.temperature_2m
  )}° · ${info.label}</div>`;
}
