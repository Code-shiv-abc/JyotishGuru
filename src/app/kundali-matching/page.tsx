import { Metadata } from "next";
import { HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { SITE_URL } from "@/lib/constants";
import KundaliMatchingForm from "./KundaliMatchingForm";

export const metadata: Metadata = {
  title: "Kundali Matching (Ashtakoot Guna Milan) | Acharya Ravindra - Astro Vedam",
  description:
    "Check 36-Guna Ashtakoot and Manglik compatibility for marriage using Lahiri Drik Ganita with Acharya Shri Ravindra Shukla Shastri.",
  alternates: {
    canonical: `${SITE_URL}/kundali-matching`,
  },
  openGraph: {
    title: "Kundali Matching (Ashtakoot Guna Milan) | Acharya Ravindra - Astro Vedam",
    description:
      "Calculate 36-Guna Ashtakoot marriage compatibility and Manglik Dosha based on traditional Vedic Astrology principles.",
    url: `${SITE_URL}/kundali-matching`,
  },
};

export default function KundaliMatchingPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[var(--color-surface-tint)] text-[var(--color-brand)] border border-[var(--color-border)] mb-4">
          <HeartHandshake className="w-3.5 h-3.5" />
          Ashtakoot Vivah Milan
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[var(--color-text)] mb-4">
          Vedic Kundali Matching
        </h1>
        <p className="text-base md:text-lg text-[var(--color-text-muted)] leading-relaxed">
          Enter the birth details of both partners to calculate 36-Guna Ashtakoot compatibility,
          Nakshatra harmony, and Manglik Dosha using authentic Lahiri Drik Ganita.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-xs font-medium text-[var(--color-text-muted)]">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)]">
            <Sparkles className="w-3.5 h-3.5 text-[#7A1F2B]" />
            36-Guna Ashtakoot Score
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#7A1F2B]" />
            Manglik &amp; Nadi Check
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)]">
            <HeartHandshake className="w-3.5 h-3.5 text-[#7A1F2B]" />
            Ayodhya Vedic Parampara
          </span>
        </div>
      </div>

      <KundaliMatchingForm />
    </div>
  );
}
// END OF FILE
