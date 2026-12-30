import type { Metadata } from "next";
import { RefreshCw } from "lucide-react";
import {
  SITE_URL,
  BRAND_NAME,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: `Refund & Rescheduling Policy | ${BRAND_NAME}`,
  description:
    `Transparent cancellation, rescheduling, and refund terms for Vedic consultations, Online E-Puja, Pan-India Doorstep Pandit bookings, and Siddha Yantras at ${BRAND_NAME}.`,
  alternates: { canonical: `${SITE_URL}/refund-policy` },
  openGraph: {
    title: `Refund & Rescheduling Policy | ${BRAND_NAME}`,
    description:
      "Clear rescheduling and refund policy for consultations, E-Puja, Doorstep Pandit, and Siddha Yantra orders.",
    url: `${SITE_URL}/refund-policy`,
  },
};

export default function RefundPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="text-center mb-10 md:mb-12">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-[var(--color-surface-tint)] text-[#7A1F2B] border border-[var(--color-border)] mb-4">
          <RefreshCw className="w-3.5 h-3.5" />
          Fair &amp; Transparent Policy
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[var(--color-text)] mb-3">
          Refund &amp; Rescheduling Policy
        </h1>
        <p className="text-sm text-[var(--color-text-muted)]">
          {BRAND_NAME} • Ayodhya Dham, India
        </p>
      </div>

      <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl p-6 sm:p-8 md:p-12 shadow-sm">
        <div className="space-y-8 text-[var(--color-text-muted)] text-base md:text-lg leading-relaxed">
          <section>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-[var(--color-text)] mb-3">
              1. Personal Jyotish Consultations
            </h2>
            <p>
              You may reschedule a confirmed consultation at no extra charge by notifying us at
              least <strong className="text-[var(--color-text)]">24 hours</strong> before your slot.
              Cancellations made at least 24 hours in advance are eligible for a full refund of any
              advance Dakshina paid. Once a live session has been completed, fees are non-refundable.
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-[var(--color-text)] mb-3">
              2. Online E-Puja &amp; Sankalp Rituals
            </h2>
            <p>
              Online E-Puja slots can be rescheduled up to 24 hours prior to the Muhurat. Because
              Samagri and Vedic Brahmin arrangements are prepared specifically for your Sankalp,
              cancellations within 24 hours of the ritual or after the Puja has commenced cannot be
              refunded.
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-[var(--color-text)] mb-3">
              3. Pan-India Doorstep Pandit Bookings
            </h2>
            <p>
              Doorstep Pandit requests carry zero upfront website charge until your Muhurat and
              Samagri details are confirmed with our office. If an advance Samagri deposit is paid,
              rescheduling is free with 48 hours notice; cancellations within 24 hours may deduct
              actual Samagri procurement costs.
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-[var(--color-text)] mb-3">
              4. Hand-Inscribed Siddha Yantras &amp; Prasad
            </h2>
            <p>
              Each Siddha Yantra is hand-inscribed and energized specifically for the recipient and
              is therefore non-returnable once consecration begins. If a parcel arrives damaged in
              transit, share an unboxing photo within 48 hours of delivery for a free replacement.
            </p>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-serif font-bold text-[var(--color-text)] mb-3">
              5. How to Request a Refund or Reschedule
            </h2>
            <p>
              Share your booking reference (<code className="text-sm">AVC-</code>,{" "}
              <code className="text-sm">AVP-</code>, <code className="text-sm">AVO-</code>, or{" "}
              <code className="text-sm">AVY-</code>) via email at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="text-[#7A1F2B] font-semibold hover:underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              or WhatsApp at{" "}
              <a
                href={`tel:${CONTACT_PHONE_E164}`}
                className="text-[#7A1F2B] font-semibold hover:underline"
              >
                {CONTACT_PHONE_DISPLAY}
              </a>
              . Approved refunds are processed within 5 to 7 business days to the original payment
              method.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
// END OF FILE
