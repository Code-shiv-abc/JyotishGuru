"use client";

import React, { useEffect, useRef, useState } from "react";
import { MapPin, Loader2, X } from "lucide-react";

export interface PlaceResult {
  id?: number;
  name: string;
  displayName: string;
  admin1?: string;
  admin2?: string;
  state: string;
  country: string;
  countryCode: string;
  country_code: string;
  lat: number;
  lon: number;
  latitude: number;
  longitude: number;
  timezone: string;
  tzOffset: number;
}

export interface PlaceAutoCompleteProps {
  id?: string;
  name?: string;
  value?: string;
  defaultValue?: string;
  initialValue?: string;
  onChange?: (val: string) => void;
  onSelect: (place: PlaceResult) => void;
  placeholder?: string;
  indiaOnly?: boolean;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  inputClassName?: string;
}

function getTzOffsetHours(timeZone?: string, fallbackLon = 82.5): number {
  if (!timeZone) return Math.round((fallbackLon / 15) * 2) / 2;
  try {
    const now = new Date();
    const utc = new Date(now.toLocaleString("en-US", { timeZone: "UTC" }));
    const tz = new Date(now.toLocaleString("en-US", { timeZone }));
    return (tz.getTime() - utc.getTime()) / 3600000;
  } catch {
    return 5.5;
  }
}

export function PlaceAutoComplete({
  id,
  name,
  value,
  defaultValue,
  initialValue,
  onChange,
  onSelect,
  placeholder = "Search any city, district or town in India...",
  indiaOnly = false,
  required = false,
  disabled = false,
  className = "",
  inputClassName = "",
}: PlaceAutoCompleteProps) {
  const [internalVal, setInternalVal] = useState(defaultValue || initialValue || "");
  const currentValue = value !== undefined ? value : internalVal;

  const [results, setResults] = useState<PlaceResult[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const wrapRef = useRef<HTMLDivElement>(null);

  const updateValue = (next: string) => {
    if (value === undefined) setInternalVal(next);
    onChange?.(next);
  };

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  useEffect(() => {
    const q = currentValue.trim();
    if (q.length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }

    const ctrl = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      try {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=15&language=en&format=json`;
        const res = await fetch(url, { signal: ctrl.signal });
        if (!res.ok) throw new Error("Geocode failed");
        const data = await res.json();
        const raw: Array<Record<string, unknown>> = Array.isArray(data?.results) ? data.results : [];

        const mapped: PlaceResult[] = raw
          .filter((item) => (!indiaOnly ? true : item.country_code === "IN"))
          .sort((a, b) => {
            const aIn = a.country_code === "IN" ? 1 : 0;
            const bIn = b.country_code === "IN" ? 1 : 0;
            if (aIn !== bIn) return bIn - aIn;
            return (Number(b.population) || 0) - (Number(a.population) || 0);
          })
          .slice(0, 8)
          .map((item) => {
            const placeName = String(item.name || "");
            const admin2 = item.admin2 && item.admin2 !== placeName ? String(item.admin2) : undefined;
            const admin1 = item.admin1 ? String(item.admin1) : undefined;
            const country = String(item.country || "");
            const cc = String(item.country_code || "IN");
            const lat = Number(item.latitude);
            const lon = Number(item.longitude);
            const tz = item.timezone ? String(item.timezone) : "Asia/Kolkata";
            const parts = [placeName, admin2, admin1, country].filter(Boolean);
            return {
              id: typeof item.id === "number" ? item.id : undefined,
              name: placeName,
              displayName: parts.join(", "),
              admin1,
              admin2,
              state: admin1 || "",
              country,
              countryCode: cc,
              country_code: cc,
              lat,
              lon,
              latitude: lat,
              longitude: lon,
              timezone: tz,
              tzOffset: getTzOffsetHours(tz, lon),
            };
          });

        setResults(mapped);
        setActiveIdx(-1);
        setOpen(mapped.length > 0);
      } catch {
        if (!ctrl.signal.aborted) setResults([]);
      } finally {
        if (!ctrl.signal.aborted) setLoading(false);
      }
    }, 240);

    return () => {
      window.clearTimeout(timer);
      ctrl.abort();
    };
  }, [currentValue, indiaOnly]);

  const pick = (place: PlaceResult) => {
    updateValue(place.displayName);
    onSelect(place);
    setOpen(false);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!open || results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIdx((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIdx((i) => (i <= 0 ? results.length - 1 : i - 1));
    } else if (e.key === "Enter" && activeIdx >= 0) {
      e.preventDefault();
      pick(results[activeIdx]);
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <div ref={wrapRef} className={`relative w-full ${className}`}>
      <div className="relative flex items-center">
        <MapPin className="w-4 h-4 text-[#7A1F2B] absolute left-3.5 pointer-events-none" />
        <input
          id={id}
          name={name}
          type="text"
          value={currentValue}
          required={required}
          disabled={disabled}
          onChange={(e) => {
            updateValue(e.target.value);
            setOpen(true);
          }}
          onFocus={() => results.length > 0 && setOpen(true)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
          autoComplete="off"
          aria-autocomplete="list"
          className={`w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-[#D8C29D] text-sm text-[#2E1F1A] placeholder:text-[#8C7466] focus:outline-none focus:border-[#7A1F2B] ${inputClassName}`}
        />
        {loading ? (
          <Loader2 className="w-4 h-4 text-[#B8862F] animate-spin absolute right-3" />
        ) : currentValue ? (
          <button
            type="button"
            onClick={() => {
              updateValue("");
              setResults([]);
              setOpen(false);
            }}
            aria-label="Clear location"
            className="absolute right-3 text-[#8C7466] hover:text-[#7A1F2B]"
          >
            <X className="w-4 h-4" />
          </button>
        ) : null}
      </div>

      {open && results.length > 0 && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 mt-1.5 max-h-64 overflow-y-auto rounded-2xl bg-white border border-[#DEC9A4] shadow-xl z-50 divide-y divide-[#F3E8D2]"
        >
          {results.map((r, idx) => (
            <li key={`${r.lat}-${r.lon}-${idx}`} role="option" aria-selected={idx === activeIdx}>
              <button
                type="button"
                onClick={() => pick(r)}
                className={`w-full text-left px-3.5 py-2.5 text-xs sm:text-sm flex items-start gap-2 transition ${
                  idx === activeIdx ? "bg-[#FBF6EC] text-[#7A1F2B]" : "hover:bg-[#FBF6EC]/70 text-[#2E1F1A]"
                }`}
              >
                <MapPin className="w-3.5 h-3.5 text-[#B8862F] shrink-0 mt-0.5" />
                <span className="truncate">
                  <strong className="font-semibold">{r.name}</strong>
                  <span className="text-[#6B5447]">
                    {r.admin2 ? `, ${r.admin2}` : ""}
                    {r.state ? `, ${r.state}` : ""}
                    {r.countryCode !== "IN" && r.country ? `, ${r.country}` : ""}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PlaceAutoComplete;
// END OF FILE
