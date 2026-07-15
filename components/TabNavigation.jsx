"use client";

import { Sun, CalendarDays, Map, Wind } from "lucide-react";

const tabs = [
  { id: "current", label: "Sekarang", icon: Sun },
  { id: "forecast", label: "Prakiraan", icon: CalendarDays },
  { id: "map", label: "Peta", icon: Map },
  { id: "air", label: "Kualitas Udara", icon: Wind },
];

export default function TabNavigation({ active, onChange }) {
  return (
    <div className="flex gap-2 bg-white/10 backdrop-blur-md rounded-2xl p-1.5 border border-white/15 overflow-x-auto">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = active === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all shrink-0 ${
              isActive
                ? "bg-white text-sky-700 shadow-md"
                : "text-white/80 hover:bg-white/10"
            }`}
          >
            <Icon className="w-4 h-4" />
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
