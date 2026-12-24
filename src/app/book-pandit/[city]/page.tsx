import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DoorstepPanditHub from "@/components/pandit/DoorstepPanditHub";
import { DOORSTEP_CITIES, getPanditCity } from "@/lib/panditCities";

const SITE_URL = "https://jyotish-guru.vercel.app";

export function generateStaticParams() {
  return DOORSTEP_CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getPanditCity(slug);
  if (!city) return {};

  return {
    title: `Book Verified Vedic Pandit in ${city.nameEn} | Griha Pravesh, Katha & Havan — Astro Vedam`,
    description: `Book an Ayodhya-verified Vedic Pandit in ${city.nameEn} (${city.areasEn.slice(0, 4).join(", ")}) for Satyanarayan Katha, Griha Pravesh, Namkaran, Rudrabhishek & Sunderkand. Guided by Acharya Shri Ravindra Shukla Shastri.`,
    alternates: { canonical: `${SITE_URL}/book-pandit/${city.slug}` },
  };
}

export default async function CityPanditPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: slug } = await params;
  const city = getPanditCity(slug);
  if (!city) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Vedic Pandit Booking in ${city.nameEn}`,
    serviceType: "Vedic Karmakand & Puja Services",
    provider: {
      "@type": "Person",
      name: "Acharya Shri Ravindra Shukla Shastri",
      brand: "Acharya Ravindra — Astro Vedam",
    },
    areaServed: {
      "@type": "City",
      name: city.nameEn,
      containedInPlace: { "@type": "State", name: city.stateEn },
    },
    url: `${SITE_URL}/book-pandit/${city.slug}`,
  };

  return (
    <main className="min-h-screen bg-[#FBF6EC] text-[#2E1F1A] pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="pt-10 pb-4 px-4 sm:px-6 text-center max-w-4xl mx-auto">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold bg-[#7A1F2B]/10 text-[#7A1F2B] border border-[#7A1F2B]/20">
          {city.nameEn}, {city.stateEn} • Pan-India Vedic Network
        </span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-[#2E1F1A]">
          Book Verified Vedic Pandit in {city.nameEn}
        </h1>
        <p className="mt-2 text-sm text-[#5C463B]">
          {city.taglineEn} Covering {city.areasEn.join(", ")} and surrounding localities.
        </p>
      </section>

      <DoorstepPanditHub initialCitySlug={city.slug} />
    </main>
  );
}
// END OF FILE
