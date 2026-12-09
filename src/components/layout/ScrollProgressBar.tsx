"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const LONG_PAGE_PREFIXES = ["/horoscope", "/kundali", "/puja", "/book-pandit", "/blog"];

export default function ScrollProgressBar() {
  const pathname = usePathname() || "/";
  const [progress, setProgress] = useState(0);

  const isLongPage = LONG_PAGE_PREFIXES.some((p) => pathname.startsWith(p));

  useEffect(() => {
    if (!isLongPage) return;
    let raf = 0;
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [isLongPage]);

  if (!isLongPage) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-50 h-[2.5px] bg-transparent pointer-events-none print:hidden motion-reduce:hidden"
    >
      <div
        style={{ transform: `scaleX(${progress})` }}
        className="h-full origin-left bg-gradient-to-r from-[#7A1F2B] via-[#E8871E] to-[#B8862F] will-change-transform"
      />
    </div>
  );
}
// END OF FILE
