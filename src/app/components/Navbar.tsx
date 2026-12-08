"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Sparkles, Languages, ChevronDown, Flame } from "lucide-react";
import { useLanguage } from "./ServiceWorkerRegister";

const primaryLinks = [
  { en: "Home", hi: "मुख्य पृष्ठ", href: "/" },
  { en: "Panchang", hi: "पंचांग व राशिफल", href: "/horoscope" },
  { en: "Book Puja", hi: "पूजा बुकिंग", href: "/puja", highlight: true },
];

const toolLinks = [
  { en: "Free Janam Kundali (D1–D60)", hi: "निःशुल्क जन्म कुंडली (D1–D60)", href: "/kundali" },
  { en: "36-Guna Kundali Matching", hi: "विवाह 36-गुण मिलान", href: "/kundali-matching" },
  { en: "All Astrology Services", hi: "सभी ज्योतिष सेवाएँ", href: "/services" },
  { en: "Vedic Guides & Blog", hi: "वैदिक लेख एवं ज्ञान", href: "/blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { lang, setLang } = useLanguage();
  const isHi = lang === "hi";
  const [isOpen, setIsOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const isToolActive = toolLinks.some((t) => pathname?.startsWith(t.href));

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
          scrolled
            ? "bg-[var(--color-surface)]/95 backdrop-blur-md border-b border-[var(--color-border)] shadow-sm py-2"
            : "bg-[var(--color-bg)]/90 backdrop-blur-sm border-b border-transparent py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14">
          {/* Brand */}
          <Link href="/" className="inline-flex items-center gap-2 shrink-0" onClick={() => setIsOpen(false)}>
            <Sparkles className="w-5 h-5 text-[var(--color-brand)]" />
            <span className="font-serif font-bold text-2xl text-[var(--color-text)] tracking-tight">
              {isHi ? "ज्योतिष गुरु" : "JyotishGuru"}
            </span>
          </Link>

          {/* Desktop Flagship Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary Navigation">
            {primaryLinks.map((link) => {
              const active = link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium transition active:scale-95 ${
                    active
                      ? "bg-[var(--color-brand-soft)] text-[var(--color-brand)] font-bold"
                      : "text-[var(--color-text)] hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-tint)]"
                  }`}
                >
                  {link.highlight && <Flame className="w-3.5 h-3.5 text-[var(--color-action)]" />}
                  <span>{isHi ? link.hi : link.en}</span>
                </Link>
              );
            })}

            {/* Scalable Vedic Tools Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setToolsOpen(true)}
              onMouseLeave={() => setToolsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setToolsOpen((v) => !v)}
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-sm font-medium transition ${
                  isToolActive
                    ? "bg-[var(--color-brand-soft)] text-[var(--color-brand)] font-bold"
                    : "text-[var(--color-text)] hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-tint)]"
                }`}
              >
                <span>{isHi ? "वैदिक टूल्स" : "Vedic Tools"}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${toolsOpen ? "rotate-180" : ""}`} />
              </button>

              {toolsOpen && (
                <div className="absolute left-0 top-full pt-2 w-64 z-50">
                  <div className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-xl p-2 space-y-1">
                    {toolLinks.map((t) => (
                      <Link
                        key={t.href}
                        href={t.href}
                        onClick={() => setToolsOpen(false)}
                        className={`block px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                          pathname?.startsWith(t.href)
                            ? "bg-[var(--color-brand-soft)] text-[var(--color-brand)]"
                            : "text-[var(--color-text)] hover:bg-[var(--color-surface-tint)] hover:text-[var(--color-brand)]"
                        }`}
                      >
                        {isHi ? t.hi : t.en}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/about"
              className={`px-3.5 py-2 rounded-full text-sm font-medium transition active:scale-95 ${
                pathname === "/about"
                  ? "bg-[var(--color-brand-soft)] text-[var(--color-brand)] font-bold"
                  : "text-[var(--color-text)] hover:text-[var(--color-brand)] hover:bg-[var(--color-surface-tint)]"
              }`}
            >
              {isHi ? "आचार्य परिचय" : "About"}
            </Link>
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden lg:flex items-center gap-2.5">
            <div className="inline-flex items-center bg-[var(--color-surface-tint)] border border-[var(--color-border)] rounded-full p-0.5 text-xs font-bold">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-full transition ${
                  lang === "en" ? "bg-[var(--color-brand)] text-white" : "text-[var(--color-text-muted)]"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("hi")}
                className={`px-2.5 py-1 rounded-full transition ${
                  lang === "hi" ? "bg-[var(--color-brand)] text-white" : "text-[var(--color-text-muted)]"
                }`}
              >
                हिन्दी
              </button>
            </div>

            <Link
              href="/book"
              className="btn-primary px-5 py-2 rounded-full text-sm font-bold active:scale-95"
            >
              {isHi ? "परामर्श बुक करें" : "Book Consult"}
            </Link>
          </div>

          {/* Mobile Right Controls */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "hi" : "en")}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-bold text-[var(--color-brand)] active:scale-95"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{isHi ? "EN" : "हिन्दी"}</span>
            </button>
            <button
              type="button"
              onClick={() => setIsOpen((v) => !v)}
              className="p-2 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text)] active:scale-95"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full Drawer (Every Route Accessible) */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-[var(--color-bg)] pt-24 pb-24 px-6 overflow-y-auto lg:hidden">
          <nav className="flex flex-col space-y-2 max-w-md mx-auto">
            {[...primaryLinks, ...toolLinks, { en: "About Acharya Ji", hi: "आचार्य परिचय", href: "/about" }].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`px-4 py-3.5 rounded-2xl font-serif text-xl font-bold border transition ${
                  pathname === item.href
                    ? "bg-[var(--color-brand-soft)] text-[var(--color-brand)] border-[#dfbfc4]"
                    : "bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)]"
                }`}
              >
                {isHi ? item.hi : item.en}
              </Link>
            ))}
            <Link
              href="/book"
              onClick={() => setIsOpen(false)}
              className="btn-primary mt-3 py-3.5 rounded-full text-center font-bold text-base"
            >
              {isHi ? "1-ऑन-1 परामर्श बुक करें" : "Book 1-on-1 Consultation"}
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
// END OF FILE
