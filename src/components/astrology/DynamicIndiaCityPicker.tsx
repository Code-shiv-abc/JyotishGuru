"use client";

import React, { useEffect, useState } from "react";
import { LocateFixed, Loader2, MapPin } from "lucide-react";
import { PlaceAutoComplete, type PlaceResult } from "@/app/components/PlaceAutoComplete";
import { PAN_INDIA_QUICK_CITIES } from "@/lib/panditCities";

export interface SelectedLocationCity {
  id: string;
  name: string;
  nameHi: string;
  state?: string;
  lat: number;
  lon: number;
  tzOffset: number;
}

const STORAGE_KEY = "av_selected_city_v2";

export const DEFAULT_INDIA_CITY: SelectedLocationCity = {
  id: "delhi-ncr",
  name: "New Delhi",
  nameHi: "नई दिल्ली",
  state: "Delhi",
  lat: 28.6139,
  lon: 77.209,
  tzOffset: 5.5,
};

export interface DynamicIndiaCityPickerProps {
  value?: SelectedLocationCity;
  selectedCity?: SelectedLocationCity;
  onChange?: (city: SelectedLocationCity) => void;
  onSelectCity?: (city: SelectedLocationCity) => void;
  isHi?: boolean;
  lang?: "en" | "hi";
  indiaOnly?: boolean;
  showQuickPills?: boolean;
  className?: string;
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

  // Hydration-safe restore from localStorage after mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved) as SelectedLocationCity;
      if (parsed?.name && typeof parsed.lat === "number" && typeof parsed.lon === "number") {
        emitCity?.(parsed);
      }
    } catch {
      // Ignore storage errors
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const commitCity = (city: SelectedLocationCity) => {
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
    commitCity({
      id: `${place.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${place.lat.toFixed(2)}`,
      name: place.name,
      nameHi: place.name,
      state: place.state || place.country,
      lat: place.lat,
      lon: place.lon,
      tzOffset: place.tzOffset,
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
        const tzOffset = -new Date().getTimezoneOffset() / 60;
        let cityName = isHi ? "आपका वर्तमान स्थान" : "Your Location";
        let stateName = "India";

        try {
          const r = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
          );
          if (r.ok) {
            const d = await r.json();
            cityName = d.city || d.locality || d.principalSubdivision || cityName;
            stateName = d.principalSubdivision || d.countryName || stateName;
          }
        } catch {
          // Keep clean fallback label
        }

        commitCity({
          id: `gps-${lat}-${lon}`,
          name: cityName,
          nameHi: cityName,
          state: stateName,
          lat,
          lon,
          tzOffset,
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
              : `Active: ${activeCity.name}${activeCity.state ? `, ${activeCity.state}` : ""} — Search any Indian city...`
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
          <strong className="text-[#2E1F1A]">
            {isHi ? activeCity.nameHi : activeCity.name}
            {activeCity.state ? `, ${activeCity.state}` : ""}
          </strong>
        </span>
      </div>

      {showQuickPills && (
        <div className="flex flex-wrap gap-1.5">
          {PAN_INDIA_QUICK_CITIES.map((c) => {
            const active =
              activeCity.id === c.slug || activeCity.name.toLowerCase() === c.nameEn.toLowerCase();
            return (
              <button
                key={c.slug}
                type="button"
                onClick={() =>
                  commitCity({
                    id: c.slug,
                    name: c.nameEn,
                    nameHi: c.nameHi,
                    state: c.stateEn,
                    lat: c.lat,
                    lon: c.lon,
                    tzOffset: c.tzOffset,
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
