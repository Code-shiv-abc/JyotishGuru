"use client";

import React, { useEffect, useMemo, useState } from "react";
import { track } from "@vercel/analytics";
import { Star, MessageSquarePlus, CheckCircle2, X, Send, MapPin, Sparkles } from "lucide-react";
import { useLanguage } from "../ServiceWorkerRegister";

type ServiceTag = "all" | "consultation" | "pandit" | "epuja" | "yantra";

interface ReviewItem {
  id: string;
  name: string;
  location: string;
  service: Exclude<ServiceTag, "all">;
  rating: number;
  quoteEn: string;
  quoteHi: string;
  verified?: boolean;
  userSubmitted?: boolean;
}

const STORAGE_KEY = "av_devotee_reviews_v1";

const SEED_REVIEWS: ReviewItem[] = [
  {
    id: "seed-1", name: "Priya Sharma", location: "New Delhi", service: "consultation", rating: 5, verified: true,
    quoteEn: "Acharya Ji's Parashari Kundali analysis gave me immense clarity during a pivotal career transition. Calm, practical, and deeply rooted in Shastra.",
    quoteHi: "करियर के कठिन मोड़ पर आचार्य जी के पाराशरी कुंडली विश्लेषण से मुझे अद्भुत स्पष्टता और आत्मविश्वास मिला।",
  },
  {
    id: "seed-2", name: "Rahul & Neha Verma", location: "Mumbai, Maharashtra", service: "pandit", rating: 5, verified: true,
    quoteEn: "Booked Griha Pravesh & Vastu Puja through Astro Vedam. Transparent Dakshina, punctual Vedic Pandits, and complete Samagri without any last-minute stress.",
    quoteHi: "गृह प्रवेश एवं वास्तु पूजन हेतु बुकिंग की थी। पारदर्शी दक्षिणा, समयबद्ध वैदिक पंडित एवं संपूर्ण सामग्री के साथ अत्यंत सुंदर पूजन संपन्न हुआ।",
  },
  {
    id: "seed-3", name: "Sandeep Mishra", location: "New Jersey, USA (NRI)", service: "epuja", rating: 5, verified: true,
    quoteEn: "Joined our family's Satyanarayan Vrat Katha live on video from Ayodhya Dham. Having our Gotra Sankalp performed in Ayodhya felt truly sacred.",
    quoteHi: "अमेरिका से अयोध्या धाम के लाइव वीडियो ई-पूजन में परिवार सहित जुड़ना अत्यंत दिव्य एवं अविस्मरणीय अनुभव रहा।",
  },
  {
    id: "seed-4", name: "Anjali Singh", location: "Lucknow, UP", service: "yantra", rating: 5, verified: true,
    quoteEn: "Received our Ayodhya Pran-Pratishthit Shree Yantra on Bhojpatra with placement Vidhi and Sankalp clip. Authentic craftsmanship—not a factory print.",
    quoteHi: "अयोध्या में प्राण-प्रतिष्ठित हस्तलिखित भोजपत्र श्री यंत्र व स्थापना विधि प्राप्त हुई। पूर्णतः प्रामाणिक एवं दिव्य अनुभव।",
  },
];

const SERVICE_LABELS: Record<Exclude<ServiceTag, "all">, { en: string; hi: string }> = {
  consultation: { en: "Kundali & Consult", hi: "कुंडली एवं परामर्श" },
  pandit: { en: "Doorstep Pandit", hi: "घर पर पंडित जी" },
  epuja: { en: "Online E-Puja", hi: "ऑनलाइन ई-पूजा" },
  yantra: { en: "Siddha Yantra", hi: "सिद्ध यंत्र" },
};

export default function TestimonialsCarousel() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [filter, setFilter] = useState<ServiceTag>("all");
  const [userReviews, setUserReviews] = useState<ReviewItem[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [service, setService] = useState<Exclude<ServiceTag, "all">>("consultation");
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved)) setUserReviews(saved);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const allReviews = useMemo(() => [...userReviews, ...SEED_REVIEWS], [userReviews]);
  const visibleReviews = useMemo(
    () => (filter === "all" ? allReviews : allReviews.filter((r) => r.service === filter)),
    [allReviews, filter]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !quote.trim()) return;
    const newItem: ReviewItem = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      location: location.trim() || "India",
      service,
      rating,
      quoteEn: quote.trim(),
      quoteHi: quote.trim(),
      userSubmitted: true,
    };
    const next = [newItem, ...userReviews].slice(0, 12);
    setUserReviews(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
    track("devotee_review_submitted", { service, rating });
    const waMsg = encodeURIComponent(
      `Namaste Acharya Shri Ravindra Shukla Shastri Ji, I shared a ${rating}-star experience on Astro Vedam:\n\nName: ${newItem.name} (${newItem.location})\nService: ${SERVICE_LABELS[service].en}\nExperience: "${newItem.quoteEn}"`
    );
    setSubmittedWaUrl(`https://wa.me/918009124454?text=${waMsg}`);
    setName("");
    setLocation("");
    setQuote("");
    setRating(5);
  };

  return (
    <div className="space-y-6">
      {/* Filter Pills + Share Experience CTA */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex flex-wrap justify-center gap-2">
          {([
            ["all", "All Stories", "सभी अनुभव"],
            ["consultation", "Kundali", "कुंडली"],
            ["pandit", "Doorstep Pandit", "पंडित जी"],
            ["epuja", "Online E-Puja", "ई-पूजा"],
            ["yantra", "Siddha Yantras", "सिद्ध यंत्र"],
          ] as const).map(([id, en, hi]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                filter === id
                  ? "btn-primary border-transparent"
                  : "bg-[var(--color-surface)] text-[var(--color-text-muted)] border-[var(--color-border)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
              }`}
            >
              {isHi ? hi : en}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => { setSubmittedWaUrl(null); setModalOpen(true); }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--color-brand-soft)] border border-[var(--color-brand)]/40 text-[var(--color-brand)] text-xs font-bold hover:bg-[var(--color-brand)] hover:text-white transition cursor-pointer shrink-0"
        >
          <MessageSquarePlus className="w-3.5 h-3.5" />
          <span>{isHi ? "अपना अनुभव साझा करें" : "Share Your Experience"}</span>
        </button>
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {visibleReviews.slice(0, 8).map((t) => (
          <article key={t.id} className="bg-[var(--color-surface)] border border-[var(--color-border)] border-t-4 border-t-[var(--color-brand)] rounded-2xl p-5 shadow-xs flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex gap-0.5 text-[#C9A84C]">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} className={`w-3.5 h-3.5 ${n <= t.rating ? "fill-current" : "opacity-25"}`} />
                  ))}
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[var(--color-surface-tint)] text-[var(--color-brand)] border border-[var(--color-border)]">
                  {isHi ? SERVICE_LABELS[t.service].hi : SERVICE_LABELS[t.service].en}
                </span>
              </div>
              <p className="text-[var(--color-text-muted)] italic leading-relaxed text-xs sm:text-sm">
                &ldquo;{isHi ? t.quoteHi : t.quoteEn}&rdquo;
              </p>
            </div>

            <div className="pt-3 border-t border-[var(--color-border)] flex items-center justify-between gap-2">
              <div className="min-w-0">
                <h4 className="font-serif font-bold text-[var(--color-text)] text-base truncate">{t.name}</h4>
                <p className="text-[var(--color-text-muted)] text-[11px] flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 text-[var(--color-brand)] shrink-0" />
                  <span>{t.location}</span>
                </p>
              </div>
              {t.userSubmitted ? (
                <span className="text-[10px] font-bold text-[#2F6B4F] bg-[#2F6B4F]/10 px-2 py-0.5 rounded-full shrink-0">{isHi ? "नया" : "Just Shared"}</span>
              ) : (
                <CheckCircle2 className="w-4 h-4 text-[#2F6B4F] shrink-0" aria-label="Verified Devotee" />
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Share Experience Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-[var(--color-border)] pb-3">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[var(--color-brand)] flex items-center gap-1.5">
                  <Sparkles className="w-5 h-5 text-[#C9A84C]" />
                  <span>{isHi ? "अपना अनुभव साझा करें" : "Share Your Experience"}</span>
                </h3>
                <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                  {isHi ? "आपका अनुभव अन्य यजमानों को सही मार्गदर्शन चुनने में सहायता करता है।" : "Help fellow devotees discover authentic Vedic guidance."}
                </p>
              </div>
              <button type="button" onClick={() => setModalOpen(false)} className="p-2 rounded-full bg-[var(--color-surface-tint)]" aria-label="Close">
                <X className="w-4 h-4" />
              </button>
            </div>

            {submittedWaUrl ? (
              <div className="space-y-4 py-3 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#2F6B4F] mx-auto" />
                <p className="text-sm font-bold text-[var(--color-text)]">
                  {isHi ? "धन्यवाद! आपका अनुभव इस पृष्ठ पर प्रकाशित हो गया है।" : "Thank you! Your experience is now live on this page."}
                </p>
                <div className="flex flex-col sm:flex-row gap-2 justify-center">
                  <a href={submittedWaUrl} target="_blank" rel="noopener noreferrer" className="btn-primary px-5 py-2.5 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5">
                    <Send className="w-3.5 h-3.5" />
                    <span>{isHi ? "अयोध्या कार्यालय को सत्यापन हेतु भेजें" : "Submit for Featured Verification on WhatsApp"}</span>
                  </a>
                  <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-full border border-[var(--color-border)] text-xs font-bold text-[var(--color-text)]">
                    {isHi ? "बंद करें" : "Close"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 text-xs">
                <div className="flex items-center justify-between p-3 rounded-xl bg-[var(--color-surface-tint)] border border-[var(--color-border)]">
                  <span className="font-bold text-[var(--color-text)]">{isHi ? "आपकी रेटिंग:" : "Your Rating:"}</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button key={n} type="button" onClick={() => setRating(n)} aria-label={`${n} stars`} className="p-0.5 cursor-pointer">
                        <Star className={`w-5 h-5 ${n <= rating ? "fill-[#C9A84C] text-[#C9A84C]" : "text-[var(--color-border)]"}`} />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="space-y-1">
                    <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "आपका नाम *" : "Your Name *"}</span>
                    <input required type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Amit Tiwari" className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2" />
                  </label>
                  <label className="space-y-1">
                    <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "शहर / देश *" : "City / Country *"}</span>
                    <input required type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Bengaluru / London" className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2" />
                  </label>
                </div>
                <label className="block space-y-1">
                  <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "ली गई सेवा:" : "Service Experienced:"}</span>
                  <select value={service} onChange={(e) => setService(e.target.value as Exclude<ServiceTag, "all">)} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2 bg-[var(--color-surface)]">
                    {(Object.keys(SERVICE_LABELS) as Exclude<ServiceTag, "all">[]).map((k) => (
                      <option key={k} value={k}>{isHi ? SERVICE_LABELS[k].hi : SERVICE_LABELS[k].en}</option>
                    ))}
                  </select>
                </label>
                <label className="block space-y-1">
                  <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "आपका अनुभव *" : "Your Experience *"}</span>
                  <textarea required rows={3} value={quote} onChange={(e) => setQuote(e.target.value)} placeholder={isHi ? "आचार्य जी के परामर्श, पूजन या यंत्र का अनुभव लिखें..." : "Share how Acharya Ji's guidance, puja, or yantra helped your family..."} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2" />
                </label>
                <button type="submit" className="btn-primary w-full py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" />
                  <span>{isHi ? "अनुभव प्रकाशित करें" : "Publish My Experience"}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
// END OF FILE
