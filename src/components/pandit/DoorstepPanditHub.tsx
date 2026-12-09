"use client";

import Link from "next/link";
import { useState } from "react";
import { MapPin, ShieldCheck, CalendarCheck, PackageCheck, Users, ArrowRight, Sparkles } from "lucide-react";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";
import {
  DOORSTEP_CITIES,
  DOORSTEP_RITUALS,
  getPanditCity,
  submitDoorstepPanditBooking,
} from "@/lib/panditCities";

export default function DoorstepPanditHub({ initialCitySlug }: { initialCitySlug?: string }) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const cityObj = getPanditCity(initialCitySlug) || DOORSTEP_CITIES[0];
  const [selectedSku, setSelectedSku] = useState(DOORSTEP_RITUALS[0].sku);
  const [withSamagri, setWithSamagri] = useState(true);
  const [panditCount, setPanditCount] = useState(1);
  const [letAcharyaDecideDate, setLetAcharyaDecideDate] = useState(false);
  const [preferredDate, setPreferredDate] = useState("");
  const [area, setArea] = useState("");
  const [yajmanName, setYajmanName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const activeRitual = DOORSTEP_RITUALS.find((r) => r.sku === selectedSku) || DOORSTEP_RITUALS[0];
  const extraPanditCost = Math.max(0, panditCount - activeRitual.defaultPandits) * 1500;
  const estimatedDakshina = activeRitual.dakshinaMin + (withSamagri ? activeRitual.samagriAddon : 0) + extraPanditCost;

  const handleRitualChange = (sku: string) => {
    setSelectedSku(sku);
    const found = DOORSTEP_RITUALS.find((r) => r.sku === sku);
    if (found) setPanditCount(found.defaultPandits);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!yajmanName.trim() || !phone.trim()) return;
    setSubmitting(true);
    try {
      const waUrl = await submitDoorstepPanditBooking({
        cityName: cityObj.nameEn,
        area: area.trim(),
        ritualName: activeRitual.nameEn,
        sku: activeRitual.sku,
        panditCount,
        withSamagri,
        letAcharyaDecideDate,
        preferredDate,
        yajmanName: yajmanName.trim(),
        phone: phone.trim(),
        estimatedDakshina,
      });
      window.open(waUrl, "_blank", "noopener,noreferrer");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-28 space-y-8">
      {/* Hero Banner */}
      <section className="rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-6 sm:p-8 shadow-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2F6B4F]/10 text-[#2F6B4F] text-xs font-bold mb-3">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>
            {isHi
              ? "आचार्य श्री रविन्द्र शुक्ल शास्त्री (अयोध्या धाम) द्वारा प्रमाणित पंडित"
              : "Verified by Acharya Shri Ravindra Shukla Shastri (Ayodhya Dham)"}
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[var(--color-text)] leading-tight">
          {initialCitySlug
            ? isHi
              ? `${cityObj.nameHi} में घर पर वैदिक पंडित बुक करें`
              : `Book Verified Vedic Pandit in ${cityObj.nameEn}`
            : isHi
              ? "घर पर पूजन हेतु प्रमाणित वैदिक पंडित बुक करें"
              : "Book a Verified Vedic Pandit at Your Doorstep"}
        </h1>

        <p className="mt-3 text-sm sm:text-base text-[var(--color-text-muted)] max-w-3xl leading-relaxed">
          {isHi
            ? `${cityObj.travelNoteHi} बुकिंग की पुष्टि के बाद ही दक्षिणा दें — शून्य अग्रिम शुल्क।`
            : `${cityObj.travelNoteEn} Zero upfront payment — confirm Muhurat & Samagri first.`}
        </p>

        {/* Cross-link to E-Puja so both stay 100% separate */}
        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--color-surface-tint)] text-[var(--color-text)] font-semibold">
            <CalendarCheck className="w-3.5 h-3.5 text-[var(--color-brand)]" />
            {isHi ? cityObj.leadTimeHi : cityObj.leadTimeEn}
          </span>
          <Link
            href="/puja"
            className="inline-flex items-center gap-1 text-[var(--color-brand)] font-bold underline underline-offset-4 hover:opacity-80"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {isHi ? "उत्तर प्रदेश के बाहर हैं? ऑनलाइन ई-पूजन देखें →" : "Outside UP? Book Live Online E-Puja instead →"}
          </Link>
        </div>
      </section>

      {/* Crawl-friendly City Switcher (Links directly to /book-pandit/[city] for SEO & GEO) */}
      <section aria-label="Cities served">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-text)] mb-2.5 flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5" />
          {isHi ? "अपना शहर चुनें (घर पर पंडित सेवा)" : "Select Your City (Doorstep Pandit Service)"}
        </p>
        <div className="flex flex-wrap gap-2">
          {DOORSTEP_CITIES.map((c) => {
            const active = c.slug === cityObj.slug;
            return (
              <Link
                key={c.slug}
                href={`/book-pandit/${c.slug}`}
                className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold border transition active:scale-95 ${
                  active
                    ? "bg-[var(--color-brand)] text-white border-[var(--color-brand)] shadow-sm"
                    : "bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-brand)]"
                }`}
              >
                {isHi ? c.nameHi : c.nameEn}
              </Link>
            );
          })}
        </div>
        <p className="mt-2.5 text-xs text-[var(--color-text-muted)]">
          <strong className="text-[var(--color-text)]">{isHi ? "प्रमुख क्षेत्र: " : "Key areas covered: "}</strong>
          {(isHi ? cityObj.areasHi : cityObj.areasEn).join(" • ")}
        </p>
      </section>

      {/* Main 2-Column Booking Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Ritual Picker */}
        <div className="lg:col-span-7 space-y-3">
          <h2 className="font-serif text-xl font-bold text-[var(--color-text)]">
            {isHi ? "1. पूजन / संस्कार चुनें" : "1. Choose Home Ritual / Sanskar"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {DOORSTEP_RITUALS.map((r) => {
              const selected = r.sku === selectedSku;
              return (
                <button
                  key={r.sku}
                  type="button"
                  onClick={() => handleRitualChange(r.sku)}
                  className={`text-left p-4 rounded-2xl border transition active:scale-[0.98] cursor-pointer ${
                    selected
                      ? "bg-[var(--color-brand-soft)] border-[var(--color-brand)] ring-1 ring-[var(--color-brand)]"
                      : "bg-[var(--color-surface)] border-[var(--color-border)] hover:border-[var(--color-brand)]/50"
                  }`}
                >
                  <p className="font-serif font-bold text-base text-[var(--color-text)]">
                    {isHi ? r.nameHi : r.nameEn}
                  </p>
                  <div className="mt-2 flex items-center justify-between text-xs text-[var(--color-text-muted)]">
                    <span>{isHi ? r.durationHi : r.durationEn}</span>
                    <span className="font-bold text-[var(--color-brand)]">
                      ₹{r.dakshinaMin.toLocaleString("en-IN")}+
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Doorstep Logistics & Instant Confirmation Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sm:p-6 shadow-sm space-y-4"
        >
          <h2 className="font-serif text-xl font-bold text-[var(--color-text)]">
            {isHi ? "2. घर का विवरण व सामग्री चुनें" : "2. Home Details & Samagri"}
          </h2>

          {/* Samagri Toggle */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setWithSamagri(true)}
              className={`p-3 rounded-xl border text-left text-xs font-bold transition cursor-pointer ${
                withSamagri
                  ? "bg-[var(--color-brand-soft)] border-[var(--color-brand)] text-[var(--color-brand)]"
                  : "bg-[var(--color-surface-tint)] border-[var(--color-border)] text-[var(--color-text-muted)]"
              }`}
            >
              <PackageCheck className="w-4 h-4 mb-1" />
              {isHi ? "सामग्री पंडित जी लाएँ" : "Pandit Brings Samagri"}
            </button>
            <button
              type="button"
              onClick={() => setWithSamagri(false)}
              className={`p-3 rounded-xl border text-left text-xs font-bold transition cursor-pointer ${
                !withSamagri
                  ? "bg-[var(--color-brand-soft)] border-[var(--color-brand)] text-[var(--color-brand)]"
                  : "bg-[var(--color-surface-tint)] border-[var(--color-border)] text-[var(--color-text-muted)]"
              }`}
            >
              <Users className="w-4 h-4 mb-1" />
              {isHi ? "सामग्री हम जुटाएँगे" : "We Arrange Samagri"}
            </button>
          </div>

          {/* Number of Pandits */}
          <div>
            <label className="block text-xs font-bold text-[var(--color-text)] mb-1.5">
              {isHi ? "पंडित जी की संख्या" : "Number of Vedic Pandits"}
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPanditCount(n)}
                  className={`py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    panditCount === n
                      ? "bg-[var(--color-brand)] text-white border-[var(--color-brand)]"
                      : "bg-[var(--color-surface-tint)] text-[var(--color-text)] border-[var(--color-border)]"
                  }`}
                >
                  {n} {isHi ? "पंडित" : n === 1 ? "Pandit" : "Pandits"}
                </button>
              ))}
            </div>
          </div>

          {/* Date or Acharya Ji Decides */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-xs font-bold text-[var(--color-brand)] cursor-pointer">
              <input
                type="checkbox"
                checked={letAcharyaDecideDate}
                onChange={(e) => setLetAcharyaDecideDate(e.target.checked)}
                className="accent-[var(--color-brand)] w-4 h-4"
              />
              <span>
                {isHi ? "आचार्य जी मेरी राशि अनुसार शुभ मुहूर्त तय करें" : "Let Acharya Ji suggest the best Shubh Muhurat"}
              </span>
            </label>
            {!letAcharyaDecideDate && (
              <input
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-sm text-[var(--color-text)]"
              />
            )}
          </div>

          <input
            type="text"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder={isHi ? `${cityObj.nameHi} में कॉलोनी / मोहल्ला` : `Colony / Locality in ${cityObj.nameEn}`}
            className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-sm text-[var(--color-text)]"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <input
              type="text"
              required
              value={yajmanName}
              onChange={(e) => setYajmanName(e.target.value)}
              placeholder={isHi ? "यजमान का नाम *" : "Your Name *"}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-sm text-[var(--color-text)]"
            />
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={isHi ? "व्हाट्सएप / फ़ोन नंबर *" : "WhatsApp / Phone *"}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--color-bg)] border border-[var(--color-border)] text-sm text-[var(--color-text)]"
            />
          </div>

          {/* Transparent Indicative Dakshina */}
          <div className="rounded-2xl bg-[var(--color-surface-tint)] border border-[var(--color-border)] p-3.5 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase text-[var(--color-accent-text)]">
                {isHi ? "अनुमानित दक्षिणा (कोई अग्रिम नहीं)" : "Indicative Dakshina (Pay After Puja)"}
              </p>
              <p className="text-xs text-[var(--color-text-muted)]">
                {isHi ? activeRitual.nameHi : activeRitual.nameEn} • {cityObj.nameEn}
              </p>
            </div>
            <span className="font-serif text-xl font-bold text-[var(--color-brand)]">
              ₹{estimatedDakshina.toLocaleString("en-IN")}+
            </span>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full py-3.5 rounded-full font-bold text-sm inline-flex items-center justify-center gap-2 active:scale-[0.98] transition cursor-pointer"
          >
            <span>{isHi ? "व्हाट्सएप पर पंडित जी बुक करें" : "Confirm Pandit on WhatsApp"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
// END OF FILE
