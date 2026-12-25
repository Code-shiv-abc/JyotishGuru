"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";
import {
  Sparkles, Video, Landmark, Clock, Users, CheckCircle2,
  X, MessageCircle, ShieldCheck, ScrollText, Globe, Package, ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";
import {
  CURRENCY_OPTIONS,
  PRASAD_DISPATCH_INR,
  PUJA_CATALOG,
  formatDakshina,
  generateOnlinePujaRequestId,
  submitPujaBooking,
  type CurrencyCode,
  type PujaCategory,
  type PujaItem,
} from "@/lib/pujaCatalog";

export default function PujaBookingPage() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [mode, setMode] = useState<"online" | "ayodhya">("online");
  const [currency, setCurrency] = useState<CurrencyCode>("INR");
  const [category, setCategory] = useState<"all" | PujaCategory>("all");
  const [selectedPuja, setSelectedPuja] = useState<PujaItem | null>(null);
  const [includePrasad, setIncludePrasad] = useState(true);
  const [devoteeName, setDevoteeName] = useState("");
  const [phone, setPhone] = useState("");
  const [gotra, setGotra] = useState("");
  const [city, setCity] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [notes, setNotes] = useState("");

  const activeCurrency = useMemo(
    () => CURRENCY_OPTIONS.find((c) => c.code === currency) ?? CURRENCY_OPTIONS[0],
    [currency]
  );

  const prasadFeeInr = activeCurrency.isInternational
    ? PRASAD_DISPATCH_INR.international
    : PRASAD_DISPATCH_INR.india;

  const filteredPujas = useMemo(
    () => (category === "all" ? PUJA_CATALOG : PUJA_CATALOG.filter((p) => p.category === category)),
    [category]
  );

  const baseInr = selectedPuja ? selectedPuja.basePriceInr : 0;
  const totalInr = selectedPuja ? baseInr + (includePrasad ? prasadFeeInr : 0) : 0;

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPuja || !devoteeName.trim() || !phone.trim()) return;
    const requestId = generateOnlinePujaRequestId();
    track("online_puja_request", {
      sku: selectedPuja.sku,
      mode,
      currency,
      prasad: includePrasad,
    });
    const { whatsappUrl } = submitPujaBooking({
      requestId,
      sku: selectedPuja.sku,
      pujaName: isHi ? selectedPuja.nameHi : selectedPuja.nameEn,
      mode,
      withSamagri: mode === "ayodhya",
      includePrasad,
      currency,
      estimatedInr: totalInr,
      devoteeName: devoteeName.trim(),
      phone: phone.trim(),
      gotra: gotra.trim(),
      city: city.trim() || activeCurrency.labelEn,
      preferredDate,
      notes: notes.trim(),
    });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="w-full min-w-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24 sm:py-14 space-y-7">
      {/* Hero & NRI Region Selector */}
      <section className="rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-6 sm:p-8 shadow-sm space-y-5">
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[var(--color-brand-soft)] text-[var(--color-brand)] border border-[#dfbfc4]">
            <Sparkles className="w-3.5 h-3.5" />
            {isHi ? "अयोध्या धाम से लाइव • आचार्य श्री रविन्द्र शुक्ल शास्त्री" : "Live from Ayodhya Dham • Acharya Shri Ravindra Shukla Shastri"}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[var(--color-text)] leading-tight">
            {isHi ? "ऑनलाइन ई-पूजा एवं अयोध्या संकल्प अनुष्ठान" : "Live Online E-Puja & Ayodhya Sankalp"}
          </h1>
          <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
            {isHi
              ? "भारत एवं विदेश (USA, UK, UAE, Canada) से लाइव वीडियो ई-पूजा या आपके नाम-गोत्र से अयोध्या धाम में शास्त्रीय अनुष्ठान — वैकल्पिक अयोध्या प्रसाद डिस्पैच के साथ।"
              : "Join live via Zoom/WhatsApp Video or book a Name & Gotra Sankalp Anushthan performed in Ayodhya Dham — serving Pan-India & NRI families worldwide with optional Prasad dispatch."}
          </p>
        </div>

        {/* Pan-India + NRI Currency & Timezone Selector */}
        <div className="rounded-2xl bg-[var(--color-surface-tint)] border border-[var(--color-border)] p-3.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-bold text-[var(--color-brand)]">
              <Globe className="w-3.5 h-3.5" />
              {isHi ? "अपना क्षेत्र एवं मुद्रा चुनें (Pan-India & NRI):" : "Select Region & Currency (Pan-India & NRI):"}
            </span>
            <span className="text-[11px] text-[var(--color-text-muted)]">
              {isHi ? `समय क्षेत्र: ${activeCurrency.tzHint}` : `Timezone: ${activeCurrency.tzHint}`}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {CURRENCY_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => setCurrency(opt.code)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold border transition ${
                  currency === opt.code
                    ? "btn-primary border-transparent"
                    : "bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[var(--color-brand)]"
                }`}
              >
                {isHi ? opt.labelHi : opt.labelEn}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Mode Online / Ayodhya Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {([
            { id: "online", icon: Video, en: "Live Online Video E-Puja", hi: "लाइव ऑनलाइन वीडियो ई-पूजा", subEn: "Join live on Zoom / WhatsApp from India or abroad", subHi: "भारत या विदेश से Zoom / WhatsApp वीडियो पर लाइव जुड़ें" },
            { id: "ayodhya", icon: Landmark, en: "Ayodhya Dham Sankalp Anushthan", hi: "अयोध्या धाम संकल्प अनुष्ठान", subEn: "Performed in Ayodhya with your Name & Gotra + Video Clips", subHi: "आपके नाम-गोत्र से अयोध्या में अनुष्ठान + वीडियो क्लिप्स" },
          ] as const).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMode(m.id)}
              className={`text-left p-4 rounded-2xl border transition ${
                mode === m.id
                  ? "bg-[var(--color-brand-soft)] border-[var(--color-brand)] shadow-sm"
                  : "bg-[var(--color-surface-tint)] border-[var(--color-border)] hover:border-[var(--color-brand)]"
              }`}
            >
              <div className="flex items-center gap-2 font-bold text-sm text-[var(--color-brand)]">
                <m.icon className="w-4 h-4 shrink-0" />
                <span>{isHi ? m.hi : m.en}</span>
              </div>
              <p className="text-xs text-[var(--color-text-muted)] mt-1">{isHi ? m.subHi : m.subEn}</p>
            </button>
          ))}
        </div>

        {/* Cross-link to Doorstep Pandit Hub + Trust Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--color-border)] text-xs">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-semibold text-[var(--color-success)]">
            <span className="inline-flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> {isHi ? "कोई अग्रिम शुल्क नहीं — मुहूर्त पुष्टि के बाद दक्षिणा" : "Zero Upfront Fee — Pay After Muhurat Confirmation"}</span>
            <span className="inline-flex items-center gap-1"><Package className="w-4 h-4" /> {isHi ? "अयोध्या प्रसाद कूरियर उपलब्ध" : "Optional Ayodhya Prasad Dispatch"}</span>
          </div>
          <Link href="/book-pandit" className="inline-flex items-center gap-1 font-bold text-[var(--color-brand)] hover:underline">
            {isHi ? "घर पर पंडित जी बुलाएँ (Pan-India)" : "Need an In-Person Pandit at Home? Book Doorstep"}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2 text-xs">
        {([
          ["all", "All Pujas (12)", "सभी पूजाएँ (12)"],
          ["sanskar", "Home & Sanskar", "गृह एवं संस्कार"],
          ["health", "Shiv & Devotion", "शिव एवं भक्ति"],
          ["dosha", "Dosha Nivaran", "दोष निवारण"],
          ["prosperity", "Business & Prosperity", "व्यापार एवं समृद्धि"],
        ] as const).map(([id, en, hi]) => (
          <button
            key={id}
            type="button"
            onClick={() => setCategory(id)}
            className={`px-4 py-2 rounded-full font-bold border transition ${
              category === id
                ? "btn-primary border-transparent"
                : "bg-[var(--color-surface)] text-[var(--color-brand)] border-[var(--color-border)] hover:border-[var(--color-brand)]"
            }`}
          >
            {isHi ? hi : en}
          </button>
        ))}
      </div>

      {/* Puja Cards Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPujas.map((puja) => (
          <article key={puja.sku} className="rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4 hover:border-[var(--color-brand)] transition">
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[var(--color-text)] leading-snug">
                  {isHi ? puja.nameHi : puja.nameEn}
                </h2>
                <span className="shrink-0 px-2.5 py-1 rounded-full text-xs font-bold bg-[var(--color-success-bg)] text-[var(--color-success)] border border-[#b7d9c7]">
                  {formatDakshina(puja.basePriceInr, currency)}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                {isHi ? puja.shortHi : puja.shortEn}
              </p>
              <div className="flex flex-wrap gap-3 pt-1 text-xs font-medium text-[var(--color-accent-text)]">
                <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {isHi ? puja.durationHi : puja.durationEn}</span>
                <span className="inline-flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {puja.pandits} {isHi ? "वैदिक पंडित" : puja.pandits > 1 ? "Vedic Pandits" : "Vedic Pandit"}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedPuja(puja)}
              className="btn-primary w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
            >
              <ScrollText className="w-4 h-4" />
              {isHi ? "विधि, दक्षिणा व बुकिंग देखें" : "View Vidhi, Dakshina & Book"}
            </button>
          </article>
        ))}
      </section>

      {/* Booking & Itemized Quote Modal */}
      {selectedPuja && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl max-w-2xl w-full p-5 sm:p-7 max-h-[90vh] overflow-y-auto shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-3">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[var(--color-brand)]">
                  {isHi ? selectedPuja.nameHi : selectedPuja.nameEn}
                </h2>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                  {mode === "ayodhya"
                    ? (isHi ? "अयोध्या धाम संकल्प अनुष्ठान" : "Ayodhya Dham Sankalp Anushthan")
                    : (isHi ? "लाइव ऑनलाइन वीडियो ई-पूजा" : "Live Online Video E-Puja")} • {activeCurrency.tzHint}
                </p>
              </div>
              <button type="button" onClick={() => setSelectedPuja(null)} className="p-2 rounded-full bg-[var(--color-surface-tint)] text-[var(--color-text)]" aria-label="Close">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Samagri / Vidhi Preview */}
            <div className="rounded-2xl bg-[var(--color-surface-tint)] border border-[var(--color-border)] p-3.5 space-y-2">
              <div className="text-xs font-bold text-[var(--color-brand)]">
                {isHi ? "पूजा सामग्री एवं विधि विवरण:" : "Samagri & Ritual Inclusions:"}
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[var(--color-text)]">
                {(isHi ? selectedPuja.samagriHi : selectedPuja.samagriEn).map((item, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-success)] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Itemized Dakshina Breakdown (A02) */}
            <div className="rounded-2xl bg-[var(--color-brand-soft)]/50 border border-[var(--color-border)] p-3.5 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span>{isHi ? "आधार ऑनलाइन / अयोध्या दक्षिणा:" : "Base Online / Ayodhya Dakshina:"}</span>
                <strong>{formatDakshina(baseInr, currency)}</strong>
              </div>
              <div className="flex justify-between">
                <span>{isHi ? "अयोध्या अभिमंत्रित प्रसाद डिस्पैच:" : "Ayodhya Energized Prasad Dispatch:"}</span>
                <strong>{includePrasad ? `+${formatDakshina(prasadFeeInr, currency)}` : (isHi ? "वैकल्पिक (₹0)" : "Not selected")}</strong>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-[var(--color-border)] text-sm font-bold text-[var(--color-brand)]">
                <span>{isHi ? "कुल सांकेतिक दक्षिणा:" : "Indicative Total:"}</span>
                <span>
                  {formatDakshina(totalInr, currency)}
                  {currency !== "INR" && <span className="text-[11px] font-normal text-[var(--color-text-muted)]"> (≈ ₹{totalInr.toLocaleString("en-IN")})</span>}
                </span>
              </div>
            </div>

            <form onSubmit={handleConfirmBooking} className="space-y-3 text-xs">
              <label className="flex items-center justify-between p-3 rounded-xl bg-[var(--color-surface-tint)] border border-[var(--color-border)] cursor-pointer">
                <span className="font-semibold text-[var(--color-text)]">
                  {isHi
                    ? `अयोध्या प्रसाद कूरियर द्वारा मँगवाएँ (+${formatDakshina(prasadFeeInr, currency)})`
                    : `Dispatch Ayodhya Energized Prasad (+${formatDakshina(prasadFeeInr, currency)})`}
                </span>
                <input type="checkbox" checked={includePrasad} onChange={(e) => setIncludePrasad(e.target.checked)} className="w-4 h-4 accent-[#7A1F2B]" />
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1">
                  <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "आपका नाम *" : "Your Name *"}</span>
                  <input required type="text" value={devoteeName} onChange={(e) => setDevoteeName(e.target.value)} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2" />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "WhatsApp नंबर (कंट्री कोड सहित) *" : "WhatsApp Number (with Country Code) *"}</span>
                  <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={currency === "INR" ? "+91 98XXXXXXXX" : "+1 / +44 / +971 ..."} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2" />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "गोत्र (वैकल्पिक)" : "Gotra (Optional)"}</span>
                  <input type="text" value={gotra} onChange={(e) => setGotra(e.target.value)} placeholder={isHi ? "जैसे: भारद्वाज / कश्यप" : "e.g. Bharadwaj / Kashyap"} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2" />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "संभावित तिथि" : "Preferred Date"}</span>
                  <input type="date" value={preferredDate} onChange={(e) => setPreferredDate(e.target.value)} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2" />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1">
                  <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "शहर एवं देश (मुहूर्त समय हेतु)" : "City & Country (For Timezone)"}</span>
                  <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Mumbai / New Jersey / London / Dubai" className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2" />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "विशेष विवरण (वैकल्पिक)" : "Notes / Sankalp Names (Optional)"}</span>
                  <input type="text" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={isHi ? "परिवार के सदस्यों के नाम या समय..." : "Family member names or preferred slot..."} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2" />
                </label>
              </div>

              <button type="submit" className="btn-primary w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2">
                <MessageCircle className="w-4 h-4" />
                {isHi ? "WhatsApp पर ऑनलाइन पूजा व मुहूर्त कन्फर्म करें" : "Confirm Online Puja & Muhurat on WhatsApp"}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
// END OF FILE
