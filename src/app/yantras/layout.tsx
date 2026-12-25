import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Hand-Inscribed Siddha Yantras (Bhojpatra & Pure Copper) | Ayodhya Dham",
  description:
    "Order authentic Hand-Inscribed Bhojpatra & Pure Copper Siddha Yantras (Shree Yantra, Kuber, Vastu, Mahamrityunjaya, Navagraha) Pran-Pratishthit in Ayodhya Dham by Acharya Shri Ravindra Shukla Shastri. Pan-India & Worldwide shipping.",
  keywords: [
    "Hand Inscribed Siddha Yantra",
    "Bhojpatra Shree Yantra Ayodhya",
    "Pran Pratishthit Copper Yantra",
    "Kuber Yantra", "Vastu Shanti Yantra", "Mahamrityunjaya Yantra",
    "Acharya Ravindra Astro Vedam",
  ],
  alternates: { canonical: `${SITE_URL}/yantras` },
  openGraph: {
    title: "Hand-Inscribed Siddha Yantras | Acharya Ravindra — Astro Vedam",
    description: "Ashtagandha Bhojpatra & Pure Copper Yantras energized in Ayodhya Dham with your Name & Gotra Sankalp.",
    url: `${SITE_URL}/yantras`,
    type: "website",
  },
};

export default function YantrasLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
// END OF FILE
