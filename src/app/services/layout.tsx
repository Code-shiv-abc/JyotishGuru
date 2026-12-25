import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Vedic Astrology, Online E-Puja & Pan-India Pandit Services",
  description: "Explore Janam Kundali analysis, Ashtakoot Matching, Pan-India Doorstep Pandit booking, and Live Online E-Puja services by Acharya Ravindra — Astro Vedam.",
  alternates: { canonical: `${SITE_URL}/services` },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
// END OF FILE
