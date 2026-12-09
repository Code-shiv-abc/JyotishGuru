import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DoorstepPanditHub from "@/components/pandit/DoorstepPanditHub";
import { DOORSTEP_CITIES, getPanditCity } from "@/lib/panditCities";

export function generateStaticParams() {
  return DOORSTEP_CITIES.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getPanditCity(slug);
  if (!city) return {};

  return {
    title: `Book Verified Vedic Pandit in ${city.nameEn} | Griha Pravesh, Katha & Havan — JyotishGuru`,
    description: `Book an Ayodhya-verified North Indian Vedic Pandit in ${city.nameEn} (${city.areasEn.slice(0, 4).join(", ")}) for Satyanarayan Katha, Griha Pravesh, Namkaran, Rudrabhishek & Vivah. Verified by Acharya Shri Ravindra Shukla Shastri.`,
    alternates: { canonical: `https://jyotish-guru.vercel.app/book-pandit/${city.slug}` },
  };
}

export default async function CityPanditPage({ params }: { params: Promise<{ city: string }> }) {
  const { city: slug } = await params;
  const city = getPanditCity(slug);
  if (!city) notFound();

  const faqs = [
    {
      q: `How do I book a verified Vedic Pandit in ${city.nameEn}?`,
      a: `Select your ritual and Muhurat on JyotishGuru and confirm directly with Acharya Shri Ravindra Shukla Shastri's Ayodhya Dham Peeth on +91 80091 24454. Zero upfront payment is required.`,
    },
    {
      q: `Does the Pandit bring Puja Samagri in ${city.nameEn}?`,
      a: `Yes. You can choose either complete Shastrokta Puja Samagri brought by the Pandit or arrange household items yourself using our checklist.`,
    },
    {
      q: `Which areas of ${city.nameEn} are covered?`,
      a: `Our verified Pandits serve ${city.areasEn.join(", ")} and nearby residential areas in ${city.nameEn}, ${city.stateEn}.`,
    },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: `Doorstep Vedic Pandit Booking in ${city.nameEn}`,
      provider: {
        "@type": "Person",
        name: "Acharya Shri Ravindra Shukla Shastri",
        telephone: "+91-80091-24454",
      },
      areaServed: { "@type": "City", name: city.nameEn },
      serviceType: "Vedic Puja & Sanskar Pandit Booking",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <DoorstepPanditHub initialCitySlug={city.slug} />
      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-28">
        <h2 className="font-serif text-2xl font-bold text-[var(--color-text)] mb-4">
          Frequently Asked Questions — Pandit Booking in {city.nameEn}
        </h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] p-4">
              <h3 className="font-bold text-sm text-[var(--color-text)]">{f.q}</h3>
              <p className="mt-1.5 text-sm text-[var(--color-text-muted)] leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
// END OF FILE
