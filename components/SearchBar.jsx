"use client";

import { useState, useRef, useEffect } from "react";
import { Search, MapPin, Loader2, X } from "lucide-react";
import { searchLocation } from "@/lib/weatherApi";

export default function SearchBar({ onSelectLocation, onUseCurrentLocation, locating }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const debounceRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (query.trim().length < 2) {
      setResults([]);
      return;
    }

    debounceRef.current = setTimeout(async () => {
      setLoading(true);
      try {
        const data = await searchLocation(query.trim());
        setResults(data);
        setOpen(true);
      } catch (e) {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 400);

    return () => clearTimeout(debounceRef.current);
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSelect(result) {
    onSelectLocation({
      lat: result.latitude,
      lon: result.longitude,
      name: result.name,
      country: result.country || "",
      admin1: result.admin1 || "",
    });
    setQuery("");
    setResults([]);
    setOpen(false);
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-xl mx-auto">
      <div className="flex items-center gap-2 bg-white/15 backdrop-blur-md rounded-2xl px-4 py-3 border border-white/20 shadow-lg">
        <Search className="w-5 h-5 text-white/70 shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          placeholder="Cari kota atau tempat..."
          className="bg-transparent outline-none text-white placeholder-white/60 w-full text-sm md:text-base"
        />
        {loading && <Loader2 className="w-4 h-4 text-white/70 animate-spin shrink-0" />}
        {query && !loading && (
          <button onClick={() => setQuery("")} className="shrink-0">
            <X className="w-4 h-4 text-white/70" />
          </button>
        )}
        <button
          onClick={onUseCurrentLocation}
          disabled={locating}
          title="Gunakan lokasi saat ini"
          className="shrink-0 flex items-center justify-center p-1.5 rounded-lg hover:bg-white/20 transition-colors disabled:opacity-50"
        >
          {locating ? (
            <Loader2 className="w-4 h-4 text-white animate-spin" />
          ) : (
            <MapPin className="w-4 h-4 text-white" />
          )}
        </button>
      </div>

      {open && results.length > 0 && (
        <div className="absolute z-[1000] mt-2 w-full bg-white rounded-xl shadow-2xl overflow-hidden border border-gray-100 max-h-72 overflow-y-auto">
          {results.map((r) => (
            <button
              key={r.id}
              onClick={() => handleSelect(r)}
              className="w-full text-left px-4 py-3 hover:bg-sky-50 transition-colors border-b border-gray-50 last:border-0 flex items-start gap-2"
            >
              <MapPin className="w-4 h-4 text-sky-500 mt-0.5 shrink-0" />
              <div>
                <div className="text-sm font-medium text-gray-800">{r.name}</div>
                <div className="text-xs text-gray-500">
                  {[r.admin1, r.country].filter(Boolean).join(", ")}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
