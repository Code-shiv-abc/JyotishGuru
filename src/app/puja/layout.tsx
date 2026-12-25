import type { Metadata } from "next";
import { SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title:
    "Live Online E-Puja & Ayodhya Dham Sankalp Anushthan (Pan-India & NRI Worldwide) | Acharya Ravindra — Astro Vedam",
  description:
    "Book authentic Live Online Video E-Puja and Ayodhya Dham Sankalp Anushthan with Acharya Shri Ravindra Shukla Shastri. Satyanarayan Katha, Rudrabhishek, Mahamrityunjaya Jaap & Navagraha Shanti for India, USA, UK, UAE & Canada with optional Ayodhya Prasad dispatch.",
  keywords: [
    "Online Vedic Puja India",
    "NRI Online E-Puja USA UK UAE Canada",
    "Ayodhya Dham Sankalp Anushthan",
    "Live Online Satyanarayan Puja",
    "Mahamrityunjaya Jaap Ayodhya",
    "Online Rudrabhishek Puja",
    "Acharya Shri Ravindra Shukla Shastri",
  ],
  alternates: { canonical: `${SITE_URL}/puja` },
  openGraph: {
    title: "Live Online E-Puja & Ayodhya Dham Sankalp | Acharya Ravindra — Astro Vedam",
    description:
      "Shastrokta Vidhi Online Video E-Puja & Ayodhya Sankalp Anushthan for India and NRI families worldwide.",
    url: `${SITE_URL}/puja`,
    type: "website",
  },
};

export default function PujaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
// END OF FILE
