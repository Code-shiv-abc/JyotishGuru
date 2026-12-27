import { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy | Acharya Ravindra - Astro Vedam",
  description:
    "Privacy Policy for Acharya Ravindra - Astro Vedam. Learn how we collect, use, and safeguard your birth details and booking information.",
  alternates: {
    canonical: `${SITE_URL}/privacy-policy`,
  },
  openGraph: {
    title: "Privacy Policy | Acharya Ravindra - Astro Vedam",
    description:
      "Learn how Acharya Ravindra - Astro Vedam collects, uses, and protects your personal and astrological data.",
    url: `${SITE_URL}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="text-center mb-10 md:mb-12">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[var(--color-surface-tint)] text-[var(--color-brand)] border border-[var(--color-border)] mb-4">
          <ShieldCheck className="w-3.5 h-3.5" />
          Data &amp; Confidentiality
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[var(--color-text)] mb-3">
          Privacy Policy
        </h1>
        <p className="text-sm text-[var(--color-text-muted)]">
          Acharya Ravindra - Astro Vedam • Ayodhya Dham, India
        </p>
      </div>

      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl p-6 sm:p-8 md:p-12 shadow-sm">
        <div className="space-y-8 text-[var(--color-text-muted)] text-base md:text-lg leading-relaxed">
          <section>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-[var(--color-text)] mb-3">
              1. Introduction
            </h2>
            <p>
              Welcome to <strong className="text-[var(--color-text)]">Acharya Ravindra - Astro Vedam</strong>.
              We respect your privacy and treat your personal, family, and birth details with strict
              confidentiality. This policy explains what information we collect, why we collect it,
              and how it is protected.
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-[var(--color-text)] mb-3">
              2. Information We Collect
            </h2>
            <p>
              When you use our Janam Kundali calculator, Ashtakoot Matching tool, consultation
              booking form, Pan-India Doorstep Pandit booking, Online E-Puja Sankalp, or Siddha
              Yantra order form, you may provide:
            </p>
            <ul className="list-disc pl-6 mt-3 space-y-1.5">
              <li>Full name, Gotra (optional for Sankalp), and family member names</li>
              <li>Date, time, and place of birth for Drik Ganita calculations</li>
              <li>Phone or WhatsApp number and email address for scheduling and updates</li>
              <li>City or delivery address (when booking a home Pandit or Prasad/Yantra dispatch)</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-[var(--color-text)] mb-3">
              3. How We Use Your Data
            </h2>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Computing accurate Lagna, Navamsa, Dasha, Muhurat, and Ashtakoot charts.</li>
              <li>Coordinating private consultations, Online E-Puja Sankalp, and Pan-India Pandit visits.</li>
              <li>Dispatching energized Siddha Yantras and Ayodhya Prasad when requested.</li>
              <li>Providing responsive WhatsApp, phone, and email support.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-[var(--color-text)] mb-3">
              4. Payments &amp; Financial Details
            </h2>
            <p>
              We do not collect or store credit card numbers, CVV codes, or banking passwords on
              this website. Booking confirmations and Dakshina details are coordinated directly with
              you via official channels.
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-[var(--color-text)] mb-3">
              5. Third-Party Services &amp; Retention
            </h2>
            <p>
              Astrological charts are calculated in real time in your browser. City autocomplete uses
              the Open-Meteo Geocoding API for latitude, longitude, and timezone lookup; consultation
              inquiries may be securely recorded in our database; and anonymous traffic metrics are
              measured via Vercel Analytics. We never sell, rent, or trade your personal data.
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-[var(--color-text)] mb-3">
              6. Contact Us
            </h2>
            <p>
              For privacy questions or data deletion requests, contact us at{" "}
              <a
                href="mailto:contact@jyotishguru.in"
                className="text-[var(--color-brand)] font-semibold hover:underline"
              >
                contact@jyotishguru.in
              </a>{" "}
              or via phone/WhatsApp at{" "}
              <a
                href="tel:+918009124454"
                className="text-[var(--color-brand)] font-semibold hover:underline"
              >
                +91 80091 24454
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
// END OF FILE
