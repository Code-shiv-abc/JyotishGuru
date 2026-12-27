"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { track } from "@vercel/analytics";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";
import { submitConsultationRequest } from "./actions";
import { MessageCircle, CheckCircle2, Sparkles, ShieldCheck } from "lucide-react";

const SERVICE_OPTIONS: Record<string, { en: string; hi: string; price: string }> = {
  kundali: { en: "Complete Kundali Reading (45 Mins)", hi: "संपूर्ण जन्म कुंडली विवेचन (45 मिनट)", price: "₹1,100" },
  matching: { en: "36-Guna Kundali Matching (45 Mins)", hi: "कुंडली गुण मिलान (45 मिनट)", price: "₹1,500" },
  career: { en: "Career & Finance D-10 (30 Mins)", hi: "करियर एवं आर्थिक परामर्श (30 मिनट)", price: "₹1,200" },
  relationship: { en: "Marriage & Family Harmony (30 Mins)", hi: "दांपत्य एवं पारिवारिक सामंजस्य (30 मिनट)", price: "₹1,200" },
  muhurat: { en: "Personal Muhurat Selection (20 Mins)", hi: "व्यक्तिगत शुभ मुहूर्त निर्णय (20 मिनट)", price: "₹500" },
  remedies: { en: "Ratna & Vedic Upaya Advice (30 Mins)", hi: "रत्न, रुद्राक्ष एवं वैदिक उपाय (30 मिनट)", price: "₹800" },
  other: { en: "Custom Spiritual / Vastu Query", hi: "अन्य ज्योतिषीय / वास्तु प्रश्न", price: "Custom" },
};

function makeConsultId(): string {
  const d = new Date();
  const yy = String(d.getFullYear()).slice(-2);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `AVC-${yy}${mm}${dd}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
}

function BookingFormInner() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || "kundali";

  const [formData, setFormData] = useState({
    name: "", phone: "", email: "",
    service: SERVICE_OPTIONS[initialService] ? initialService : "kundali",
    dob: "", tob: "", pob: "", query: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const sel = SERVICE_OPTIONS[formData.service] || SERVICE_OPTIONS.kundali;
    const reqId = makeConsultId();
    track("consultation_request", { service: formData.service });

    const birthSummary = [
      formData.dob ? `DOB: ${formData.dob}` : "",
      formData.tob ? `TOB: ${formData.tob}` : "",
      formData.pob ? `POB: ${formData.pob}` : "",
      formData.query ? `Query: ${formData.query}` : "",
    ].filter(Boolean).join(" | ");

    // Non-blocking Supabase lead log if configured on Vercel
    submitConsultationRequest({
      fullName: formData.name.trim(),
      phoneNumber: formData.phone.trim(),
      emailAddress: formData.email.trim(),
      consultationType: `${sel.en} (${reqId})`,
      query: birthSummary,
    }).catch(() => {});

    const msg = [
      `Namaste Acharya Shri Ravindra Shukla Shastri Ji,`,
      `1-on-1 Consultation Request (${reqId}) via Astro Vedam:`,
      ``,
      `*Name:* ${formData.name}`,
      `*Phone:* ${formData.phone}`,
      formData.email ? `*Email:* ${formData.email}` : null,
      `*Service:* ${sel.en} (${sel.price})`,
      formData.dob ? `*Birth Date:* ${formData.dob}` : null,
      formData.tob ? `*Birth Time:* ${formData.tob}` : null,
      formData.pob ? `*Birth Place:* ${formData.pob}` : null,
      formData.query ? `\n*My Query:*\n${formData.query}` : null,
      ``,
      `Please share your next available slot for confirmation.`,
    ].filter(Boolean).join("\n");

    const waLink = `https://wa.me/918009124454?text=${encodeURIComponent(msg)}`;
    setBookingId(reqId);
    setWhatsappUrl(waLink);
    setSubmitted(true);
    window.open(waLink, "_blank", "noopener,noreferrer");
  };

  if (submitted) {
    return (
      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl p-8 md:p-12 shadow-sm text-center space-y-5">
        <CheckCircle2 className="w-14 h-14 text-[#2F6B4F] mx-auto" />
        <div className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-[var(--color-brand-soft)] text-[var(--color-brand)]">
          Ref: {bookingId}
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[var(--color-text)]">
          {isHi ? "परामर्श अनुरोध तैयार है!" : "Consultation Request Ready!"}
        </h2>
        <p className="text-sm sm:text-base text-[var(--color-text-muted)] max-w-xl mx-auto leading-relaxed">
          {isHi
            ? `धन्यवाद, ${formData.name}। आचार्य श्री रविन्द्र शुक्ल शास्त्री जी के कार्यालय (+91 80091 24454) से स्लॉट पुष्टि हेतु WhatsApp खुल गया है।`
            : `Thank you, ${formData.name}. WhatsApp (+91 80091 24454) has been opened with your details so Acharya Shri Ravindra Shukla Shastri's office can confirm your slot.`}
        </p>
        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-primary inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold">
            <MessageCircle className="w-4 h-4" />
            <span>{isHi ? "WhatsApp पर अनुरोध भेजें" : "Open WhatsApp Request"}</span>
          </a>
          <button type="button" onClick={() => setSubmitted(false)} className="px-7 py-3.5 border border-[var(--color-border)] text-[var(--color-brand)] rounded-full text-sm font-bold hover:bg-[var(--color-brand-soft)] cursor-pointer">
            {isHi ? "विवरण बदलें" : "Edit Details"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl p-6 sm:p-10 shadow-sm">
      <form onSubmit={handleSubmit} className="space-y-6 text-xs sm:text-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <label className="space-y-1.5 block">
            <span className="font-bold text-[var(--color-text)]">{isHi ? "पूरा नाम *" : "Full Name *"}</span>
            <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl py-3 px-4 text-[var(--color-text)]" placeholder={isHi ? "अपना नाम लिखें" : "Aarav Sharma"} />
          </label>
          <label className="space-y-1.5 block">
            <span className="font-bold text-[var(--color-text)]">{isHi ? "WhatsApp / फोन नंबर *" : "WhatsApp / Phone Number *"}</span>
            <input type="tel" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl py-3 px-4 text-[var(--color-text)]" placeholder="+91 / +1 / +44 ..." />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <label className="space-y-1.5 block">
            <span className="font-bold text-[var(--color-text)]">{isHi ? "परामर्श सेवा चुनें *" : "Consultation Service *"}</span>
            <select required value={formData.service} onChange={(e) => setFormData({ ...formData, service: e.target.value })} className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl py-3 px-4 text-[var(--color-text)]">
              {Object.entries(SERVICE_OPTIONS).map(([key, item]) => (
                <option key={key} value={key}>{isHi ? item.hi : item.en} — {item.price}</option>
              ))}
            </select>
          </label>
          <label className="space-y-1.5 block">
            <span className="font-bold text-[var(--color-text)]">{isHi ? "ईमेल पता (वैकल्पिक)" : "Email Address (Optional)"}</span>
            <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl py-3 px-4 text-[var(--color-text)]" placeholder="you@example.com" />
          </label>
        </div>

        <div className="p-5 bg-[var(--color-surface-tint)] border border-[var(--color-border)] rounded-2xl space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-brand)] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isHi ? "जन्म विवरण (सटीक कुंडली विश्लेषण हेतु)" : "Birth Details (For Precision Kundali Analysis)"}</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="space-y-1 block">
              <span className="text-xs font-semibold text-[var(--color-text-muted)]">{isHi ? "जन्म तिथि" : "Date of Birth"}</span>
              <input type="date" value={formData.dob} onChange={(e) => setFormData({ ...formData, dob: e.target.value })} className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl py-2.5 px-3 text-[var(--color-text)]" />
            </label>
            <label className="space-y-1 block">
              <span className="text-xs font-semibold text-[var(--color-text-muted)]">{isHi ? "जन्म समय" : "Time of Birth"}</span>
              <input type="time" value={formData.tob} onChange={(e) => setFormData({ ...formData, tob: e.target.value })} className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl py-2.5 px-3 text-[var(--color-text)]" />
            </label>
            <label className="space-y-1 block">
              <span className="text-xs font-semibold text-[var(--color-text-muted)]">{isHi ? "जन्म स्थान" : "Place of Birth"}</span>
              <input type="text" value={formData.pob} onChange={(e) => setFormData({ ...formData, pob: e.target.value })} placeholder="City, State" className="w-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl py-2.5 px-3 text-[var(--color-text)]" />
            </label>
          </div>
        </div>

        <label className="space-y-1.5 block">
          <span className="font-bold text-[var(--color-text)]">{isHi ? "आपके प्रमुख प्रश्न (वैकल्पिक)" : "Your Key Questions (Optional)"}</span>
          <textarea rows={3} value={formData.query} onChange={(e) => setFormData({ ...formData, query: e.target.value })} placeholder={isHi ? "करियर, विवाह, व्यापार या स्वास्थ्य संबंधी प्रश्न..." : "Career, marriage timing, business, or Vastu questions..."} className="w-full bg-[var(--color-bg)] border border-[var(--color-border)] rounded-xl py-3 px-4 text-[var(--color-text)]" />
        </label>

        <button type="submit" className="btn-primary w-full py-3.5 rounded-full text-sm sm:text-base font-bold flex items-center justify-center gap-2">
          <MessageCircle className="w-4 h-4" />
          <span>{isHi ? "WhatsApp पर परामर्श स्लॉट कन्फर्म करें" : "Confirm Consultation Slot on WhatsApp"}</span>
        </button>

        <p className="text-center text-xs text-[var(--color-text-muted)] flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-[#2F6B4F] shrink-0" />
          <span>{isHi ? "100% गोपनीय • सीधे आचार्य श्री रविन्द्र शुक्ल शास्त्री के कार्यालय से पुष्टि" : "100% Confidential • Direct slot confirmation with Acharya Shri Ravindra Shukla Shastri's office"}</span>
        </p>
      </form>
    </div>
  );
}

export default function BookPage() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-24 space-y-8">
      <div className="text-center space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[var(--color-brand-soft)] text-[var(--color-brand)] border border-[var(--color-border)]">
          <Sparkles className="w-3.5 h-3.5" />
          {isHi ? "अयोध्या धाम • 1-ऑन-1 ज्योतिष परामर्श" : "Ayodhya Dham • 1-on-1 Jyotish Consultation"}
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-[var(--color-text)]">
          {isHi ? "व्यक्तिगत परामर्श बुक करें" : "Book Your 1-on-1 Consultation"}
        </h1>
        <p className="text-sm sm:text-base text-[var(--color-text-muted)] max-w-2xl mx-auto">
          {isHi
            ? "फोन, वीडियो कॉल या अयोध्या धाम भेंट द्वारा आचार्य श्री रविन्द्र शुक्ल शास्त्री से सीधा मार्गदर्शन प्राप्त करें।"
            : "Schedule an online video, phone, or in-person consultation with Acharya Shri Ravindra Shukla Shastri for clarity on career, marriage, and life decisions."}
        </p>
      </div>
      <Suspense fallback={<div className="p-8 text-center text-sm text-[var(--color-text-muted)]">Loading...</div>}>
        <BookingFormInner />
      </Suspense>
    </main>
  );
}
// END OF FILE
