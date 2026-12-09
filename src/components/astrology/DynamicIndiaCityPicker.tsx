"use client";

import { useState, useEffect } from "react";
import { LocateFixed, Loader2, MapPin } from "lucide-react";
import PlaceAutoComplete, { type Place } from "@/app/components/PlaceAutoComplete";
import { PANCHANG_CITIES, type PanchangCity } from "@/lib/panchangEngine";

const STORAGE_KEY = "jg:selected_panchang_city";
const QUICK_IDS = ["ayodhya", "lucknow", "kanpur", "varanasi", "delhi", "mumbai"];

function getUtcOffsetMin(timeZone?: string): number {
  if (!timeZone || timeZone === "Asia/Kolkata") return 330;
  try {
    const now = new Date();
    const utc = new Date(now.toLocaleString("en-US", { timeZone: "UTC" }));
    const local = new Date(now.toLocaleString("en-US", { timeZone }));
    return Math.round((local.getTime() - utc.getTime()) / 60000);
  } catch {
    return 330;
  }
}

export default function DynamicIndiaCityPicker({
  value,
  onChange,
  isHi = false,
}: {
  value: PanchangCity;
  onChange: (city: PanchangCity) => void;
  isHi?: boolean;
}) {
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as PanchangCity;
        if (parsed?.lat && parsed?.lon && parsed.id !== value.id) onChange(parsed);
      }
    } catch {
      // ignore storage errors
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const persistAndSelect = (city: PanchangCity) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(city));
    } catch {
      // ignore
    }
    setGeoError("");
    onChange(city);
  };

  const handlePlaceSelect = (p: Place) => {
    const offset = getUtcOffsetMin(p.timezone);
    const label = [p.name, p.admin1].filter(Boolean).join(", ");
    persistAndSelect({
      id: `custom-${p.id}`,
      nameEn: label,
      nameHi: label,
      lat: p.latitude,
      lon: p.longitude,
      elevation: Math.round(p.elevation ?? 120),
      utcOffsetMin: offset,
      tzLabel: offset === 330 ? "IST" : p.timezone || "Local",
    });
  };

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      setGeoError(isHi ? "ब्राउज़र लोकेशन समर्थित नहीं है।" : "Geolocation not supported.");
      return;
    }
    setLocating(true);
    setGeoError("");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude, altitude } = pos.coords;
        let label = `${latitude.toFixed(2)}°N, ${longitude.toFixed(2)}°E`;
        try {
          const r = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
          );
          const d = await r.json();
          const place = [d.city || d.locality, d.principalSubdivision].filter(Boolean).join(", ");
          if (place) label = place;
        } catch {
          // coordinate fallback is already set
        }
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const offset = getUtcOffsetMin(tz);
        persistAndSelect({
          id: "gps-current",
          nameEn: label,
          nameHi: label,
          lat: latitude,
          lon: longitude,
          elevation: Math.round(altitude ?? 120),
          utcOffsetMin: offset,
          tzLabel: offset === 330 ? "IST" : tz,
        });
        setLocating(false);
      },
      () => {
        setGeoError(isHi ? "लोकेशन अनुमति नहीं मिली — कृपया शहर खोजें।" : "Location denied — search your city above.");
        setLocating(false);
      },
      { timeout: 8000 }
    );
  };

  const quickCities = QUICK_IDS.map((id) => PANCHANG_CITIES.find((c) => c.id === id)).filter(Boolean) as PanchangCity[];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="flex-1">
          <PlaceAutoComplete
            initialValue={isHi ? value.nameHi : value.nameEn}
            onSelect={handlePlaceSelect}
            placeholder={isHi ? "भारत का कोई भी शहर, जिला या गाँव खोजें..." : "Search any Indian city, district or village..."}
          />
        </div>
        <button
          type="button"
          onClick={handleUseGps}
          disabled={locating}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-bold text-[var(--color-brand)] hover:bg-[var(--color-surface-tint)] active:scale-95 transition shrink-0 cursor-pointer"
        >
          {locating ? <Loader2 className="w-4 h-4 animate-spin" /> : <LocateFixed className="w-4 h-4" />}
          <span>{isHi ? "मेरी लोकेशन (GPS)" : "Use My GPS"}</span>
        </button>
      </div>

      {geoError && <p className="text-xs text-[#B3261E] font-medium">{geoError}</p>}

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--color-text-muted)] mr-1">
          <MapPin className="w-3 h-3 text-[var(--color-brand)]" />
          {isHi ? "त्वरित चयन:" : "Quick:"}
        </span>
        {quickCities.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => persistAndSelect(c)}
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition cursor-pointer ${
              value.id === c.id
                ? "bg-[var(--color-brand)] text-white border-[var(--color-brand)]"
                : "bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-brand)]"
            }`}
          >
            {isHi ? c.nameHi.split(",")[0] : c.nameEn.split(",")[0]}
          </button>
        ))}
      </div>
    </div>
  );
}
// END OF FILE
