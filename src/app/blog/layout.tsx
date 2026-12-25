import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Vedic Jyotish Insights & Shastra Blog",
  description: "Authentic Parashari Jyotish articles on Shani Sade Sati, Navagrahas, Ratna Shastra, and Mangal Dosha written by Acharya Shri Ravindra Shukla Shastri.",
  alternates: { canonical: `${SITE_URL}/blog` },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
// END OF FILE
