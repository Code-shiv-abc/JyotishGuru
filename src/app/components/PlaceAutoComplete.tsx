"use client";

import React, { useState, useEffect, useRef } from "react";
import { MapPin, Loader2 } from "lucide-react";

export interface Place {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  elevation?: number;
  timezone: string;
  country: string;
  country_code?: string;
  admin1?: string;
  admin2?: string;
}

interface PlaceAutoCompleteProps {
  id?: string;
  initialValue?: string;
  onSelect: (place: Place) => void;
  placeholder?: string;
  className?: string;
}

export default function PlaceAutoComplete({
  id = "place-autocomplete",
  initialValue = "",
  onSelect,
  placeholder = "Search any Indian city, town or village...",
  className = "",
}: PlaceAutoCompleteProps) {
  const [query, setQuery] = useState(initialValue);
  const [results, setResults] = useState<Place[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [hasSelected, setHasSelected] = useState(Boolean(initialValue));
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialValue) {
      setQuery(initialValue);
      setHasSelected(true);
    }
  }, [initialValue]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  useEffect(() => {
    if (hasSelected || query.trim().length < 2) {
      setResults([]);
      setIsOpen(false);
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          query.trim()
        )}&count=15&language=en&format=json`;
        const res = await fetch(url, { signal: controller.signal });
        const data = await res.json();
        const raw: Place[] = Array.isArray(data?.results) ? data.results : [];

        // India-first ranking so smaller Indian towns/tehsils always surface first
        const sorted = [...raw].sort((a, b) => {
          const aIn = a.country_code === "IN" ? 0 : 1;
          const bIn = b.country_code === "IN" ? 0 : 1;
          return aIn - bIn;
        });

        setResults(sorted.slice(0, 8));
        setIsOpen(sorted.length > 0);
        setActiveIndex(sorted.length > 0 ? 0 : -1);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setResults([]);
          setIsOpen(false);
        }
      } finally {
        setIsLoading(false);
      }
    }, 240);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, hasSelected]);

  const formatLabel = (p: Place) =>
    [p.name, p.admin2 && p.admin2 !== p.name ? p.admin2 : "", p.admin1, p.country_code === "IN" ? "India" : p.country]
      .filter(Boolean)
      .join(", ");

  const handleSelect = (place: Place) => {
    setQuery(formatLabel(place));
    setHasSelected(true);
    setIsOpen(false);
    onSelect(place);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || results.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + results.length) % results.length);
    } else if (e.key === "Enter" && activeIndex >= 0) {
      e.preventDefault();
      handleSelect(results[activeIndex]);
    } else if (e.key === "Escape") {
      setIsOpen(false);
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      <div className="relative">
        <MapPin className="w-4 h-4 text-[var(--color-brand)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          id={id}
          type="text"
          role="combobox"
          aria-expanded={isOpen}
          aria-autocomplete="list"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setHasSelected(false);
          }}
          onKeyDown={handleKeyDown}
          onFocus={() => results.length > 0 && !hasSelected && setIsOpen(true)}
          placeholder={placeholder}
          autoComplete="off"
          className={`w-full pl-9 pr-9 py-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)] text-base sm:text-sm focus:outline-none focus:border-[var(--color-brand)] ${className}`}
        />
        {isLoading && (
          <Loader2 className="w-4 h-4 text-[var(--color-brand)] animate-spin absolute right-3 top-1/2 -translate-y-1/2" />
        )}
      </div>

      {isOpen && results.length > 0 && (
        <ul
          role="listbox"
          className="absolute left-0 right-0 mt-1.5 max-h-64 overflow-y-auto rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-xl z-50 p-1.5 space-y-0.5"
        >
          {results.map((place, idx) => (
            <li key={place.id} role="option" aria-selected={idx === activeIndex}>
              <button
                type="button"
                onClick={() => handleSelect(place)}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm transition cursor-pointer flex items-center justify-between gap-2 ${
                  idx === activeIndex
                    ? "bg-[var(--color-brand-soft)] text-[var(--color-brand)] font-semibold"
                    : "text-[var(--color-text)] hover:bg-[var(--color-surface-tint)]"
                }`}
              >
                <span className="truncate">{formatLabel(place)}</span>
                {place.country_code === "IN" && (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#2F6B4F]/12 text-[#2F6B4F] shrink-0">
                    IN
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
// END OF FILE
