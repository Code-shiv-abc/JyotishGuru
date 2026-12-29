"use client";

import Link from "next/link";
import { useState } from "react";
import {
  MapPin,
  ShieldCheck,
  CalendarCheck,
  PackageCheck,
  Users,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  MessageCircle,
} from "lucide-react";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";
import {
  DOORSTEP_CITIES,
  DOORSTEP_RITUALS,
  getPanditCity,
} from "@/lib/panditCities";
import { captureLead } from "@/lib/analytics";
import { isValidName, isValidPhone } from "@/lib/validation";
import { buildWhatsAppUrl } from "@/lib/constants";

export default function DoorstepPanditHub({
  initialCitySlug,
}: {
  initialCitySlug?: string;
}) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const cityObj =
    (initialCitySlug ? getPanditCity(initialCitySlug) : undefined) ||
    DOORSTEP_CITIES[0];
  const [selectedId, setSelectedId] = useState(DOORSTEP_RITUALS[0].id);
  const [withSamagri, setWithSamagri] = useState(true);
  const [panditCount, setPanditCount] = useState(
    DOORSTEP_RITUALS[0].defaultPandits
  );
  const [letAcharyaDecideDate, setLetAcharyaDecideDate] = useState(false);
  const [preferredDate, setPreferredDate] = useState("");
  const [area, setArea] = useState("");
  const [yajmanName, setYajmanName] = useState("");
  const [phone, setPhone] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [bookingRef, setBookingRef] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const activeRitual =
    DOORSTEP_RITUALS.find((r) => r.id === selectedId) || DOORSTEP_RITUALS[0];
  const extraPandits = Math.max(0, panditCount - activeRitual.defaultPandits);
  const extraPanditCost = extraPandits * activeRitual.extraPanditInr;
  const samagriCost = withSamagri ? activeRitual.samagriInr : 0;
  const estimatedDakshina = activeRitual.baseInr + samagriCost + extraPanditCost;

  const handleRitualChange = (id: string) => {
    setSelectedId(id);
    const found = DOORSTEP_RITUALS.find((r) => r.id === id);
    if (found) setPanditCount(found.defaultPandits);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!isValidName(yajmanName)) {
      setErrorMsg(
        isHi ? "कृपया यजमान का सही नाम दर्ज करें।" : "Please enter a valid full name."
      );
      return;
    }
    if (!isValidPhone(phone)) {
      setErrorMsg(
        isHi
          ? "कृपया मान्य 10-अंकीय मोबाइल नंबर दर्ज करें।"
          : "Please enter a valid 10-digit Indian mobile or international phone number."
      );
      return;
    }

    setSubmitting(true);
    const res = await captureLead({
      leadType: "pandit",
      fullName: yajmanName.trim(),
      phoneNumber: phone.trim(),
      city: `${cityObj.nameEn}${area.trim() ? ` - ${area.trim()}` : ""}`,
      consultationType: activeRitual.nameEn,
      preferredDate: letAcharyaDecideDate
        ? "Acharya Ji Muhurat"
        : preferredDate || "Flexible",
      currency: "INR",
      estimatedAmount: estimatedDakshina,
      query: `Pandits: ${panditCount} | Samagri: ${withSamagri ? "Included" : "Self-arranged"}`,
      sourcePath: initialCitySlug
        ? `/book-pandit/${cityObj.slug}`
        : "/book-pandit",
    });
    setSubmitting(false);

    if (!res.ok || !res.bookingRef) {
      setErrorMsg(
        res.error || "Unable to submit Pandit request. Please check your details."
      );
      return;
    }

    try {
      if (typeof window !== "undefined") {
        const key = "av_recent_bookings";
        const prev = JSON.parse(localStorage.getItem(key) || "[]");
        const entry = {
          requestId: res.bookingRef,
          city: cityObj.nameEn,
          ritual: activeRitual.nameEn,
          totalInr: estimatedDakshina,
          createdAt: new Date().toISOString(),
        };
        localStorage.setItem(key, JSON.stringify([entry, ...prev].slice(0, 5)));
      }
    } catch {
      // Non-blocking local history
    }

    const msg = [
      `Namaste Acharya Shri Ravindra Shukla Shastri Ji,`,
      `I would like to book a Doorstep Vedic Pandit.`,
      ``,
      `*Booking Ref:* ${res.bookingRef}`,
      `*City:* ${cityObj.nameEn}${area.trim() ? ` (${area.trim()})` : ""}`,
      `*Ritual:* ${activeRitual.nameEn}`,
      `*Pandits:* ${panditCount} | *Samagri:* ${withSamagri ? "Pandit Brings Samagri" : "Self-Arranged"}`,
      `*Date:* ${letAcharyaDecideDate ? "Let Acharya Ji suggest Shubh Muhurat" : preferredDate || "Flexible"}`,
      `*Estimated Dakshina:* ₹${estimatedDakshina.toLocaleString("en-IN")}`,
      `*Yajman Name:* ${yajmanName.trim()} | *Phone:* ${phone.trim()}`,
    ].join("\n");

    setBookingRef(res.bookingRef);
    setWhatsappUrl(buildWhatsAppUrl(msg));
  };

  const HeadingTag = initialCitySlug ? "h2" : "h1";
  const inputClass =
    "w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D8C29D] text-sm text-[#2E1F1A] placeholder:text-[#8C7466] focus:outline-none focus:border-[#7A1F2B]";

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-20 space-y-8">
      {/* Intro Banner */}
      <section className="rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-6 sm:p-8 shadow-sm">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2F6B4F]/10 text-[#2F6B4F] text-xs font-bold mb-3">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>
            {isHi
              ? "आचार्य श्री रविन्द्र शुक्ल शास्त्री (अयोध्या धाम) द्वारा प्रमाणित वैदिक नेटवर्क"
              : "Verified by Acharya Shri Ravindra Shukla Shastri (Ayodhya Dham)"}
          </span>
        </div>

        <HeadingTag className="font-serif text-2xl sm:text-4xl font-bold text-[var(--color-text)] leading-tight">
          {initialCitySlug
            ? isHi
              ? `${cityObj.nameHi} हेतु पूजा एवं दक्षिणा कैलकुलेटर`
              : `Ritual & Dakshina Estimator for ${cityObj.nameEn}`
            : isHi
              ? "संपूर्ण भारत में घर पर वैदिक पंडित बुक करें"
              : "Book a Verified Vedic Pandit at Your Doorstep"}
        </HeadingTag>

        <p className="mt-2.5 text-sm sm:text-base text-[var(--color-text-muted)] max-w-3xl leading-relaxed">
          {isHi ? cityObj.taglineHi : cityObj.taglineEn}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--color-surface-tint)] text-[var(--color-text)] font-semibold">
            <CalendarCheck className="w-3.5 h-3.5 text-[#7A1F2B]" />
            {isHi ? cityObj.leadTimeHi : cityObj.leadTimeEn}
          </span>
          <Link
            href="/puja"
            className="inline-flex items-center gap-1 text-[#7A1F2B] font-bold underline underline-offset-4 hover:opacity-80"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {isHi
              ? "विदेश / NRI हैं? ऑनलाइन ई-पूजा बुक करें"
              : "NRI or Prefer Online? Book Live E-Puja"}
          </Link>
        </div>
      </section>

      {/* City Switcher with prefetch={false} */}
      <section aria-label="Cities served">
        <p className="text-xs font-bold uppercase tracking-wider text-[#7A1F2B] mb-2.5 flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5" />
          {isHi
            ? "अपना शहर चुनें (संपूर्ण भारत)"
            : "Select Your City (Pan-India Network)"}
        </p>
        <div className="flex flex-wrap gap-2">
          {DOORSTEP_CITIES.map((c) => {
            const active = c.slug === cityObj.slug;
            return (
              <Link
                key={c.slug}
                href={`/book-pandit/${c.slug}`}
                prefetch={false}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border transition ${
                  active
                    ? "bg-[#7A1F2B] text-white border-[#7A1F2B] shadow-sm"
                    : "bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)] hover:border-[#7A1F2B]"
                }`}
              >
                {isHi ? c.nameHi : c.nameEn}
              </Link>
            );
          })}
        </div>
        <p className="mt-2.5 text-xs text-[var(--color-text-muted)]">
          <strong className="text-[var(--color-text)]">
            {isHi ? "प्रमुख क्षेत्र: " : "Key localities: "}
          </strong>
          {(isHi ? cityObj.areasHi : cityObj.areasEn).join(" • ")}
        </p>
      </section>

      {/* Main 2-Column Booking Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          <h2 className="font-serif text-xl font-bold text-[var(--color-text)]">
            {isHi ? "1. पूजन / संस्कार चुनें" : "1. Choose Home Ritual / Sanskar"}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {DOORSTEP_RITUALS.map((r) => {
              const selected = r.id === selectedId;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => handleRitualChange(r.id)}
                  className={`text-left p-4 rounded-2xl border transition cursor-pointer ${
                    selected
                      ? "bg-[var(--color-surface-tint)] border-[#7A1F2B] ring-1 ring-[#7A1F2B]"
                      : "bg-[var(--color-surface)] border-[var(--color-border)] hover:border-[#7A1F2B]/50"
                  }`}
                >
                  <p className="font-serif font-bold text-base text-[var(--color-text)]">
                    {isHi ? r.nameHi : r.nameEn}
                  </p>
                  <p className="text-xs text-[var(--color-text-muted)] mt-1 line-clamp-2">
                    {isHi ? r.descHi : r.descEn}
                  </p>
                  <div className="mt-2.5 flex items-center justify-between text-xs text-[var(--color-text-muted)]">
                    <span>{isHi ? r.durationHi : r.durationEn}</span>
                    <span className="font-bold text-[#7A1F2B]">
                      ₹{r.baseInr.toLocaleString("en-IN")}+
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Form / Confirmation */}
        <div className="lg:col-span-5 rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-5 sm:p-6 shadow-sm">
          {bookingRef ? (
            <div className="text-center space-y-4 py-4">
              <CheckCircle2 className="w-12 h-12 text-[#2F6B4F] mx-auto" />
              <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold bg-[var(--color-surface-tint)] text-[#7A1F2B] border border-[var(--color-border)]">
                REF: {bookingRef}
              </span>
              <h3 className="font-serif text-xl font-bold text-[var(--color-text)]">
                {isHi ? "पंडित बुकिंग अनुरोध दर्ज!" : "Pandit Request Recorded"}
              </h3>
              <p className="text-sm text-[var(--color-text-muted)]">
                {isHi
                  ? `${cityObj.nameHi} में ${activeRitual.nameHi} हेतु अनुमानित दक्षिणा ₹${estimatedDakshina.toLocaleString("en-IN")}। पुष्टि हेतु WhatsApp खोलें।`
                  : `Estimated Dakshina for ${activeRitual.nameEn} in ${cityObj.nameEn}: ₹${estimatedDakshina.toLocaleString("en-IN")}. Confirm on WhatsApp below.`}
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#7A1F2B] hover:bg-[#5E1620] text-[#FFFDF9] font-semibold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  {isHi ? "WhatsApp पर पुष्टि करें" : "Confirm Booking on WhatsApp"}
                </span>
              </a>
              <button
                type="button"
                onClick={() => setBookingRef("")}
                className="text-xs font-semibold text-[#7A1F2B] hover:underline cursor-pointer"
              >
                {isHi ? "नया अनुरोध भरें" : "Submit another request"}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <h2 className="font-serif text-xl font-bold text-[var(--color-text)]">
                {isHi ? "2. विवरण व अनुमानित दक्षिणा" : "2. Details & Dakshina Quote"}
              </h2>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setWithSamagri(true)}
                  className={`p-3 rounded-xl border text-left text-xs font-bold cursor-pointer ${
                    withSamagri
                      ? "bg-[var(--color-surface-tint)] border-[#7A1F2B] text-[#7A1F2B]"
                      : "bg-white border-[var(--color-border)] text-[var(--color-text-muted)]"
                  }`}
                >
                  <PackageCheck className="w-4 h-4 mb-1" />
                  {isHi ? "सामग्री पंडित जी लाएँ" : "Pandit Brings Samagri"}
                </button>
                <button
                  type="button"
                  onClick={() => setWithSamagri(false)}
                  className={`p-3 rounded-xl border text-left text-xs font-bold cursor-pointer ${
                    !withSamagri
                      ? "bg-[var(--color-surface-tint)] border-[#7A1F2B] text-[#7A1F2B]"
                      : "bg-white border-[var(--color-border)] text-[var(--color-text-muted)]"
                  }`}
                >
                  <Users className="w-4 h-4 mb-1" />
                  {isHi ? "सामग्री हम जुटाएँगे" : "Self-Arranged Samagri"}
                </button>
              </div>

              <div>
                <span className="block text-xs font-bold text-[#7A1F2B] mb-1.5">
                  {isHi ? "पंडित जी की संख्या" : "Number of Vedic Pandits"}
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {[1, 2, 3, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setPanditCount(n)}
                      className={`py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                        panditCount === n
                          ? "bg-[#7A1F2B] text-white border-[#7A1F2B]"
                          : "bg-white text-[var(--color-text)] border-[var(--color-border)]"
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-[#7A1F2B] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={letAcharyaDecideDate}
                    onChange={(e) => setLetAcharyaDecideDate(e.target.checked)}
                    className="accent-[#7A1F2B] w-4 h-4"
                  />
                  <span>
                    {isHi
                      ? "आचार्य जी शुभ मुहूर्त सुझाएँ"
                      : "Let Acharya Ji suggest Shubh Muhurat"}
                  </span>
                </label>
                {!letAcharyaDecideDate && (
                  <div>
                    <label
                      htmlFor="pandit-date"
                      className="block text-xs font-semibold text-[var(--color-text-muted)] mb-1"
                    >
                      {isHi ? "पसंदीदा तिथि" : "Preferred Date"}
                    </label>
                    <input
                      id="pandit-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                )}
              </div>

              <div>
                <label
                  htmlFor="pandit-area"
                  className="block text-xs font-semibold text-[var(--color-text-muted)] mb-1"
                >
                  {isHi ? "क्षेत्र / कॉलोनी" : "Locality / Sector"}
                </label>
                <input
                  id="pandit-area"
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder={cityObj.areasEn[0] || "Locality"}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="pandit-name"
                    className="block text-xs font-semibold text-[var(--color-text-muted)] mb-1"
                  >
                    {isHi ? "यजमान का नाम *" : "Full Name *"}
                  </label>
                  <input
                    id="pandit-name"
                    type="text"
                    required
                    value={yajmanName}
                    onChange={(e) => setYajmanName(e.target.value)}
                    placeholder={isHi ? "पूरा नाम" : "Aarav Sharma"}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="pandit-phone"
                    className="block text-xs font-semibold text-[var(--color-text-muted)] mb-1"
                  >
                    {isHi ? "मोबाइल / WhatsApp *" : "Phone / WhatsApp *"}
                  </label>
                  <input
                    id="pandit-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Itemized Dakshina Summary */}
              <div className="rounded-2xl bg-[var(--color-surface-tint)] border border-[var(--color-border)] p-4 text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[var(--color-text-muted)]">
                    {isHi ? "मूल पूजन दक्षिणा" : "Base Ritual Dakshina"}
                  </span>
                  <span className="font-semibold">
                    ₹{activeRitual.baseInr.toLocaleString("en-IN")}
                  </span>
                </div>
                {withSamagri && (
                  <div className="flex justify-between">
                    <span className="text-[var(--color-text-muted)]">
                      {isHi ? "संपूर्ण पूजन सामग्री" : "Complete Puja Samagri"}
                    </span>
                    <span className="font-semibold">
                      ₹{samagriCost.toLocaleString("en-IN")}
                    </span>
                  </div>
                )}
                {extraPanditCost > 0 && (
                  <div className="flex justify-between">
                    <span className="text-[var(--color-text-muted)]">
                      {isHi
                        ? `अतिरिक्त पंडित (${extraPandits})`
                        : `Additional Pandits (${extraPandits})`}
                    </span>
                    <span className="font-semibold">
                      ₹{extraPanditCost.toLocaleString("en-IN")}
                    </span>
                  </div>
                )}
                <div className="pt-2 mt-1 border-t border-[var(--color-border)] flex justify-between text-sm font-bold text-[#7A1F2B]">
                  <span>
                    {isHi ? "अनुमानित कुल दक्षिणा" : "Estimated Total"}
                  </span>
                  <span>₹{estimatedDakshina.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 px-5 rounded-xl bg-[#7A1F2B] hover:bg-[#5E1620] disabled:opacity-60 text-[#FFFDF9] font-semibold text-sm transition-colors shadow-md inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <MessageCircle className="w-4 h-4" />
                )}
                <span>
                  {submitting
                    ? isHi
                      ? "प्रतीक्षा करें..."
                      : "Submitting..."
                    : isHi
                      ? "पंडित बुकिंग अनुरोध भेजें"
                      : "Request Verified Pandit"}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
// END OF FILE
