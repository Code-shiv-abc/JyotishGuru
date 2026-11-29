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

const getTodayIST = () => new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10);

export default function HoroscopePage() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [dateStr, setDateStr] = useState("2026-11-29");
  const [selectedCity, setSelectedCity] = useState<PanchangCity>(PANCHANG_CITIES[0]);
  const [tradition, setTradition] = useState<MasaTradition>("purnimanta");
  const [cityQuery, setCityQuery] = useState("");
  const [showCityMenu, setShowCityMenu] = useState(false);
  const [geoLoading, setGeoLoading] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [remoteResults, setRemoteResults] = useState<PanchangCity[]>([]);
  const [locationMsg, setLocationMsg] = useState("");
  const [choghadiyaTab, setChoghadiyaTab] = useState<"day" | "night">("day");
  const [selectedRashi, setSelectedRashi] = useState<RashiTransitPrediction | null>(null);

  useEffect(() => { setDateStr(getTodayIST()); }, []);

  const report = useMemo(() => computeDailyPanchang(dateStr, selectedCity), [dateStr, selectedCity]);

  const presetCities = useMemo(() => {
    const q = cityQuery.trim().toLowerCase();
    return (!q ? PANCHANG_CITIES : PANCHANG_CITIES.filter((c) => c.nameEn.toLowerCase().includes(q) || c.nameHi.includes(q))).slice(0, 12);
  }, [cityQuery]);

  const handleUseGPS = () => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setLocationMsg(isHi ? "GPS उपलब्ध नहीं है।" : "GPS not supported.");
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
        setSelectedCity({ id: `gps-${lat}-${lon}`, nameEn: `My GPS (${lat}°, ${lon}°)`, nameHi: `मेरा GPS (${lat}°, ${lon}°)`, lat, lon, elevation: 100, utcOffsetMin: offsetMin, tzLabel });
        setShowCityMenu(false);
        setGeoLoading(false);
      },
      () => { setLocationMsg(isHi ? "लोकेशन अनुमति दें।" : "Please allow location access."); setGeoLoading(false); },
      { timeout: 8000 }
    );
  };

  const handleSearchAnyCity = async () => {
    const q = cityQuery.trim();
    if (q.length < 2) return;
    setSearchLoading(true);
    setLocationMsg("");
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=6&q=${encodeURIComponent(q)}`);
      const data: Array<{ display_name: string; lat: string; lon: string }> = await res.json();
      const mapped = data.map((item, idx) => {
        const lat = Number(parseFloat(item.lat).toFixed(4));
        const lon = Number(parseFloat(item.lon).toFixed(4));
        const isIndia = item.display_name.toLowerCase().includes("india") || (lat >= 6 && lat <= 37 && lon >= 68 && lon <= 98);
        const offsetMin = isIndia ? 330 : Math.round(lon / 15) * 60;
        const shortName = item.display_name.split(",").slice(0, 2).join(", ");
        return { id: `custom-${idx}-${lat}-${lon}`, nameEn: shortName, nameHi: shortName, lat, lon, elevation: 100, utcOffsetMin: offsetMin, tzLabel: isIndia ? "IST" : `UTC${offsetMin >= 0 ? "+" : ""}${offsetMin / 60}` };
      });
      setRemoteResults(mapped);
      if (!mapped.length) setLocationMsg(isHi ? "कोई शहर नहीं मिला।" : "No city found.");
    } catch {
      setLocationMsg(isHi ? "सूची से शहर चुनें।" : "Live search unavailable; pick from built-in cities.");
    } finally {
      setSearchLoading(false);
    }
  };

  const activeMasa = tradition === "amanta"
    ? (isHi ? `${report.samvat.amantaHi} (अमांत)` : `${report.samvat.amantaEn} (Amanta)`)
    : (isHi ? `${report.samvat.purnimantaHi} (पूर्णिमांत)` : `${report.samvat.purnimantaEn} (Purnimanta)`);

  const qBadge = (q: string) =>
    q === "best" ? "bg-[#12241E] text-emerald-200 border-emerald-400/35"
    : q === "good" ? "bg-[#15241F]/80 text-emerald-100 border-emerald-400/20"
    : q === "neutral" ? "bg-[#211A14]/80 text-[#F5E6BF] border-[#C9A84C]/30"
    : "bg-[#24131B]/80 text-rose-200 border-rose-400/25";

  return (
    <main className="min-h-screen bg-[#0D0B1A] text-[#E8E4F0] pt-24 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Hero & City/Date Controls */}
        <section className="rounded-3xl bg-gradient-to-br from-[#1A1040] via-[#140E30] to-[#0D0B1A] border border-[#C9A84C]/30 p-6 sm:p-8 shadow-2xl">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#C9A84C]/15 text-[#E5C97B] border border-[#C9A84C]/35">
                  <Sparkles className="w-3.5 h-3.5 text-[#C9A84C]" />
                  {isHi ? `विक्रम संवत् ${report.samvat.vikramSamvat} • शक ${report.samvat.shakaSamvat}` : `Vikram Samvat ${report.samvat.vikramSamvat} • Shaka ${report.samvat.shakaSamvat}`}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/5 text-[#E8E4F0]/90 border border-white/15">
                  {isHi ? `मास: ${activeMasa}` : `Masa: ${activeMasa}`}
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#E8E4F0] tracking-tight">
                {isHi ? "दैनिक पंचांग, पर्व एवं राशिफल" : "Daily Drik Panchang, Festivals & Horoscope"}
              </h1>
              <p className="text-[#E8E4F0]/75 mt-2 text-sm">
                {isHi ? `आचार्य श्री रविन्द्र शुक्ल शास्त्री (अयोध्या धाम) • ${report.city.nameHi}` : `Acharya Shri Ravindra Shukla Shastri (Ayodhya Dham) • ${report.city.nameEn}`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-2 bg-[#0D0B1A]/80 border border-[#C9A84C]/35 rounded-xl px-3 py-2">
                <Calendar className="w-4 h-4 text-[#C9A84C]" />
                <input type="date" value={dateStr} onChange={(e) => e.target.value && setDateStr(e.target.value)} className="bg-transparent text-sm text-[#E8E4F0] focus:outline-none" aria-label="Select Date" />
              </div>

              <div className="relative">
                <button type="button" onClick={() => setShowCityMenu((s) => !s)} className="flex items-center gap-2 bg-[#0D0B1A]/80 border border-[#C9A84C]/35 rounded-xl px-3 py-2 text-sm text-[#E8E4F0] max-w-[220px]">
                  <MapPin className="w-4 h-4 text-[#C9A84C] shrink-0" />
                  <span className="truncate">{isHi ? selectedCity.nameHi : selectedCity.nameEn}</span>
                </button>
                {showCityMenu && (
                  <div className="absolute right-0 mt-2 w-80 max-w-[90vw] rounded-2xl bg-[#16112E] border border-[#C9A84C]/40 shadow-2xl p-3 z-40 space-y-2">
                    <div className="flex items-center gap-1.5 bg-[#0D0B1A] border border-[#C9A84C]/30 rounded-xl px-2.5 py-1.5">
                      <Search className="w-4 h-4 text-[#C9A84C] shrink-0" />
                      <input type="text" value={cityQuery} onChange={(e) => { setCityQuery(e.target.value); setRemoteResults([]); }} onKeyDown={(e) => e.key === "Enter" && handleSearchAnyCity()} placeholder={isHi ? "भारतीय शहर खोजें..." : "Search any Indian/global city..."} className="w-full bg-transparent text-xs text-[#E8E4F0] focus:outline-none" />
                    </div>
                    <button type="button" onClick={handleSearchAnyCity} disabled={searchLoading || cityQuery.trim().length < 2} className="w-full py-1.5 px-3 rounded-lg text-xs font-semibold bg-[#C9A84C]/20 text-[#E5C97B] border border-[#C9A84C]/30 disabled:opacity-40 flex items-center justify-center gap-1.5">
                      {searchLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Search className="w-3.5 h-3.5" />}
                      {isHi ? "अन्य शहर ऑनलाइन खोजें" : "Search Any Town Online"}
                    </button>
                    <div className="max-h-52 overflow-y-auto divide-y divide-white/5 text-xs">
                      {(remoteResults.length ? remoteResults : presetCities).map((c) => (
                        <button key={c.id} type="button" onClick={() => { setSelectedCity(c); setShowCityMenu(false); setCityQuery(""); setRemoteResults([]); }} className="w-full text-left px-2.5 py-2 hover:bg-[#C9A84C]/15 rounded-lg flex justify-between text-[#E8E4F0]">
                          <span className="truncate">{isHi ? c.nameHi : c.nameEn}</span>
                          <span className="text-[10px] text-[#C9A84C]/80">{c.tzLabel}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <button type="button" onClick={handleUseGPS} disabled={geoLoading} className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold bg-white/5 hover:bg-[#C9A84C]/20 text-[#E5C97B] border border-[#C9A84C]/35">
                {geoLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <LocateFixed className="w-4 h-4" />}
                {isHi ? "GPS" : "GPS"}
              </button>
              <button type="button" onClick={() => setDateStr(getTodayIST())} className="px-4 py-2 rounded-xl text-sm font-bold bg-[#C9A84C] text-[#0D0B1A] hover:bg-[#d8b85e]">
                {isHi ? "आज" : "Today"}
              </button>
            </div>
          </div>
          {locationMsg && <p className="mt-3 text-xs text-rose-300">{locationMsg}</p>}
        </section>

        <PersonalWelcomeBar report={report} selectedCity={selectedCity} isHi={isHi} onApplySavedCity={setSelectedCity} onTraditionChange={setTradition} />
        <LiveStatusAndDishaBar report={report} isHi={isHi} />

        {/* Sun/Moon & 5 Panchang Angas */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="rounded-3xl bg-[#141029]/90 border border-[#C9A84C]/25 p-5 sm:p-6 space-y-4">
            <h2 className="font-serif text-2xl font-bold text-[#E8E4F0] flex items-center gap-2"><Sun className="w-5 h-5 text-[#C9A84C]" /> {isHi ? "सूर्योदय एवं चन्द्रोदय" : "Sun & Moon"}</h2>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                { icon: Sunrise, l: isHi ? "सूर्योदय" : "Sunrise", v: report.sunrise },
                { icon: Sunset, l: isHi ? "सूर्यास्त" : "Sunset", v: report.sunset },
                { icon: Moon, l: isHi ? "चन्द्रोदय" : "Moonrise", v: report.moonrise },
                { icon: Moon, l: isHi ? "चन्द्रास्त" : "Moonset", v: report.moonset },
              ].map((r, i) => (
                <div key={i} className="p-3 rounded-2xl bg-[#0D0B1A]/75 border border-white/5">
                  <div className="text-xs text-[#C9A84C]/80 flex items-center gap-1"><r.icon className="w-3.5 h-3.5" /> {r.l}</div>
                  <div className="font-bold mt-1">{r.v}</div>
                </div>
              ))}
            </div>
            <div className="text-xs text-[#E8E4F0]/75 flex justify-between pt-2 border-t border-white/10">
              <span>{isHi ? "सूर्य:" : "Sun:"} <strong className="text-[#E5C97B]">{isHi ? report.sunRashi.hi : report.sunRashi.en.split(" ")[0]}</strong></span>
              <span>{isHi ? "चन्द्र:" : "Moon:"} <strong className="text-[#E5C97B]">{isHi ? report.moonRashi.hi : report.moonRashi.en.split(" ")[0]}</strong></span>
            </div>
          </div>

          <div className="lg:col-span-2 rounded-3xl bg-[#141029]/90 border border-[#C9A84C]/25 p-5 sm:p-6">
            <div className="flex flex-wrap justify-between gap-2 mb-4">
              <h2 className="font-serif text-2xl font-bold flex items-center gap-2"><Compass className="w-5 h-5 text-[#C9A84C]" /> {isHi ? "पंचांग के पाँच अंग" : "Five Panchang Angas"}</h2>
              <span className="text-xs text-[#C9A84C]/80">{isHi ? `अयनांश: ${report.ayanamshaDeg}` : `Lahiri: ${report.ayanamshaDeg}`}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm">
              {[
                { k: isHi ? "वार एवं पक्ष" : "Vara & Paksha", v: isHi ? report.vara.hi : report.vara.en, s: isHi ? report.paksha.hi : report.paksha.en },
                { k: isHi ? "तिथि (उदया)" : "Tithi (Udaya)", v: isHi ? report.tithi.hi : report.tithi.en, s: `${isHi ? "तक:" : "Upto:"} ${report.tithi.endTime}` },
                { k: isHi ? "नक्षत्र एवं चरण" : "Nakshatra", v: `${isHi ? report.nakshatra.hi : report.nakshatra.en} (P${report.nakshatra.pada})`, s: `${isHi ? "तक:" : "Upto:"} ${report.nakshatra.endTime}` },
                { k: isHi ? "योग" : "Yoga", v: isHi ? report.yoga.hi : report.yoga.en, s: `${isHi ? "तक:" : "Upto:"} ${report.yoga.endTime}` },
                { k: isHi ? "करण" : "Karana", v: isHi ? report.karana.hi : report.karana.en, s: `${isHi ? "तक:" : "Upto:"} ${report.karana.endTime}` },
              ].map((a, i) => (
                <div key={i} className={`p-3.5 rounded-2xl bg-[#0D0B1A]/75 border border-white/5 ${i === 4 ? "sm:col-span-2" : ""}`}>
                  <div className="text-xs text-[#C9A84C]/80">{a.k}</div>
                  <div className="font-bold mt-1">{a.v}</div>
                  <div className="text-xs text-emerald-300 mt-0.5">{a.s}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Muhurat & Ashubh Kaal */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
          <div className="rounded-3xl bg-[#101F1C]/90 border border-emerald-400/25 p-5 sm:p-6 space-y-2.5">
            <h2 className="font-serif text-2xl font-bold text-emerald-200 flex items-center gap-2"><Clock className="w-5 h-5" /> {isHi ? "शुभ मुहूर्त" : "Auspicious Muhurat"}</h2>
            {[
              [isHi ? "ब्रह्म मुहूर्त" : "Brahma Muhurat", report.auspicious.brahmaMuhurat],
              [isHi ? "अभिजित मुहूर्त" : "Abhijit Muhurat", report.auspicious.abhijitMuhurat],
              [isHi ? "विजय मुहूर्त" : "Vijay Muhurat", report.auspicious.vijayMuhurat],
              [isHi ? "गोधूलि मुहूर्त" : "Godhuli Muhurat", report.auspicious.godhuliMuhurat],
            ].map(([l, v], i) => (
              <div key={i} className="flex justify-between py-1.5 border-b border-emerald-400/15 last:border-0">
                <span className="text-[#E8E4F0]/80">{l}</span>
                <span className="font-semibold text-emerald-200">{v}</span>
              </div>
            ))}
          </div>
          <div className="rounded-3xl bg-[#21121A]/90 border border-rose-400/25 p-5 sm:p-6 space-y-2.5">
            <h2 className="font-serif text-2xl font-bold text-rose-200 flex items-center gap-2"><ShieldAlert className="w-5 h-5" /> {isHi ? "अशुभ काल" : "Inauspicious Timings"}</h2>
            {[
              [isHi ? "राहु काल" : "Rahu Kaal", report.inauspicious.rahuKaal],
              [isHi ? "यमगण्ड काल" : "Yamaganda Kaal", report.inauspicious.yamaganda],
              [isHi ? "गुलिक काल" : "Gulika Kaal", report.inauspicious.gulika],
            ].map(([l, v], i) => (
              <div key={i} className="flex justify-between py-1.5 border-b border-rose-400/15 last:border-0">
                <span className="text-[#E8E4F0]/80">{l}</span>
                <span className="font-semibold text-rose-200">{v}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Choghadiya */}
        <section className="rounded-3xl bg-[#141029]/90 border border-[#C9A84C]/25 p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold">{isHi ? "आज का चौघड़िया मुहूर्त" : "Today's Choghadiya"}</h2>
            <div className="inline-flex rounded-xl bg-[#0D0B1A] p-1 border border-[#C9A84C]/25 text-xs">
              <button type="button" onClick={() => setChoghadiyaTab("day")} className={`px-4 py-1.5 rounded-lg font-semibold ${choghadiyaTab === "day" ? "bg-[#C9A84C] text-[#0D0B1A]" : "text-[#E8E4F0]/75"}`}>{isHi ? "दिन" : "Day"}</button>
              <button type="button" onClick={() => setChoghadiyaTab("night")} className={`px-4 py-1.5 rounded-lg font-semibold ${choghadiyaTab === "night" ? "bg-[#C9A84C] text-[#0D0B1A]" : "text-[#E8E4F0]/75"}`}>{isHi ? "रात्रि" : "Night"}</button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {(choghadiyaTab === "day" ? report.dayChoghadiya : report.nightChoghadiya).map((slot, i) => (
              <div key={i} className={`rounded-2xl border p-3.5 ${qBadge(slot.quality)}`}>
                <div className="font-bold text-sm">{isHi ? slot.nameHi : slot.nameEn}</div>
                <div className="text-xs opacity-85 mt-1 font-mono">{slot.start} – {slot.end}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 12 Rashi Grid */}
        <section className="space-y-4">
          <h2 className="font-serif text-3xl font-bold">{isHi ? "आज का राशिफल (चन्द्र गोचर)" : "Daily Horoscope (Live Chandra Gochara)"}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {report.horoscopes.map((item) => (
              <button key={item.rashi.id} type="button" onClick={() => setSelectedRashi(item)} className="text-left rounded-3xl bg-[#141029]/90 hover:bg-[#1B1538] border border-[#C9A84C]/20 hover:border-[#C9A84C]/60 p-5 transition group">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl">{item.rashi.symbol}</span>
                    <div>
                      <div className="font-serif text-lg font-bold group-hover:text-[#C9A84C]">{isHi ? item.rashi.hi : item.rashi.en}</div>
                      <div className="text-xs text-[#C9A84C]/80">{isHi ? `भाव ${item.transitHouse}` : `House ${item.transitHouse}`}</div>
                    </div>
                  </div>
                  <div className="flex gap-0.5 text-[#C9A84C]">{Array.from({ length: item.score }).map((_, s) => <Star key={s} className="w-3.5 h-3.5 fill-[#C9A84C]" />)}</div>
                </div>
                {item.isChandrashtama && <span className="inline-block mt-2 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-500/20 text-rose-200 border border-rose-400/35">{isHi ? "चन्द्राष्टम सावधानी" : "Chandrashtama"}</span>}
                <p className="text-xs text-[#E8E4F0]/75 mt-3 line-clamp-2">{isHi ? item.summaryHi : item.summaryEn}</p>
              </button>
            ))}
          </div>
        </section>

        <UpcomingEventsAndHora dateStr={dateStr} city={selectedCity} isHi={isHi} onSelectDate={(d) => { setDateStr(d); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
      </div>

      {/* 4-Pillar Modal */}
      {selectedRashi && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#16112E] border border-[#C9A84C]/40 rounded-3xl max-w-xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-start justify-between">
              <div className="font-serif text-2xl font-bold">{selectedRashi.rashi.symbol} {isHi ? selectedRashi.rashi.hi : selectedRashi.rashi.en}</div>
              <button type="button" onClick={() => setSelectedRashi(null)} className="p-2 rounded-full bg-white/10 text-[#E8E4F0]" aria-label="Close"><X className="w-4 h-4" /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                [isHi ? "करियर एवं धन" : "Career & Finance", isHi ? selectedRashi.careerHi : selectedRashi.careerEn],
                [isHi ? "प्रेम एवं परिवार" : "Love & Family", isHi ? selectedRashi.loveHi : selectedRashi.loveEn],
                [isHi ? "स्वास्थ्य" : "Health", isHi ? selectedRashi.healthHi : selectedRashi.healthEn],
                [isHi ? "वैदिक उपाय" : "Vedic Remedy", isHi ? selectedRashi.remedyHi : selectedRashi.remedyEn],
              ].map(([t, b], i) => (
                <div key={i} className="p-3.5 rounded-2xl bg-[#0D0B1A]/75 border border-white/10">
                  <div className="font-semibold text-[#C9A84C]">{t}</div>
                  <p className="text-[#E8E4F0]/85 mt-1 leading-relaxed">{b}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10 text-xs">
              <span>{isHi ? "रंग:" : "Color:"} <strong className="text-[#E5C97B]">{isHi ? selectedRashi.luckyColorHi : selectedRashi.luckyColorEn}</strong> • {isHi ? "अंक:" : "No:"} <strong className="text-[#E5C97B]">{selectedRashi.luckyNumber}</strong></span>
              <a href={`https://wa.me/918009124454?text=${encodeURIComponent(`Namaste Acharya Shri Ravindra Shukla Shastri Ji, I checked ${selectedRashi.rashi.en} Panchang (${report.dateStr}) and want a consultation.`)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C9A84C] text-[#0D0B1A] font-bold">
                <MessageCircle className="w-4 h-4" /> {isHi ? "आचार्य जी से परामर्श" : "Consult Acharya Ji"}
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
// END OF FILE
