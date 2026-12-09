"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";

type NavIconId = "home" | "havan" | "kalash" | "chart" | "chat";

interface BottomTab {
  id: NavIconId;
  href: string;
  en: string;
  hi: string;
  matchPrefixes?: string[];
}

const TABS: BottomTab[] = [
  { id: "home", href: "/", en: "Home", hi: "मुख्य" },
  { id: "havan", href: "/puja", en: "E-Puja", hi: "ई-पूजन", matchPrefixes: ["/puja"] },
  { id: "kalash", href: "/book-pandit", en: "Pandit", hi: "पंडित जी", matchPrefixes: ["/book-pandit"] },
  { id: "chart", href: "/kundali", en: "Kundali", hi: "कुंडली", matchPrefixes: ["/kundali", "/kundali-matching"] },
  { id: "chat", href: "/book", en: "Consult", hi: "परामर्श" },
];

function CulturalIcon({ id, active }: { id: NavIconId; active: boolean }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={`w-[26px] h-[26px] overflow-visible transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        active
          ? "-translate-y-0.5 scale-[1.08] drop-shadow-[0_3px_5px_rgba(122,31,43,0.22)]"
          : "scale-95 opacity-85"
      }`}
    >
      {id === "home" && (
        <>
          <path fill="#F3DCAE" d="M7 14h18v11.5a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" />
          <path fill="#7A1F2B" d="M3.5 15.2 16 4.5l12.5 10.7-1.7 2L16 8.2 5.2 17.2z" />
          <rect fill="#E8871E" x="13" y="18.5" width="6" height="9" rx="3" />
          <circle fill="#F7BC2F" cx="16" cy="4.2" r="1.6" />
        </>
      )}

      {id === "havan" && (
        <>
          <g
            style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
            className={active ? "animate-[jgFlare_650ms_cubic-bezier(0.22,1,0.36,1)_1] motion-reduce:animate-none" : ""}
          >
            <path
              fill="#E8871E"
              d="M16 2.5c1.4 3.4 5.2 5.2 5.2 9.8a5.2 5.2 0 0 1-10.4 0c0-1.6.6-2.9 1.6-4 .3 1.5 1.2 2.3 2.3 2.3-.4-1.9-.1-4.8 1.3-8.1z"
            />
            <path
              fill="#F7BC2F"
              d="M16 11c.9 1.6 2.3 2.4 2.3 4.2a2.3 2.3 0 0 1-4.6 0c0-1.3.9-2.3 2.3-4.2z"
            />
          </g>
          <rect fill="#8F3B1D" x="9" y="17.5" width="14" height="3.2" rx="1.6" />
          <rect fill="#C2592C" x="6" y="20.5" width="20" height="3.6" rx="1" />
          <rect fill="#8F3B1D" x="3.5" y="24" width="25" height="4" rx="1" />
        </>
      )}

      {id === "kalash" && (
        <>
          {/* Mango leaves */}
          <path fill="#2F6B4F" d="M11 11.5C7.2 10.6 5.2 8 6 6.2c2.5.4 5.2 2.2 6.5 5.3z" />
          <path fill="#2F6B4F" d="M21 11.5c3.8-.9 5.8-3.5 5-5.3-2.5.4-5.2 2.2-6.5 5.3z" />
          {/* Coconut */}
          <ellipse fill="#8F3B1D" cx="16" cy="8.2" rx="4.2" ry="4.5" />
          <path fill="#C2592C" d="M13.8 6.4c.8-1.4 2.5-1.8 3.8-.9-.8.5-2.2 1.4-2.8 3.2-.8-.5-1.3-1.4-1-2.3z" />
          {/* Kalash neck & pot */}
          <rect fill="#F7BC2F" x="11.5" y="11" width="9" height="2.4" rx="1.2" />
          <path
            fill="#E8871E"
            d="M12 13.2h8c2.8 1.5 4.8 4.4 4.8 7.6 0 4.2-3.4 7.2-8.8 7.2s-8.8-3-8.8-7.2c0-3.2 2-6.1 4.8-7.6z"
          />
          {/* Sacred Tilak on Kalash */}
          <path fill="#7A1F2B" d="M16 15.8c1 1.7 1.3 3.4 1.3 4.8a1.3 1.3 0 0 1-2.6 0c0-1.4.3-3.1 1.3-4.8z" />
          <circle fill="#F7BC2F" cx="16" cy="23.4" r="1.2" />
        </>
      )}

      {id === "chart" && (
        <>
          <rect fill="#F3DCAE" x="3.5" y="3.5" width="25" height="25" rx="4" />
          <rect fill="none" stroke="#7A1F2B" strokeWidth="1.6" strokeLinejoin="round" x="3.5" y="3.5" width="25" height="25" rx="4" />
          <path
            fill="none"
            stroke="#7A1F2B"
            strokeWidth="1.5"
            strokeLinejoin="round"
            d="M16 3.5 28.5 16 16 28.5 3.5 16zM3.5 3.5 28.5 28.5M28.5 3.5 3.5 28.5"
          />
          <path fill="#E8871E" stroke="#7A1F2B" strokeWidth="1.5" strokeLinejoin="round" d="M16 10 22 16 16 22 10 16z" />
          <circle fill="#F7BC2F" cx="16" cy="16" r="2" />
        </>
      )}

      {id === "chat" && (
        <>
          <path
            fill="#7A1F2B"
            d="M7 4.5h18a3.5 3.5 0 0 1 3.5 3.5v11a3.5 3.5 0 0 1-3.5 3.5h-6.5L12 28v-5.5H7A3.5 3.5 0 0 1 3.5 19V8A3.5 3.5 0 0 1 7 4.5z"
          />
          <path
            fill="#F7BC2F"
            d="M16 8c.6 3.2 1.8 4.4 5 5-3.2.6-4.4 1.8-5 5-.6-3.2-1.8-4.4-5-5 3.2-.6 4.4-1.8 5-5z"
          />
        </>
      )}
    </svg>
  );
}

export default function MobileBottomNav() {
  const pathname = usePathname() || "/";
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const activeIndex = TABS.findIndex((tab) => {
    if (tab.href === "/") return pathname === "/";
    if (tab.matchPrefixes) return tab.matchPrefixes.some((p) => pathname.startsWith(p));
    return pathname.startsWith(tab.href);
  });

  return (
    <>
      <style>{`@keyframes jgFlare{0%{transform:scale(.85,.78)}45%{transform:scale(1.1,1.16)}100%{transform:scale(1,1)}}`}</style>
      <nav
        aria-label={isHi ? "मुख्य नेविगेशन" : "Primary Mobile Navigation"}
        className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 lg:hidden print:hidden"
      >
        <div className="max-w-md mx-auto rounded-[28px] border border-[var(--color-border)] bg-[var(--color-surface)]/92 backdrop-blur-md shadow-[0_14px_30px_-12px_rgba(46,31,26,0.22)] px-1.5 py-1.5">
          <div className="relative grid grid-cols-5">
            {activeIndex >= 0 && (
              <div
                aria-hidden="true"
                style={{ transform: `translateX(${activeIndex * 100}%)` }}
                className="pointer-events-none absolute top-0.5 left-0 w-1/5 flex justify-center transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
              >
                <span className="w-14 h-8 rounded-full bg-[#F8E4C6] border border-[#E8871E]/25" />
              </div>
            )}

            {TABS.map((tab, idx) => {
              const active = idx === activeIndex;
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative z-10 flex flex-col items-center justify-center gap-0.5 min-h-[56px] rounded-2xl select-none transition-colors duration-150 active:scale-90 ${
                    active ? "text-[var(--color-brand)] font-bold" : "text-[var(--color-text-muted)] font-semibold"
                  }`}
                >
                  <span className="h-8 flex items-center justify-center">
                    <CulturalIcon id={tab.id} active={active} />
                  </span>
                  <span className="text-[11px] leading-tight tracking-tight truncate max-w-full px-0.5">
                    {isHi ? tab.hi : tab.en}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
// END OF FILE
