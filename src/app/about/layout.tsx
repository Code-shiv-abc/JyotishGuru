import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Acharya Shri Ravindra Shukla Shastri | Ayodhya Dham",
  description: "Learn about Acharya Shri Ravindra Shukla Shastri, Vedic Astrologer and Dharma Shastri from Ayodhya Dham serving devotees across India and worldwide.",
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
// END OF FILE
