"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  Calendar, MapPin, Sunrise, Sunset, Moon, Sparkles, Clock,
  ShieldAlert, Star, X, MessageCircle, Compass, Sun, LocateFixed, Search, Loader2
} from "lucide-react";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";
import {
  computeDailyPanchang,
  PANCHANG_CITIES,
  type PanchangCity,
  type RashiTransitPrediction,
} from "@/lib/panchangEngine";
import type { MasaTradition } from "@/lib/visitorProfile";
import PersonalWelcomeBar from "@/components/astrology/PersonalWelcomeBar";
import LiveStatusAndDishaBar from "@/components/astrology/LiveStatusAndDishaBar";
import UpcomingEventsAndHora from "@/components/astrology/UpcomingEventsAndHora";

function getTodayDateString(): string {
  const ist = new Date(Date.now() + 330 * 60000);
  return ist.toISOString().slice(0, 10);
}

export default function HoroscopePage() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  // Hydration-safe default date updated to client's exact IST date on mount
  const [dateStr, setDateStr] = useState<string>("2026-11-29");
  const [selectedCity, setSelectedCity] = useState<PanchangCity>(PANCHANG_CITIES[0]);
  const [tradition, setTradition] = useState<MasaTradition>("purnimanta");
  const [cityQuery, setCityQuery] = useState<string>("");
  const [showCityMenu, setShowCityMenu] = useState<boolean>(false);
  const [geoLoading, setGeoLoading] = useState<boolean>(false);
  const [searchLoading, setSearchLoading] = useState<boolean>(false);
  const [remoteResults, setRemoteResults] = useState<PanchangCity[]>([]);
  const [locationMsg, setLocationMsg] = useState<string>("");
  const [choghadiyaTab, setChoghadiyaTab] = useState<"day" | "night">("day");
  const [selectedRashi, setSelectedRashi] = useState<RashiTransitPrediction | null>(null);

  useEffect(() => {
    setDateStr(getTodayDateString());
  }, []);

  const report = useMemo(() => computeDailyPanchang(dateStr, selectedCity), [dateStr, selectedCity]);

  const filteredPresetCities = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    if (!q) return PANCHANG_CITIES.slice(0, 12);
    return PANCHANG_CITIES.filter(
      (c) => c.nameEn.toLowerCase().includes(q) || c.nameHi.includes(q)
    ).slice(0, 12);
  }, [cityQuery]);

  const handleUseGPS = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setLocationMsg(isHi ? "आपके ब्राउज़र में GPS उपलब्ध नहीं है।" : "GPS is not supported in this browser.");
      return;
    }
    setGeoLoading(true);
    setLocationMsg("");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = Number(pos.coords.latitude.toFixed(4));
        const lon = Number(pos.coords.longitude.toFixed(4));
        const offsetMin = -new Date().getTimezoneOffset();
        const tzLabel = offsetMin === 330 ? "IST" : `UTC${offsetMin >= 0 ? "+" : ""}${(offsetMin / 60).toFixed(1)}`;
        setSelectedCity({
          id: `gps-${lat}-${lon}`,
          nameEn: `My GPS Location (${lat}°, ${lon}°)`,
          nameHi: `मेरा GPS स्थान (${lat}°, ${lon}°)`,
          lat,
          lon,
          elevation: 100,
          utcOffsetMin: offsetMin,
          tzLabel,
        });
        setShowCityMenu(false);
        setGeoLoading(false);
      },
      () => {
        setLocationMsg(isHi ? "कृपया ब्राउज़र में लोकेशन अनुमति दें।" : "Please allow location access in your browser.");
        setGeoLoading(false);
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const handleSearchAnyCity = async () => {
    const q = cityQuery.trim();
    if (q.length < 2) return;
    setSearchLoading(true);
    setLocationMsg("");
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=6&q=${encodeURIComponent(q)}`
      );
      const data: Array<{ display_name: string; lat: string; lon: string }> = await res.json();
      const mapped: PanchangCity[] = data.map((item, idx) => {
        const lat = Number(parseFloat(item.lat).toFixed(4));
        const lon = Number(parseFloat(item.lon).toFixed(4));
        const isIndia = item.display_name.toLowerCase().includes("india") || (lat >= 6 && lat <= 37 && lon >= 68 && lon <= 98);
        const offsetMin = isIndia ? 330 : Math.round(lon / 15) * 60;
        const shortName = item.display_name.split(",").slice(0, 2).join(", ");
        return {
          id: `custom-${idx}-${lat}-${lon}`,
          nameEn: shortName,
          nameHi: shortName,
          lat,
          lon,
          elevation: 100,
          utcOffsetMin: offsetMin,
          tzLabel: isIndia ? "IST" : `UTC${offsetMin >= 0 ? "+" : ""}${offsetMin / 60}`,
        };
      });
      setRemoteResults(mapped);
      if (mapped.length === 0) {
        setLocationMsg(isHi ? "कोई शहर नहीं मिला।" : "No city found. Try another spelling.");
      }
    } catch {
      setLocationMsg(isHi ? "ऑनलाइन खोज उपलब्ध नहीं; सूची से चुनें।" : "Live search unavailable; choose from 55+ built-in cities.");
    } finally {
      setSearchLoading(false);
    }
  };

  const activeMasaEn = tradition === "amanta" ? `${report.samvat.amantaEn} (Amanta)` : `${report.samvat.purnimantaEn} (Purnimanta)`;
  const activeMasaHi = tradition === "amanta" ? `${report.samvat.amantaHi} (अमांत)` : `${report.samvat.purnimantaHi} (पूर्णिमांत)`;

  const qualityBadge = (q: string) => {
    if (q === "best") return "bg-[#12241E] text-emerald-200 border-emerald-400/35";
    if (q === "good") return "bg-[#15241F]/80 text-emerald-100 border-emerald-400/20";
    if (q === "neutral") return "bg-[#211A14]/80 text-[#F5E6BF] border-[#C9A84C]/30";
    return "bg-[#24131B]/80 text-rose-200 border-rose-400/25";
  };

  return (
    <main className="min-h-screen bg-[#0D0B1A] text-[#E8E4F0] pt-24 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* 1. Custom Agency Hero & Controls */}
        <section className="rounded-3xl bg-gradient-to-br from-[#1A1040] via-[#140E30] to-[#0D0B1A] border border-[#C9A84C]/30 p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#C9A84C]/15 text-[#E5C97B] border border-[#C9A84C]/35">
                  <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
                  {isHi
                    ? `विक्रम संवत् ${report.samvat.vikramSamvat} • शक संवत् ${report.samvat.shakaSamvat}`
                    : `Vikram Samvat ${report.samvat.vikramSamvat} • Shaka Samvat ${report.samvat.shakaSamvat}`}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-[#E8E4F0]/90 border border-white/15">
                  {isHi ? `मास: ${activeMasaHi}` : `Masa: ${activeMasaEn}`}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#E8E4F0] tracking-tight">
                {isHi ? "दैनिक पंचांग, पर्व एवं राशिफल" : "Daily Drik Panchang, Festivals & Horoscope"}
              </h1>
              <p className="text-[#E8E4F0]/75 mt-2 text-sm sm:text-base">
                {isHi
                  ? `आचार्य श्री रविन्द्र शुक्ल शास्त्री (अयोध्या धाम) • स्थान: ${report.city.nameHi}`
                  : `By Acharya Shri Ravindra Shukla Shastri (Ayodhya Dham) • Location: ${report.city.nameEn}`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-2 bg-[#0D0B1A]/80 border border-[#C9A84C]/35 rounded-xl px-3 py-2">
                <Calendar className="w-4 h-4 text-[#C9A84C]" />
                <input
                  type="date"
                  value={dateStr}
                  onChange={(e) => e.target.value && setDateStr(e.target.value)}
                  className="bg-transparent text-sm text-[#E8E4F0] focus:outline-none"
                  aria-label="Select Panchang Date"
                />
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowCityMenu((s) => !s)}
                  className="flex items-center gap-2 bg-[#0D0B1A]/80 border border-[#C9A84C]/35 hover:border-[#C9A84C] rounded-xl px-3 py-2 text-sm text-[#E8E4F0] max-w-[230px]"
                >
                  <MapPin className="w-4 h-4 text-[#C9A84C] shrink-0" />
                  <span className="truncate">{isHi ? selectedCity.nameHi : selectedCity.nameEn}</span>
                </button>

                {showCityMenu && (
                  <div className="absolute right-0 mt-2 w-80 max-w-[90vw] rounded-2xl bg-[#16112E] border border-[#C9A84C]/40 shadow-2xl p-3 z-40 space-y-2.5">
                    <div className="flex items-center gap-1.5 bg-[#0D0B1A] border border-[#C9A84C]/30 rounded-xl px-2.5 py-1.5">
                      <Search className="w-4 h-4 text-[#C9A84C] shrink-0" />
                      <input
                        type="text"
                        value={cityQuery}
                        onChange={(e) => { setCityQuery(e.target.value); setRemoteResults([]); }}
                        onKeyDown={(e) => e.key === "Enter" && handleSearchAnyCity()}
                        placeholder={isHi ? "कोई भी भारतीय शहर खोजें..." : "Search any Indian or global city..."}
                        className="w-full bg-transparent text-xs text-[#E8E4F0] placeholder:text-[#E8E4F0]/45 focus:outline-none"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleSearchAnyCity}
                      disabled={searchLoading || cityQuery.trim().length < 2}
                      className="w-full py-1.5 px-3 rounded-lg text-xs font-semibold bg-[#C9A84C]/20 hover:bg-[#C9A84C]/30 text-[#E5C97B] border border-[#C9A84C]/30 disabled:opacity-40 flex items-center justify-center gap-1.5"
                    >
                      {searchLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
                      {isHi ? "अन्य शहर / गाँव ऑनलाइन खोजें" : "Search Any Town / City Online"}
                    </button>
                    <div className="max-h-56 overflow-y-auto divide-y divide-white/5 text-xs">
                      {(remoteResults.length > 0 ? remoteResults : filteredPresetCities).map((c) => (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => {
                            setSelectedCity(c);
                            setShowCityMenu(false);
                            setCityQuery("");
                            setRemoteResults([]);
                          }}
                          className="w-full text-left px-2.5 py-2 hover:bg-[#C9A84C]/15 rounded-lg flex items-center justify-between gap-2 text-[#E8E4F0]"
                        >
                          <span className="truncate">{isHi ? c.nameHi : c.nameEn}</span>
                          <span className="text-[10px] text-[#C9A84C]/80 shrink-0">{c.tzLabel}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={handleUseGPS}
                disabled={geoLoading}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-white/5 hover:bg-[#C9A84C]/20 text-[#E5C97B] border border-[#C9A84C]/35 transition"
              >
                {geoLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <LocateFixed className="w-4 h-4" />}
                {isHi ? "मेरा GPS" : "Use GPS"}
              </button>

              <button
                type="button"
                onClick={() => setDateStr(getTodayDateString())}
                className="px-4 py-2 rounded-xl text-sm font-bold bg-[#C9A84C] text-[#0D0B1A] hover:bg-[#d8b85e] transition"
              >
                {isHi ? "आज" : "Today"}
              </button>
            </div>
          </div>
          {locationMsg && <p className="mt-3 text-xs text-rose-300">{locationMsg}</p>}
        </section>

        {/* 2. Private Per-Visitor Welcome & Saved Rashi Card */}
        <PersonalWelcomeBar
          report={report}
          selectedCity={selectedCity}
          isHi={isHi}
          onApplySavedCity={(c) => setSelectedCity(c)}
          onTraditionChange={(t) => setTradition(t)}
        />

        {/* 3. Live Active Muhurat, Disha Shool, Panchak & WhatsApp Share */}
        <LiveStatusAndDishaBar report={report} isHi={isHi} />

        {/* 4. Sun/Moon Timings + 5 Panchang Angas */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-3xl bg-[#141029]/90 border border-[#C9A84C]/25 p-5 sm:p-6 space-y-4">
            <h2 className="font-serif text-2xl font-bold text-[#E8E4F0] flex items-center gap-2">
              <Sun className="w-5 h-5 text-[#C9A84C]" />
              {isHi ? "सूर्योदय एवं चन्द्रोदय" : "Sun & Moon"} ({report.city.tzLabel})
            </h2>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                { icon: Sunrise, label: isHi ? "सूर्योदय" : "Sunrise", val: report.sunrise },
                { icon: Sunset, label: isHi ? "सूर्यास्त" : "Sunset", val: report.sunset },
                { icon: Moon, label: isHi ? "चन्द्रोदय" : "Moonrise", val: report.moonrise },
                { icon: Moon, label: isHi ? "चन्द्रास्त" : "Moonset", val: report.moonset },
              ].map((row, i) => (
                <div key={i} className="p-3 rounded-2xl bg-[#0D0B1A]/75 border border-white/5">
                  <div className="text-xs text-[#C9A84C]/80 flex items-center gap-1">
                    <row.icon className="w-3.5 h-3.5" /> {row.label}
                  </div>
                  <div className="font-bold text-[#E8E4F0] mt-1">{row.val}</div>
                </div>
              ))}
            </div>
            <div className="text-xs text-[#E8E4F0]/75 flex justify-between pt-2 border-t border-white/10">
              <span>{isHi ? "सूर्य राशि:" : "Sun:"} <strong className="text-[#E5C97B]">{isHi ? report.sunRashi.hi : report.sunRashi.en.split(" ")[0]}</strong></span>
              <span>{isHi ? "चन्द्र राशि:" : "Moon:"} <strong className="text-[#E5C97B]">{isHi ? report.moonRashi.hi : report.moonRashi.en.split(" ")[0]}</strong></span>
            </div>
          </div>

          <div className="lg:col-span-2 rounded-3xl bg-[#141029]/90 border border-[#C9A84C]/25 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2 className="font-serif text-2xl font-bold text-[#E8E4F0] flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#C9A84C]" />
                {isHi ? "पंचांग के पाँच अंग (समाप्ति काल सहित)" : "Five Panchang Angas (With End Times)"}
              </h2>
              <span className="text-xs text-[#C9A84C]/80">
                {isHi ? `अयनांश: ${report.ayanamshaDeg}` : `Lahiri Ayanamsha: ${report.ayanamshaDeg}`}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm">
              <div className="p-3.5 rounded-2xl bg-[#0D0B1A]/75 border border-white/5">
                <div className="text-xs text-[#C9A84C]/80">{isHi ? "वार एवं पक्ष" : "Vara & Paksha"}</div>
                <div className="font-bold text-[#E8E4F0] mt-1">{isHi ? report.vara.hi : report.vara.en}</div>
                <div className="text-xs text-[#E5C97B] mt-0.5">{isHi ? report.paksha.hi : report.paksha.en}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#0D0B1A]/75 border border-white/5">
                <div className="text-xs text-[#C9A84C]/80">{isHi ? "तिथि (उदया)" : "Tithi (Udaya)"}</div>
                <div className="font-bold text-[#E8E4F0] mt-1">{isHi ? report.tithi.hi : report.tithi.en}</div>
                <div className="text-xs text-emerald-300 mt-0.5">{isHi ? "तक:" : "Upto:"} {report.tithi.endTime}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#0D0B1A]/75 border border-white/5">
                <div className="text-xs text-[#C9A84C]/80">{isHi ? "नक्षत्र एवं चरण" : "Nakshatra & Pada"}</div>
                <div className="font-bold text-[#E8E4F0] mt-1">
                  {isHi ? report.nakshatra.hi : report.nakshatra.en} ({isHi ? `चरण ${report.nakshatra.pada}` : `Pada ${report.nakshatra.pada}`})
                </div>
                <div className="text-xs text-emerald-300 mt-0.5">{isHi ? "तक:" : "Upto:"} {report.nakshatra.endTime}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#0D0B1A]/75 border border-white/5">
                <div className="text-xs text-[#C9A84C]/80">{isHi ? "योग" : "Yoga"}</div>
                <div className="font-bold text-[#E8E4F0] mt-1">{isHi ? report.yoga.hi : report.yoga.en}</div>
                <div className="text-xs text-emerald-300 mt-0.5">{isHi ? "तक:" : "Upto:"} {report.yoga.endTime}</div>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#0D0B1A]/75 border border-white/5 sm:col-span-2">
                <div className="text-xs text-[#C9A84C]/80">{isHi ? "करण" : "Karana"}</div>
                <div className="font-bold text-[#E8E4F0] mt-1">{isHi ? report.karana.hi : report.karana.en}</div>
                <div className="text-xs text-emerald-300 mt-0.5">{isHi ? "तक:" : "Upto:"} {report.karana.endTime}</div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Auspicious & Inauspicious Muhurat */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-[#101F1C]/90 border border-emerald-400/25 p-5 sm:p-6 space-y-3">
            <h2 className="font-serif text-2xl font-bold text-emerald-200 flex items-center gap-2">
              <Clock className="w-5 h-5" /> {isHi ? "शुभ मुहूर्त" : "Auspicious Muhurat"}
            </h2>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between py-1.5 border-b border-emerald-400/15">
                <span className="text-[#E8E4F0]/80">{isHi ? "ब्रह्म मुहूर्त" : "Brahma Muhurat"}</span>
                <span className="font-semibold text-emerald-200">{report.auspicious.brahmaMuhurat}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-emerald-400/15">
                <span className="text-[#E8E4F0]/80">{isHi ? "अभिजित मुहूर्त" : "Abhijit Muhurat"}</span>
                <span className="font-semibold text-emerald-200">{report.auspicious.abhijitMuhurat}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-emerald-400/15">
                <span className="text-[#E8E4F0]/80">{isHi ? "विजय मुहूर्त" : "Vijay Muhurat"}</span>
                <span className="font-semibold text-emerald-200">{report.auspicious.vijayMuhurat}</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-[#E8E4F0]/80">{isHi ? "गोधूलि मुहूर्त" : "Godhuli Muhurat"}</span>
                <span className="font-semibold text-emerald-200">{report.auspicious.godhuliMuhurat}</span>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-[#21121A]/90 border border-rose-400/25 p-5 sm:p-6 space-y-3">
            <h2 className="font-serif text
