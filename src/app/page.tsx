"use client";

import Link from "next/link";
import { Star, FileText, Heart, Search, Award, MapPin, Home as HomeIcon, Video, ShieldCheck, Sparkles } from "lucide-react";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";
import HeroSection from "./components/home/HeroSection";
import AnimatedSection from "./components/home/AnimatedSection";
import TestimonialsCarousel from "./components/home/TestimonialsCarousel";
import KundaliCTAForm from "./components/home/KundaliCTAForm";
import HomePanchangBanner from "@/components/astrology/HomePanchangBanner";

export default function Home() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  // Verifiable value pillars replacing unsourced stats (Audit A07)
  const pillars = [
    { icon: Sparkles, title: isHi ? "दृक् गणित पंचांग" : "Drik Ganita", sub: isHi ? "सटीक खगोलीय गणना" : "Live Ephemeris Math" },
    { icon: ShieldCheck, title: isHi ? "36-गुण अष्टकूट" : "36-Guna & D-9", sub: isHi ? "शुद्ध पाराशरी विधि" : "Classical Parashari" },
    { icon: HomeIcon, title: isHi ? "संपूर्ण भारत (Pan-India)" : "Pan-India & NRI", sub: isHi ? "घर पर पंडित व ऑनलाइन ई-पूजा" : "Doorstep & Online Puja" },
    { icon: Award, title: isHi ? "अयोध्या धाम परंपरा" : "Ayodhya Dham", sub: isHi ? "शास्त्रोक्त वैदिक मार्गदर्शन" : "Vedic Shastri Lineage" },
  ];

  const services = [
    {
      href: "/kundali",
      icon: FileText,
      title: isHi ? "निःशुल्क जन्म कुंडली" : "Free Janam Kundali",
      desc: isHi ? "लग्न, नवमांश (D-9), विंशोत्तरी दशा एवं ग्रह स्थिति तुरंत प्राप्त करें।" : "Instant Lagna, Navamsha (D-9), Vimshottari Dasha & planetary chart.",
    },
    {
      href: "/kundali-matching",
      icon: Heart,
      title: isHi ? "कुंडली एवं गुण मिलान" : "Kundali Matching",
      desc: isHi ? "वैवाहिक अनुकूलता हेतु 36-गुण अष्टकूट एवं मांगलिक दोष विश्लेषण।" : "Traditional 36-Guna Ashtakoot & Manglik compatibility analysis.",
    },
    {
      href: "/horoscope",
      icon: Star,
      title: isHi ? "दैनिक पंचांग एवं राशिफल" : "Daily Panchang & Rashifal",
      desc: isHi ? "सूर्योदय, तिथि समाप्ति काल, चौघड़िया, होरा एवं राहु काल।" : "Live Sunrise, Tithi end times, Choghadiya, Hora & Rahu Kaal.",
    },
    {
      href: "/book-pandit",
      icon: HomeIcon,
      title: isHi ? "घर पर पंडित जी (Pan-India)" : "Book Doorstep Pandit",
      desc: isHi ? "दिल्ली, मुंबई, बेंगलुरु, लखनऊ, अयोध्या सहित संपूर्ण भारत में घर पर वैदिक पूजा।" : "Verified Vedic Pandits at your home across Delhi, Mumbai, Bengaluru, UP & Pan-India.",
    },
    {
      href: "/puja",
      icon: Video,
      title: isHi ? "ऑनलाइन ई-पूजा व अयोध्या संकल्प" : "Live Online E-Puja (NRI)",
      desc: isHi ? "भारत व विदेश से लाइव वीडियो पूजा एवं अयोध्या धाम प्रसाद डिस्पैच।" : "Live Video E-Puja & Ayodhya Dham Sankalp for India & NRI families worldwide.",
    },
    {
      href: "/book",
      icon: Search,
      title: isHi ? "व्यक्तिगत ज्योतिष परामर्श" : "1-on-1 Consultation",
      desc: isHi ? "करियर, विवाह व जीवन मार्गदर्शन हेतु आचार्य श्री रविन्द्र शुक्ल शास्त्री से सीधा परामर्श।" : "Personal consultation with Acharya Shri Ravindra Shukla Shastri for life & career clarity.",
    },
  ];

  const steps = [
    { step: "01", title: isHi ? "विवरण चुनें" : "Choose Service", desc: isHi ? "जन्म विवरण दर्ज करें या शहर व पूजा विधि चुनें।" : "Enter birth details or select your city & Vedic ritual." },
    { step: "02", title: isHi ? "तुरंत विश्लेषण" : "Instant Clarity", desc: isHi ? "निःशुल्क पाराशरी कुंडली, पंचांग या पारदर्शी दक्षिणा देखें।" : "View your free Parashari Kundali, Panchang, or transparent Dakshina." },
    { step: "03", title: isHi ? "शास्त्रीय मार्गदर्शन" : "Vedic Guidance", desc: isHi ? "आचार्य जी के कार्यालय से WhatsApp पर मुहूर्त व स्लॉट कन्फर्म करें।" : "Confirm Shubh Muhurat & slot directly with Acharya Ji on WhatsApp." },
  ];

  return (
    <>
      <HeroSection />
      <HomePanchangBanner />

      {/* Verifiable Trust Pillars (A07) */}
      <section className="relative z-20 mb-8 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="glass-panel rounded-3xl overflow-hidden">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#C9A84C]/15 text-center">
              {pillars.map((p, i) => (
                <div key={i} className="p-4 sm:p-6">
                  <p.icon className="w-6 h-6 text-[#C9A84C] mx-auto mb-2" />
                  <div className="text-lg sm:text-xl font-serif font-bold text-gold-gradient">{p.title}</div>
                  <div className="text-[11px] font-sans text-[#E8E4F0]/75 uppercase tracking-wider mt-1">{p.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Core Services Grid */}
      <section className="py-12 sm:py-16 bg-[#0D0B1A] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection className="text-center mb-10">
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#E8E4F0] mb-3">
              {isHi ? <>हमारी <span className="text-gold-gradient italic">पवित्र वैदिक</span> सेवाएँ</> : <>Our <span className="text-gold-gradient italic">Sacred</span> Services</>}
            </h2>
            <p className="text-[#E8E4F0]/75 font-sans max-w-2xl mx-auto text-sm sm:text-base">
              {isHi ? "संपूर्ण भारत एवं विश्वभर के यजमानों हेतु प्रामाणिक वैदिक ज्योतिष एवं पूजन सेवाएँ।" : "Authentic Vedic Jyotish, Pan-India Doorstep Pandit & Live Online E-Puja worldwide."}
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((service, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <Link href={service.href} className="block group h-full">
                  <div className="h-full bg-[#1A1628]/60 border border-[#C9A84C]/20 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A84C]/60">
                    <div>
                      <service.icon className="w-9 h-9 text-[#C9A84C] mb-4" />
                      <h3 className="text-xl font-serif font-bold text-[#E8E4F0] mb-2 group-hover:text-[#C9A84C] transition-colors">{service.title}</h3>
                      <p className="text-sm text-[#E8E4F0]/75 mb-5 leading-relaxed">{service.desc}</p>
                    </div>
                    <div className="flex items-center gap-2 text-[#C9A84C] text-xs font-bold tracking-widest uppercase">
                      <span>{isHi ? "विस्तार से देखें" : "Explore"}</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 sm:py-16 bg-[#1A1040]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#E8E4F0]">
              {isHi ? <>स्पष्टता की <span className="text-gold-gradient italic">सरल प्रक्रिया</span></> : <>Your Journey to <span className="text-gold-gradient italic">Clarity</span></>}
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((item, idx) => (
              <AnimatedSection key={idx} delay={idx * 0.1} className="text-center">
                <div className="w-16 h-16 mx-auto bg-[#0D0B1A] border border-[#C9A84C]/40 rounded-full flex items-center justify-center mb-4">
                  <span className="text-xl font-serif font-bold text-gold-gradient">{item.step}</span>
                </div>
                <h3 className="text-xl font-serif font-bold text-[#E8E4F0] mb-2">{item.title}</h3>
                <p className="text-sm text-[#E8E4F0]/75 max-w-xs mx-auto">{item.desc}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* About Acharya Spotlight */}
      <section className="py-12 sm:py-16 bg-[#0D0B1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-panel rounded-3xl p-6 md:p-12">
            <div className="flex flex-col md:flex-row gap-8 lg:gap-14 items-center">
              <AnimatedSection direction="left" className="w-full md:w-4/12 flex-shrink-0">
                <div className="aspect-[4/4] bg-gradient-to-br from-[#1A1628] to-[#0D0B1A] rounded-3xl border border-[#C9A84C]/30 flex flex-col items-center justify-center text-[#C9A84C] p-6 text-center">
                  <span className="text-7xl opacity-35 font-serif mb-3">ॐ</span>
                  <span className="font-serif text-xl font-bold text-[#E8E4F0]">
                    {isHi ? "आचार्य श्री रविन्द्र शुक्ल शास्त्री" : "Acharya Shri Ravindra Shukla Shastri"}
                  </span>
                  <span className="font-sans text-xs tracking-[0.2em] uppercase text-[#C9A84C]/80 mt-1.5">
                    {isHi ? "अयोध्या धाम • वैदिक शास्त्री" : "Ayodhya Dham • Vedic Shastri"}
                  </span>
                </div>
              </AnimatedSection>

              <AnimatedSection direction="right" delay={0.15} className="w-full md:w-8/12">
                <div className="inline-flex items-center gap-2 bg-[#1A1628]/80 border border-[#C9A84C]/25 px-3.5 py-1.5 rounded-full mb-4">
                  <MapPin className="w-3.5 h-3.5 text-[#C9A84C]" />
                  <span className="text-[#C9A84C] text-xs tracking-[0.15em] uppercase font-medium">
                    {isHi ? "अयोध्या धाम • संपूर्ण भारत व विदेश" : "Ayodhya Dham • Pan-India & Worldwide"}
                  </span>
                </div>
                <h2 className="text-3xl md:text-5xl font-serif font-bold text-[#E8E4F0] mb-3 leading-tight">
                  {isHi ? <>आचार्य श्री <span className="text-gold-gradient">रविन्द्र शुक्ल शास्त्री</span></> : <>Acharya Shri <span className="text-gold-gradient">Ravindra Shukla Shastri</span></>}
                </h2>
                <p className="text-[#E8E4F0]/80 text-sm sm:text-base mb-6 leading-relaxed">
                  {isHi
                    ? "पावन नगरी अयोध्या धाम की वैदिक परंपरा में पारंगत आचार्य श्री रविन्द्र शुक्ल शास्त्री पाराशरी ज्योतिष, मुहूर्त शास्त्र और प्रामाणिक वैदिक उपायों के माध्यम से जीवन का सटीक एवं शांतिदायक मार्गदर्शन प्रदान करते हैं।"
                    : "Rooted in the Vedic lineage of Ayodhya Dham, Acharya Shri Ravindra Shukla Shastri combines classical Parashari Jyotish, Drik Panchang Muhurat, and authentic Shastrokta rituals to guide families across India and worldwide."}
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link href="/book" className="px-6 py-3 bg-[#C9A84C] text-[#0D0B1A] rounded-full text-sm font-bold hover:bg-[#d9b85c] transition-colors">
                    {isHi ? "1-ऑन-1 परामर्श बुक करें" : "Book 1-on-1 Consultation"}
                  </Link>
                  <Link href="/about" className="px-6 py-3 border border-[#C9A84C]/50 text-[#E8E4F0] rounded-full text-sm font-bold hover:bg-[#C9A84C] hover:text-[#0D0B1A] transition-colors">
                    {isHi ? "आचार्य जी के बारे में जानें →" : "Learn More →"}
                  </Link>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 sm:py-16 bg-[#1A1040]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#E8E4F0] mb-2">
              {isHi ? <>श्रद्धा एवं विश्वास के <span className="text-gold-gradient italic">अनुभव</span></> : <>Words of <span className="text-gold-gradient italic">Trust</span></>}
            </h2>
          </AnimatedSection>
          <TestimonialsCarousel />
        </div>
      </section>

      {/* Free Kundali CTA */}
      <section className="relative py-14 sm:py-20 bg-[#0D0B1A] border-t border-[#C9A84C]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center glass-panel p-6 md:p-10 rounded-3xl">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#E8E4F0] mb-3">
              {isHi ? <>जानिए अपने ग्रहों एवं <span className="text-gold-gradient italic">भाग्य का रहस्य</span></> : <>Unlock Your <span className="text-gold-gradient italic">Vedic Birth Chart</span></>}
            </h2>
            <p className="text-sm sm:text-base text-[#E8E4F0]/75 max-w-2xl mx-auto mb-8">
              {isHi ? "अपना जन्म विवरण दर्ज करें और क्षणभर में सटीक पाराशरी कुंडली प्राप्त करें।" : "Enter your birth details below for an instant Parashari Kundali analysis."}
            </p>
            <KundaliCTAForm />
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
// END OF FILE
