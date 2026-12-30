"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  Languages,
  ChevronDown,
  Compass,
  HeartHandshake,
  CalendarClock,
  BookOpen,
  ScrollText,
  Flame,
  Hexagon,
  MapPin,
  PhoneCall,
  UserCheck,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "./ServiceWorkerRegister";
import { CONTACT_PHONE_DISPLAY, buildWhatsAppUrl } from "@/lib/constants";

const PRIMARY_LINKS = [
  { href: "/", en: "Home", hi: "मुख्य" },
  { href: "/horoscope", en: "Panchang", hi: "पंचांग" },
  { href: "/puja", en: "E-Puja", hi: "ई-पूजन", icon: Flame },
  { href: "/yantras", en: "Yantras", hi: "सिद्ध यंत्र", icon: Hexagon },
  { href: "/book-pandit", en: "Book Pandit", hi: "पंडित जी", icon: MapPin },
];

const VEDIC_TOOLS = [
  {
    href: "/kundali",
    en: "Free Janam Kundali",
    hi: "निःशुल्क जन्म कुंडली",
    descEn: "Lagna, Navamsa (D-9) & Vimshottari Dasha",
    descHi: "लग्न, नवमांश व विंशोत्तरी दशा",
    icon: Compass,
  },
  {
    href: "/kundali-matching",
    en: "36-Guna Kundali Matching",
    hi: "विवाह 36-गुण मिलान",
    descEn: "Ashtakoot Milan & Manglik Dosha check",
    descHi: "अष्टकूट मिलान व मांगलिक दोष",
    icon: HeartHandshake,
  },
  {
    href: "/muhurat",
    en: "Shubh Muhurat Finder",
    hi: "शुभ मुहूर्त खोजक",
    descEn: "45-day live Drik Ganita auspicious dates",
    descHi: "विवाह, गृह प्रवेश व वाहन मुहूर्त",
    icon: CalendarClock,
  },
  {
    href: "/services",
    en: "All Astrology Services",
    hi: "सभी ज्योतिष सेवाएँ",
    descEn: "Career, marriage, Vastu & Vedic remedies",
    descHi: "करियर, विवाह, वास्तु एवं उपाय",
    icon: ScrollText,
  },
  {
    href: "/blog",
    en: "Vedic Guides & Blog",
    hi: "वैदिक ज्ञान लेख",
    descEn: "Shastra insights & transit guides",
    descHi: "शास्त्र ज्ञान एवं गोचर मार्गदर्शन",
    icon: BookOpen,
  },
  {
    href: "/about",
    en: "About Acharya Ji",
    hi: "आचार्य जी का परिचय",
    descEn: "Ayodhya Dham lineage & credentials",
    descHi: "अयोध्या धाम वैदिक परंपरा",
    icon: UserCheck,
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const isHi = lang === "hi";
  const [isOpen, setIsOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isToolActive = VEDIC_TOOLS.some((t) => pathname?.startsWith(t.href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setToolsOpen(false);
        setIsOpen(false);
      }
    };
    const onOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onOutside);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const waHref = buildWhatsAppUrl(
    "Namaste Acharya Shri Ravindra Shukla Shastri Ji, I would like to book a Vedic consultation."
  );

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
          scrolled
            ? "bg-[var(--color-surface)]/95 backdrop-blur-md border-b border-[var(--color-border)] shadow-sm py-2"
            : "bg-[var(--color-bg)]/95 backdrop-blur-sm border-b border-[var(--color-border)]/60 py-2.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14 gap-3">
          {/* Main Brand Logo */}
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="inline-flex items-center gap-2.5 shrink-0 group"
          >
            <span className="w-10 h-10 rounded-full bg-[#1A080C] border border-[#C9A84C]/70 p-1 flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <img
                src="/logo-mark.png?v=3"
                alt="Acharya Ravindra - Astro Vedam"
                className="w-full h-full object-contain"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif font-bold text-lg sm:text-xl text-[#7A1F2B] tracking-tight">
                {isHi ? "आचार्य रविन्द्र" : "Acharya Ravindra"}
              </span>
              <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-[#855D14] mt-0.5">
                {isHi ? "एस्ट्रो वेदम • अयोध्या धाम" : "Astro Vedam • Ayodhya"}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {PRIMARY_LINKS.map((link) => {
              const Icon = link.icon;
              const active =
                link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition ${
                    active
                      ? "bg-[var(--color-brand-soft)] text-[#7A1F2B] font-bold"
                      : "text-[var(--color-text)] hover:text-[#7A1F2B] hover:bg-[var(--color-surface-tint)]"
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5 text-[#7A1F2B]" />}
                  <span>{isHi ? link.hi : link.en}</span>
                </Link>
              );
            })}

            {/* Vedic Tools Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setToolsOpen(true)}
              onMouseLeave={() => setToolsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={toolsOpen}
                aria-haspopup="menu"
                onClick={() => setToolsOpen((v) => !v)}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-full text-sm font-medium transition cursor-pointer ${
                  isToolActive || toolsOpen
                    ? "bg-[var(--color-brand-soft)] text-[#7A1F2B] font-bold"
                    : "text-[var(--color-text)] hover:text-[#7A1F2B] hover:bg-[var(--color-surface-tint)]"
                }`}
              >
                <span>{isHi ? "वैदिक टूल्स" : "Vedic Tools"}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${toolsOpen ? "rotate-180" : ""}`}
                />
              </button>

              {toolsOpen && (
                <div className="absolute right-0 top-full pt-2 w-[360px] z-50">
                  <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-xl p-2 grid grid-cols-1 gap-1">
                    {VEDIC_TOOLS.map((tool) => {
                      const Icon = tool.icon;
                      return (
                        <Link
                          key={tool.href}
                          href={tool.href}
                          onClick={() => setToolsOpen(false)}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-[var(--color-surface-tint)] transition-colors group"
                        >
                          <span className="w-9 h-9 rounded-lg bg-[var(--color-brand-soft)] text-[#7A1F2B] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="flex-1 min-w-0">
                            <span className="block text-sm font-bold text-[var(--color-text)] group-hover:text-[#7A1F2B]">
                              {isHi ? tool.hi : tool.en}
                            </span>
                            <span className="block text-xs text-[var(--color-text-muted)] truncate">
                              {isHi ? tool.descHi : tool.descEn}
                            </span>
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-[#855D14] opacity-0 group-hover:opacity-100 transition-opacity mt-1" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(isHi ? "en" : "hi")}
              aria-label="Toggle language"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border border-[var(--color-border)] bg-[var(--color-surface-tint)] text-[#7A1F2B] hover:border-[#7A1F2B] transition cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{isHi ? "EN" : "हिन्दी"}</span>
            </button>

            <Link
              href="/book"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#7A1F2B] hover:bg-[#5E1620] text-[#FFFDF9] text-xs font-bold tracking-wide transition shadow-xs"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#E6C56F]" />
              <span>{isHi ? "परामर्श बुक करें" : "Book Consult"}</span>
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden p-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-[#7A1F2B] cursor-pointer"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-[#1A080C]/65 backdrop-blur-xs"
          />
          <aside className="relative z-10 ml-auto w-full max-w-xs bg-[var(--color-bg)] h-full shadow-2xl flex flex-col overflow-y-auto">
            <div className="bg-[#1A080C] p-5 flex items-center justify-between border-b border-[#C9A84C]/40">
              <img
                src="/logo-full.png?v=3"
                alt="Acharya Ravindra - Astro Vedam"
                className="h-12 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-full text-[#F7ECD6] hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-5 flex-1">
              <div className="space-y-1">
                {PRIMARY_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[var(--color-text)] hover:bg-[var(--color-surface-tint)] hover:text-[#7A1F2B]"
                  >
                    {isHi ? link.hi : link.en}
                  </Link>
                ))}
              </div>

              <div className="pt-3 border-t border-[var(--color-border)] space-y-1">
                <p className="px-3.5 text-[11px] font-bold uppercase tracking-wider text-[#855D14] mb-1">
                  {isHi ? "वैदिक टूल्स एवं सेवाएँ" : "Vedic Tools & Guides"}
                </p>
                {VEDIC_TOOLS.map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-3.5 py-2 rounded-xl text-sm text-[var(--color-text-muted)] hover:bg-[var(--color-surface-tint)] hover:text-[#7A1F2B]"
                  >
                    {isHi ? tool.hi : tool.en}
                  </Link>
                ))}
              </div>
            </div>

            <div className="p-4 border-t border-[var(--color-border)] bg-[var(--color-surface)] space-y-2.5">
              <Link
                href="/book"
                onClick={() => setIsOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-[#7A1F2B] text-[#FFFDF9] text-sm font-bold"
              >
                <PhoneCall className="w-4 h-4 text-[#E6C56F]" />
                <span>{isHi ? "1-ऑन-1 परामर्श बुक करें" : "Book 1-on-1 Consultation"}</span>
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[var(--color-surface-tint)] border border-[var(--color-border)] text-[#7A1F2B] text-xs font-bold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: {CONTACT_PHONE_DISPLAY}</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
// END OF FILE
