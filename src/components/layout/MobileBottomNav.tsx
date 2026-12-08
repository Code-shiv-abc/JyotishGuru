"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Sun, Flame, Sparkles, CalendarCheck } from "lucide-react";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";

const NAV_ITEMS = [
  { href: "/", icon: Home, en: "Home", hi: "मुख्य" },
  { href: "/horoscope", icon: Sun, en: "Panchang", hi: "पंचांग" },
  { href: "/puja", icon: Flame, en: "Puja", hi: "पूजा" },
  { href: "/kundali", icon: Sparkles, en: "Kundali", hi: "कुंडली" },
  { href: "/book", icon: CalendarCheck, en: "Consult", hi: "परामर्श" },
];

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[var(--color-surface)]/95 backdrop-blur-xl border-t border-[var(--color-border)] shadow-[0_-4px_20px_rgba(46,31,26,0.08)]"
    >
      <div className="grid grid-cols-5 h-16 max-w-md mx-auto px-1">
        {NAV_ITEMS.map((item) => {
          const active = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] transition active:scale-95 ${
                active
                  ? "text-[var(--color-brand)] font-bold"
                  : "text-[var(--color-text-muted)] font-medium"
              }`}
            >
              <span className={`p-1.5 rounded-full transition ${active ? "bg-[var(--color-brand-soft)]" : ""}`}>
                <Icon className="w-4 h-4" />
              </span>
              <span className="leading-none">{isHi ? item.hi : item.en}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
// END OF FILE
