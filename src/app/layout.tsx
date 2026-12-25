import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit, Noto_Sans_Devanagari } from "next/font/google";
import { SITE_URL } from "@/lib/constants";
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
    default: "Acharya Ravindra — Astro Vedam | Vedic Astrology, Panchang & Pan-India Pandit",
    template: "%s | Acharya Ravindra — Astro Vedam",
  },
  description:
    "Consult Acharya Shri Ravindra Shukla Shastri (Ayodhya Dham) for Parashari Janam Kundali, 36-Guna Matching, live Drik Panchang, Pan-India Doorstep Pandit & Online E-Puja worldwide.",
  keywords: [
    "Acharya Ravindra Astro Vedam", "Acharya Shri Ravindra Shukla Shastri",
    "Vedic Astrology Ayodhya Dham", "Janam Kundali", "Kundali Matching",
    "Book Pandit Pan India", "Online E-Puja NRI",
  ],
  openGraph: {
    title: "Acharya Ravindra — Astro Vedam | Vedic Astrology & Pan-India Pandit",
    description: "Parashari Kundali, live Drik Panchang, Pan-India Doorstep Pandit & Live Online E-Puja by Acharya Shri Ravindra Shukla Shastri.",
    url: SITE_URL,
    siteName: "Acharya Ravindra — Astro Vedam",
    locale: "en_IN",
    type: "website",
  },
  manifest: "/manifest.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: { capable: true, title: "Astro Vedam", statusBarStyle: "default" },
};

export const viewport = { themeColor: "#FBF6EC" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${cormorantGaramond.variable} ${outfit.variable} ${notoDevanagari.variable} antialiased font-sans`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "LocalBusiness",
                  "@id": `${SITE_URL}/#organization`,
                  "name": "Acharya Ravindra — Astro Vedam",
                  "url": SITE_URL,
                  "telephone": "+91-80091-24454",
                  "email": "contact@jyotishguru.in",
                  "areaServed": ["India", "United States", "United Kingdom", "United Arab Emirates", "Canada"],
                  "address": { "@type": "PostalAddress", "addressLocality": "Ayodhya Dham", "addressRegion": "Uttar Pradesh", "addressCountry": "IN" },
                },
                {
                  "@type": "Person",
                  "@id": `${SITE_URL}/#person`,
                  "name": "Acharya Shri Ravindra Shukla Shastri",
                  "jobTitle": "Vedic Astrologer & Dharma Shastri",
                  "telephone": "+91-80091-24454",
                  "url": `${SITE_URL}/about`,
                  "worksFor": { "@id": `${SITE_URL}/#organization` },
                },
              ],
            }),
          }}
        />
        <LanguageProvider>
          <ServiceWorkerRegister />
          <CustomCursor />
          <Navbar />
          <main className="min-h-screen-dynamic pt-20 flex flex-col">{children}</main>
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
