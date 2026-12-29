import type { Metadata } from "next";
import DoorstepPanditHub from "@/components/pandit/DoorstepPanditHub";
import { DOORSTEP_CITIES } from "@/lib/panditCities";
import {
  SITE_URL,
  BRAND_NAME,
  ACHARYA_NAME,
  CONTACT_PHONE_E164,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: `Book Verified Vedic Pandit Across India | ${BRAND_NAME}`,
  description:
    `Book Ayodhya-verified Vedic Pandits at your doorstep across Delhi NCR, Mumbai, Bengaluru, Hyderabad, Pune, Jaipur, Lucknow, Ayodhya & Pan-India for Griha Pravesh, Satyanarayan Katha, Rudrabhishek & Vivah. Guided by ${ACHARYA_NAME}.`,
  alternates: { canonical: `${SITE_URL}/book-pandit` },
  openGraph: {
    title: `Book Verified Vedic Pandit Across India | ${BRAND_NAME}`,
    description:
      "Itemized Dakshina estimator and Pan-India Doorstep Vedic Pandit booking with optional complete Puja Samagri.",
    url: `${SITE_URL}/book-pandit`,
  },
};

export default function BookPanditPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BRAND_NAME,
    url: `${SITE_URL}/book-pandit`,
    telephone: CONTACT_PHONE_E164,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ayodhya",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    areaServed: DOORSTEP_CITIES.map((c) => ({ "@type": "City", name: c.nameEn })),
    priceRange: "₹2,100 - ₹51,000",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DoorstepPanditHub />
    </>
  );
}
// END OF FILE
