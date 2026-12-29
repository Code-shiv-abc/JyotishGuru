"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  MessageCircle,
  CheckCircle2,
  Sparkles,
  AlertCircle,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";
import { captureLead } from "@/lib/analytics";
import { isValidEmail, isValidName, isValidPhone } from "@/lib/validation";
import { CONTACT_PHONE_DISPLAY, buildWhatsAppUrl } from "@/lib/constants";

const SERVICE_OPTIONS: Record<
  string,
  { en: string; hi: string; price: string; amount: number }
> = {
  kundali: { en: "Kundali Reading (45 Mins)", hi: "जन्म कुंडली विवेचन (45 मिनट)", price: "₹1,100", amount: 1100 },
  matching: { en: "Kundali Matching - Guna Milan (45 Mins)", hi: "कुंडली गुण मिलान (45 मिनट)", price: "₹1,500", amount: 1500 },
  career: { en: "Career & Finance Consultation (30 Mins)", hi: "करियर एवं आर्थिक परामर्श (30 मिनट)", price: "₹1,200", amount: 1200 },
  relationship: { en: "Relationship & Marriage (30 Mins)", hi: "दांपत्य एवं पारिवारिक सामंजस्य (30 मिनट)", price: "₹1,200", amount: 1200 },
  muhurat: { en: "Muhurat Calculation (20 Mins)", hi: "शुभ मुहूर्त निर्णय (20 मिनट)", price: "₹500", amount: 500 },
  remedies: { en: "Gemstone & Remedy Consultation (30 Mins)", hi: "रत्न, रुद्राक्ष एवं वैदिक उपाय (30 मिनट)", price: "₹800", amount: 800 },
  horoscope: { en: "Detailed Transit & Horoscope Reading", hi: "विस्तृत गोचर एवं राशिफल विश्लेषण", price: "₹1,100", amount: 1100 },
  other: { en: "Custom Spiritual / Jyotish Query", hi: "अन्य ज्योतिषीय / आध्यात्मिक प्रश्न", price: "Custom", amount: 0 },
};

function BookingFormInner() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "kundali";

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: SERVICE_OPTIONS[initialService] ? initialService : "kundali",
    dob: "",
    tob: "",
    pob: "",
    query: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [bookingRef, setBookingRef] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!isValidName(formData.name)) {
      setErrorMsg(isHi ? "कृपया सही पूरा नाम दर्ज करें।" : "Please enter your full name (at least 2 characters).");
      return;
    }
    if (!isValidPhone(formData.phone)) {
      setErrorMsg(
        isHi
          ? "कृपया मान्य 10-अंकीय मोबाइल नंबर या अंतर्राष्ट्रीय फोन नंबर दर्ज करें।"
          : "Please enter a valid 10-digit Indian mobile or international phone number."
      );
      return;
    }
    if (formData.email.trim() && !isValidEmail(formData.email)) {
      setErrorMsg(isHi ? "कृपया मान्य ईमेल पता दर्ज करें।" : "Please enter a valid email address.");
      return;
    }

    const sel = SERVICE_OPTIONS[formData.service] || SERVICE_OPTIONS.kundali;
    const birthNote = [
      formData.dob ? `DOB: ${formData.dob}` : "",
      formData.tob ? `TOB: ${formData.tob}` : "",
      formData.pob ? `POB: ${formData.pob}` : "",
    ]
      .filter(Boolean)
      .join(" | ");
    const combinedQuery = [birthNote, formData.query.trim()].filter(Boolean).join("\n");

    setSubmitting(true);
    const res = await captureLead({
      leadType: "consultation",
      fullName: formData.name.trim(),
      phoneNumber: formData.phone.trim(),
      emailAddress: formData.email.trim() || undefined,
      consultationType: sel.en,
      currency: "INR",
      estimatedAmount: sel.amount || undefined,
      query: combinedQuery || undefined,
      sourcePath: "/book",
    });
    setSubmitting(false);

    if (!res.ok || !res.bookingRef) {
      setErrorMsg(res.error || "Unable to submit consultation request. Please check your details.");
      return;
    }

    const msg = [
      `Namaste Acharya Shri Ravindra Shukla Shastri Ji,`,
      `I have requested a consultation on Acharya Ravindra - Astro Vedam.`,
      ``,
      `*Booking Ref:* ${res.bookingRef}`,
      `*Name:* ${formData.name.trim()}`,
      `*Phone:* ${formData.phone.trim()}`,
      formData.email.trim() ? `*Email:* ${formData.email.trim()}` : null,
      `*Service:* ${sel.en} (${sel.price})`,
      birthNote ? `*Birth Details:* ${birthNote}` : null,
      formData.query.trim() ? `\n*Query:* ${formData.query.trim()}` : null,
      ``,
      `Please share your next available time slot.`,
    ]
      .filter(Boolean)
      .join("\n");

    const waLink = buildWhatsAppUrl(msg);
    setBookingRef(res.bookingRef);
    setWhatsappUrl(waLink);
  };

  if (bookingRef) {
    return (
      <div className="bg-[var(--color-surface)] border border-[#C9A84C]/60 rounded-3xl p-8 md:p-12 shadow-sm text-center space-y-5">
        <CheckCircle2 className="w-14 h-14 text-[#2F6B4F] mx-auto" />
        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-wider bg-[var(--color-surface-tint)] text-[#7A1F2B] border border-[var(--color-border)]">
          REF: {bookingRef}
        </span>
        <h2 className="text-2xl md:text-3xl font-serif font-bold text-[var(--color-text)]">
          {isHi ? "परामर्श अनुरोध दर्ज हो गया!" : "Consultation Request Recorded"}
        </h2>
        <p className="text-[var(--color-text-muted)] max-w-xl mx-auto leading-relaxed">
          {isHi
            ? `धन्यवाद, ${formData.name}। आपका अनुरोध संदर्भ संख्या ${bookingRef} के साथ सुरक्षित हो गया है। त्वरित समय निर्धारण हेतु नीचे WhatsApp पर संदेश भेजें।`
            : `Thank you, ${formData.name}. Your request is logged under reference ${bookingRef}. Tap below to confirm your slot directly on WhatsApp (${CONTACT_PHONE_DISPLAY}).`}
        </p>
        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#7A1F2B] hover:bg-[#5E1620] text-[#FFFDF9] rounded-xl font-semibold transition-colors shadow-md"
          >
            <MessageCircle className="w-5 h-5" />
            <span>{isHi ? "WhatsApp पर पुष्टि करें" : "Confirm Slot on WhatsApp"}</span>
          </a>
          <button
            type="button"
            onClick={() => setBookingRef("")}
            className="px-7 py-3.5 border border-[var(--color-border)] text-[var(--color-text)] rounded-xl font-semibold hover:bg-[var(--color-surface-tint)] cursor-pointer"
          >
            {isHi ? "विवरण बदलें" : "Book Another Slot"}
          </button>
        </div>
      </div>
    );
  }

  const inputClass =
    "w-full bg-white border border-[#D8C29D] rounded-xl py-3 px-4 text-sm text-[#2E1F1A] placeholder:text-[#8C7466] focus:outline-none focus:border-[#7A1F2B]";

  return (
    <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl p-6 sm:p-8 md:p-10 shadow-sm">
      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        {errorMsg && (
          <div
            role="alert"
            className="flex items-start gap-2.5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="book-name" className="block text-xs font-bold text-[#7A1F2B] uppercase tracking-wider mb-1.5">
              {isHi ? "पूरा नाम *" : "Full Name *"}
            </label>
            <input id="book-name" type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className={inputClass} placeholder={isHi ? "जैसे: आरव शर्मा" : "e.g. Aarav Sharma"} />
          </div>
          <div>
            <label htmlFor="book-phone" className="block text-xs font-bold text-[#7A1F2B] uppercase tracking-wider mb-1.5">
              {isHi ? "WhatsApp / मोबाइल नंबर *" : "WhatsApp / Phone Number *"}
            </label>
            <input id="book-phone" type="tel" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className={inputClass} placeholder="+91 98765 43210" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="book-service" className="block text-xs font-bold text-[#7A1F2B] uppercase tracking-wider mb-1.5">
              {isHi ? "परामर्श सेवा प्रकार *" : "Consultation Type *"}
            </label>
            <select id="book-service" required value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} className={inputClass}>
              {Object.entries(SERVICE_OPTIONS).map(([key, item]) => (
                <option key={key} value={key}>
                  {isHi ? item.hi : item.en} ({item.price})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="book-email" className="block text-xs font-bold text-[#7A1F2B] uppercase tracking-wider mb-1.5">
              {isHi ? "ईमेल पता (वैकल्पिक)" : "Email Address (Optional)"}
            </label>
            <input id="book-email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={inputClass} placeholder="you@example.com" />
          </div>
        </div>

        <div className="p-5 bg-[var(--color-surface-tint)] border border-[var(--color-border)] rounded-2xl space-y-3">
          <div className="flex items-center gap-2 text-[#7A1F2B] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>{isHi ? "जन्म विवरण (वैकल्पिक)" : "Birth Details (Optional - Helps Prepare Your Chart)"}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="book-dob" className="block text-xs font-semibold text-[var(--color-text-muted)] mb-1">{isHi ? "जन्म तिथि" : "Date of Birth"}</label>
              <input id="book-dob" type="date" value={formData.dob} onChange={(e) => setFormData({ ...formData, dob: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label htmlFor="book-tob" className="block text-xs font-semibold text-[var(--color-text-muted)] mb-1">{isHi ? "जन्म समय" : "Time of Birth"}</label>
              <input id="book-tob" type="time" value={formData.tob} onChange={(e) => setFormData({ ...formData, tob: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label htmlFor="book-pob" className="block text-xs font-semibold text-[var(--color-text-muted)] mb-1">{isHi ? "जन्म स्थान" : "Place of Birth"}</label>
              <input id="book-pob" type="text" value={formData.pob} onChange={(e) => setFormData({ ...formData, pob: e.target.value })} placeholder={isHi ? "शहर, राज्य" : "City, State"} className={inputClass} />
            </div>
          </div>
        </div>

        <div>
          <label htmlFor="book-query" className="block text-xs font-bold text-[#7A1F2B] uppercase tracking-wider mb-1.5">
            {isHi ? "प्रश्न का संक्षिप्त विवरण" : "Brief Description of Query"}
          </label>
          <textarea id="book-query" rows={4} value={formData.query} onChange={(e) => setFormData({ ...formData, query: e.target.value })} className={`${inputClass} resize-none`} placeholder={isHi ? "कृपया अपने मुख्य प्रश्न लिखें..." : "Share the key questions or life areas you want to discuss..."} />
        </div>

        <div className="pt-2 text-center space-y-2.5">
          <button
            type="submit"
            disabled={submitting}
            className="w-full sm:w-auto px-10 py-3.5 bg-[#7A1F2B] hover:bg-[#5E1620] disabled:opacity-60 text-[#FFFDF9] rounded-xl font-semibold text-base transition-colors shadow-md inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <MessageCircle className="w-5 h-5" />}
            <span>{submitting ? (isHi ? "प्रतीक्षा करें..." : "Submitting...") : (isHi ? "परामर्श समय बुक करें" : "Request Consultation")}</span>
          </button>
          <p className="text-xs text-[var(--color-text-muted)] flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#7A1F2B]" />
            <span>{isHi ? `100% गोपनीय • सीधा संपर्क: ${CONTACT_PHONE_DISPLAY}` : `100% Confidential • Official Office: ${CONTACT_PHONE_DISPLAY}`}</span>
          </p>
        </div>
      </form>
    </div>
  );
}

export default function BookPage() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[var(--color-text)] mb-3">
          {isHi ? "व्यक्तिगत ज्योतिष परामर्श" : "Schedule Personal Consultation"}
        </h1>
        <p className="text-base md:text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto">
          {isHi
            ? "आचार्य श्री रविन्द्र शुक्ल शास्त्री के साथ ऑनलाइन या व्यक्तिगत परामर्श सत्र बुक करें।"
            : "Book a private 1-on-1 online or in-person Jyotish session with Acharya Shri Ravindra Shukla Shastri."}
        </p>
      </div>
      <Suspense fallback={<div className="text-center text-[#7A1F2B] py-12">Loading consultation form...</div>}>
        <BookingFormInner />
      </Suspense>
    </div>
  );
}
// END OF FILE
