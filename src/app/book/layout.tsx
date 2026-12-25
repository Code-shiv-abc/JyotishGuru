import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book 1-on-1 Vedic Astrology Consultation",
  description: "Schedule a personal Kundali, marriage, career, or Muhurat consultation with Acharya Shri Ravindra Shukla Shastri via WhatsApp, phone, or video.",
  alternates: { canonical: `${SITE_URL}/book` },
};

export default function BookLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
// END OF FILE
