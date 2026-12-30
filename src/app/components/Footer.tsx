"use client";

import Link from "next/link";
import { MapPin, MessageCircle, Phone, Mail, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";
import { PAN_INDIA_QUICK_CITIES } from "@/lib/panditCities";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
  buildWhatsAppUrl,
} from "@/lib/constants";

export default function Footer() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const quickLinks = [
    { href: "/", en: "Home", hi: "मुख्य पृष्ठ" },
    { href: "/about", en: "About Acharya Ji", hi: "आचार्य जी के बारे में" },
    { href: "/services", en: "All Vedic Services", hi: "सभी वैदिक सेवाएँ" },
    { href: "/blog", en: "Vedic Knowledge Blog", hi: "वैदिक ज्ञान लेख" },
    { href: "/book", en: "Book Consultation", hi: "परामर्श बुक करें" },
  ];

  const serviceLinks = [
    { href: "/horoscope", en: "Daily Drik Panchang & Rashifal", hi: "दैनिक दृक् पंचांग एवं राशिफल" },
    { href: "/kundali", en: "Free Janam Kundali", hi: "निःशुल्क जन्म कुंडली" },
    { href: "/kundali-matching", en: "Ashtakoot Kundali Matching", hi: "विवाह गुण मिलान" },
    { href: "/muhurat", en: "Shubh Muhurat Finder", hi: "शुभ मुहूर्त खोजक" },
    { href: "/puja", en: "Online E-Puja (Worldwide)", hi: "ऑनलाइन ई-पूजा (विश्वव्यापी)" },
    { href: "/yantras", en: "Hand-Inscribed Siddha Yantras", hi: "हस्तनिर्मित सिद्ध यंत्र" },
    { href: "/book-pandit", en: "Pan-India Doorstep Pandit", hi: "संपूर्ण भारत पंडित बुकिंग" },
  ];

  const waHref = buildWhatsAppUrl(
    "Namaste Acharya Shri Ravindra Shukla Shastri Ji, I would like to inquire about Vedic astrology and puja services."
  );

  return (
    <footer className="bg-[#1A080C] text-[#F7ECD6] border-t border-[#C9A84C]/35 pt-14 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <img
                src="/logo-full.png"
                alt="Acharya Ravindra - Astro Vedam"
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-[#F7ECD6]/80 text-sm leading-relaxed max-w-sm">
              {isHi
                ? "पावन अयोध्या धाम से प्रामाणिक वैदिक ज्योतिष, दृक् पंचांग, ऑनलाइन ई-पूजा, सिद्ध यंत्र और संपूर्ण भारत में वैदिक पंडित सेवाएँ।"
                : "Authentic Vedic astrology, Drik Panchang, Online E-Puja, Siddha Yantras, and Pan-India Pandit services from Ayodhya Dham by Acharya Shri Ravindra Shukla Shastri."}
            </p>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Acharya Shri Ravindra Shukla Shastri on WhatsApp"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#C9A84C] text-[#1A080C] hover:bg-[#DFC068] transition-colors text-xs font-bold uppercase tracking-wider shadow-md"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{isHi ? "WhatsApp परामर्श" : "WhatsApp Consult"}</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-bold text-lg text-[#E6C56F] mb-4">
              {isHi ? "त्वरित लिंक" : "Quick Links"}
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#F7ECD6]/80 hover:text-[#E6C56F] transition-colors text-sm"
                  >
                    {isHi ? item.hi : item.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Vedic Services */}
          <div>
            <h3 className="font-serif font-bold text-lg text-[#E6C56F] mb-4">
              {isHi ? "वैदिक सेवाएँ" : "Vedic Services"}
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#F7ECD6]/80 hover:text-[#E6C56F] transition-colors text-sm"
                  >
                    {isHi ? item.hi : item.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif font-bold text-lg text-[#E6C56F] mb-4">
              {isHi ? "संपर्क सूत्र" : "Contact & Lineage"}
            </h3>
            <ul className="space-y-3.5 text-sm text-[#F7ECD6]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#C9A84C] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  {isHi ? "अयोध्या धाम, उत्तर प्रदेश, भारत" : "Ayodhya Dham, Uttar Pradesh, India"}
                  <br />
                  <span className="text-xs text-[#E6C56F]/85">
                    {isHi ? "संपूर्ण भारत एवं विश्वव्यापी सेवा" : "Serving Pan-India & NRI Worldwide"}
                  </span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#C9A84C] shrink-0" aria-hidden="true" />
                <a
                  href={`tel:${CONTACT_PHONE_E164}`}
                  className="hover:text-[#E6C56F] transition-colors font-medium"
                >
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#C9A84C] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="hover:text-[#E6C56F] transition-colors"
                >
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-2 text-xs text-[#F7ECD6]/70 pt-1">
                <ShieldCheck className="w-4 h-4 text-[#C9A84C] shrink-0" aria-hidden="true" />
                <span>
                  {isHi ? "100% गोपनीय एवं शास्त्रोक्त मार्गदर्शन" : "100% Confidential & Shastra-Rooted"}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Pan-India Pandit Hubs Strip */}
        <div className="border-t border-[#C9A84C]/20 pt-6 pb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E6C56F] mb-3">
            {isHi ? "प्रमुख शहर - पंडित बुकिंग (संपूर्ण भारत)" : "Pan-India Doorstep Pandit Hubs"}
          </p>
          <div className="flex flex-wrap gap-2">
            {PAN_INDIA_QUICK_CITIES.map((city) => (
              <Link
                key={city.slug}
                href={`/book-pandit/${city.slug}`}
                prefetch={false}
                className="px-3 py-1 rounded-full text-xs bg-[#2A0E15] border border-[#C9A84C]/25 text-[#F7ECD6]/85 hover:border-[#C9A84C] hover:text-[#E6C56F] transition-colors"
              >
                {isHi ? city.nameHi : city.nameEn}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="border-t border-[#C9A84C]/20 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#F7ECD6]/65">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()}{" "}
            {isHi
              ? "आचार्य रविन्द्र - एस्ट्रो वेदम। सर्वाधिकार सुरक्षित।"
              : "Acharya Ravindra - Astro Vedam. All rights reserved."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/privacy-policy" className="hover:text-[#E6C56F] transition-colors">
              {isHi ? "गोपनीयता नीति" : "Privacy Policy"}
            </Link>
            <Link href="/terms-of-service" className="hover:text-[#E6C56F] transition-colors">
              {isHi ? "सेवा की शर्तें" : "Terms of Service"}<Link href="/refund-policy" className="hover:text-[#E6C56F] transition-colors">{isHi ? "रिफंड नीति" : "Refund Policy"}</Link>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
// END OF FILE
