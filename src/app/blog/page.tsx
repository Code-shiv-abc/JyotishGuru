"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, BookOpen } from "lucide-react";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";
import { BLOG_POSTS } from "@/lib/blog-data";

export default function BlogPage() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24">
      <div className="text-center mb-12 space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[var(--color-brand-soft)] text-[var(--color-brand)] border border-[var(--color-border)]">
          <BookOpen className="w-3.5 h-3.5" />
          {isHi ? "अयोध्या धाम शास्त्र ज्ञान" : "Ayodhya Dham Shastra Insights"}
        </span>
        <h1 className="text-3xl md:text-5xl font-serif font-bold text-[var(--color-text)]">
          {isHi ? "वैदिक ज्योतिष ज्ञान एवं शास्त्र ब्लॉग" : "Vedic Insights & Shastra Blog"}
        </h1>
        <p className="text-base text-[var(--color-text-muted)] max-w-2xl mx-auto">
          {isHi
            ? "आचार्य श्री रविन्द्र शुक्ल शास्त्री द्वारा लिखित पाराशरी ज्योतिष, ग्रह गोचर एवं वैदिक उपायों पर प्रामाणिक लेख।"
            : "Authentic articles on Parashari Jyotish, planetary transits, and Vedic wisdom by Acharya Shri Ravindra Shukla Shastri."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl hover:border-[var(--color-brand)] transition-all duration-300 group shadow-sm flex flex-col justify-between p-6 sm:p-8"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-4">
                <span className="bg-[var(--color-brand-soft)] text-[var(--color-brand)] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="text-[var(--color-text-muted)] text-xs flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[var(--color-brand)]" />
                  {post.readTime}
                </span>
                <span className="text-[var(--color-text-muted)] text-xs">• {post.date}</span>
              </div>
              <Link href={`/blog/${post.slug}`} className="block">
                <h2 className="text-xl md:text-2xl font-serif font-bold text-[var(--color-text)] mb-3 group-hover:text-[var(--color-brand)] transition-colors">
                  {post.title}
                </h2>
              </Link>
              <p className="text-[var(--color-text-muted)] mb-6 leading-relaxed text-sm">
                {post.excerpt}
              </p>
            </div>

            <div className="border-t border-[var(--color-border)] pt-4 flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-[var(--color-text-muted)]">
                {isHi ? "आचार्य श्री रविन्द्र शुक्ल शास्त्री" : "Acharya Shri Ravindra Shukla Shastri"}
              </span>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-[var(--color-brand)] font-bold text-sm hover:underline shrink-0"
              >
                <span>{isHi ? "पूरा लेख पढ़ें" : "Read Full Article"}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
// END OF FILE
