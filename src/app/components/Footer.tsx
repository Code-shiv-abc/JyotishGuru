"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  MapPin,
  Mail,
  Globe,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "./ServiceWorkerRegister";
import { PAN_INDIA_QUICK_CITIES } from "@/lib/panditCities";
import { trackEvent } from "@/lib/analytics";
import {
  ACHARYA_NAME,
  BRAND_NAME,
  OFFICE_EMAIL,
  OFFICE_PHONE_DISPLAY,
  OFFICE_PHONE_E164,
  WHATSAPP_NUMBER,
} from "@/lib/constants";

const CORE_LINKS = [
  { href: "/horoscope", en: "Daily Drik Panchang & Rashifal", hi: "दैनिक दृक् पंचांग एवं राशिफल" },
  { href: "/kundali", en: "Free Janam Kundali (D1–D60)", hi: "निःशुल्क जन्म कुंडली (D1–D60)" },
  { href: "/kundali-matching", en: "36-Guna Ashtakoot Matching", hi: "विवाह 36-गुण अष्टकूट मिलान" },
  { href: "/muhurat", en: "Live Shubh Muhurat Finder", hi: "लाइव शुभ मुहूर्त कैलकुलेटर" },
  { href: "/puja", en: "Live Online E-Puja (NRI)", hi: "लाइव ऑनलाइन ई-पूजा (NRI)" },
  { href: "/book-pandit", en: "Book Doorstep Pandit (Pan-India)", hi: "घर पर पंडित जी (Pan-India)" },
  { href: "/yantras", en: "Hand-Inscribed Siddha Yantras", hi: "हस्तलिखित सिद्ध यंत्र" },
  { href: "/book", en: "1-on-1 Jyotish Consultation", hi: "1-ऑन-1 ज्योतिष परामर्श" },
];

const QUICK_INFO_LINKS = [
  { href: "/about", en: "About Acharya Ji", hi: "आचार्य परिचय" },
  { href: "/services", en: "All Vedic Services", hi: "सभी वैदिक सेवाएँ" },
  { href: "/blog", en: "Vedic Shastra Blog", hi: "वैदिक शास्त्र ब्लॉग" },
  { href: "/privacy-policy", en: "Privacy Policy", hi: "गोपनीयता नीति" },
  { href: "/terms-of-service", en: "Terms of Service", hi: "सेवा की शर्तें" },
  { href: "/refund-policy", en: "Refund & Shipping Policy", hi: "रिफंड एवं शिपिंग नीति" },
];

export default function Footer() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  const whatsappHref =
    `https://wa.me/${WHATSAPP_NUMBER}?text=` +
    encodeURIComponent(
      `Namaste ${ACHARYA_NAME} Ji, I visited ${BRAND_NAME} and would like guidance.`
    );

  return (
    <footer className="relative bg-[#1A080C] text-[#F7ECD6] border-t-2 border-[#C9A84C]/50 pt-14 pb-28 lg:pb-12 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[560px] h-[220px] rounded-full bg-[#C9A84C]/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: Brand Crest & Direct Office Contact */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block group">
              <div className="rounded-2xl bg-[#F7ECD6] p-3 inline-flex items-center justify-center shadow-md border border-[#C9A84C]/70 group-hover:scale-[1.02] transition-transform">
                <img
                  src="/logo-full.png"
                  alt={BRAND_NAME}
                  className="h-16 sm:h-20 w-auto object-contain"
                />
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-[#F7ECD6]/80 leading-relaxed">
              {isHi
                ? "पावन नगरी अयोध्या धाम से आचार्य श्री रविन्द्र शुक्ल शास्त्री द्वारा संचालित प्रामाणिक पाराशरी ज्योतिष, दृक् गणित पंचांग, संपूर्ण भारत में घर पर पंडित जी, लाइव ऑनलाइन ई-पूजा एवं हस्तलिखित सिद्ध यंत्र।"
                : `Rooted in the sacred Vedic lineage of Ayodhya Dham, ${ACHARYA_NAME} brings authentic Parashari Jyotish, Drik Panchang, Pan-India Doorstep Pandits, Live Online E-Puja, and Hand-Inscribed Siddha Yantras worldwide.`}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("footer_whatsapp_click")}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C9A84C] text-[#1A080C] font-bold text-xs hover:bg-[#DFBE68] transition"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>{isHi ? "WhatsApp पर संपर्क करें" : "WhatsApp Office"}</span>
              </a>
              <a
                href={`tel:${OFFICE_PHONE_E164}`}
                onClick={() => trackEvent("footer_call_click")}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#C9A84C]/50 text-[#F7ECD6] font-semibold text-xs hover:bg-[#C9A84C]/15 transition"
              >
                <Phone className="w-3.5 h-3.5 text-[#C9A84C]" />
                <span>{OFFICE_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          {/* Column 2: Sacred Services & Tools */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-serif text-lg font-bold text-[#F3D27A] tracking-wide">
              {isHi ? "वैदिक सेवाएँ एवं टूल्स" : "Vedic Services & Tools"}
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {CORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#F7ECD6]/80 hover:text-[#F3D27A] transition inline-flex items-center gap-1"
                  >
                    <span>{isHi ? item.hi : item.en}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Pan-India Doorstep Cities */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="font-serif text-lg font-bold text-[#F3D27A] tracking-wide">
              {isHi ? "संपूर्ण भारत में पंडित जी" : "Pan-India Doorstep Pandit"}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {PAN_INDIA_QUICK_CITIES.map((city) => (
                <Link
                  key={city.slug}
                  href={`/book-pandit/${city.slug}`}
                  prefetch={false}
                  className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#2C0E15] border border-[#C9A84C]/25 text-[#F7ECD6]/85 hover:border-[#C9A84C] hover:text-[#F3D27A] transition"
                >
                  {isHi ? city.nameHi : city.nameEn}
                </Link>
              ))}
              <Link
                href="/book-pandit"
                className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#7A1F2B] border border-[#C9A84C] text-white hover:bg-[#962837] transition inline-flex items-center gap-0.5"
              >
                <span>{isHi ? "अन्य शहर" : "All Cities"}</span>
                <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="pt-2 flex items-start gap-2 text-[11px] text-[#F7ECD6]/75">
              <Globe className="w-3.5 h-3.5 text-[#C9A84C] shrink-0 mt-0.5" />
              <span>
                {isHi
                  ? "विदेश (NRI) ऑनलाइन ई-पूजा एवं सिद्ध यंत्र: USA, UK, UAE, Canada व विश्वव्यापी।"
                  : "NRI Online E-Puja & Yantras: India, USA, UK, UAE, Canada & Worldwide."}
              </span>
            </div>
          </div>

          {/* Column 4: Ayodhya Office & Policy Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-serif text-lg font-bold text-[#F3D27A] tracking-wide">
              {isHi ? "अयोध्या धाम कार्यालय" : "Ayodhya Office"}
            </h3>
            <div className="space-y-2 text-xs text-[#F7ECD6]/80">
              <p className="flex items-start gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C9A84C] shrink-0 mt-0.5" />
                <span>{isHi ? "अयोध्या धाम, उत्तर प्रदेश, भारत" : "Ayodhya Dham, Uttar Pradesh, India"}</span>
              </p>
              <a
                href={`mailto:${OFFICE_EMAIL}`}
                className="flex items-center gap-1.5 hover:text-[#F3D27A] transition"
              >
                <Mail className="w-3.5 h-3.5 text-[#C9A84C] shrink-0" />
                <span>{OFFICE_EMAIL}</span>
              </a>
            </div>
            <ul className="pt-2 border-t border-[#C9A84C]/20 space-y-1.5 text-xs">
              {QUICK_INFO_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[#F7ECD6]/75 hover:text-[#F3D27A] transition">
                    {isHi ? item.hi : item.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-[#C9A84C]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#F7ECD6]/65">
          <div className="flex items-center gap-1.5 text-center sm:text-left">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C9A84C] shrink-0" />
            <span>
              © {year}{" "}
              {isHi
                ? "आचार्य रविन्द्र — एस्ट्रो वेदम (अयोध्या धाम)। सर्वाधिकार सुरक्षित।"
                : `${BRAND_NAME} (Ayodhya Dham). All rights reserved.`}
            </span>
          </div>
          <p className="text-center sm:text-right max-w-md">
            {isHi
              ? "ज्योतिष, पूजा एवं सिद्ध यंत्र पारंपरिक वैदिक परंपरा व आध्यात्मिक मार्गदर्शन हेतु हैं।"
              : "Vedic Jyotish, Puja & Yantras are offered for traditional spiritual guidance and heritage devotion."}
          </p>
        </div>
      </div>
    </footer>
  );
}
