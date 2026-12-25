"use client";

import React, { useMemo, useState } from "react";
import { track } from "@vercel/analytics";
import {
  Sparkles, ShieldCheck, Package, Globe, CheckCircle2,
  X, MessageCircle, Compass, Award,
} from "lucide-react";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";
import {
  CURRENCY_OPTIONS,
  SIDDHA_YANTRAS,
  YANTRA_SHIPPING_INR,
  formatDakshina,
  generateYantraOrderId,
  submitYantraOrder,
  type CurrencyCode,
  type SiddhaYantra,
  type YantraMaterial,
} from "@/lib/yantras";

function SacredGeometryMark() {
  return (
    <svg viewBox="0 0 80 80" aria-hidden="true" className="w-14 h-14 shrink-0 text-[var(--color-brand)]">
      <circle cx="40" cy="40" r="36" fill="var(--color-brand-soft)" stroke="currentColor" strokeWidth="1.5" />
      <polygon points="40,10 66,55 14,55" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <polygon points="40,70 66,25 14,25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="40" cy="40" r="5" fill="#C9A84C" />
    </svg>
  );
}

export default function SiddhaYantrasPage() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [material, setMaterial] = useState<YantraMaterial>("bhojpatra");
  const [currency, setCurrency] = useState<CurrencyCode>("INR");
  const [selected, setSelected] = useState<SiddhaYantra | null>(null);
  const [devoteeName, setDevoteeName] = useState("");
  const [gotra, setGotra] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const activeCurrency = useMemo(
    () => CURRENCY_OPTIONS.find((c) => c.code === currency) ?? CURRENCY_OPTIONS[0],
    [currency]
  );

  const shippingInr = activeCurrency.isInternational
    ? YANTRA_SHIPPING_INR.international
    : YANTRA_SHIPPING_INR.india;

  const getBasePrice = (y: SiddhaYantra) => (material === "bhojpatra" ? y.bhojpatraInr : y.copperInr);
  const totalInr = selected ? getBasePrice(selected) + shippingInr : 0;

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !devoteeName.trim() || !phone.trim() || !address.trim()) return;
    const orderId = generateYantraOrderId();
    track("yantra_order_request", { sku: selected.sku, material, currency });
    const { whatsappUrl } = submitYantraOrder({
      orderId,
      sku: selected.sku,
      yantraName: isHi ? selected.nameHi : selected.nameEn,
      material,
      currency,
      totalInr,
      devoteeName: devoteeName.trim(),
      gotra: gotra.trim(),
      phone: phone.trim(),
      address: address.trim(),
      country: activeCurrency.labelEn,
    });
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="w-full min-w-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24 sm:py-14 space-y-7">
      {/* Hero & Selectors */}
      <section className="rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-6 sm:p-8 shadow-sm space-y-5">
        <div className="max-w-3xl space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[var(--color-brand-soft)] text-[var(--color-brand)] border border-[#dfbfc4]">
            <Sparkles className="w-3.5 h-3.5" />
            {isHi ? "अयोध्या धाम में प्राण-प्रतिष्ठित • हस्तलिखित सिद्ध यंत्र" : "Pran-Pratishthit in Ayodhya Dham • Authentic Sacred Geometry"}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[var(--color-text)] leading-tight">
            {isHi ? "हस्तलिखित सिद्ध यंत्र (भोजपत्र एवं शुद्ध ताम्र)" : "Hand-Inscribed Siddha Yantras"}
          </h1>
          <p className="text-sm sm:text-base text-[var(--color-text-muted)] leading-relaxed">
            {isHi
              ? "कोई मशीन प्रिंट नहीं — प्रत्येक यंत्र शुभ मुहूर्त में आचार्य श्री रविन्द्र शुक्ल शास्त्री के सान्निध्य में आपके नाम व गोत्र संकल्प के साथ अयोध्या धाम में अभिमंत्रित कर संपूर्ण भारत व विदेश भेजा जाता है।"
              : "Zero mass-printed replicas — each Yantra is prepared in Shubh Muhurat, consecrated in Ayodhya Dham with your Name & Gotra Sankalp, and dispatched insured across India & worldwide."}
          </p>
        </div>

        {/* Material & Region Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <div className="rounded-2xl bg-[var(--color-surface-tint)] border border-[var(--color-border)] p-3.5 space-y-2">
            <span className="text-xs font-bold text-[var(--color-brand)] flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" />
              {isHi ? "यंत्र का माध्यम चुनें:" : "Choose Yantra Edition:"}
            </span>
            <div className="grid grid-cols-2 gap-2">
              {([
                ["bhojpatra", "Bhojpatra (Ashtagandha)", "भोजपत्र (अष्टगंध हस्तलिखित)"],
                ["copper", "Pure Copper Plate", "शुद्ध ताम्रपत्र (प्राण-प्रतिष्ठित)"],
              ] as const).map(([id, en, hi]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMaterial(id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold border transition ${
                    material === id
                      ? "btn-primary border-transparent"
                      : "bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)]"
                  }`}
                >
                  {isHi ? hi : en}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[var(--color-surface-tint)] border border-[var(--color-border)] p-3.5 space-y-2">
            <span className="text-xs font-bold text-[var(--color-brand)] flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" />
              {isHi ? "डिलीवरी क्षेत्र एवं मुद्रा:" : "Delivery Region & Currency:"}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {CURRENCY_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setCurrency(opt.code)}
                  className={`px-2.5 py-1.5 rounded-full text-xs font-bold border transition ${
                    currency === opt.code
                      ? "btn-primary border-transparent"
                      : "bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)]"
                  }`}
                >
                  {opt.code} ({opt.symbol.trim()})
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 border-t border-[var(--color-border)] text-xs font-semibold text-[var(--color-success)]">
          <span className="inline-flex items-center gap-1"><ShieldCheck className="w-4 h-4" /> {isHi ? "आपके नाम-गोत्र से प्राण-प्रतिष्ठा + वीडियो क्लिप" : "Personalized Name & Gotra Sankalp + Video Clip"}</span>
          <span className="inline-flex items-center gap-1"><Package className="w-4 h-4" /> {isHi ? "भारत में निःशुल्क सुरक्षित कूरियर • विश्वव्यापी DHL" : "Free Insured Pan-India Dispatch • Worldwide DHL"}</span>
        </div>
      </section>

      {/* Yantra Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {SIDDHA_YANTRAS.map((y) => (
          <article key={y.sku} className="rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sm:p-6 shadow-sm flex flex-col justify-between gap-4 hover:border-[var(--color-brand)] transition">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <SacredGeometryMark />
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-[var(--color-success-bg)] text-[var(--color-success)] border border-[#b7d9c7]">
                  {formatDakshina(getBasePrice(y), currency)}
                </span>
              </div>
              <div>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[var(--color-text)]">
                  {isHi ? y.nameHi : y.nameEn}
                </h2>
                <p className="text-xs font-semibold text-[var(--color-brand)] mt-0.5">
                  {isHi ? y.deityHi : y.deityEn}
                </p>
              </div>
              <p className="text-xs sm:text-sm text-[var(--color-text-muted)] leading-relaxed">
                {isHi ? y.purposeHi : y.purposeEn}
              </p>
              <div className="text-[11px] font-medium text-[var(--color-accent-text)] flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 shrink-0" />
                <span>{isHi ? `स्थापना: ${y.directionHi}` : `Placement: ${y.directionEn}`}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelected(y)}
              className="btn-primary w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              {isHi ? "संकल्प सहित ऑर्डर करें" : "Order with Ayodhya Sankalp"}
            </button>
          </article>
        ))}
      </section>

      {/* Order & Sankalp Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl max-w-xl w-full p-5 sm:p-7 max-h-[90vh] overflow-y-auto shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-[var(--color-border)] pb-3">
              <div>
                <h2 className="font-serif text-2xl font-bold text-[var(--color-brand)]">
                  {isHi ? selected.nameHi : selected.nameEn}
                </h2>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">{selected.mantra}</p>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="p-2 rounded-full bg-[var(--color-surface-tint)]" aria-label="Close">
                <X className="w-4 h-4" />
              </button>
            </div>

            <ul className="space-y-1.5 text-xs text-[var(--color-text)] bg-[var(--color-surface-tint)] p-3.5 rounded-2xl border border-[var(--color-border)]">
              {(isHi ? selected.highlightsHi : selected.highlightsEn).map((h, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--color-success)] shrink-0" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="rounded-2xl bg-[var(--color-brand-soft)]/50 border border-[var(--color-border)] p-3.5 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span>{material === "bhojpatra" ? (isHi ? "भोजपत्र सिद्ध यंत्र:" : "Bhojpatra Siddha Yantra:") : (isHi ? "शुद्ध ताम्र सिद्ध यंत्र:" : "Pure Copper Siddha Yantra:")}</span>
                <strong>{formatDakshina(getBasePrice(selected), currency)}</strong>
              </div>
              <div className="flex justify-between">
                <span>{isHi ? "सुरक्षित कूरियर डिस्पैच:" : "Insured Courier Dispatch:"}</span>
                <strong>{shippingInr === 0 ? (isHi ? "निःशुल्क (Pan-India)" : "FREE (Pan-India)") : `+${formatDakshina(shippingInr, currency)}`}</strong>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-[var(--color-border)] text-sm font-bold text-[var(--color-brand)]">
                <span>{isHi ? "कुल दक्षिणा:" : "Total Dakshina:"}</span>
                <span>{formatDakshina(totalInr, currency)}</span>
              </div>
            </div>

            <form onSubmit={handleOrder} className="space-y-3 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="space-y-1">
                  <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "संकल्प हेतु नाम *" : "Name for Sankalp *"}</span>
                  <input required type="text" value={devoteeName} onChange={(e) => setDevoteeName(e.target.value)} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2" />
                </label>
                <label className="space-y-1">
                  <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "गोत्र (वैकल्पिक)" : "Gotra (Optional)"}</span>
                  <input type="text" value={gotra} onChange={(e) => setGotra(e.target.value)} placeholder="e.g. Bharadwaj / Kashyap" className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2" />
                </label>
              </div>
              <label className="block space-y-1">
                <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "WhatsApp मोबाइल *" : "WhatsApp Phone *"}</span>
                <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 / +1 / +44 ..." className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2" />
              </label>
              <label className="block space-y-1">
                <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "पूरा पता एवं पिनकोड *" : "Full Delivery Address & PIN / ZIP *"}</span>
                <input required type="text" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="House/Flat, City, State, PIN/ZIP" className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2" />
              </label>
              <button type="submit" className="btn-primary w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2">
                <MessageCircle className="w-4 h-4" />
                {isHi ? "WhatsApp पर सिद्ध यंत्र ऑर्डर कन्फर्म करें" : "Confirm Siddha Yantra Order on WhatsApp"}
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
// END OF FILE
