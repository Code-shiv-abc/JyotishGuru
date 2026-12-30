"use client";

import Link from "next/link";
import {
  Star,
  FileText,
  HeartHandshake,
  CalendarClock,
  Sparkles,
  Flame,
  Hexagon,
  MapPin,
  PhoneCall,
  ArrowRight,
  ShieldCheck,
  Award,
  MessageCircle,
} from "lucide-react";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";
import HeroSection from "./components/home/HeroSection";
import TestimonialsCarousel from "./components/home/TestimonialsCarousel";
import KundaliCTAForm from "./components/home/KundaliCTAForm";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
  AnimatedCounter,
  SacredMandalaBg,
} from "./components/home/MotionPrimitives";
import HomePanchangBanner from "@/components/astrology/HomePanchangBanner";
import { PAN_INDIA_QUICK_CITIES } from "@/lib/panditCities";
import { buildWhatsAppUrl } from "@/lib/constants";

export default function Home() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const pillars = [
    {
      href: "/kundali",
      icon: FileText,
      badge: isHi ? "निःशुल्क" : "Free Tool",
      title: isHi ? "जन्म कुंडली (Lagna & D-9)" : "Free Janam Kundali",
      desc: isHi
        ? "लाहिड़ी दृक् गणित से लग्न, नवमांश, षोडशवर्ग और विंशोत्तरी दशा तुरंत प्राप्त करें।"
        : "Instant Lahiri Drik Ganita Lagna, Navamsa (D-9), Shodashvarga, and Vimshottari Dasha.",
    },
    {
      href: "/kundali-matching",
      icon: HeartHandshake,
      badge: isHi ? "36-गुण" : "36-Guna",
      title: isHi ? "कुंडली एवं गुण मिलान" : "Ashtakoot Matching",
      desc: isHi
        ? "विवाह हेतु पारंपरिक अष्टकूट मिलान, नाड़ी विचार और मांगलिक दोष परीक्षण।"
        : "Classical 36-Guna Ashtakoot compatibility, Nadi harmony, and Manglik Dosha check.",
    },
    {
      href: "/horoscope",
      icon: Sparkles,
      badge: isHi ? "दैनिक" : "Live Daily",
      title: isHi ? "दैनिक दृक् पंचांग एवं राशिफल" : "Drik Panchang & Rashifal",
      desc: isHi
        ? "तिथि, नक्षत्र, चौघड़िया, राहु काल, दिशा शूल और 12 राशियों का चन्द्र गोचर फल।"
        : "Daily Tithi, Nakshatra, Choghadiya, Rahu Kaal, Disha Shool, and 12-Rashi Gochara.",
    },
    {
      href: "/muhurat",
      icon: CalendarClock,
      badge: isHi ? "45-दिन" : "45-Day Scan",
      title: isHi ? "शुभ मुहूर्त खोजक" : "Shubh Muhurat Finder",
      desc: isHi
        ? "गृह प्रवेश, विवाह, व्यापार आरंभ, वाहन व नामकरण हेतु शुद्ध शुभ तिथियाँ खोजें।"
        : "Live Drik Ganita auspicious dates for Griha Pravesh, Vivah, Business, and Vehicle.",
    },
    {
      href: "/book",
      icon: PhoneCall,
      badge: isHi ? "1-ऑन-1" : "1-on-1",
      title: isHi ? "व्यक्तिगत ज्योतिष परामर्श" : "Personal Consultation",
      desc: isHi
        ? "करियर, विवाह, संतान एवं व्यापार हेतु आचार्य श्री रविन्द्र शुक्ल शास्त्री से सीधा परामर्श।"
        : "Private 1-on-1 chart reading with Acharya Shri Ravindra Shukla Shastri for life clarity.",
    },
    {
      href: "/puja",
      icon: Flame,
      badge: isHi ? "विश्वव्यापी" : "INR & NRI",
      title: isHi ? "ऑनलाइन ई-पूजा (अयोध्या)" : "Online E-Puja Worldwide",
      desc: isHi
        ? "नाम-गोत्र संकल्प सहित लाइव वैदिक अनुष्ठान और अयोध्या प्रसाद डिस्पैच।"
        : "Live Vedic rituals from Ayodhya with your Sankalp and optional Prasad dispatch.",
    },
    {
      href: "/yantras",
      icon: Hexagon,
      badge: isHi ? "सिद्ध" : "Energized",
      title: isHi ? "हस्तनिर्मित सिद्ध यंत्र" : "Siddha Yantras",
      desc: isHi
        ? "शुभ मुहूर्त में भोजपत्र व शुद्ध तांबे पर हस्तनिर्मित, मंत्र-सिद्ध वैदिक यंत्र।"
        : "Hand-inscribed Bhojpatra and Pure Copper Yantras energized in auspicious Muhurat.",
    },
    {
      href: "/book-pandit",
      icon: MapPin,
      badge: isHi ? "संपूर्ण भारत" : "Pan-India",
      title: isHi ? "घर पर वैदिक पंडित बुकिंग" : "Doorstep Vedic Pandit",
      desc: isHi
        ? "गृह प्रवेश, सत्यनारायण कथा, रुद्राभिषेक और हवन हेतु सत्यापित पंडित जी बुलाएं।"
        : "Verified Vedic Pandits for Griha Pravesh, Satyanarayan Katha, and Rudrabhishek.",
    },
  ];

  const waHref = buildWhatsAppUrl(
    "Namaste Acharya Shri Ravindra Shukla Shastri Ji, I would like to book a consultation."
  );

  return (
    <div className="bg-[var(--color-bg)] text-[var(--color-text)]">
      {/* 1. HERO SECTION (Instant Paint - Zero LCP Delay) */}
      <HeroSection />

      {/* 2. LIVE AYODHYA DHAM DRIK PANCHANG BANNER */}
      <Reveal y={14}>
        <HomePanchangBanner />
      </Reveal>

      {/* 3. ANIMATED TRUST & LINEAGE METRICS BAR */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 my-10">
        <Reveal>
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl shadow-sm overflow-hidden">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[var(--color-border)] text-center">
              <div className="p-6 md:p-7">
                <div className="text-2xl md:text-3xl font-serif font-bold text-[#7A1F2B] mb-1">
                  <AnimatedCounter target={1200} suffix="+" />
                </div>
                <div className="text-xs uppercase tracking-wider font-semibold text-[var(--color-text-muted)]">
                  {isHi ? "कुंडली विश्लेषण" : "Kundalis Analyzed"}
                </div>
              </div>
              <div className="p-6 md:p-7">
                <div className="text-2xl md:text-3xl font-serif font-bold text-[#7A1F2B] mb-1">
                  <AnimatedCounter target={850} suffix="+" />
                </div>
                <div className="text-xs uppercase tracking-wider font-semibold text-[var(--color-text-muted)]">
                  {isHi ? "विवाह गुण मिलान" : "Couples Matched"}
                </div>
              </div>
              <div className="p-6 md:p-7">
                <div className="text-2xl md:text-3xl font-serif font-bold text-[#7A1F2B] mb-1">
                  <AnimatedCounter target={5} decimals={1} suffix=" ★" />
                </div>
                <div className="text-xs uppercase tracking-wider font-semibold text-[var(--color-text-muted)]">
                  {isHi ? "सत्यापित रेटिंग" : "Devotee Rating"}
                </div>
              </div>
              <div className="p-6 md:p-7">
                <div className="text-2xl md:text-3xl font-serif font-bold text-[#7A1F2B] mb-1">
                  Pan-India
                </div>
                <div className="text-xs uppercase tracking-wider font-semibold text-[var(--color-text-muted)]">
                  {isHi ? "अयोध्या धाम एवं विश्वव्यापी" : "Ayodhya & NRI Worldwide"}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 4. STAGGERED 8-PILLAR VEDIC ECOSYSTEM */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <Reveal className="text-center max-w-3xl mx-auto mb-10 md:mb-12">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[var(--color-surface-tint)] text-[#7A1F2B] border border-[var(--color-border)] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            {isHi ? "संपूर्ण वैदिक पारिस्थितिकी तंत्र" : "Complete Vedic Ecosystem"}
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[var(--color-text)] mb-3">
            {isHi ? "निःशुल्क ज्योतिष टूल्स एवं शास्त्रीय सेवाएँ" : "Free Vedic Tools & Sacred Services"}
          </h2>
          <p className="text-[var(--color-text-muted)] text-base md:text-lg">
            {isHi
              ? "प्रामाणिक दृक् गणित गणना से लेकर व्यक्तिगत परामर्श, ऑनलाइन ई-पूजा और घर पर पंडित बुकिंग तक।"
              : "From instant Drik Ganita charts to private consultations, worldwide Online E-Puja, and Pan-India Pandits."}
          </p>
        </Reveal>

        <StaggerGrid stagger={0.055} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {pillars.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.href} lift className="h-full">
                <Link
                  href={item.href}
                  className="group h-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl p-6 flex flex-col justify-between hover:border-[#7A1F2B]/50 hover:shadow-lg transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="w-11 h-11 rounded-xl bg-[var(--color-surface-tint)] border border-[#C9A84C]/40 flex items-center justify-center text-[#7A1F2B] group-hover:bg-[#7A1F2B] group-hover:text-[#FFFDF9] transition-colors">
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[var(--color-surface-tint)] text-[#7A1F2B]">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-serif font-bold text-[var(--color-text)] mb-2 group-hover:text-[#7A1F2B] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-4">
                      {item.desc}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#7A1F2B]">
                    {isHi ? "अभी देखें" : "Explore"}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </section>

      {/* 5. PAN-INDIA DOORSTEP PANDIT STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Reveal>
          <div className="bg-[var(--color-surface-tint)] border border-[var(--color-border)] rounded-3xl p-6 sm:p-8 md:p-10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-[var(--color-text)] mb-1">
                  {isHi ? "संपूर्ण भारत में वैदिक पंडित बुकिंग" : "Book Verified Vedic Pandits Across India"}
                </h2>
                <p className="text-sm md:text-base text-[var(--color-text-muted)]">
                  {isHi
                    ? "गृह प्रवेश, सत्यनारायण कथा, रुद्राभिषेक एवं वास्तु शांति हेतु अपने शहर का चयन करें।"
                    : "Select your city for itemized Dakshina estimates with optional complete Puja Samagri."}
                </p>
              </div>
              <Link
                href="/book-pandit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#7A1F2B] text-[#FFFDF9] hover:bg-[#5E1620] text-sm font-semibold transition-colors shrink-0 self-start md:self-auto"
              >
                <span>{isHi ? "सभी शहर देखें" : "All Cities & Calculator"}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <StaggerGrid stagger={0.03} className="flex flex-wrap gap-2.5">
              {PAN_INDIA_QUICK_CITIES.map((city) => (
                <StaggerItem key={city.slug} lift>
                  <Link
                    href={`/book-pandit/${city.slug}`}
                    prefetch={false}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-sm font-medium text-[var(--color-text)] hover:border-[#7A1F2B] hover:text-[#7A1F2B] transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#7A1F2B]" />
                    <span>{isHi ? city.nameHi : city.nameEn}</span>
                  </Link>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </Reveal>
      </section>

      {/* 6. ACHARYA LINEAGE SPOTLIGHT WITH AMBIENT MANDALA & BREATHING CREST */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <Reveal>
          <div className="bg-[var(--color-surface)] border border-[var(--color-border)] rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
            <div className="relative overflow-hidden lg:col-span-4 flex flex-col items-center justify-center bg-[#1A080C] rounded-2xl p-8 text-center border border-[#C9A84C]/40">
              <SacredMandalaBg className="absolute -inset-6 w-[125%] h-[125%] text-[#C9A84C]/20" />
              <img
                src="/logo-full.png"
                alt="Acharya Ravindra - Astro Vedam"
                className="relative z-10 h-24 w-auto object-contain mb-4 animate-crest-glow"
              />
              <span className="relative z-10 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#E6C56F]">
                <Award className="w-4 h-4" />
                {isHi ? "अयोध्या धाम वैदिक परंपरा" : "Ayodhya Dham Vedic Lineage"}
              </span>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[var(--color-text)]">
                {isHi ? "आचार्य श्री रविन्द्र शुक्ल शास्त्री" : "Acharya Shri Ravindra Shukla Shastri"}
              </h2>
              <p className="text-[var(--color-text-muted)] text-base leading-relaxed">
                {isHi
                  ? "पावन अयोध्या धाम की वैदिक परंपरा में प्रशिक्षित, आचार्य जी शुद्ध पाराशरी ज्योतिष, शुक्ल यजुर्वेद कर्मकांड और व्यावहारिक, भय-मुक्त वैदिक उपायों के माध्यम से भारत व विदेश के परिवारों का मार्गदर्शन करते हैं।"
                  : "Trained in the classical Vedic tradition of Ayodhya Dham, Acharya Ji combines authentic Parashari Jyotish, Shukla Yajurveda rituals, and calm, fear-free remedies for families across India and worldwide."}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#7A1F2B] text-[#FFFDF9] hover:bg-[#5E1620] text-sm font-semibold transition-colors"
                >
                  <Star className="w-4 h-4 text-[#E6C56F]" />
                  <span>{isHi ? "परामर्श बुक करें" : "Book 1-on-1 Consultation"}</span>
                </Link>
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[var(--color-surface-tint)] border border-[var(--color-border)] text-[#7A1F2B] hover:border-[#7A1F2B] text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{isHi ? "सीधा WhatsApp" : "Direct WhatsApp"}</span>
                </a>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-semibold text-[var(--color-text-muted)] hover:text-[#7A1F2B] transition-colors"
                >
                  <span>{isHi ? "आचार्य जी का परिचय" : "Read Lineage"}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7. DEVOTEE EXPERIENCES & SHARE REVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Reveal>
          <TestimonialsCarousel />
        </Reveal>
      </section>

      {/* 8. ROYAL MAROON INSTANT KUNDALI CTA BANNER WITH SACRED MANDALA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <Reveal>
          <div className="relative overflow-hidden bg-[#1A080C] border border-[#C9A84C]/40 rounded-3xl p-6 sm:p-10 md:p-14 text-center shadow-xl">
            <SacredMandalaBg className="absolute -top-24 -left-24 w-80 h-80 text-[#C9A84C]/15" />
            <SacredMandalaBg className="absolute -bottom-24 -right-24 w-80 h-80 text-[#C9A84C]/15" />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#2C0E16] text-[#E6C56F] border border-[#C9A84C]/35 mb-4">
                <ShieldCheck className="w-3.5 h-3.5" />
                {isHi ? "तुरंत निःशुल्क गणना" : "Instant Free Calculation"}
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#F7ECD6] mb-3">
                {isHi ? "अपनी जन्म कुंडली अभी तैयार करें" : "Generate Your Free Janam Kundali Now"}
              </h2>
              <p className="text-[#F7ECD6]/80 text-base max-w-2xl mx-auto mb-8">
                {isHi
                  ? "अपनी जन्म तिथि, समय और शहर दर्ज करें - कुछ ही सेकंड में लग्न, नवमांश और दशा विवरण देखें।"
                  : "Enter your birth date, time, and city to calculate your Lagna, Navamsa, and Vimshottari Dasha in seconds."}
              </p>
              <KundaliCTAForm />
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
// END OF FILE
