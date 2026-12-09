"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  Sparkles,
  Languages,
  ChevronDown,
  Compass,
  HeartHandshake,
  CalendarClock,
  BookOpen,
  ScrollText,
  ArrowUpRight,
} from "lucide-react";
import { useLanguage } from "./ServiceWorkerRegister";
import HavanKundIcon from "@/components/icons/HavanKundIcon";

type ToolItem = {
  href: string;
  en: string;
  hi: string;
  descEn: string;
  descHi: string;
  icon: typeof Compass;
  soon?: boolean;
};

const PRIMARY_LINKS = [
  { en: "Home", hi: "मुख्य पृष्ठ", href: "/" },
  { en: "Panchang", hi: "पंचांग व राशिफल", href: "/horoscope" },
  { en: "Book Puja", hi: "पूजन बुकिंग", href: "/puja", isPuja: true },
] as const;

// Scalable Vedic Tools registry — flip `soon: false` & set route when launching new modules
const VEDIC_TOOLS: ToolItem[] = [
  {
    href: "/kundali",
    en: "Free Janam Kundali (D1–D60)",
    hi: "निःशुल्क जन्म कुंडली (D1–D60)",
    descEn: "Lagna chart, Graha Bala & Vimshottari Dasha",
    descHi: "लग्न चक्र, ग्रह बल एवं विंशोत्तरी दशा",
    icon: Compass,
  },
  {
    href: "/kundali-matching",
    en: "36-Guna Kundali Matching",
    hi: "विवाह 36-गुण मिलान",
    descEn: "Ashtakoot Milan & Manglik Dosha analysis",
    descHi: "अष्टकूट मिलान व मांगलिक दोष विचार",
    icon: HeartHandshake,
  },
  {
    href: "/services",
    en: "All Astrology Services",
    hi: "सभी ज्योतिष सेवाएँ",
    descEn: "Vastu, career, marriage & Vedic remedies",
    descHi: "वास्तु, करियर, विवाह एवं वैदिक उपाय",
    icon: ScrollText,
  },
  {
    href: "/blog",
    en: "Vedic Guides & Blog",
    hi: "वैदिक लेख एवं ज्ञान",
    descEn: "Shastra insights, Ekadashi & festival guides",
    descHi: "शास्त्र ज्ञान, एकादशी व पर्व मार्गदर्शन",
    icon: BookOpen,
  },
  {
    href: "/horoscope",
    en: "Shubh Muhurat Finder",
    hi: "शुभ मुहूर्त कैलकुलेटर",
    descEn: "Vivah, Griha Pravesh & vehicle timings",
    descHi: "विवाह, गृह प्रवेश एवं वाहन मुहूर्त",
    icon: CalendarClock,
    soon: true,
  },
  {
    href: "/kundali-matching",
    en: "Love Compatibility",
    hi: "प्रेम अनुकूलता कैलकुलेटर",
    descEn: "Vedic Rashi & Nakshatra synastry",
    descHi: "वैदिक राशि एवं नक्षत्र अनुकूलता",
    icon: Sparkles,
    soon: true,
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

  const isToolActive = VEDIC_TOOLS.some((t) => !t.soon && pathname?.startsWith(t.href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setToolsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setToolsOpen(false);
        setIsOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "bg-[var(--color-surface)]/95 backdrop-blur-md border-b border-[var(--color-border)] shadow-sm py-2"
            : "bg-[var(--color-bg)]/90 backdrop-blur-sm border-b border-transparent py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14 gap-3">
          {/* Brand */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 shrink-0 focus-visible:outline-2 focus-visible:outline-[var(--color-brand)] rounded-lg"
            onClick={() => setIsOpen(false)}
          >
            <Sparkles className="w-5 h-5 text-[var(--color-brand)] shrink-0" />
            <span className="flex flex-col leading-none">
              <span className="font-serif font-bold text-xl sm:text-2xl text-[var(--color-text)] tracking-tight">
                {isHi ? "ज्योतिष गुरु" : "JyotishGuru"}
              </span>
              <span className="text-[10px] font-semibold tracking-wider uppercase text-[var(--color-accent-text)] mt-0.5 hidden sm:block">
                {isHi ? "अयोध्या धाम • दृक गणित" : "Ayodhya Dham • Drik"}
              </span>
            </span>
          </Link>

          {/* Desktop Flagship Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {PRIMARY_LINKS.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium transition duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 ${
                    active
                      ? "bg-[var(--color-brand-soft)] text-[var(--color-brand)] font-bold"
                      : "text-[var(--color-text)] hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-tint)]"
                  }`}
                >
                  {"isPuja" in link && link.isPuja && (
                    <HavanKundIcon className="w-4 h-4 shrink-0" />
                  )}
                  <span>{isHi ? link.hi : link.en}</span>
                </Link>
              );
            })}

            {/* Scalable Vedic Tools Dropdown */}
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
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-medium transition duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 cursor-pointer ${
                  isToolActive || toolsOpen
                    ? "bg-[var(--color-brand-soft)] text-[var(--color-brand)] font-bold"
                    : "text-[var(--color-text)] hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-tint)]"
                }`}
              >
                <span>{isHi ? "वैदिक टूल्स" : "Vedic Tools"}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${toolsOpen ? "rotate-180" : ""}`}
                />
              </button>

              {toolsOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-80 z-50" role="menu">
                  <div className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-xl p-2 space-y-0.5">
                    {VEDIC_TOOLS.map((t) => {
                      const Icon = t.icon;
                      const active = !t.soon && pathname?.startsWith(t.href);
                      return (
                        <Link
                          key={t.en}
                          href={t.href}
                          role="menuitem"
                          onClick={() => setToolsOpen(false)}
                          className={`flex items-start gap-3 px-3 py-2.5 rounded-xl transition duration-150 ${
                            active
                              ? "bg-[var(--color-brand-soft)] text-[var(--color-brand)]"
                              : "text-[var(--color-text)] hover:bg-[var(--color-surface-tint)]"
                          }`}
                        >
                          <span className="w-8 h-8 rounded-lg bg-[var(--color-surface-tint)] text-[var(--color-brand)] flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center gap-2 text-xs font-bold">
                              <span className="truncate">{isHi ? t.hi : t.en}</span>
                              {t.soon && (
                                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#2F6B4F]/12 text-[#2F6B4F] shrink-0">
                                  {isHi ? "शीघ्र" : "Soon"}
                                </span>
                              )}
                            </span>
                            <span className="block text-[11px] text-[var(--color-text-muted)] mt-0.5 line-clamp-1">
                              {isHi ? t.descHi : t.descEn}
                            </span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/about"
              className={`px-3.5 py-2 rounded-full text-sm font-medium transition duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 ${
                pathname === "/about"
                  ? "bg-[var(--color-brand-soft)] text-[var(--color-brand)] font-bold"
                  : "text-[var(--color-text)] hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-tint)]"
              }`}
            >
              {isHi ? "आचार्य परिचय" : "About"}
            </Link>
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center bg-[var(--color-surface-tint)] border border-[var(--color-border)] rounded-full p-0.5 text-xs font-bold"
            >
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-full transition duration-150 cursor-pointer ${
                  lang === "en" ? "bg-[var(--color-brand)] text-white" : "text-[var(--color-text-muted)]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("hi")}
                className={`px-2.5 py-1 rounded-full transition duration-150 cursor-pointer ${
                  lang === "hi" ? "bg-[var(--color-brand)] text-white" : "text-[var(--color-text-muted)]"
                }`}
              >
                हिन्दी
              </button>
            </div>

            <Link
              href="/book"
              className="btn-primary inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-bold transition duration-150 active:scale-95"
            >
              <span>{isHi ? "परामर्श बुक करें" : "Book Consult"}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="lg:hidden flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "hi" : "en")}
              aria-label="Switch language"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-bold text-[var(--color-brand)] transition duration-150 active:scale-95 cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{isHi ? "EN" : "हिन्दी"}</span>
            </button>
            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
              className="p-2 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)] transition duration-150 active:scale-95 cursor-pointer"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full Drawer (Clears MobileBottomNav) */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-[var(--color-bg)] pt-22 pb-28 px-5 overflow-y-auto lg:hidden">
          <div className="max-w-md mx-auto space-y-4">
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/puja"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-2xl bg-[var(--color-brand)] text-white font-bold text-sm shadow-sm active:scale-95 transition"
              >
                <HavanKundIcon className="w-4 h-4 shrink-0" />
                <span>{isHi ? "पूजन बुकिंग" : "Book Puja"}</span>
              </Link>
              <Link
                href="/book"
                onClick={() => setIsOpen(false)}
                className="btn-primary flex items-center justify-center gap-1.5 py-3 px-3 rounded-2xl font-bold text-sm active:scale-95 transition"
              >
                <span>{isHi ? "परामर्श बुक करें" : "Book Consult"}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            <nav className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] divide-y divide-[var(--color-border)] overflow-hidden">
              {[
                { en: "Home", hi: "मुख्य पृष्ठ", href: "/" },
                { en: "Daily Panchang & Rashifal", hi: "दैनिक पंचांग व राशिफल", href: "/horoscope" },
                { en: "About Acharya Ji", hi: "आचार्य परिचय", href: "/about" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between px-4 py-3.5 text-base font-bold transition ${
                    pathname === item.href
                      ? "bg-[var(--color-brand-soft)] text-[var(--color-brand)]"
                      : "text-[var(--color-text)]"
                  }`}
                >
                  <span>{isHi ? item.hi : item.en}</span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--color-accent-text)]" />
                </Link>
              ))}
            </nav>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent-text)] px-1 mb-2">
                {isHi ? "वैदिक टूल्स" : "Vedic Tools"}
              </p>
              <div className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] divide-y divide-[var(--color-border)] overflow-hidden">
                {VEDIC_TOOLS.map((t) => {
                  const Icon = t.icon;
                  return (
                    <Link
                      key={t.en}
                      href={t.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-[var(--color-text)] active:bg-[var(--color-surface-tint)]"
                    >
                      <span className="w-8 h-8 rounded-lg bg-[var(--color-surface-tint)] text-[var(--color-brand)] flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2 text-sm font-bold">
                          <span className="truncate">{isHi ? t.hi : t.en}</span>
                          {t.soon && (
                            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[#2F6B4F]/12 text-[#2F6B4F] shrink-0">
                              {isHi ? "शीघ्र" : "Soon"}
                            </span>
                          )}
                        </span>
                        <span className="block text-xs text-[var(--color-text-muted)] line-clamp-1">
                          {isHi ? t.descHi : t.descEn}
                        </span>
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
// END OF FILE
