"use client";

import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Compass, Sparkles, Hexagon, CalendarClock } from "lucide-react";
import { useLanguage } from "../ServiceWorkerRegister";

export default function HeroSection() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <section className="relative bg-[var(--color-bg)] pt-24 pb-10 sm:pt-30 sm:pb-14 overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,rgba(201,168,76,0.14),transparent_70%)]"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Verified Ayodhya Peeth Trust Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] shadow-xs mb-4">
          <ShieldCheck className="w-4 h-4 text-[#2F6B4F] shrink-0" />
          <span className="text-xs font-bold text-[var(--color-brand)] tracking-wide">
            {isHi
              ? "अयोध्या धाम • आचार्य श्री रविन्द्र शुक्ल शास्त्री • संपूर्ण भारत व विदेश"
              : "Ayodhya Dham • Acharya Shri Ravindra Shukla Shastri • Pan-India & Worldwide"}
          </span>
        </div>

        <h1 className="font-serif font-bold text-4xl sm:text-5xl lg:text-6xl text-[var(--color-text)] leading-[1.14] tracking-tight">
          {isHi ? (
            <>
              सटीक दृक् पंचांग, जन्म कुंडली एवं{" "}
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
            ? "पावन नगरी अयोध्या धाम से पाराशरी जन्म कुंडली, 36-गुण मिलान, संपूर्ण भारत में घर पर पंडित जी, लाइव ऑनलाइन ई-पूजन एवं हस्तलिखित सिद्ध यंत्र।"
            : "Precision Parashari Janam Kundali, 36-Guna matching, Pan-India Doorstep Pandits, Live Online E-Puja worldwide, and Ayodhya Pran-Pratishthit Siddha Yantras."}
        </p>

        {/* Primary Conversion Row */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/kundali"
            className="btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-bold transition active:scale-[0.97]"
          >
            <Compass className="w-4 h-4" />
            <span>{isHi ? "निःशुल्क जन्म कुंडली बनाएँ" : "Get Free Kundali"}</span>
          </Link>

          <Link
            href="/book"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[var(--color-brand)] text-white text-sm sm:text-base font-bold shadow-sm hover:opacity-95 transition active:scale-[0.97]"
          >
            <span>{isHi ? "1-ऑन-1 परामर्श बुक करें" : "Book 1-on-1 Consultation"}</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* All 4 Flagship Pillar Shortcuts */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
          <Link href="/book-pandit" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] transition">
            <span>{isHi ? "घर पर पंडित जी (Pan-India)" : "Book Doorstep Pandit (Pan-India)"}</span>
          </Link>
          <Link href="/puja" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] transition">
            <Sparkles className="w-3.5 h-3.5 text-[#E8871E]" />
            <span>{isHi ? "ऑनलाइन ई-पूजन (NRI)" : "Live Online E-Puja (NRI)"}</span>
          </Link>
          <Link href="/yantras" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] transition">
            <Hexagon className="w-3.5 h-3.5 text-[#C9A84C]" />
            <span>{isHi ? "हस्तलिखित सिद्ध यंत्र" : "Siddha Yantras"}</span>
          </Link>
          <Link href="/muhurat" className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-brand)] hover:text-[var(--color-brand)] transition">
            <CalendarClock className="w-3.5 h-3.5 text-[#2F6B4F]" />
            <span>{isHi ? "शुभ मुहूर्त कैलकुलेटर" : "Shubh Muhurat Finder"}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
// END OF FILE
