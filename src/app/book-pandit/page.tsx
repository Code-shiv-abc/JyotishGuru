import type { Metadata } from "next";
import DoorstepPanditHub from "@/components/pandit/DoorstepPanditHub";
import { DOORSTEP_CITIES } from "@/lib/panditCities";

export const metadata: Metadata = {
  title: "Book Verified Vedic Pandit at Home in Ayodhya, Lucknow, Gonda & Kanpur | JyotishGuru",
  description:
    "Book verified Shastrokta Vedic Pandits at your doorstep across Ayodhya Dham, Lucknow, Gonda, Kanpur, Barabanki & UP for Griha Pravesh, Satyanarayan Katha, Namkaran, Rudrabhishek & Vivah. Verified by Acharya Shri Ravindra Shukla Shastri.",
  alternates: { canonical: "https://jyotish-guru.vercel.app/book-pandit" },
};

export default function BookPanditPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "JyotishGuru — Acharya Shri Ravindra Shukla Shastri",
    url: "https://jyotish-guru.vercel.app/book-pandit",
    telephone: "+91-80091-24454",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DoorstepPanditHub />
    </>
  );
}
// END OF FILE
