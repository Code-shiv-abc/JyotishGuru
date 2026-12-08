"use client";

import React, { useMemo, useState } from "react";
import {
  Sparkles, Home, Video, Landmark, Clock, Users, CheckCircle2,
  X, MessageCircle, ShieldCheck, ScrollText
} from "lucide-react";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";
import {
  DOORSTEP_CITIES,
  PUJA_CATALOG,
  submitPujaBooking,
  type PujaCategory,
  type PujaItem,
  type PujaMode,
} from "@/lib/pujaCatalog";

export default function PujaBookingPage() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [mode, setMode] = useState<PujaMode>("doorstep");
  const [category, setCategory] = useState<"all" | PujaCategory>("all");
  const [selectedPuja, setSelectedPuja] = useState<PujaItem | null>(null);
  const [withSamagri, setWithSamagri] = useState(true);
  const [devoteeName, setDevoteeName] = useState("");
  const [phone, setPhone] = useState("");
  const [gotra, setGotra] = useState("");
  const [city, setCity] = useState(DOORSTEP_CITIES[0].en);
  const [preferredDate, setPreferredDate] = useState("");
  const [notes, setNotes] = useState("");

  const filteredPujas = useMemo(
    () => (category === "all" ? PUJA_CATALOG : PUJA_CATALOG.filter((p) => p.category === category)),
    [category]
  );

  const estimatedPrice = selectedPuja
    ? selectedPuja.basePriceInr + (withSamagri && mode !== "online" ? selectedPuja.samagriAddOnInr : 0)
    : 0;

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPuja || !devoteeName.trim() || !phone.trim()) return;
    const { whatsappUrl } = submitPujaBooking({
      sku: selectedPuja.sku,
      pujaName: isHi ? selectedPuja.nameHi : selectedPuja.nameEn,
      mode,
      withSamagri: mode === "online" ? false : withSamagri,
      estimatedInr: estimatedPrice,
      devoteeName: devoteeName.trim(),
      phone: phone.trim(),
      gotra: gotra.trim(),
      city: mode === "online" ? `Online (${city || "Global / India"})` : mode === "ayodhya" ? "Ayodhya Dham Sankalp" : city,
      preferredDate,
      notes: notes.trim(),
    });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="w-full min-w-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24 sm:py-14 space-y-8">
      {/* Hero Header */}
      <section className="rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-6 sm:p-8 shadow-sm space-y-5">
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[var(--color-brand-soft)] text-[var(--color-brand)] border border-[#dfbfc4]">
            <Sparkles className="w-3.5 h-3.5" />
            {isHi ? "अयोध्या धाम वैदिक परंपरा • आचार्य श्री रविन्द्र शुक्ल शास्त्री" : "Ayodhya Dham Vedic Lineage • Acharya Shri Ravindra Shukla Shastri"}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[var(--color-text)] leading-tight">
            {isHi ? "पंडित जी एवं वैदिक पूजा बुकिंग" : "Book Verified Vedic Pandit for Puja"}
          </h1>
          <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
            {isHi
              ? "लखनऊ, गोंडा, कानपुर, अयोध्या धाम व निकटवर्ती शहरों में घर पर शास्त्रीय पूजा, अथवा विश्वभर से लाइव ऑनलाइन वीडियो ई-पूजा एवं अयोध्या संकल्प अनुष्ठान।"
              : "Authentic Shastrokta Vidhi doorstep rituals in Ayodhya, Lucknow, Gonda, Kanpur & UP, plus Live Online Video E-Puja worldwide and Ayodhya Dham Sankalp Anushthan."}
          </p>
        </div>

        {/* 3-Mode Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {([
            { id: "doorstep", icon: Home, en: "Doorstep Home Puja", hi: "घर पर पूजा (Doorstep)", subEn: "Ayodhya, Lucknow, Gonda, Kanpur & UP", subHi: "अयोध्या, लखनऊ, गोंडा, कानपुर व उ.प्र." },
            { id: "online", icon: Video, en: "Live Online Video E-Puja", hi: "लाइव ऑनलाइन वीडियो पूजा", subEn: "India & NRI Worldwide (Zoom / WhatsApp)", subHi: "भारत व विदेश (NRI) हेतु लाइव वीडियो" },
            { id: "ayodhya", icon: Landmark, en: "Ayodhya Dham Sankalp", hi: "अयोध्या धाम संकल्प अनुष्ठान", subEn: "Performed in Ayodhya with Name & Gotra", subHi: "आपके नाम-गोत्र से अयोध्या में अनुष्ठान" },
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

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 border-t border-[var(--color-border)] text-xs font-semibold text-[var(--color-success)]">
          <span className="inline-flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> {isHi ? "कोई अग्रिम शुल्क नहीं — मुहूर्त पुष्टि के बाद दक्षिणा" : "Zero Upfront Fee — Pay After Muhurat Confirmation"}</span>
          <span className="inline-flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> {isHi ? "वैकल्पिक संपूर्ण पूजा सामग्री" : "Optional Complete Puja Samagri"}</span>
        </div>
      </section>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2 text-xs">
        {([
          ["all", "All Pujas (12)", "सभी पूजाएँ (12)"],
          ["sanskar", "Home & Sanskar", "गृह एवं संस्कार"],
          ["health", "Health & Shiv Puja", "स्वास्थ्य एवं शिव पूजा"],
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
                  ₹{puja.basePriceInr.toLocaleString("en-IN")}+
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
              {isHi ? "बुकिंग व सामग्री सूची देखें" : "Book & View Samagri List"}
            </button>
          </article>
        ))}
      </section>

      {/* Booking & Samagri Modal */}
      {selectedPuja && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl max-w-2xl w-full p-5 sm:p-7 max-h-[90vh] overflow-y-auto shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] pb-4">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[var(--color-brand)]">
                  {isHi ? selectedPuja.nameHi : selectedPuja.nameEn}
                </h2>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                  {isHi ? "सांकेतिक दक्षिणा:" : "Indicative Dakshina:"}{" "}
                  <strong className="text-[var(--color-text)] text-sm">₹{estimatedPrice.toLocaleString("en-IN")}</strong>{" "}
                  ({isHi ? "कोई अग्रिम शुल्क नहीं" : "Zero upfront fee"})
                </p>
              </div>
              <button type="button" onClick={() => setSelectedPuja(null)} className="p-2 rounded-full bg-[var(--color-surface-tint)] text-[var(--color-text)]" aria-label="Close">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Samagri Checklist Preview */}
            <div className="rounded-2xl bg-[var(--color-surface-tint)] border border-[var(--color-border)] p-4 space-y-2">
              <div className="text-xs font-bold text-[var(--color-brand)]">
                {isHi ? "प्रमुख पूजा सामग्री सूची (निःशुल्क मार्गदर्शिका):" : "Essential Puja Samagri Checklist:"}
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

            {/* Booking Form */}
            <form onSubmit={handleConfirmBooking} className="space-y-3 text-xs">
              {mode !== "online" && (
                <label className="flex items-center justify-between p-3 rounded-xl bg-[var(--color-surface-tint)] border border-[var(--color-border)] cursor-pointer">
                  <span className="font-semibold text-[var(--color-text)]">
                    {isHi ? `संपूर्ण पूजा सामग्री साथ लाएं (+₹${selectedPuja.samagriAddOnInr})` : `Include Complete Puja Samagri (+₹${selectedPuja.samagriAddOnInr})`}
                  </span>
                  <input type="checkbox" checked={withSamagri} onChange={(e) => setWithSamagri(e.target.checked)} className="w-4 h-4 accent-[#7A1F2B]" />
                </label>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1">
                  <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "आपका नाम *" : "Your Name *"}</span>
                  <input required type="text" value={devoteeName} onChange={(e) => setDevoteeName(e.target.value)} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2" />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "WhatsApp मोबाइल *" : "WhatsApp Phone *"}</span>
                  <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2" />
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

              {mode === "doorstep" ? (
                <label className="block space-y-1">
                  <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "शहर चुनें (घर पर पूजा)" : "Select Doorstep City"}</span>
                  <select value={city} onChange={(e) => setCity(e.target.value)} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2">
                    {DOORSTEP_CITIES.map((c) => <option key={c.en} value={c.en}>{isHi ? c.hi : c.en}</option>)}
                  </select>
                </label>
              ) : mode === "online" ? (
                <label className="block space-y-1">
                  <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "आपका शहर / देश (ऑनलाइन समय हेतु)" : "Your City / Country (For Timezone)"}</span>
                  <input type="text" value={city} onChange={(e) => setCity(e.target.value)} placeholder="e.g. Mumbai / London / New Jersey" className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2" />
                </label>
              ) : null}

              <label className="block space-y-1">
                <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "विशेष विवरण (वैकल्पिक)" : "Additional Notes (Optional)"}</span>
                <input type="text" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={isHi ? "पता या मुहूर्त संबंधी प्रश्न..." : "Address locality or Muhurat question..."} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2" />
              </label>

              <button type="submit" className="btn-primary w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2">
                <MessageCircle className="w-4 h-4" />
                {isHi ? "WhatsApp पर पूजा एवं मुहूर्त कन्फर्म करें" : "Confirm Puja & Muhurat on WhatsApp"}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
// END OF FILE
