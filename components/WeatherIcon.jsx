"use client";

import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudRainWind,
  CloudSnow,
  CloudLightning,
  HelpCircle,
  Moon,
} from "lucide-react";

const iconComponents = {
  sun: Sun,
  moon: Moon,
  "cloud-sun": CloudSun,
  cloud: Cloud,
  "cloud-fog": CloudFog,
  "cloud-drizzle": CloudDrizzle,
  "cloud-rain": CloudRain,
  "cloud-rain-wind": CloudRainWind,
  "cloud-snow": CloudSnow,
  "cloud-lightning": CloudLightning,
  "help-circle": HelpCircle,
};

export default function WeatherIcon({ icon, isDay = true, className = "w-10 h-10", strokeWidth = 1.75 }) {
  const finalIcon = icon === "sun" && !isDay ? "moon" : icon;
  const Icon = iconComponents[finalIcon] || HelpCircle;
  return <Icon className={className} strokeWidth={strokeWidth} />;
}
