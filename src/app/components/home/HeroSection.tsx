"use client";

import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Compass, Sparkles } from "lucide-react";
import { useLanguage } from "../ServiceWorkerRegister";

export default function HeroSection() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <section className="relative bg-[var(--color-bg)] pt-24 pb-12 sm:pt-32 sm:pb-16 overflow-x-clip">
      {/* Subtle static heritage radial warmth (zero animation, zero repaint) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,rgba(232,135,30,0.10),transparent_70%)]"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Verified Ayodhya Peeth Trust Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] shadow-xs mb-5">
          <ShieldCheck className="w-4 h-4 text-[#2F6B4F] shrink-0" />
          <span className="text-xs font-bold text-[var(--color-brand)] tracking-wide">
            {isHi
              ? "अयोध्या धाम • आचार्य श्री रविन्द्र शुक्ल शास्त्री"
              : "Ayodhya Dham • Acharya Shri Ravindra Shukla Shastri"}
          </span>
        </div>

        {/* Immediate-Paint LCP Headline (100% visible without JS) */}
        <h1 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-[var(--color-text)] leading-[1.14] tracking-tight">
          {isHi ? (
            <>
              सटीक दृक पंचांग, जन्म कुंडली एवं{" "}
              <span className="text-[var(--color-brand)]">प्रामाणिक वैदिक पूजन</span>
            </>
          ) : (
            <>
              Authentic Drik Panchang, Kundali &{" "}
              <span className="text-[var(--color-brand)]">Vedic Puja Guidance</span>
            </>
          )}
        </h1>

        <p className="mt-4 text-base sm:text-lg text-[var(--color-text-muted)] max-w-2xl mx-auto leading-relaxed">
          {isHi
            ? "पावन नगरी अयोध्या धाम से सटीक पाराशरी जन्म कुंडली विश्लेषण, 36-गुण विवाह मिलान, ऑनलाइन ई-पूजन एवं घर पर प्रमाणित वैदिक पंडित सेवा।"
            : "Precision Parashari Janam Kundali, 36-Guna marriage matching, live Online E-Puja, and verified doorstep Vedic Pandits across Ayodhya, Lucknow, Gonda & Kanpur."}
        </p>

        {/* Primary Action Row (150ms crisp press feedback) */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/kundali"
            className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold transition duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97]"
          >
            <Compass className="w-4 h-4" />
            <span>{isHi ? "निःशुल्क जन्म कुंडली बनाएँ" : "Get Free Kundali"}</span>
          </Link>

          <Link
            href="/book"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[var(--color-brand)] text-white text-sm sm:text-base font-bold shadow-sm hover:opacity-95 transition duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97]"
          >
            <span>{isHi ? "1-ऑन-1 परामर्श बुक करें" : "Book Consultation"}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Clean Secondary Ritual Shortcuts (Zero Clash: E-Puja vs Doorstep Pandit) */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold">
          <Link
            href="/puja"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] transition duration-150 active:scale-[0.97]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#E8871E]" />
            <span>{isHi ? "ऑनलाइन ई-पूजन (विश्वव्यापी)" : "Online E-Puja (Worldwide)"}</span>
          </Link>
          <Link
            href="/book-pandit"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] transition duration-150 active:scale-[0.97]"
          >
            <span>{isHi ? "घर पर पंडित जी बुक करें (उ.प्र.)" : "Book Doorstep Pandit (UP)"}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
// END OF FILE
