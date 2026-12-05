import type { Metadata } from "next";
import { Suspense } from "react";
import { Sparkles, ShieldCheck, Layers, Compass } from "lucide-react";
import { SITE_URL } from "@/lib/constants";
import KundaliForm from "./KundaliForm";
import KundaliProSuite from "@/components/astrology/KundaliProSuite";

export const metadata: Metadata = {
  title:
    "Free Janam Kundali, 16 Shodashvarga (D1–D60), Sripati Bhava Chalit & 337-Bindu Ashtakavarga | JyotishGuru",
  description:
    "Generate accurate Drik Ganita Parashari Janam Kundali, North/South/East Indian SVG charts, 16 Shodashvarga (D-1 to D-60), Sripati Bhava Chalit, exact 337-Bindu Ashtakavarga, and 3-level Vimshottari Dasha by Acharya Shri Ravindra Shukla Shastri, Ayodhya Dham.",
  keywords: [
    "Free Janam Kundali",
    "Parashari Kundali Online",
    "16 Shodashvarga D1 to D60",
    "Sripati Bhava Chalit",
    "337 Bindu Ashtakavarga",
    "Vimshottari Dasha Pratyantardasha",
    "Acharya Shri Ravindra Shukla Shastri",
    "Ayodhya Dham Jyotish",
  ],
  alternates: {
    canonical: `${SITE_URL}/kundali`,
  },
  openGraph: {
    title: "Astrologer-Grade Janam Kundali & Shodashvarga Studio | JyotishGuru",
    description:
      "Drik Ganita Vedic birth chart with 16 Shodashvarga (D-1 to D-60), Sripati Bhava Chalit, 337-Bindu Ashtakavarga, and 3-level Vimshottari Dasha.",
    url: `${SITE_URL}/kundali`,
    type: "website",
  },
};

const KUNDALI_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "JyotishGuru Parashari Janam Kundali & Shodashvarga Studio",
  url: `${SITE_URL}/kundali`,
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web",
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  provider: {
    "@type": "Person",
    name: "Acharya Shri Ravindra Shukla Shastri",
    telephone: "+91-80091-24454",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ayodhya Dham",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
  },
};

export default function KundaliPage() {
  return (
    <div className="w-full min-w-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24 sm:py-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(KUNDALI_JSON_LD) }}
      />

      {/* Agency-Grade Editorial Header */}
      <header className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[var(--color-brand-soft)] text-[var(--color-brand)] border border-[#dfbfc4]">
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>Ayodhya Dham • Chitra Paksha Lahiri Drik Ganita</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl md:text-[3.25rem] font-bold text-[var(--color-text)] leading-tight tracking-tight">
          Janam Kundali &amp;{" "}
          <span className="text-[var(--color-brand)]">Shodashvarga Studio</span>
        </h1>

        <p className="text-sm sm:text-base md:text-lg text-[var(--color-text-muted)] leading-relaxed">
          Precision Parashari birth chart, 16 divisional Vargas (D-1 to D-60), Sripati Bhava Chalit, exact 337-Bindu Ashtakavarga, and 3-level Vimshottari Dasha — curated by{" "}
          <strong className="text-[var(--color-text)]">Acharya Shri Ravindra Shukla Shastri</strong>.
        </p>

        {/* Compact Capability Trust Bar */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2 text-xs font-medium text-[var(--color-accent-text)]">
          <span className="inline-flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[var(--color-brand)]" />
            16 Vargas (D1–D60)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[var(--color-brand)]" />
            Sripati Bhava Chalit
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--color-success)]" />
            100% Free &amp; Private
          </span>
        </div>
      </header>

      {/* Main Kundali Studio (Constrained Strictly Inside Viewport) */}
      <div className="w-full min-w-0 space-y-10">
        <Suspense
          fallback={
            <div className="rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-10 text-center text-sm font-semibold text-[var(--color-brand)]">
              Loading Parashari Kundali Studio...
            </div>
          }
        >
          <KundaliForm />
        </Suspense>

        <KundaliProSuite />
      </div>
    </div>
  );
}
// END OF FILE
