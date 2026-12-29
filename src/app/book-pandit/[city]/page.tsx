import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DoorstepPanditHub from "@/components/pandit/DoorstepPanditHub";
import { DOORSTEP_CITIES, getPanditCity } from "@/lib/panditCities";
import { SITE_URL, BRAND_NAME, ACHARYA_NAME } from "@/lib/constants";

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

  const title = `Book Verified Vedic Pandit in ${city.nameEn} | ${BRAND_NAME}`;
  const description = `Book an Ayodhya-verified Vedic Pandit in ${city.nameEn} (${city.areasEn.slice(0, 4).join(", ")}) for Satyanarayan Katha, Griha Pravesh, Namkaran, Rudrabhishek & Sunderkand. Guided by ${ACHARYA_NAME}.`;
  const url = `${SITE_URL}/book-pandit/${city.slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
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
      name: ACHARYA_NAME,
      brand: BRAND_NAME,
    },
    areaServed: {
      "@type": "City",
      name: city.nameEn,
      containedInPlace: { "@type": "State", name: city.stateEn },
    },
    url: `${SITE_URL}/book-pandit/${city.slug}`,
  };

  return (
    <main className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="pt-10 pb-2 px-4 sm:px-6 text-center max-w-4xl mx-auto">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold bg-[#7A1F2B]/10 text-[#7A1F2B] border border-[#7A1F2B]/20">
          {city.nameEn}, {city.stateEn} • Pan-India Vedic Network
        </span>
        <h1 className="mt-3 text-3xl sm:text-4xl font-serif font-bold text-[var(--color-text)]">
          Book Verified Vedic Pandit in {city.nameEn}
        </h1>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          {city.taglineEn} Covering {city.areasEn.join(", ")} and surrounding localities.
        </p>
      </section>

      <DoorstepPanditHub initialCitySlug={city.slug} />
    </main>
  );
}
// END OF FILE
