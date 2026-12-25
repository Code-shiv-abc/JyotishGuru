"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import {
  Menu, X, Languages, ChevronDown, Compass,
  HeartHandshake, BookOpen, ScrollText, ArrowUpRight, Hexagon,
} from "lucide-react";
import { useLanguage } from "./ServiceWorkerRegister";
import HavanKundIcon from "@/components/icons/HavanKundIcon";

function KalashMiniIcon({ className = "w-4 h-4 shrink-0" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path fill="#2F6B4F" d="M11 11.5C7.2 10.6 5.2 8 6 6.2c2.5.4 5.2 2.2 6.5 5.3zM21 11.5c3.8-.9 5.8-3.5 5-5.3-2.5.4-5.2 2.2-6.5 5.3z" />
      <ellipse fill="#8F3B1D" cx="16" cy="8.2" rx="4.2" ry="4.5" />
      <rect fill="#F7BC2F" x="11.5" y="11" width="9" height="2.4" rx="1.2" />
      <path fill="#E8871E" d="M12 13.2h8c2.8 1.5 4.8 4.4 4.8 7.6 0 4.2-3.4 7.2-8.8 7.2s-8.8-3-8.8-7.2c0-3.2 2-6.1 4.8-7.6z" />
      <path fill="#7A1F2B" d="M16 15.8c1 1.7 1.3 3.4 1.3 4.8a1.3 1.3 0 0 1-2.6 0c0-1.4.3-3.1 1.3-4.8z" />
    </svg>
  );
}

const PRIMARY_LINKS = [
  { en: "Panchang", hi: "पंचांग", href: "/horoscope" },
  { en: "E-Puja", hi: "ई-पूजन", href: "/puja", icon: "havan" as const },
  { en: "Book Pandit", hi: "पंडित जी", href: "/book-pandit", icon: "kalash" as const },
  { en: "Yantras", hi: "सिद्ध यंत्र", href: "/yantras", icon: "yantra" as const },
];

const VEDIC_TOOLS = [
  { href: "/kundali", en: "Free Janam Kundali (D1–D60)", hi: "निःशुल्क जन्म कुंडली (D1–D60)", descEn: "Lagna, Navamsha & Vimshottari Dasha", descHi: "लग्न, नवमांश व विंशोत्तरी दशा", icon: Compass },
  { href: "/kundali-matching", en: "36-Guna Kundali Matching", hi: "विवाह 36-गुण मिलान", descEn: "Ashtakoot Milan & Manglik check", descHi: "अष्टकूट मिलान व मांगलिक विचार", icon: HeartHandshake },
  { href: "/services", en: "All Astrology Services", hi: "सभी ज्योतिष सेवाएँ", descEn: "Vastu, career, marriage & remedies", descHi: "वास्तु, करियर, विवाह एवं उपाय", icon: ScrollText },
  { href: "/blog", en: "Vedic Guides & Blog", hi: "वैदिक लेख एवं ज्ञान", descEn: "Parashari Jyotish & Shastra articles", descHi: "पाराशरी ज्योतिष एवं शास्त्र ज्ञान", icon: BookOpen },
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
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setToolsOpen(false); setIsOpen(false); } };
    const onOutside = (e: MouseEvent) => { if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setToolsOpen(false); };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onOutside);
    return () => { window.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onOutside); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${scrolled ? "bg-[var(--color-surface)]/95 backdrop-blur-md border-b border-[var(--color-border)] shadow-sm py-2" : "bg-[var(--color-bg)]/90 backdrop-blur-sm border-b border-transparent py-3"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14 gap-2">
          <Link href="/" className="inline-flex items-center gap-2.5 shrink-0" onClick={() => setIsOpen(false)}>
            <img src="/brand/logo-mark.png" alt="Acharya Ravindra — Astro Vedam" className="w-10 h-10 object-contain shrink-0" />
            <span className="flex flex-col leading-none">
              <span className="font-serif font-bold text-lg sm:text-xl text-[var(--color-text)] tracking-tight">
                {isHi ? "आचार्य रविन्द्र" : "Astro Vedam"}
              </span>
              <span className="text-[10px] font-semibold tracking-wider uppercase text-[var(--color-accent-text)] mt-0.5 hidden sm:block">
                {isHi ? "एस्ट्रो वेदम • अयोध्या धाम" : "Acharya Ravindra • Ayodhya"}
              </span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Primary Navigation">
            {PRIMARY_LINKS.map((link) => {
              const active = pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-medium transition ${
                    active ? "bg-[var(--color-brand-soft)] text-[var(--color-brand)] font-bold" : "text-[var(--color-text)] hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-tint)]"
                  }`}
                >
                  {link.icon === "havan" && <HavanKundIcon className="w-4 h-4 shrink-0" />}
                  {link.icon === "kalash" && <KalashMiniIcon className="w-4 h-4 shrink-0" />}
                  {link.icon === "yantra" && <Hexagon className="w-3.5 h-3.5 text-[#C9A84C] shrink-0" />}
                  <span>{isHi ? link.hi : link.en}</span>
                </Link>
              );
            })}

            <div ref={dropdownRef} className="relative" onMouseEnter={() => setToolsOpen(true)} onMouseLeave={() => setToolsOpen(false)}>
              <button
                type="button"
                aria-expanded={toolsOpen}
                onClick={() => setToolsOpen((v) => !v)}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-full text-sm font-medium transition cursor-pointer ${
                  isToolActive || toolsOpen ? "bg-[var(--color-brand-soft)] text-[var(--color-brand)] font-bold" : "text-[var(--color-text)] hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-tint)]"
                }`}
              >
                <span>{isHi ? "वैदिक टूल्स" : "Tools"}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${toolsOpen ? "rotate-180" : ""}`} />
              </button>

              {toolsOpen && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-80 z-50" role="menu">
                  <div className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-xl p-2 space-y-0.5">
                    {VEDIC_TOOLS.map((t) => {
                      const Icon = t.icon;
                      return (
                        <Link key={t.href} href={t.href} onClick={() => setToolsOpen(false)} className="flex items-start gap-3 px-3 py-2.5 rounded-xl text-[var(--color-text)] hover:bg-[var(--color-surface-tint)] transition">
                          <span className="w-8 h-8 rounded-lg bg-[var(--color-surface-tint)] text-[var(--color-brand)] flex items-center justify-center shrink-0 mt-0.5">
                            <Icon className="w-4 h-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-xs font-bold truncate">{isHi ? t.hi : t.en}</span>
                            <span className="block text-[11px] text-[var(--color-text-muted)] mt-0.5 line-clamp-1">{isHi ? t.descHi : t.descEn}</span>
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link href="/about" className={`px-3 py-2 rounded-full text-sm font-medium transition ${pathname === "/about" ? "bg-[var(--color-brand-soft)] text-[var(--color-brand)] font-bold" : "text-[var(--color-text)] hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-tint)]"}`}>
              {isHi ? "परिचय" : "About"}
            </Link>
          </nav>

          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <div role="group" aria-label="Language" className="inline-flex items-center bg-[var(--color-surface-tint)] border border-[var(--color-border)] rounded-full p-0.5 text-xs font-bold">
              <button type="button" onClick={() => setLang("en")} className={`px-2.5 py-1 rounded-full transition cursor-pointer ${lang === "en" ? "bg-[var(--color-brand)] text-white" : "text-[var(--color-text-muted)]"}`}>EN</button>
              <button type="button" onClick={() => setLang("hi")} className={`px-2.5 py-1 rounded-full transition cursor-pointer ${lang === "hi" ? "bg-[var(--color-brand)] text-white" : "text-[var(--color-text-muted)]"}`}>हिन्दी</button>
            </div>
            <Link href="/book" className="btn-primary inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-bold">
              <span>{isHi ? "परामर्श" : "Consult"}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:hidden flex items-center gap-2 shrink-0">
            <button type="button" onClick={() => setLang(lang === "en" ? "hi" : "en")} aria-label="Switch language" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-bold text-[var(--color-brand)]">
              <Languages className="w-3.5 h-3.5" />
              <span>{isHi ? "EN" : "हिन्दी"}</span>
            </button>
            <button type="button" onClick={() => setIsOpen((v) => !v)} aria-label="Toggle menu" className="p-2 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)]">
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {isOpen && (
        <div className="fixed inset-0 z-40 bg-[var(--color-bg)] pt-22 pb-28 px-5 overflow-y-auto lg:hidden">
          <div className="max-w-md mx-auto space-y-4">
            <div className="grid grid-cols-2 gap-2.5">
              <Link href="/puja" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-2xl bg-[var(--color-brand)] text-white font-bold text-sm">
                <HavanKundIcon className="w-4 h-4 shrink-0" />
                <span>{isHi ? "ई-पूजन (ऑनलाइन)" : "E-Puja Online"}</span>
              </Link>
              <Link href="/book-pandit" onClick={() => setIsOpen(false)} className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-brand)] font-bold text-sm">
                <KalashMiniIcon className="w-4 h-4 shrink-0" />
                <span>{isHi ? "पंडित जी (घर पर)" : "Book Pandit"}</span>
              </Link>
            </div>
            <nav className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] divide-y divide-[var(--color-border)] overflow-hidden">
              {[
                { en: "Home", hi: "मुख्य पृष्ठ", href: "/" },
                { en: "Hand-Inscribed Siddha Yantras", hi: "हस्तलिखित सिद्ध यंत्र", href: "/yantras" },
                { en: "Daily Panchang & Rashifal", hi: "दैनिक पंचांग व राशिफल", href: "/horoscope" },
                { en: "1-on-1 Consultation", hi: "1-ऑन-1 ज्योतिष परामर्श", href: "/book" },
                { en: "About Acharya Ji", hi: "आचार्य परिचय", href: "/about" },
              ].map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)} className="flex items-center justify-between px-4 py-3.5 text-sm font-bold text-[var(--color-text)]">
                  <span>{isHi ? item.hi : item.en}</span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--color-accent-text)]" />
                </Link>
              ))}
            </nav>
            <div className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] divide-y divide-[var(--color-border)] overflow-hidden">
              {VEDIC_TOOLS.map((t) => {
                const Icon = t.icon;
                return (
                  <Link key={t.href} href={t.href} onClick={() => setIsOpen(false)} className="flex items-center gap-3 px-4 py-3 text-[var(--color-text)]">
                    <span className="w-8 h-8 rounded-lg bg-[var(--color-surface-tint)] text-[var(--color-brand)] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold truncate">{isHi ? t.hi : t.en}</span>
                      <span className="block text-xs text-[var(--color-text-muted)] line-clamp-1">{isHi ? t.descHi : t.descEn}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
// END OF FILE
