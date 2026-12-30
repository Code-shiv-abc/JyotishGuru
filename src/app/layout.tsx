import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit, Noto_Sans_Devanagari } from "next/font/google";
import {
  SITE_URL,
  BRAND_NAME,
  ACHARYA_NAME,
  CONTACT_EMAIL,
  CONTACT_PHONE_E164,
} from "@/lib/constants";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MobileBottomNav from "@/components/layout/MobileBottomNav";
import CustomCursor from "./components/CustomCursor";
import InstallAppButton from "./components/InstallAppButton";
import ServiceWorkerRegister, { LanguageProvider } from "./components/ServiceWorkerRegister";

const cormorantGaramond = Cormorant_Garamond({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  weight: ["400", "500", "600", "700"],
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND_NAME} | ${ACHARYA_NAME} - Vedic Astrologer in Ayodhya Dham`,
    template: `%s | ${BRAND_NAME}`,
  },
  description:
    `Consult ${ACHARYA_NAME} from Ayodhya Dham, India for Janam Kundali, Ashtakoot Matching, Drik Panchang, Shubh Muhurat, Online E-Puja, Siddha Yantras, and Pan-India Doorstep Pandits.`,
  keywords: [
    "Vedic Astrology",
    "Astro Vedam",
    "Ayodhya Dham",
    ACHARYA_NAME,
    "Janam Kundali",
    "Kundali Matching",
    "Online E-Puja",
    "Book Pandit Pan-India",
  ],
  alternates: { canonical: SITE_URL },
  icons: {
    icon: [
      { url: "/favicon.ico?v=3", sizes: "any" },
      { url: "/icon-192x192.png?v=3", type: "image/png", sizes: "192x192" },
      { url: "/icon-512x512.png?v=3", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico?v=3",
    apple: [{ url: "/apple-touch-icon.png?v=3", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: `${BRAND_NAME} | ${ACHARYA_NAME}`,
    description:
      "Authentic Vedic Astrology, Drik Panchang, Online E-Puja, Siddha Yantras & Pan-India Doorstep Pandits from Ayodhya Dham.",
    url: SITE_URL,
    siteName: BRAND_NAME,
    locale: "en_IN",
    type: "website",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Astro Vedam",
    statusBarStyle: "default",
  },
};

export const viewport = { themeColor: "#7A1F2B" };

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${cormorantGaramond.variable} ${outfit.variable} ${notoDevanagari.variable} antialiased font-sans`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "LocalBusiness",
                  "@id": `${SITE_URL}/#organization`,
                  name: BRAND_NAME,
                  url: SITE_URL,
                  logo: `${SITE_URL}/logo-full.png?v=3`,
                  image: `${SITE_URL}/logo-full.png?v=3`,
                  telephone: CONTACT_PHONE_E164,
                  email: CONTACT_EMAIL,
                  priceRange: "₹500 - ₹51,000",
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Ayodhya Dham",
                    addressRegion: "Uttar Pradesh",
                    addressCountry: "IN",
                  },
                },
                {
                  "@type": "Person",
                  "@id": `${SITE_URL}/#person`,
                  name: ACHARYA_NAME,
                  jobTitle: "Vedic Astrologer & Shastri",
                  image: `${SITE_URL}/logo-full.png?v=3`,
                  telephone: CONTACT_PHONE_E164,
                  url: `${SITE_URL}/about`,
                  worksFor: { "@id": `${SITE_URL}/#organization` },
                },
              ],
            }),
          }}
        />
        <LanguageProvider>
          <ServiceWorkerRegister />
          <CustomCursor />
          <Navbar />
          <main className="min-h-screen-dynamic pt-20 flex flex-col">
            {children}
          </main>
          <Footer />
          <MobileBottomNav />
          <InstallAppButton />
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
// END OF FILE
