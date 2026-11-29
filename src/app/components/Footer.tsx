"use client";

import Link from "next/link";
import { Sparkles, MapPin, MessageCircle, Phone } from "lucide-react";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";

export default function Footer() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const quickLinks = [
    { href: "/", en: "Home", hi: "मुख्य पृष्ठ" },
    { href: "/about", en: "About Acharya Ji", hi: "आचार्य जी के बारे में" },
    { href: "/blog", en: "Vedic Blog", hi: "वैदिक लेख" },
    { href: "/book", en: "Book Consultation", hi: "परामर्श बुक करें" },
  ];

  const serviceLinks = [
    { href: "/horoscope", en: "Daily Drik Panchang & Rashifal", hi: "दैनिक दृक् पंचांग एवं राशिफल" },
    { href: "/kundali", en: "Free Kundali & Pro Shodashvarga", hi: "निःशुल्क कुंडली एवं षोडशवर्ग" },
    { href: "/kundali-matching", en: "Ashtakoot Kundali Matching", hi: "विवाह गुण मिलान" },
    { href: "/services", en: "All Consultation Services", hi: "सभी ज्योतिष सेवाएँ" },
  ];

  return (
    <footer className="bg-[#0D0B1A] border-t border-[#C9A84C]/25 pt-16 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand Column */}
          <div className="space-y-5">
            <Link href="/" className="inline-flex items-center gap-2">
              <Sparkles className="text-[#C9A84C] h-6 w-6" aria-hidden="true" />
              <span className="font-serif font-bold text-2xl text-[#E8E4F0]">
                {isHi ? "ज्योतिषगुरु" : "JyotishGuru"}
              </span>
            </Link>
            <p className="text-[#E8E4F0]/75 text-sm leading-relaxed max-w-sm">
              {isHi
                ? "पावन अयोध्या धाम से प्रामाणिक वैदिक ज्योतिष, दृक् पंचांग और कुंडली विश्लेषण — आचार्य श्री रविन्द्र शुक्ल शास्त्री।"
                : "Authentic Vedic astrology, Drik Panchang, and Parashari Kundali guidance from Ayodhya Dham by Acharya Shri Ravindra Shukla Shastri."}
            </p>
            <div>
              <a
                href="https://wa.me/918009124454?text=Namaste%20Acharya%20Shri%20Ravindra%20Shukla%20Shastri%20Ji%2C%20I%20would%20like%20to%20book%20a%20Vedic%20astrology%20consultation."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Acharya Shri Ravindra Shukla Shastri on WhatsApp"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#C9A84C] text-[#0D0B1A] hover:bg-[#d8b85e] transition-colors text-xs font-bold uppercase tracking-wider"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{isHi ? "WhatsApp परामर्श" : "WhatsApp Consult"}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif font-bold text-xl text-[#E8E4F0] mb-5">
              {isHi ? "त्वरित लिंक" : "Quick Links"}
            </h3>
            <ul className="space-y-3.5">
              {quickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[#E8E4F0]/75 hover:text-[#C9A84C] transition-colors text-sm">
                    {isHi ? item.hi : item.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif font-bold text-xl text-[#E8E4F0] mb-5">
              {isHi ? "वैदिक सेवाएँ" : "Vedic Services"}
            </h3>
            <ul className="space-y-3.5">
              {serviceLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[#E8E4F0]/75 hover:text-[#C9A84C] transition-colors text-sm">
                    {isHi ? item.hi : item.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif font-bold text-xl text-[#E8E4F0] mb-5">
              {isHi ? "संपर्क सूत्र" : "Contact"}
            </h3>
            <ul className="space-y-4 text-sm text-[#E8E4F0]/75">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#C9A84C] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {isHi ? "अयोध्या धाम," : "Ayodhya Dham,"}
                  <br />
                  {isHi ? "उत्तर प्रदेश, भारत" : "Uttar Pradesh, India"}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#C9A84C] shrink-0" aria-hidden="true" />
                <a href="tel:+918009124454" className="hover:text-[#C9A84C] transition-colors font-medium">
                  +91 80091 24454
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MessageCircle className="w-5 h-5 text-[#C9A84C] shrink-0" aria-hidden="true" />
                <a
                  href="https://wa.me/918009124454"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C9A84C] transition-colors"
                >
                  {isHi ? "सीधा WhatsApp अपॉइंटमेंट" : "Direct WhatsApp Appointment"}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#C9A84C]/15 pt-7 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#E8E4F0]/65">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} {isHi ? "ज्योतिषगुरु — आचार्य श्री रविन्द्र शुक्ल शास्त्री। सर्वाधिकार सुरक्षित।" : "JyotishGuru — Acharya Shri Ravindra Shukla Shastri. All rights reserved."}
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-[#C9A84C] transition-colors">
              {isHi ? "गोपनीयता नीति" : "Privacy Policy"}
            </Link>
            <Link href="/terms-of-service" className="hover:text-[#C9A84C] transition-colors">
              {isHi ? "सेवा की शर्तें" : "Terms of Service"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
// END OF FILE
