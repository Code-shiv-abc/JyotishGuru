"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, X } from "lucide-react";
import { useLanguage } from "./ServiceWorkerRegister";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export default function InstallAppButton() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstallable, setIsInstallable] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isStandalone = window.matchMedia("(display-mode: standalone)").matches;
    if (isStandalone || window.sessionStorage.getItem("jg_pwa_dismissed") === "1") {
      return;
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setIsInstallable(true);
    };

    const handleAppInstalled = () => {
      setIsInstallable(false);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    setIsInstallable(false);
  };

  const handleDismiss = () => {
    setIsInstallable(false);
    try {
      window.sessionStorage.setItem("jg_pwa_dismissed", "1");
    } catch {
      // Ignore storage errors in private mode
    }
  };

  return (
    <AnimatePresence>
      {isInstallable && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24, scale: 0.95 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40 flex items-center gap-1 rounded-full bg-[var(--color-action)] text-[var(--color-on-action)] p-1 pl-3.5 shadow-lg border border-[var(--color-border)]"
        >
          <button
            type="button"
            onClick={handleInstallClick}
            className="inline-flex items-center gap-2 py-1.5 pr-1 text-xs sm:text-sm font-bold text-[var(--color-on-action)] hover:opacity-85 transition"
            aria-label={isHi ? "ज्योतिष गुरु ऐप इंस्टॉल करें" : "Install JyotishGuru App"}
          >
            <Download className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">{isHi ? "ज्योतिष गुरु ऐप" : "Install JyotishGuru"}</span>
            <span className="sm:hidden">{isHi ? "ऐप इंस्टॉल करें" : "Install App"}</span>
          </button>

          <button
            type="button"
            onClick={handleDismiss}
            aria-label={isHi ? "बंद करें" : "Dismiss install prompt"}
            className="p-1.5 rounded-full hover:bg-black/10 text-[var(--color-on-action)] transition"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
// END OF FILE
