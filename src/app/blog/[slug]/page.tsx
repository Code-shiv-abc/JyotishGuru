import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/constants";
import { BLOG_POSTS } from "@/lib/blog-data";
import { ArrowLeft, MessageCircle, Sparkles } from "lucide-react";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${SITE_URL}/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${post.slug}`,
      type: "article",
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const cleanAuthor = post.author.replace(/Shatri/g, "Shastri");

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24">
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-sm font-bold text-[var(--color-brand)] hover:underline mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to All Vedic Articles</span>
      </Link>

      <header className="mb-10 border-b border-[var(--color-border)] pb-6">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="bg-[var(--color-brand-soft)] text-[var(--color-brand)] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            {post.category}
          </span>
          <span className="text-xs text-[var(--color-text-muted)]">{post.date}</span>
          <span className="text-xs text-[var(--color-text-muted)]">• {post.readTime}</span>
        </div>
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-[var(--color-text)] leading-tight mb-3">
          {post.title}
        </h1>
        <p className="text-sm text-[var(--color-brand)] font-semibold">
          Written by {cleanAuthor} • Ayodhya Dham
        </p>
      </header>

      <div className="space-y-8 text-[var(--color-text)] text-base sm:text-lg leading-relaxed">
        {post.sections.map((sec, idx) => (
          <section key={idx} className="space-y-3">
            <h2 className="text-2xl font-serif font-bold text-[var(--color-brand)]">{sec.heading}</h2>
            {sec.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className="text-[var(--color-text-muted)]">{p}</p>
            ))}
          </section>
        ))}
      </div>

      <div className="mt-12 p-6 sm:p-8 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[var(--color-brand)] font-bold">
            <Sparkles className="w-4 h-4" />
            <span>Check Your Personal Birth Chart</span>
          </div>
          <h3 className="text-2xl font-serif font-bold text-[var(--color-text)]">
            See How These Planetary Yogas Apply to Your Kundali
          </h3>
          <p className="text-sm text-[var(--color-text-muted)]">
            Generate your free Parashari Janam Kundali or book a 1-on-1 consultation with Acharya Shri Ravindra Shukla Shastri.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Link href="/kundali" className="btn-primary px-6 py-3 rounded-full text-sm font-bold text-center">
            Generate Free Kundali
          </Link>
          <a
            href="https://wa.me/918009124454?text=Namaste%20Acharya%20Shri%20Ravindra%20Shukla%20Shastri%20Ji%2C%20I%20read%20your%20article%20on%20Astro%20Vedam%20and%20would%20like%20a%20consultation."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[var(--color-border)] text-[var(--color-brand)] font-bold rounded-full text-sm text-center hover:bg-[var(--color-brand-soft)] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Acharya Ji</span>
          </a>
        </div>
      </div>
    </article>
  );
}
// END OF FILE
