"use client";

import React, { useEffect, useMemo, useState } from "react";
import * as Astronomy from "astronomy-engine";
import {
  CalendarDays, Clock, Sparkles, ChevronDown, Eclipse, Bookmark, BookmarkCheck
} from "lucide-react";
import { formatLocalTime, type PanchangCity } from "@/lib/panchangEngine";
import { computeYearFestivals, type FestivalCategory } from "@/lib/festivalEngine";
import { loadVisitorProfile, saveVisitorProfile } from "@/lib/visitorProfile";

interface Props {
  dateStr: string;
  city: PanchangCity;
  isHi: boolean;
  onSelectDate: (newDate: string) => void;
}

const HORA_PLANETS = [
  { key: "Sun", en: "Sun (Surya)", hi: "सूर्य होरा", bestEn: "Govt. work, leadership, vitality", bestHi: "राजकीय कार्य, नेतृत्व, मान-सम्मान", tone: "gold" },
  { key: "Venus", en: "Venus (Shukra)", hi: "शुक्र होरा", bestEn: "Marriage, arts, luxury, shopping", bestHi: "विवाह, कला, वाहन व शुभ खरीदारी", tone: "good" },
  { key: "Mercury", en: "Mercury (Budh)", hi: "बुध होरा", bestEn: "Business, accounts, study, writing", bestHi: "व्यापार, शिक्षा, लेखन व संवाद", tone: "good" },
  { key: "Moon", en: "Moon (Chandra)", hi: "चन्द्र होरा", bestEn: "Travel, family, calm work", bestHi: "यात्रा, परिवार व जनसंपर्क कार्य", tone: "calm" },
  { key: "Saturn", en: "Saturn (Shani)", hi: "शनि होरा", bestEn: "Discipline, land, avoid new starts", bestHi: "श्रम, भूमि व सेवा कार्य (नया आरंभ टालें)", tone: "caution" },
  { key: "Jupiter", en: "Jupiter (Guru)", hi: "गुरु होरा", bestEn: "Best for all auspicious & financial work", bestHi: "सभी शुभ, धार्मिक व आर्थिक कार्यों हेतु श्रेष्ठ", tone: "good" },
  { key: "Mars", en: "Mars (Mangal)", hi: "मंगल होरा", bestEn: "Courage, legal, technical, property", bestHi: "साहस, भूमि, तकनीक व वाद-विवाद विजय", tone: "caution" },
];

const WEEKDAY_START_HORA = [0, 3, 6, 2, 5, 1, 4];

const FAQS = [
  {
    qEn: "How are Ekadashi Parana, Diwali, and Muhurat timings calculated?",
    qHi: "एकादशी पारण, दीपावली और शुभ मुहूर्त की गणना कैसे होती है?",
    aEn: "We apply classical Dharmashastra rules—Pradosh Kaal for Diwali and Pradosh Vrat, Nishita Kaal for Maha Shivaratri and Janmashtami, Madhyahna for Ram Navami, and Hari Vasara exclusion for Ekadashi Parana—using astronomical Sun/Moon ephemeris for your selected city.",
    aHi: "हम शास्त्रीय धर्मशास्त्र नियमों—दीपावली व प्रदोष हेतु प्रदोष काल, महाशिवरात्रि व जन्माष्टमी हेतु निशिता काल, राम नवमी हेतु मध्याह्न तथा एकादशी पारण हेतु हरिवासर नियम—का पालन स्थानीय सूर्योदय गणित से करते हैं।",
  },
  {
    qEn: "Is my saved Name, Rashi, and Bookmarked Vrat visible to other visitors?",
    qHi: "क्या मेरा सहेजा गया नाम, राशि और बुकमार्क किसी अन्य व्यक्ति को दिखता है?",
    aEn: "No. Your personalized profile and saved Vrat bookmarks are stored strictly inside your own device's browser storage and are completely private to you.",
    aHi: "नहीं। आपका नाम, चन्द्र राशि, शहर और सहेजे गए व्रत केवल आपके अपने मोबाइल/ब्राउज़र में निजी रूप से सुरक्षित रहते हैं।",
  },
];

export default function UpcomingEventsAndHora({ dateStr, city, isHi, onSelectDate }: Props) {
  const selectedYear = Number(dateStr.slice(0, 4)) || 2026;
  const [horaTab, setHoraTab] = useState<"day" | "night">("day");
  const [festYear, setFestYear] = useState<number>(selectedYear);
  const [festFilter, setFestFilter] = useState<"all" | FestivalCategory | "saved">("all");
  const [timeScope, setTimeScope] = useState<"upcoming" | "all" | "past">("upcoming");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    setSavedIds(loadVisitorProfile().savedEvents);
  }, []);

  const toggleSaveEvent = (id: string) => {
    const profile = loadVisitorProfile();
    const exists = profile.savedEvents.includes(id);
    const nextSaved = exists
      ? profile.savedEvents.filter((x) => x !== id)
      : [...profile.savedEvents, id];
    saveVisitorProfile({ ...profile, savedEvents: nextSaved });
    setSavedIds(nextSaved);
  };

  // 1. Dynamic 24-Hour Planetary Hora
  const horas = useMemo(() => {
    const [y, m, d] = dateStr.split("-").map(Number);
    const localMidnightUtcMs = Date.UTC(y, m - 1, d, 0, 0, 0) - city.utcOffsetMin * 60000;
    const baseDayLocalMs = Date.UTC(y, m - 1, d, 0, 0, 0);
    const observer = new Astronomy.Observer(city.lat, city.lon, city.elevation);

    const sr = Astronomy.SearchRiseSet(Astronomy.Body.Sun, observer, +1, new Date(localMidnightUtcMs), 1);
    const sunriseMs = sr ? sr.date.getTime() : localMidnightUtcMs + 6 * 3600000;
    const ss = Astronomy.SearchRiseSet(Astronomy.Body.Sun, observer, -1, new Date(sunriseMs), 1);
    const sunsetMs = ss ? ss.date.getTime() : sunriseMs + 12 * 3600000;
    const nsr = Astronomy.SearchRiseSet(Astronomy.Body.Sun, observer, +1, new Date(sunsetMs), 1);
    const nextSunriseMs = nsr ? nsr.date.getTime() : sunriseMs + 24 * 3600000;

    const weekday = new Date(baseDayLocalMs).getUTCDay();
    const startIdx = WEEKDAY_START_HORA[weekday];
    const dayStep = (sunsetMs - sunriseMs) / 12;
    const nightStep = (nextSunriseMs - sunsetMs) / 12;

    return {
      dayHoras: Array.from({ length: 12 }, (_, i) => ({
        planet: HORA_PLANETS[(startIdx + i) % 7],
        start: formatLocalTime(sunriseMs + dayStep * i, city.utcOffsetMin, baseDayLocalMs),
        end: formatLocalTime(sunriseMs + dayStep * (i + 1), city.utcOffsetMin, baseDayLocalMs),
      })),
      nightHoras: Array.from({ length: 12 }, (_, i) => ({
        planet: HORA_PLANETS[(startIdx + 12 + i) % 7],
        start: formatLocalTime(sunsetMs + nightStep * i, city.utcOffsetMin, baseDayLocalMs),
        end: formatLocalTime(sunsetMs + nightStep * (i + 1), city.utcOffsetMin, baseDayLocalMs),
      })),
    };
  }, [dateStr, city]);

  // 2. Ultra-Fast Full-Year Dharmashastra Festival & 24-Ekadashi Calendar (~20ms)
  const yearEvents = useMemo(() => computeYearFestivals(festYear, city), [festYear, city]);

  const filteredEvents = useMemo(() => {
    return yearEvents.filter((ev) => {
      if (festFilter === "saved" && !savedIds.includes(ev.id)) return false;
      if (festFilter !== "all" && festFilter !== "saved" && ev.category !== festFilter) return false;
      if (timeScope === "upcoming" && ev.date < dateStr) return false;
      if (timeScope === "past" && ev.date >= dateStr) return false;
      return true;
    });
  }, [yearEvents, festFilter, timeScope, dateStr, savedIds]);

  // 3. Next Solar & Lunar Eclipse
  const eclipses = useMemo(() => {
    const startDate = new Date(`${dateStr}T00:00:00Z`);
    const solar = Astronomy.SearchGlobalSolarEclipse(startDate);
    const lunar = Astronomy.SearchLunarEclipse(startDate);
    const fmtDate = (dt: Date) => {
      const local = new Date(dt.getTime() + city.utcOffsetMin * 60000);
      return `${local.toISOString().slice(0, 10)} • ${String(local.getUTCHours()).padStart(2, "0")}:${String(
        local.getUTCMinutes()
      ).padStart(2, "0")} ${city.tzLabel}`;
    };
    return {
      solarDate: fmtDate(solar.peak.date),
      solarKind: solar.kind,
      lunarDate: fmtDate(lunar.peak.date),
      lunarKind: lunar.kind,
    };
  }, [dateStr, city]);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: isHi ? f.qHi : f.qEn,
      acceptedAnswer: { "@type": "Answer", text: isHi ? f.aHi : f.aEn },
    })),
  };

  const toneClass = (tone: string) => {
    if (tone === "good") return "bg-[#12221E]/80 border-emerald-400/25 text-emerald-100";
    if (tone === "gold") return "bg-[#211A14]/80 border-[#C9A84C]/35 text-[#F5E6BF]";
    if (tone === "calm") return "bg-[#131B2E]/80 border-sky-400/25 text-sky-100";
    return "bg-[#24131B]/80 border-rose-400/25 text-rose-100";
  };

  const catBadge = (cat: FestivalCategory) => {
    if (cat === "major") return "bg-[#C9A84C]/20 text-[#E5C97B] border-[#C9A84C]/40";
    if (cat === "ekadashi") return "bg-emerald-500/15 text-emerald-200 border-emerald-400/30";
    if (cat === "national") return "bg-sky-500/15 text-sky-200 border-sky-400/30";
    return "bg-white/10 text-[#E8E4F0]/85 border-white/15";
  };

  return (
    <div className="space-y-8 pt-2">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* Full-Year Past / Present / Upcoming Festival & 24-Ekadashi Parana Explorer */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-3xl bg-[#141029]/90 border border-[#C9A84C]/25 p-5 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E8E4F0] flex items-center gap-2.5">
                <CalendarDays className="w-6 h-6 text-[#C9A84C]" />
                {isHi ? "संपूर्ण व्रत, 24 एकादशी (पारण सहित) एवं पर्व कैलेंडर" : "Complete Vrat, 24 Ekadashi (With Parana) & Festival Calendar"}
              </h2>
              <p className="text-xs text-[#E8E4F0]/65 mt-1">
                {isHi
                  ? "भूत, वर्तमान एवं आगामी वर्षों के प्रमुख हिंदू पर्व, राष्ट्रीय अवकाश और एकादशी पारण समय"
                  : "Past, present & upcoming Hindu festivals, National Holidays, and exact Ekadashi Parana windows"}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              {[2025, 2026, 2027, 2028].map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => {
                    setFestYear(yr);
                    if (yr !== selectedYear) setTimeScope("all");
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    festYear === yr
                      ? "bg-[#C9A84C] text-[#0D0B1A]"
                      : "bg-[#0D0B1A] text-[#E8E4F0]/75 border border-[#C9A84C]/20 hover:border-[#C9A84C]/50"
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>
          </div>

          {/* Time Scope & Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#C9A84C]/15 text-xs">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", en: "All", hi: "सभी" },
                  { id: "major", en: "Major Festivals", hi: "प्रमुख पर्व" },
                  { id: "ekadashi", en: "24 Ekadashis", hi: "एकादशी + पारण" },
                  { id: "vrat", en: "Pradosh & Vrats", hi: "प्रदोष व व्रत" },
                  { id: "national", en: "National", hi: "राष्ट्रीय" },
                  { id: "saved", en: `Saved (${savedIds.length})`, hi: `मेरे सहेजे (${savedIds.length})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFestFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-full font-medium transition ${
                    festFilter === tab.id
                      ? "bg-[#C9A84C] text-[#0D0B1A] font-bold"
                      : "bg-[#0D0B1A] text-[#E8E4F0]/80 border border-white/10 hover:border-[#C9A84C]/40"
                  }`}
                >
                  {isHi ? tab.hi : tab.en}
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-lg bg-[#0D0B1A] p-0.5 border border-white/10">
              {(
                [
                  { id: "upcoming", en: "Upcoming", hi: "आगामी" },
                  { id: "all", en: "Full Year", hi: "पूरा वर्ष" },
                  { id: "past", en: "Past", hi: "बीते हुए" },
                ] as const
              ).map((sc) => (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setTimeScope(sc.id)}
                  className={`px-2.5 py-1 rounded-md transition ${
                    timeScope === sc.id ? "bg-[#C9A84C]/25 text-[#E5C97B] font-semibold" : "text-[#E8E4F0]/60"
                  }`}
                >
                  {isHi ? sc.hi : sc.en}
                </button>
              ))}
            </div>
          </div>

          {/* Event List */}
          <div className="divide-y divide-white/10 max-h-[460px] overflow-y-auto pr-1">
            {filteredEvents.length === 0 ? (
              <p className="py-10 text-center text-sm text-[#E8E4F0]/60">
                {isHi ? "इस फ़िल्टर में कोई पर्व नहीं मिला। 'पूरा वर्ष' चुनें।" : "No events match this filter. Try switching to 'Full Year'."}
              </p>
            ) : (
              filteredEvents.map((ev) => {
                const isSaved = savedIds.includes(ev.id);
                return (
                  <div key={ev.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-[#E8E4F0]">
                          {isHi ? ev.titleHi : ev.titleEn}
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider border ${catBadge(ev.category)}`}>
                          {ev.category}
                        </span>
                      </div>
                      <div className="text-xs text-[#C9A84C]/90">
                        {ev.date} • {isHi ? ev.varaHi : ev.varaEn}
                        {ev.ruleNoteEn && (
                          <span className="text-[#E8E4F0]/60"> — {isHi ? ev.ruleNoteHi : ev.ruleNoteEn}</span>
                        )}
                      </div>
                      {ev.tithiWindow && (
                        <div className="text-[11px] text-[#E8E4F0]/75">
                          <strong>{isHi ? "तिथि समय:" : "Tithi:"}</strong> {ev.tithiWindow}
                        </div>
                      )}
                      {ev.paranaWindow && (
                        <div className="text-[11px] text-emerald-300 font-medium">
                          <strong>{isHi ? "पारण समय (Parana):" : "Parana Window:"}</strong> {ev.paranaWindow}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleSaveEvent(ev.id)}
                        className={`p-2 rounded-lg border transition ${
                          isSaved
                            ? "bg-[#C9A84C]/20 border-[#C9A84C] text-[#C9A84C]"
                            : "bg-white/5 border-white/10 text-[#E8E4F0]/60 hover:text-[#C9A84C]"
                        }`}
                        title={isHi ? "निजी रूप से सहेजें" : "Bookmark Privately"}
                        aria-label="Bookmark festival"
                      >
                        {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectDate(ev.date)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#C9A84C]/15 hover:bg-[#C9A84C] text-[#E5C97B] hover:text-[#0D0B1A] border border-[#C9A84C]/35 transition"
                      >
                        {isHi ? "पंचांग देखें" : "Open Day"}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Next Solar & Lunar Eclipse Card */}
        <div className="rounded-3xl bg-gradient-to-b from-[#1A1338] to-[#141029] border border-[#C9A84C]/25 p-5 sm:p-6 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#E8E4F0] flex items-center gap-2">
            <Eclipse className="w-5 h-5 text-[#C9A84C]" />
            {isHi ? "आगामी ग्रहण (Grahan)" : "Next Eclipses (Grahan)"}
          </h2>
          <div className="p-4 rounded-2xl bg-[#0D0B1A]/70 border border-[#C9A84C]/20 space-y-1">
            <div className="text-[11px] uppercase tracking-widest text-[#C9A84C] font-semibold">
              {isHi ? "अगला सूर्य ग्रहण" : "Next Solar Eclipse"}
            </div>
            <div className="text-sm font-bold text-[#E8E4F0]">{eclipses.solarDate}</div>
            <div className="text-xs text-[#E8E4F0]/65 capitalize">{eclipses.solarKind}</div>
          </div>
          <div className="p-4 rounded-2xl bg-[#0D0B1A]/70 border border-[#C9A84C]/20 space-y-1">
            <div className="text-[11px] uppercase tracking-widest text-[#C9A84C] font-semibold">
              {isHi ? "अगला चन्द्र ग्रहण" : "Next Lunar Eclipse"}
            </div>
            <div className="text-sm font-bold text-[#E8E4F0]">{eclipses.lunarDate}</div>
            <div className="text-xs text-[#E8E4F0]/65 capitalize">{eclipses.lunarKind}</div>
          </div>
          <p className="text-xs text-[#E8E4F0]/65 leading-relaxed">
            {isHi
              ? "सूतक काल एवं शहर-वार ग्रहण दृश्यता की पुष्टि हेतु आचार्य श्री रविन्द्र शुक्ल शास्त्री जी से संपर्क करें।"
              : "For Sutak Kaal and local visibility guidance, consult Acharya Shri Ravindra Shukla Shastri."}
          </p>
        </div>
      </section>

      {/* Dynamic 24-Hour Vedic Planetary Hora */}
      <section className="rounded-3xl bg-[#141029]/90 border border-[#C9A84C]/25 p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E8E4F0] flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#C9A84C]" />
              {isHi ? "आज की वैदिक ग्रह होरा (Planetary Hora)" : "Today's Vedic Planetary Hora"}
            </h2>
            <p className="text-xs text-[#E8E4F0]/65 mt-1">
              {isHi ? "स्थानीय सूर्योदय व सूर्यास्त से गणना की गई 12 दिन व 12 रात्रि होरा" : "12 Day & 12 Night planetary hours divided from exact local Sunrise & Sunset"}
            </p>
          </div>
          <div className="inline-flex rounded-xl bg-[#0D0B1A] p-1 border border-[#C9A84C]/25">
            <button
              type="button"
              onClick={() => setHoraTab("day")}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                horaTab === "day" ? "bg-[#C9A84C] text-[#0D0B1A]" : "text-[#E8E4F0]/75"
              }`}
            >
              {isHi ? "दिन की होरा (12)" : "Day Hora (12)"}
            </button>
            <button
              type="button"
              onClick={() => setHoraTab("night")}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
                horaTab === "night" ? "bg-[#C9A84C] text-[#0D0B1A]" : "text-[#E8E4F0]/75"
              }`}
            >
              {isHi ? "रात्रि की होरा (12)" : "Night Hora (12)"}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {(horaTab === "day" ? horas.dayHoras : horas.nightHoras).map((h, idx) => (
            <div key={idx} className={`rounded-2xl border p-3.5 ${toneClass(h.planet.tone)}`}>
              <div className="flex items-center justify-between text-sm font-bold">
                <span>{isHi ? h.planet.hi : h.planet.en}</span>
                <span className="text-xs font-mono opacity-90">{h.start} – {h.end}</span>
              </div>
              <p className="text-xs opacity-80 mt-1.5">{isHi ? h.planet.bestHi : h
