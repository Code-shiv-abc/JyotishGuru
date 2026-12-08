export type PujaCategory = "sanskar" | "health" | "dosha" | "prosperity";
export type PujaMode = "doorstep" | "online" | "ayodhya";

export interface PujaItem {
  sku: string;
  category: PujaCategory;
  nameEn: string;
  nameHi: string;
  shortEn: string;
  shortHi: string;
  durationEn: string;
  durationHi: string;
  pandits: number;
  basePriceInr: number;
  samagriAddOnInr: number;
  samagriEn: string[];
  samagriHi: string[];
}

export interface PujaBookingPayload {
  sku: string;
  pujaName: string;
  mode: PujaMode;
  withSamagri: boolean;
  estimatedInr: number;
  devoteeName: string;
  phone: string;
  gotra: string;
  city: string;
  preferredDate: string;
  notes: string;
}

export const DOORSTEP_CITIES = [
  { en: "Ayodhya Dham / Faizabad", hi: "अयोध्या धाम / फैजाबाद" },
  { en: "Lucknow", hi: "लखनऊ" },
  { en: "Gonda", hi: "गोंडा" },
  { en: "Kanpur", hi: "कानपुर" },
  { en: "Barabanki", hi: "बाराबंकी" },
  { en: "Sultanpur", hi: "सुल्तानपुर" },
  { en: "Basti", hi: "बस्ती" },
  { en: "Prayagraj", hi: "प्रयागराज" },
  { en: "Varanasi (Kashi)", hi: "वाराणसी (काशी)" },
  { en: "Other Nearby UP City", hi: "अन्य निकटवर्ती उ.प्र. शहर" },
];

export const PUJA_CATALOG: PujaItem[] = [
  {
    sku: "PUJA-SATYANARAYAN",
    category: "sanskar",
    nameEn: "Shri Satyanarayan Vrat Katha",
    nameHi: "श्री सत्यनारायण व्रत कथा",
    shortEn: "Purnima, anniversary, or new beginnings for family harmony, health, and abundance.",
    shortHi: "पूर्णिमा, वर्षगाँठ या शुभ अवसर पर पारिवारिक सुख, समृद्धि एवं स्वास्थ्य हेतु।",
    durationEn: "1.5 – 2 hrs",
    durationHi: "1.5 – 2 घंटे",
    pandits: 1,
    basePriceInr: 2100,
    samagriAddOnInr: 1100,
    samagriEn: ["Kalash & Mango Leaves", "Panchamrit & Tulsi Dal", "Roli, Moli, Akshat, Haldi", "Wheat Flour (Churma Prasad)", "Yellow Cloth, Flowers & Banana", "Pure Ghee Diya & Incense"],
    samagriHi: ["कलश एवं आम के पत्ते", "पंचामृत एवं तुलसी दल", "रोली, मौली, अक्षत, हल्दी", "पंजीरी / चूरमा प्रसाद", "पीला वस्त्र, पुष्प एवं केला", "शुद्ध घी दीपक एवं धूप"],
  },
  {
    sku: "PUJA-GRIHA-PRAVESH",
    category: "sanskar",
    nameEn: "Griha Pravesh & Vastu Shanti",
    nameHi: "गृह प्रवेश एवं वास्तु शांति पूजा",
    shortEn: "Complete Vastu Purush, Kalash Sthapana, Ganesh Puja, and sacred Havan for a new home.",
    shortHi: "नए घर में सुख-शांति हेतु कलश स्थापना, वास्तु पुरुष पूजन एवं वैदिक हवन।",
    durationEn: "2.5 – 3.5 hrs",
    durationHi: "2.5 – 3.5 घंटे",
    pandits: 2,
    basePriceInr: 3500,
    samagriAddOnInr: 2100,
    samagriEn: ["Copper Kalash & Coconut", "Havan Kund & Mango Wood", "Pure Cow Ghee & Havan Samagri", "Navadhanya & Toran", "Milk for Boiling Ritual", "Red & Yellow Cloth"],
    samagriHi: ["तांबे का कलश व नारियल", "हवन कुंड एवं आम की लकड़ी", "शुद्ध गाय का घी व हवन सामग्री", "नवधान्य एवं बंदनवार", "दूध उबालने हेतु पात्र", "लाल एवं पीला वस्त्र"],
  },
  {
    sku: "PUJA-NAMKARAN",
    category: "sanskar",
    nameEn: "Namkaran Sanskar (Baby Naming)",
    nameHi: "नामकरण संस्कार पूजा",
    shortEn: "Vedic naming ceremony with Janma Nakshatra letter calculation, Ganesh Puja & blessings.",
    shortHi: "शिशु के जन्म नक्षत्र अक्षर निर्धारण एवं दीर्घायु आशीर्वाद हेतु वैदिक संस्कार।",
    durationEn: "1.5 hrs",
    durationHi: "1.5 घंटे",
    pandits: 1,
    basePriceInr: 2100,
    samagriAddOnInr: 1100,
    samagriEn: ["Brass Thali & Rice for Name Writing", "Kalash, Betel Leaves & Supari", "Ghee Diya, Flowers & Sweets", "New Baby Clothes & Honey"],
    samagriHi: ["नाम लिखने हेतु थाली व चावल", "कलश, पान के पत्ते एवं सुपारी", "घी दीपक, पुष्प एवं मिष्ठान", "नवीन वस्त्र एवं शहद"],
  },
  {
    sku: "PUJA-MUNDAN",
    category: "sanskar",
    nameEn: "Mundan / Annaprashan Sanskar",
    nameHi: "मुण्डन / अन्नप्राशन संस्कार",
    shortEn: "Auspicious childhood Sanskars performed with Shastrokta Vidhi and family Sankalp.",
    shortHi: "शिशु के स्वास्थ्य, बुद्धि और दीर्घायु हेतु शास्त्रीय मुण्डन या अन्नप्राशन संस्कार।",
    durationEn: "1.5 – 2 hrs",
    durationHi: "1.5 – 2 घंटे",
    pandits: 1,
    basePriceInr: 2100,
    samagriAddOnInr: 1100,
    samagriEn: ["Kalash, Haldi, Kumkum & Akshat", "Kheer / First Solid Food (for Annaprashan)", "Flowers, Fruits & Dakshina"],
    samagriHi: ["कलश, हल्दी, कुमकुम व अक्षत", "खीर / प्रथम अन्न (अन्नप्राशन हेतु)", "पुष्प, फल एवं मिष्ठान"],
  },
  {
    sku: "PUJA-MAHAMRITYUNJAYA",
    category: "health",
    nameEn: "Mahamrityunjaya Jaap & Havan",
    nameHi: "महामृत्युंजय जप एवं हवन",
    shortEn: "11,000 / 51,000 / 1.25 Lakh Vedic mantra Jaap for health recovery, longevity & protection.",
    shortHi: "रोग निवारण, दीर्घायु एवं संकट रक्षा हेतु 11,000 से सवा लाख वैदिक जप व हवन।",
    durationEn: "3 hrs – 5 days",
    durationHi: "3 घंटे – 5 दिन",
    pandits: 3,
    basePriceInr: 5100,
    samagriAddOnInr: 2500,
    samagriEn: ["Belpatra, Dhatura & White Flowers", "Raw Cow Milk & Gangajal", "Black Sesame, Pure Ghee & Havan Samagri", "Rudraksha Mala & Shivling"],
    samagriHi: ["बेलपत्र, धतूरा एवं श्वेत पुष्प", "कच्चा गाय का दूध व गंगाजल", "काले तिल, शुद्ध घी व हवन सामग्री", "रुद्राक्ष माला एवं शिवलिंग"],
  },
  {
    sku: "PUJA-RUDRABHISHEK",
    category: "health",
    nameEn: "Vedic Rudrabhishek Puja",
    nameHi: "वैदिक रुद्राभिषेक पूजा",
    shortEn: "Shukla Yajurveda Rudrashtadhyayi Abhishek with Panchamrit for peace and obstacle removal.",
    shortHi: "शुक्ल यजुर्वेद रुद्राष्टाध्यायी पाठ द्वारा भगवान शिव का पंचामृत अभिषेक।",
    durationEn: "2 hrs",
    durationHi: "2 घंटे",
    pandits: 1,
    basePriceInr: 2500,
    samagriAddOnInr: 1200,
    samagriEn: ["Shivling & Shringi", "Milk, Curd, Honey, Ghee, Sugarcane Juice", "Belpatra, Bhasma & Chandan"],
    samagriHi: ["शिवलिंग एवं श्रृंगी", "दूध, दही, शहद, घी, गन्ने का रस", "बेलपत्र, भस्म एवं चन्दन"],
  },
  {
    sku: "PUJA-SUNDARKAND",
    category: "health",
    nameEn: "Sangeetmay Sundarkand Path",
    nameHi: "संगीतमय सुंदरकांड पाठ",
    shortEn: "Devotional Ramcharitmanas Sundarkand recitation for courage, peace, and Hanuman Kripa.",
    shortHi: "संकट मोचन हनुमान कृपा, साहस एवं गृह-शांति हेतु श्री रामचरितमानस सुंदरकांड पाठ।",
    durationEn: "2.5 hrs",
    durationHi: "2.5 घंटे",
    pandits: 2,
    basePriceInr: 3100,
    samagriAddOnInr: 900,
    samagriEn: ["Red Cloth & Hanuman Ji Picture", "Sindoor, Jasmine Oil & Boondi Ladoo", "Tulsi Dal, Dhoop & Ghee Diya"],
    samagriHi: ["लाल वस्त्र व हनुमान जी का चित्र", "सिंदूर, चमेली तेल एवं बूंदी लड्डू", "तुलसी दल, धूप एवं घी दीपक"],
  },
  {
    sku: "PUJA-NAVAGRAHA",
    category: "dosha",
    nameEn: "Navagraha Shanti & Havan",
    nameHi: "नवग्रह शांति पूजा एवं हवन",
    shortEn: "Pacifies planetary afflictions (Shani, Rahu, Ketu, Mangal) with 9-wood Samidha Havan.",
    shortHi: "शनि, राहु, केतु व मंगल सहित सभी नौ ग्रहों की शांति हेतु नवग्रह समिधा हवन।",
    durationEn: "2.5 hrs",
    durationHi: "2.5 घंटे",
    pandits: 2,
    basePriceInr: 4100,
    samagriAddOnInr: 1800,
    samagriEn: ["Navagraha Samidha (9 Sacred Woods)", "Navadhanya (9 Grains)", "Pure Ghee, Havan Samagri & Cloths"],
    samagriHi: ["नवग्रह समिधा (9 पवित्र लकड़ियाँ)", "नवधान्य (9 अनाज)", "शुद्ध घी, हवन सामग्री एवं वस्त्र"],
  },
  {
    sku: "PUJA-KAAL-SARP",
    category: "dosha",
    nameEn: "Kaal Sarp & Rahu-Ketu Shanti",
    nameHi: "कालसर्प एवं राहु-केतु दोष निवारण",
    shortEn: "Classical Vedic remedy for Kaal Sarp Yoga and sudden career or marital obstacles.",
    shortHi: "कुंडली में कालसर्प योग एवं राहु-केतु बाधा निवारण हेतु विशेष शास्त्रीय अनुष्ठान।",
    durationEn: "3 hrs",
    durationHi: "3 घंटे",
    pandits: 2,
    basePriceInr: 5100,
    samagriAddOnInr: 2100,
    samagriEn: ["Silver Nag-Nagin Pair", "Black & White Til, Coconut", "Belpatra, Raw Milk & Havan Samagri"],
    samagriHi: ["चाँदी का नाग-नागिन जोड़ा", "काले व सफेद तिल, नारियल", "बेलपत्र, कच्चा दूध व हवन सामग्री"],
  },
  {
    sku: "PUJA-PITRA-DOSH",
    category: "dosha",
    nameEn: "Pitra Dosh Shanti & Tarpan",
    nameHi: "पितृ दोष शांति एवं तर्पण पूजा",
    shortEn: "Ancestral peace rituals, Narayan Bali guidance, and Brahman Bhoj Sankalp.",
    shortHi: "पितरों की शांति, वंश वृद्धि एवं पारिवारिक उन्नति हेतु शास्त्रीय तर्पण व शांति।",
    durationEn: "2.5 hrs",
    durationHi: "2.5 घंटे",
    pandits: 2,
    basePriceInr: 4100,
    samagriAddOnInr: 1500,
    samagriEn: ["Kusha Grass, Black Sesame & Barley", "Copper Lota, White Flowers & Dhoti", "Sattvic Food for Brahman Bhoj"],
    samagriHi: ["कुशा, काले तिल एवं जौ", "तांबे का लोटा, श्वेत पुष्प व धोती", "ब्राह्मण भोज हेतु सात्विक सामग्री"],
  },
  {
    sku: "PUJA-OFFICE-OPENING",
    category: "prosperity",
    nameEn: "Office / Shop Opening & Lakshmi Puja",
    nameHi: "व्यापार / दुकान उद्घाटन एवं लक्ष्मी पूजा",
    shortEn: "Ganesh-Lakshmi-Kuber Puja and Swastik Sthapana for prosperous new business ventures.",
    shortHi: "नए व्यापार, ऑफिस या दुकान में बरकत हेतु गणेश-लक्ष्मी-कुबेर पूजन एवं हवन।",
    durationEn: "1.5 – 2 hrs",
    durationHi: "1.5 – 2 घंटे",
    pandits: 1,
    basePriceInr: 2500,
    samagriAddOnInr: 1200,
    samagriEn: ["Ganesh-Lakshmi Idol / Yantra", "Lotus / Marigold Garland & Toran", "Account Book (Bahi-Khata), Kumkum & Sweets"],
    samagriHi: ["गणेश-लक्ष्मी प्रतिमा / यंत्र", "कमल / गेंदा माला एवं तोरण", "बही-खाता, कुमकुम एवं मिष्ठान"],
  },
  {
    sku: "PUJA-DURGA-SAPTASHATI",
    category: "prosperity",
    nameEn: "Shri Durga Saptashati Path & Havan",
    nameHi: "श्री दुर्गा सप्तशती पाठ एवं हवन",
    shortEn: "Complete 13-chapter Chandi Path for divine protection, victory, and family prosperity.",
    shortHi: "शत्रु बाधा निवारण, शक्ति एवं सौभाग्य हेतु संपूर्ण 13 अध्याय दुर्गा सप्तशती पाठ।",
    durationEn: "3.5 – 4 hrs",
    durationHi: "3.5 – 4 घंटे",
    pandits: 1,
    basePriceInr: 3100,
    samagriAddOnInr: 1500,
    samagriEn: ["Red Chunri, Shringar & Hibiscus Flowers", "Coconut, Cloves, Camphor & Ghee", "Havan Samagri & Halwa-Puri Bhog"],
    samagriHi: ["लाल चुनरी, शृंगार एवं गुड़हल पुष्प", "नारियल, लौंग, कपूर एवं शुद्ध घी", "हवन सामग्री एवं हलवा-पूरी भोग"],
  },
];

// Scalable Booking Adapter: Swap internals to Supabase + Razorpay order_id later with zero UI changes
export function submitPujaBooking(payload: PujaBookingPayload): { whatsappUrl: string } {
  if (typeof window !== "undefined") {
    try {
      const key = "jyotishguru_my_puja_requests_v1";
      const prev = JSON.parse(window.localStorage.getItem(key) || "[]");
      prev.unshift({ ...payload, createdAt: new Date().toISOString() });
      window.localStorage.setItem(key, JSON.stringify(prev.slice(0, 10)));
    } catch {
      // Ignore storage quota errors
    }
  }

  const modeLabel =
    payload.mode === "doorstep"
      ? "Doorstep Home Puja"
      : payload.mode === "online"
      ? "Live Online Video E-Puja"
      : "Ayodhya Dham Sankalp Anushthan";

  const msg = [
    `Namaste Acharya Shri Ravindra Shukla Shastri Ji,`,
    `I would like to book a Vedic Puja:`,
    ``,
    `*Puja:* ${payload.pujaName} (${payload.sku})`,
    `*Mode:* ${modeLabel}`,
    `*Samagri:* ${payload.withSamagri ? "With Complete Puja Samagri" : "Pandit Ji Only (I will arrange Samagri)"}`,
    `*Indicative Dakshina:* ₹${payload.estimatedInr.toLocaleString("en-IN")}`,
    `*Preferred Date:* ${payload.preferredDate || "Please suggest Shubh Muhurat"}`,
    `*Location / City:* ${payload.city}`,
    `*Name:* ${payload.devoteeName}`,
    `*Phone:* ${payload.phone}`,
    payload.gotra ? `*Gotra:* ${payload.gotra}` : "",
    payload.notes ? `*Notes:* ${payload.notes}` : "",
    ``,
    `Please confirm Shubh Muhurat and booking details.`,
  ]
    .filter(Boolean)
    .join("\n");

  return { whatsappUrl: `https://wa.me/918009124454?text=${encodeURIComponent(msg)}` };
}
// END OF FILE
