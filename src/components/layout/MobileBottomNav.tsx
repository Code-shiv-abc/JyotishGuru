"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Sun, Sparkles, CalendarCheck } from "lucide-react";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";
import HavanKundIcon from "@/components/icons/HavanKundIcon";

const NAV_ITEMS = [
  { href: "/", icon: Home, en: "Home", hi: "मुख्य", isHavan: false },
  { href: "/horoscope", icon: Sun, en: "Panchang", hi: "पंचांग", isHavan: false },
  { href: "/puja", icon: HavanKundIcon, en: "Puja", hi: "पूजन", isHavan: true },
  { href: "/kundali", icon: Sparkles, en: "Kundali", hi: "कुंडली", isHavan: false },
  { href: "/book", icon: CalendarCheck, en: "Consult", hi: "परामर्श", isHavan: false },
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
                <Icon className={item.isHavan ? "w-5 h-5" : "w-4 h-4"} />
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
