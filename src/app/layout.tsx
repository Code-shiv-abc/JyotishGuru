import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Outfit, Noto_Sans_Devanagari } from "next/font/google";
import {
  SITE_URL,
  BRAND_NAME,
  ACHARYA_NAME,
  CONTACT_PHONE_E164,
  CONTACT_EMAIL,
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

const ICON_VER = "v=4";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

const cormorantGaramond = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant-garamond",
  display: "swap",
  preload: true,
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  preload: true,
});

const notoDevanagari = Noto_Sans_Devanagari({
  weight: ["400", "500", "600", "700"],
  subsets: ["devanagari"],
  variable: "--font-devanagari",
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#7A1F2B" },
    { media: "(prefers-color-scheme: dark)", color: "#1A080C" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: BRAND_NAME,
  title: {
    default: `${BRAND_NAME} | ${ACHARYA_NAME} - Vedic Astrology, Panchang & Pan-India Pandit`,
    template: `%s | ${BRAND_NAME}`,
  },
  description:
    "Authentic Vedic Astrology, Drik Panchang, Free Janam Kundali, 36-Guna Matching, Online E-Puja, Siddha Yantras & Pan-India Doorstep Pandit by Acharya Shri Ravindra Shukla Shastri (Ayodhya Dham).",
  keywords: [
    "Acharya Ravindra Astro Vedam",
    "Acharya Shri Ravindra Shukla Shastri",
    "Vedic Astrology Ayodhya Dham",
    "Free Janam Kundali",
    "Drik Panchang",
    "Kundali Matching 36 Guna",
    "Shubh Muhurat Finder",
    "Online E-Puja",
    "Book Pandit Pan India",
    "Siddha Yantras",
  ],
  authors: [{ name: ACHARYA_NAME, url: `${SITE_URL}/about` }],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  category: "Spirituality & Vedic Astrology",
  alternates: { canonical: SITE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: `/favicon.ico?${ICON_VER}`, sizes: "any" },
      { url: `/icon-192x192.png?${ICON_VER}`, sizes: "192x192", type: "image/png" },
      { url: `/icon-512x512.png?${ICON_VER}`, sizes: "512x512", type: "image/png" },
    ],
    shortcut: [{ url: `/favicon.ico?${ICON_VER}` }],
    apple: [{ url: `/apple-touch-icon.png?${ICON_VER}`, sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "Astro Vedam",
    statusBarStyle: "default",
  },
  openGraph: {
    title: `${BRAND_NAME} | Vedic Astrology, Panchang & E-Puja`,
    description:
      "Consult Acharya Shri Ravindra Shukla Shastri for Janam Kundali, Ashtakoot Matching, Drik Panchang, Online E-Puja, Siddha Yantras & Pan-India Doorstep Pandit.",
    url: SITE_URL,
    siteName: BRAND_NAME,
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
    type: "website",
    images: [
      {
        url: `${SITE_URL}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${BRAND_NAME} - Vedic Astrology & Sacred Rituals`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND_NAME} | Vedic Astrology & Sacred Rituals`,
    description:
      "Authentic Drik Panchang, Janam Kundali, Online E-Puja & Pan-India Doorstep Pandit by Acharya Shri Ravindra Shukla Shastri.",
    images: [`${SITE_URL}/opengraph-image`],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: BRAND_NAME,
      alternateName: "Astro Vedam",
      inLanguage: ["en-IN", "hi-IN"],
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "LocalBusiness",
      "@id": `${SITE_URL}/#organization`,
      name: BRAND_NAME,
      alternateName: "Astro Vedam",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo-full.png?${ICON_VER}`,
        width: 933,
        height: 634,
      },
      image: `${SITE_URL}/logo-full.png?${ICON_VER}`,
      telephone: CONTACT_PHONE_E164,
      email: CONTACT_EMAIL,
      priceRange: "INR 500 - 11,000",
      areaServed: [{ "@type": "Country", name: "India" }, "Worldwide"],
      availableLanguage: ["English", "Hindi", "Sanskrit"],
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
      jobTitle: "Vedic Astrologer, Karmakand Acharya & Shastri",
      telephone: CONTACT_PHONE_E164,
      email: CONTACT_EMAIL,
      image: `${SITE_URL}/logo-full.png?${ICON_VER}`,
      url: `${SITE_URL}/about`,
      worksFor: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${cormorantGaramond.variable} ${outfit.variable} ${notoDevanagari.variable} antialiased font-sans bg-[var(--color-bg)] text-[var(--color-text)] selection:bg-[#7A1F2B] selection:text-[#FAF1DC]`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#7A1F2B] focus:text-white focus:text-sm focus:font-bold focus:shadow-lg"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />

        <LanguageProvider>
          <ServiceWorkerRegister />
          <CustomCursor />
          <Navbar />
          <main id="main-content" className="min-h-screen-dynamic pt-20 sm:pt-22 flex flex-col">
            {children}
          </main>
          <Footer />
          <MobileBottomNav />
          <InstallAppButton />
        </LanguageProvider>

        <Analytics />
        <SpeedInsights />

        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
// END OF FILE
