import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title:
    "Book Pandit for Puja in Ayodhya, Lucknow, Gonda, Kanpur & Online E-Puja | JyotishGuru",
  description:
    "Book verified Ayodhya Vedic Pandits for Satyanarayan Vrat Katha, Mahamrityunjaya Jaap, Griha Pravesh, Namkaran Sanskar, Rudrabhishek, and Navagraha Shanti at your doorstep (Ayodhya, Lucknow, Gonda, Kanpur) or via Live Online Video E-Puja worldwide.",
  keywords: [
    "Book Pandit in Lucknow",
    "Book Pandit in Ayodhya",
    "Book Pandit in Gonda",
    "Book Pandit in Kanpur",
    "Online Satyanarayan Puja booking",
    "Mahamrityunjaya Jaap Ayodhya",
    "Namkaran Puja Pandit",
    "Griha Pravesh Pandit UP",
    "Acharya Shri Ravindra Shukla Shastri",
  ],
  alternates: { canonical: `${SITE_URL}/puja` },
  openGraph: {
    title: "Book Verified Ayodhya Vedic Pandit — Doorstep & Live Online E-Puja",
    description:
      "Satyanarayan Katha, Griha Pravesh, Namkaran, Mahamrityunjaya Jaap & Dosha Nivaran with Acharya Shri Ravindra Shukla Shastri.",
    url: `${SITE_URL}/puja`,
    type: "website",
  },
};

export default function PujaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
// END OF FILE
