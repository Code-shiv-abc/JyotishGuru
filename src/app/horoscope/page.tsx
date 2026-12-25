"use client";

import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  Sunrise,
  Sunset,
  Moon,
  Sparkles,
  Clock,
  ShieldAlert,
  Star,
  X,
  Compass,
  Sun,
  Share2,
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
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
import dynamic from "next/dynamic";
const UpcomingEventsAndHora = dynamic(() => import("@/components/astrology/UpcomingEventsAndHora"), {
  ssr: false,
});
import DynamicIndiaCityPicker from "@/components/astrology/DynamicIndiaCityPicker";

const getTodayIST = () => new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10);

const shiftDate = (iso: string, deltaDays: number) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + deltaDays)).toISOString().slice(0, 10);
};

export default function HoroscopePage() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [dateStr, setDateStr] = useState("");
  const [selectedCity, setSelectedCity] = useState<PanchangCity>(PANCHANG_CITIES[0]);
  const [tradition, setTradition] = useState<MasaTradition>("purnimanta");
  const [choghadiyaTab, setChoghadiyaTab] = useState<"day" | "night">("day");
  const [selectedRashi, setSelectedRashi] = useState<RashiTransitPrediction | null>(null);

  useEffect(() => {
    setDateStr(getTodayIST());
  }, []);

  const report = useMemo(
    () => (dateStr ? computeDailyPanchang(dateStr, selectedCity) : null),
    [dateStr, selectedCity]
  );

  if (!report) {
    return (
      <div className="min-h-screen bg-[var(--color-bg)] pt-28 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-8 text-center text-sm text-[var(--color-text-muted)]">
          {isHi ? "आज का दृक् पंचांग एवं राशिफल तैयार हो रहा है..." : "Loading today's Drik Panchang & Rashifal..."}
        </div>
      </div>
    );
  }
  const activeMasa =
    tradition === "amanta"
      ? isHi
        ? `${report.samvat.amantaHi} (अमांत)`
        : `${report.samvat.amantaEn} (Amanta)`
      : isHi
        ? `${report.samvat.purnimantaHi} (पूर्णिमांत)`
        : `${report.samvat.purnimantaEn} (Purnimanta)`;

  const qBadge = (q: string) =>
    q === "best"
      ? "bg-[#E9F4EE] text-[#1F6B47] border-[#B9DCC9]"
      : q === "good"
        ? "bg-[#F8EFE0] text-[#855D14] border-[#E4CFA8]"
        : q === "avoid"
          ? "bg-[#FCE8E5] text-[#B3261E] border-[#F0BDB6]"
          : "bg-[var(--color-surface-tint)] text-[var(--color-text)] border-[var(--color-border)]";

  const shareUrl = `https://wa.me/?text=${encodeURIComponent(
    isHi
      ? `🙏 *आज का दृक पंचांग* (${dateStr} • ${report.city.nameHi})\nविक्रम संवत् ${report.samvat.vikramSamvat} | ${activeMasa}\n🌙 ${report.paksha.hi} ${report.tithi.hi} (तक ${report.tithi.endTime})\n⭐ नक्षत्र: ${report.nakshatra.hi}\n✨ अभिजित: ${report.auspicious.abhijitMuhurat}\n⚠ राहु काल: ${report.inauspicious.rahuKaal}\n— आचार्य श्री रविन्द्र शुक्ल शास्त्री (अयोध्या धाम)\n🔗 https://jyotish-guru.vercel.app/horoscope`
      : `🙏 *Today's Drik Panchang* (${dateStr} • ${report.city.nameEn})\nVikram Samvat ${report.samvat.vikramSamvat} | ${activeMasa}\n🌙 ${report.paksha.en} ${report.tithi.en} (upto ${report.tithi.endTime})\n⭐ Nakshatra: ${report.nakshatra.en}\n✨ Abhijit: ${report.auspicious.abhijitMuhurat}\n⚠ Rahu Kaal: ${report.inauspicious.rahuKaal}\n— Acharya Shri Ravindra Shukla Shastri (Ayodhya Dham)\n🔗 https://jyotish-guru.vercel.app/horoscope`
  )}`;

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] pt-24 pb-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Hero & Dynamic Controls */}
        <section className="rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sm:p-7 shadow-sm space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[var(--color-brand-soft)] text-[var(--color-brand)]">
                  <Sparkles className="w-3.5 h-3.5" />
                  {isHi
                    ? `विक्रम संवत् ${report.samvat.vikramSamvat} • शक ${report.samvat.shakaSamvat}`
                    : `Vikram Samvat ${report.samvat.vikramSamvat} • Shaka ${report.samvat.shakaSamvat}`}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--color-surface-tint)] text-[var(--color-text)] border border-[var(--color-border)]">
                  {isHi ? `मास: ${activeMasa}` : `Masa: ${activeMasa}`}
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--color-text)] leading-tight">
                {isHi ? "दैनिक दृक पंचांग, पर्व एवं राशिफल" : "Daily Drik Panchang, Festivals & Horoscope"}
              </h1>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] mt-1.5">
                {isHi
                  ? `आचार्य श्री रविन्द्र शुक्ल शास्त्री (अयोध्या धाम) • ${report.city.nameHi} (${report.city.tzLabel})`
                  : `Acharya Shri Ravindra Shukla Shastri (Ayodhya Dham) • ${report.city.nameEn} (${report.city.tzLabel})`}
              </p>
            </div>

            {/* Date Stepper + Share */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div className="inline-flex items-center rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] p-1">
                <button
                  type="button"
                  onClick={() => setDateStr((d) => shiftDate(d, -1))}
                  aria-label="Previous day"
                  className="p-1.5 rounded-lg hover:bg-[var(--color-surface-tint)] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="inline-flex items-center gap-1.5 px-2">
                  <Calendar className="w-3.5 h-3.5 text-[var(--color-brand)]" />
                  <input
                    type="date"
                    value={dateStr}
                    onChange={(e) => e.target.value && setDateStr(e.target.value)}
                    aria-label="Select date"
                    className="bg-transparent text-xs sm:text-sm font-bold text-[var(--color-text)] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setDateStr((d) => shiftDate(d, 1))}
                  aria-label="Next day"
                  className="p-1.5 rounded-lg hover:bg-[var(--color-surface-tint)] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => setDateStr(getTodayIST())}
                className="px-3 py-2 rounded-xl bg-[var(--color-surface-tint)] border border-[var(--color-border)] text-xs font-bold text-[var(--color-brand)] cursor-pointer active:scale-95 transition"
              >
                {isHi ? "आज" : "Today"}
              </button>
              <a
                href={shareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#2F6B4F] text-white text-xs font-bold active:scale-95 transition"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{isHi ? "शेयर" : "Share"}</span>
              </a>
            </div>
          </div>

          <DynamicIndiaCityPicker value={selectedCity} onChange={setSelectedCity} isHi={isHi} />
        </section>

        <PersonalWelcomeBar
          report={report}
          selectedCity={selectedCity}
          isHi={isHi}
          onApplySavedCity={setSelectedCity}
          onTraditionChange={setTradition}
        />
        <LiveStatusAndDishaBar report={report} isHi={isHi} />

        {/* Sun/Moon & 5 Panchang Angas */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-5 space-y-4">
            <h2 className="font-serif text-xl font-bold flex items-center gap-2">
              <Sun className="w-5 h-5 text-[var(--color-brand)]" />
              {isHi ? "सूर्योदय एवं चन्द्रोदय" : "Sun & Moon"}
            </h2>
            <div className="grid grid-cols-2 gap-2.5 text-sm">
              {[
                { icon: Sunrise, l: isHi ? "सूर्योदय" : "Sunrise", v: report.sunrise },
                { icon: Sunset, l: isHi ? "सूर्यास्त" : "Sunset", v: report.sunset },
                { icon: Moon, l: isHi ? "चन्द्रोदय" : "Moonrise", v: report.moonrise },
                { icon: Moon, l: isHi ? "चन्द्रास्त" : "Moonset", v: report.moonset },
              ].map((r, i) => (
                <div key={i} className="p-3 rounded-2xl bg-[var(--color-surface-tint)] border border-[var(--color-border)]">
                  <div className="text-[11px] font-semibold text-[var(--color-accent-text)] flex items-center gap-1">
                    <r.icon className="w-3.5 h-3.5" /> {r.l}
                  </div>
                  <div className="font-bold mt-1">{r.v}</div>
                </div>
              ))}
            </div>
            <div className="text-xs text-[var(--color-text-muted)] flex justify-between pt-2 border-t border-[var(--color-border)]">
              <span>{isHi ? "सूर्य:" : "Sun:"} <strong className="text-[var(--color-brand)]">{isHi ? report.sunRashi.hi : report.sunRashi.en.split(" ")[0]}</strong></span>
              <span>{isHi ? "चन्द्र:" : "Moon:"} <strong className="text-[var(--color-brand)]">{isHi ? report.moonRashi.hi : report.moonRashi.en.split(" ")[0]}</strong></span>
            </div>
          </div>

          <div className="lg:col-span-2 rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-5">
            <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
              <h2 className="font-serif text-xl font-bold flex items-center gap-2">
                <Compass className="w-5 h-5 text-[var(--color-brand)]" />
                {isHi ? "पंचांग के पाँच अंग" : "Five Panchang Angas"}
              </h2>
              <span className="text-xs font-semibold text-[var(--color-accent-text)]">
                {isHi ? `लाहिड़ी अयनांश: ${report.ayanamshaDeg}` : `Lahiri Ayanamsha: ${report.ayanamshaDeg}`}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-sm">
              {[
                { k: isHi ? "वार एवं पक्ष" : "Vara & Paksha", v: isHi ? report.vara.hi : report.vara.en, s: isHi ? report.paksha.hi : report.paksha.en },
                { k: isHi ? "तिथि (उदया)" : "Tithi (Udaya)", v: isHi ? report.tithi.hi : report.tithi.en, s: `${isHi ? "तक:" : "Upto:"} ${report.tithi.endTime}` },
                { k: isHi ? "नक्षत्र एवं चरण" : "Nakshatra", v: `${isHi ? report.nakshatra.hi : report.nakshatra.en} (P${report.nakshatra.pada})`, s: `${isHi ? "तक:" : "Upto:"} ${report.nakshatra.endTime}` },
                { k: isHi ? "योग" : "Yoga", v: isHi ? report.yoga.hi : report.yoga.en, s: `${isHi ? "तक:" : "Upto:"} ${report.yoga.endTime}` },
                { k: isHi ? "करण" : "Karana", v: isHi ? report.karana.hi : report.karana.en, s: `${isHi ? "तक:" : "Upto:"} ${report.karana.endTime}` },
              ].map((a, i) => (
                <div key={i} className={`p-3.5 rounded-2xl bg-[var(--color-surface-tint)] border border-[var(--color-border)] ${i === 4 ? "sm:col-span-2" : ""}`}>
                  <div className="text-[11px] font-bold text-[var(--color-accent-text)]">{a.k}</div>
                  <div className="font-bold text-base mt-0.5">{a.v}</div>
                  <div className="text-xs font-semibold text-[#2F6B4F] mt-0.5">{a.s}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Muhurat & Ashubh Kaal */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5 text-sm">
          <div className="rounded-3xl bg-[#E9F4EE] border border-[#B9DCC9] p-5 space-y-2.5">
            <h2 className="font-serif text-xl font-bold text-[#1F6B47] flex items-center gap-2">
              <Clock className="w-5 h-5" /> {isHi ? "शुभ मुहूर्त" : "Auspicious Muhurat"}
            </h2>
            {[
              [isHi ? "ब्रह्म मुहूर्त" : "Brahma Muhurat", report.auspicious.brahmaMuhurat],
              [isHi ? "अभिजित मुहूर्त" : "Abhijit Muhurat", report.auspicious.abhijitMuhurat],
              [isHi ? "विजय मुहूर्त" : "Vijay Muhurat", report.auspicious.vijayMuhurat],
              [isHi ? "गोधूलि मुहूर्त" : "Godhuli Muhurat", report.auspicious.godhuliMuhurat],
            ].map(([l, v], i) => (
              <div key={i} className="flex justify-between py-1.5 border-b border-[#B9DCC9] last:border-0">
                <span className="text-[#2E1F1A]">{l}</span>
                <span className="font-bold text-[#1F6B47]">{v}</span>
              </div>
            ))}
          </div>

          <div className="rounded-3xl bg-[#FCE8E5] border border-[#F0BDB6] p-5 space-y-2.5">
            <h2 className="font-serif text-xl font-bold text-[#B3261E] flex items-center gap-2">
              <ShieldAlert className="w-5 h-5" /> {isHi ? "अशुभ काल (वर्ज्य समय)" : "Inauspicious Timings"}
            </h2>
            {[
              [isHi ? "राहु काल" : "Rahu Kaal", report.inauspicious.rahuKaal],
              [isHi ? "यमगण्ड काल" : "Yamaganda Kaal", report.inauspicious.yamaganda],
              [isHi ? "गुलिक काल" : "Gulika Kaal", report.inauspicious.gulika],
            ].map(([l, v], i) => (
              <div key={i} className="flex justify-between py-1.5 border-b border-[#F0BDB6] last:border-0">
                <span className="text-[#2E1F1A]">{l}</span>
                <span className="font-bold text-[#B3261E]">{v}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Choghadiya */}
        <section className="rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
            <h2 className="font-serif text-2xl font-bold">{isHi ? "आज का चौघड़िया मुहूर्त" : "Today's Choghadiya"}</h2>
            <div className="inline-flex rounded-full bg-[var(--color-surface-tint)] p-1 border border-[var(--color-border)] text-xs font-bold self-start">
              <button
                type="button"
                onClick={() => setChoghadiyaTab("day")}
                className={`px-4 py-1.5 rounded-full cursor-pointer ${choghadiyaTab === "day" ? "bg-[var(--color-brand)] text-white" : "text-[var(--color-text-muted)]"}`}
              >
                {isHi ? "दिन (Day)" : "Day"}
              </button>
              <button
                type="button"
                onClick={() => setChoghadiyaTab("night")}
                className={`px-4 py-1.5 rounded-full cursor-pointer ${choghadiyaTab === "night" ? "bg-[var(--color-brand)] text-white" : "text-[var(--color-text-muted)]"}`}
              >
                {isHi ? "रात्रि (Night)" : "Night"}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {(choghadiyaTab === "day" ? report.dayChoghadiya : report.nightChoghadiya).map((slot, i) => (
              <div key={i} className={`rounded-2xl border p-3.5 ${qBadge(slot.quality)}`}>
                <div className="font-bold text-sm">{isHi ? slot.nameHi : slot.nameEn}</div>
                <div className="text-xs opacity-90 mt-1 font-mono">{slot.start} – {slot.end}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 12 Rashi Grid (Sanskrit Medallions — Zero OS Purple Emojis) */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">
            {isHi ? "आज का राशिफल (चन्द्र गोचर)" : "Daily Horoscope (Live Chandra Gochara)"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {report.horoscopes.map((item) => (
              <button
                key={item.rashi.id}
                type="button"
                onClick={() => setSelectedRashi(item)}
                className="text-left rounded-3xl bg-[var(--color-surface)] hover:border-[var(--color-brand)] border border-[var(--color-border)] p-4 sm:p-5 transition active:scale-[0.98] cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-full bg-[var(--color-brand-soft)] border border-[var(--color-border)] text-[var(--color-brand)] font-serif font-bold text-base flex items-center justify-center shrink-0">
                      {item.rashi.hi.slice(0, 1)}
                    </span>
                    <div className="min-w-0">
                      <div className="font-serif text-base font-bold group-hover:text-[var(--color-brand)] truncate">
                        {isHi ? item.rashi.hi : item.rashi.en}
                      </div>
                      <div className="text-xs font-semibold text-[var(--color-accent-text)]">
                        {isHi ? `गोचर भाव ${item.transitHouse}` : `Transit House ${item.transitHouse}`}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-0.5 text-[#E8871E] shrink-0">
                    {Array.from({ length: item.score }).map((_, s) => (
                      <Star key={s} className="w-3.5 h-3.5 fill-[#E8871E]" />
                    ))}
                  </div>
                </div>
                {item.isChandrashtama && (
                  <span className="inline-block mt-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FCE8E5] text-[#B3261E] border border-[#F0BDB6]">
                    {isHi ? "चन्द्राष्टम सावधानी" : "Chandrashtama Caution"}
                  </span>
                )}
                <p className="text-xs text-[var(--color-text-muted)] mt-2.5 line-clamp-2 leading-relaxed">
                  {isHi ? item.summaryHi : item.summaryEn}
                </p>
              </button>
            ))}
          </div>
        </section>

        <UpcomingEventsAndHora
          dateStr={dateStr}
          city={selectedCity}
          isHi={isHi}
          onSelectDate={(d) => {
            setDateStr(d);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        />
      </div>

      {/* 4-Pillar Rashi Modal */}
      {selectedRashi && (
        <div
          className="fixed inset-0 z-50 bg-[#2E1F1A]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedRashi(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl max-w-xl w-full p-6 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[var(--color-brand)]">
                  {isHi ? selectedRashi.rashi.hi : selectedRashi.rashi.en}
                </h3>
                <p className="text-xs text-[var(--color-text-muted)]">
                  {isHi ? `आज का चन्द्र गोचर — भाव ${selectedRashi.transitHouse}` : `Today's Moon Transit — House ${selectedRashi.transitHouse}`}
                  </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRashi(null)}
                className="p-2 rounded-full bg-[var(--color-surface-tint)] text-[var(--color-text)] cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {[
                [isHi ? "करियर एवं धन" : "Career & Finance", isHi ? selectedRashi.careerHi : selectedRashi.careerEn],
                [isHi ? "प्रेम एवं परिवार" : "Love & Family", isHi ? selectedRashi.loveHi : selectedRashi.loveEn],
                [isHi ? "स्वास्थ्य" : "Health", isHi ? selectedRashi.healthHi : selectedRashi.healthEn],
                [isHi ? "वैदिक उपाय" : "Vedic Remedy", isHi ? selectedRashi.remedyHi : selectedRashi.remedyEn],
              ].map(([t, b], i) => (
                <div key={i} className="p-3.5 rounded-2xl bg-[var(--color-surface-tint)] border border-[var(--color-border)]">
                  <div className="font-bold text-[var(--color-brand)]">{t}</div>
                  <p className="text-[var(--color-text)] mt-1 leading-relaxed">{b}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <Link href="/book" className="btn-primary flex-1 py-2.5 px-4 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5">
                <span>{isHi ? "आचार्य जी से परामर्श लें" : "Consult Acharya Ji"}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link href="/puja" className="flex-1 py-2.5 px-4 rounded-full bg-[var(--color-brand-soft)] text-[var(--color-brand)] text-xs font-bold inline-flex items-center justify-center">
                {isHi ? "ग्रह शांति ई-पूजन" : "Book Graha Shanti E-Puja"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
// END OF FILE
