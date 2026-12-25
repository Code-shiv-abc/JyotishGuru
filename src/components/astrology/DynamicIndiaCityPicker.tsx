"use client";

import React, { useEffect, useState } from "react";
import { LocateFixed, Loader2, MapPin } from "lucide-react";
import type { PanchangCity } from "@/lib/panchangEngine";
import { PlaceAutoComplete, type PlaceResult } from "@/app/components/PlaceAutoComplete";
import { PAN_INDIA_QUICK_CITIES } from "@/lib/panditCities";

const STORAGE_KEY = "av_selected_city_v3";

export const DEFAULT_INDIA_CITY: PanchangCity = {
  id: "delhi-ncr",
  nameEn: "New Delhi",
  nameHi: "नई दिल्ली",
  lat: 28.6139,
  lon: 77.209,
  elevation: 216,
  utcOffsetMin: 330,
  tzLabel: "IST",
};

export interface DynamicIndiaCityPickerProps {
  value?: PanchangCity;
  selectedCity?: PanchangCity;
  onChange?: (city: PanchangCity) => void;
  onSelectCity?: (city: PanchangCity) => void;
  isHi?: boolean;
  lang?: "en" | "hi";
  indiaOnly?: boolean;
  showQuickPills?: boolean;
  className?: string;
}

function formatTzLabel(offsetMin: number): string {
  if (offsetMin === 330) return "IST";
  const sign = offsetMin >= 0 ? "+" : "-";
  const abs = Math.abs(offsetMin);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return `UTC${sign}${h}${m ? `:${String(m).padStart(2, "0")}` : ""}`;
}

export function DynamicIndiaCityPicker({
  value,
  selectedCity,
  onChange,
  onSelectCity,
  isHi: isHiProp,
  lang = "en",
  indiaOnly = true,
  showQuickPills = true,
  className = "",
}: DynamicIndiaCityPickerProps) {
  const activeCity = value || selectedCity || DEFAULT_INDIA_CITY;
  const emitCity = onChange || onSelectCity;
  const isHi = typeof isHiProp === "boolean" ? isHiProp : lang === "hi";

  const [query, setQuery] = useState("");
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved) as PanchangCity;
      if (parsed?.nameEn && typeof parsed.lat === "number" && typeof parsed.utcOffsetMin === "number") {
        emitCity?.(parsed);
      }
    } catch {
      // Ignore storage errors
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const commitCity = (city: PanchangCity) => {
    emitCity?.(city);
    setQuery("");
    setGpsError(null);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(city));
    } catch {
      // Non-blocking
    }
  };

  const handlePlaceSelect = (place: PlaceResult) => {
    const utcOffsetMin = Math.round(place.tzOffset * 60);
    const label = place.state ? `${place.name}, ${place.state}` : place.name;
    commitCity({
      id: `${place.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${place.lat.toFixed(2)}`,
      nameEn: label,
      nameHi: label,
      lat: place.lat,
      lon: place.lon,
      elevation: 200,
      utcOffsetMin,
      tzLabel: formatTzLabel(utcOffsetMin),
    });
  };

  const handleDetectGps = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGpsError(isHi ? "इस ब्राउज़र में GPS उपलब्ध नहीं है।" : "GPS is not supported in this browser.");
      return;
    }
    setGpsLoading(true);
    setGpsError(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(4));
        const lon = Number(pos.coords.longitude.toFixed(4));
        const utcOffsetMin = -new Date().getTimezoneOffset();
        let label = isHi ? "आपका वर्तमान स्थान" : "Your Location";

        try {
          const r = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
          );
          if (r.ok) {
            const d = await r.json();
            const c = d.city || d.locality || "";
            const s = d.principalSubdivision || "";
            if (c || s) label = [c, s].filter(Boolean).join(", ");
          }
        } catch {
          // Keep fallback label
        }

        commitCity({
          id: `gps-${lat}-${lon}`,
          nameEn: label,
          nameHi: label,
          lat,
          lon,
          elevation: 200,
          utcOffsetMin,
          tzLabel: formatTzLabel(utcOffsetMin),
        });
        setGpsLoading(false);
      },
      () => {
        setGpsError(
          isHi ? "लोकेशन अनुमति अस्वीकृत — कृपया शहर खोजें।" : "Location permission denied — please search your city."
        );
        setGpsLoading(false);
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex flex-col sm:flex-row gap-2.5">
        <PlaceAutoComplete
          value={query}
          onChange={setQuery}
          onSelect={handlePlaceSelect}
          indiaOnly={indiaOnly}
          placeholder={
            isHi
              ? `वर्तमान: ${activeCity.nameHi} — भारत का कोई भी शहर/जिला खोजें...`
              : `Active: ${activeCity.nameEn} — Search any Indian city or district...`
          }
        />
        <button
          type="button"
          onClick={handleDetectGps}
          disabled={gpsLoading}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#7A1F2B] text-[#FBF6EC] text-xs sm:text-sm font-semibold hover:bg-[#611722] transition shrink-0 disabled:opacity-60"
        >
          {gpsLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <LocateFixed className="w-4 h-4" />}
          {isHi ? "मेरा स्थान (GPS)" : "Use GPS"}
        </button>
      </div>

      {gpsError && <p className="text-xs text-[#9A3412]">{gpsError}</p>}

      <div className="flex items-center gap-1.5 text-xs text-[#5C463B]">
        <MapPin className="w-3.5 h-3.5 text-[#2F6B4F] shrink-0" />
        <span>
          {isHi ? "चयनित स्थान:" : "Selected:"}{" "}
          <strong className="text-[#2E1F1A]">{isHi ? activeCity.nameHi : activeCity.nameEn}</strong>
        </span>
      </div>

      {showQuickPills && (
        <div className="flex flex-wrap gap-1.5">
          {PAN_INDIA_QUICK_CITIES.map((c) => {
            const active = activeCity.id === c.slug || activeCity.nameEn.startsWith(c.nameEn);
            return (
              <button
                key={c.slug}
                type="button"
                onClick={() =>
                  commitCity({
                    id: c.slug,
                    nameEn: `${c.nameEn}, ${c.stateEn}`,
                    nameHi: `${c.nameHi}, ${c.stateHi}`,
                    lat: c.lat,
                    lon: c.lon,
                    elevation: c.elevation,
                    utcOffsetMin: c.utcOffsetMin,
                    tzLabel: c.tzLabel,
                  })
                }
                className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                  active
                    ? "bg-[#7A1F2B] text-[#FBF6EC]"
                    : "bg-white text-[#2E1F1A] border border-[#E5D5B8] hover:border-[#B8862F]"
                }`}
              >
                {isHi ? c.nameHi : c.nameEn}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default DynamicIndiaCityPicker;
// END OF FILE
