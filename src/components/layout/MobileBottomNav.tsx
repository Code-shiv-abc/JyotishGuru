"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Sun, Sparkles, Heart, CalendarCheck } from "lucide-react";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";

const NAV_ITEMS = [
  { href: "/", icon: Home, en: "Home", hi: "मुख्य" },
  { href: "/horoscope", icon: Sun, en: "Panchang", hi: "पंचांग" },
  { href: "/kundali", icon: Sparkles, en: "Kundali", hi: "कुंडली" },
  { href: "/kundali-matching", icon: Heart, en: "Match", hi: "मिलान" },
  { href: "/book", icon: CalendarCheck, en: "Consult", hi: "परामर्श" },
];

export default function MobileBottomNav() {
  const pathname = usePathname();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-[#0D0B1A]/95 backdrop-blur-xl border-t border-[#C9A84C]/30 shadow-[0_-8px_30px_rgba(0,0,0,0.6)]"
    >
      <div className="grid grid-cols-5 h-16 max-w-md mx-auto px-1">
        {NAV_ITEMS.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname?.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition ${
                active
                  ? "text-[#C9A84C] font-bold"
                  : "text-[#E8E4F0]/65 hover:text-[#E8E4F0]"
              }`}
            >
              <span
                className={`p-1 rounded-full transition ${
                  active ? "bg-[#C9A84C]/15" : ""
                }`}
              >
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
