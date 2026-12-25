export { DOORSTEP_CITIES } from "./panditCities";

export type PujaCategory = "sanskar" | "health" | "dosha" | "prosperity";
export type PujaMode = "online" | "ayodhya" | "doorstep";
export type CurrencyCode = "INR" | "USD" | "GBP" | "AED" | "CAD";

export interface CurrencyOption {
  code: CurrencyCode;
  symbol: string;
  labelEn: string;
  labelHi: string;
  tzHint: string;
  rateFromInr: number; // Indicative conversion for NRI clarity; INR is reference Dakshina
  isInternational: boolean;
}

export const CURRENCY_OPTIONS: CurrencyOption[] = [
  { code: "INR", symbol: "₹", labelEn: "India (INR ₹)", labelHi: "भारत (INR ₹)", tzHint: "IST (UTC+5:30)", rateFromInr: 1, isInternational: false },
  { code: "USD", symbol: "$", labelEn: "USA (USD $)", labelHi: "अमेरिका (USD $)", tzHint: "EST / PST", rateFromInr: 1 / 84, isInternational: true },
  { code: "GBP", symbol: "£", labelEn: "UK (GBP £)", labelHi: "यूके (GBP £)", tzHint: "GMT / BST", rateFromInr: 1 / 106, isInternational: true },
  { code: "AED", symbol: "AED ", labelEn: "UAE (AED)", labelHi: "यूएई (AED)", tzHint: "GST (UTC+4)", rateFromInr: 1 / 23, isInternational: true },
  { code: "CAD", symbol: "CA$", labelEn: "Canada (CAD $)", labelHi: "कनाडा (CAD $)", tzHint: "EST / PST", rateFromInr: 1 / 61, isInternational: true },
];

export const PRASAD_DISPATCH_INR = {
  india: 450,
  international: 1800,
};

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
  requestId?: string;
  sku: string;
  pujaName: string;
  mode: PujaMode;
  withSamagri: boolean;
  includePrasad: boolean;
  currency: CurrencyCode;
  estimatedInr: number;
  devoteeName: string;
  phone: string;
  gotra: string;
  city: string;
  preferredDate: string;
  notes: string;
}

export function formatDakshina(inr: number, currency: CurrencyCode): string {
  const opt = CURRENCY_OPTIONS.find((c) => c.code === currency) ?? CURRENCY_OPTIONS[0];
  if (opt.code === "INR") return `₹${inr.toLocaleString("en-IN")}`;
  const converted = Math.ceil(inr * opt.rateFromInr);
  return `${opt.symbol}${converted.toLocaleString("en-US")}`;
}

export function generateOnlinePujaRequestId(): string {
  const d = new Date();
  const yy = String(d.getFullYear()).slice(-2);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `AVO-${yy}${mm}${dd}-${rand}`;
}

const makePuja = (
  sku: string, category: PujaCategory, nameEn: string, nameHi: string,
  shortEn: string, shortHi: string, durationEn: string, durationHi: string,
  pandits: number, basePriceInr: number, samagriEn: string[], samagriHi: string[]
): PujaItem => ({
  sku, category, nameEn, nameHi, shortEn, shortHi, durationEn, durationHi,
  pandits, basePriceInr, samagriAddOnInr: 0, samagriEn, samagriHi,
});

// Reconciled Ayodhya Online E-Puja & Sankalp Dakshina (Samagri arranged at Ayodhya Dham; doorstep home rates on /book-pandit)
export const PUJA_CATALOG: PujaItem[] = [
  makePuja("PUJA-SATYANARAYAN", "sanskar", "Shri Satyanarayan Vrat Katha", "श्री सत्यनारायण व्रत कथा",
    "Purnima, anniversary, or new beginnings for family harmony and spiritual abundance.",
    "पूर्णिमा, वर्षगाँठ या शुभ अवसर पर पारिवारिक सुख, शांति एवं समृद्धि हेतु।",
    "1.5 – 2 hrs", "1.5 – 2 घंटे", 1, 2100,
    ["Kalash, Mango Leaves & Tulsi Dal", "Panchamrit & Churma Prasad", "Roli, Moli, Akshat & Pure Ghee Diya"],
    ["कलश, आम के पत्ते व तुलसी दल", "पंचामृत एवं चूरमा प्रसाद", "रोली, मौली, अक्षत एवं शुद्ध घी दीपक"]),
  makePuja("PUJA-GRIHA-PRAVESH", "sanskar", "Griha Pravesh & Vastu Shanti (Online Guided)", "गृह प्रवेश एवं वास्तु शांति (ऑनलाइन मार्गदर्शन)",
    "Live video-guided Vastu Purush, Kalash Sthapana & Ganesh Puja for families across India & abroad.",
    "भारत व विदेश में नए घर हेतु लाइव वीडियो मार्गदर्शन में कलश स्थापना एवं वास्तु पूजन।",
    "2.5 – 3 hrs", "2.5 – 3 घंटे", 2, 4100,
    ["Copper Kalash, Coconut & Toran", "Pure Cow Ghee, Havan Samagri & Navadhanya", "Milk Boiling Vessel & Red/Yellow Cloth"],
    ["तांबे का कलश, नारियल व बंदनवार", "शुद्ध गाय का घी, हवन सामग्री व नवधान्य", "दूध उबालने का पात्र एवं लाल-पीला वस्त्र"]),
  makePuja("PUJA-NAMKARAN", "sanskar", "Namkaran Sanskar (Baby Naming)", "नामकरण संस्कार पूजा",
    "Vedic naming ceremony with Janma Nakshatra letter guidance, Ganesh Puja & family blessings.",
    "शिशु के जन्म नक्षत्र अक्षर निर्धारण, गणेश पूजन एवं आशीर्वाद हेतु वैदिक संस्कार।",
    "1.5 hrs", "1.5 घंटे", 1, 2100,
    ["Brass Thali & Rice for Name Writing", "Kalash, Betel Leaves, Supari & Honey", "Ghee Diya, Flowers & Sweets"],
    ["नाम लिखने हेतु थाली व चावल", "कलश, पान के पत्ते, सुपारी व शहद", "घी दीपक, पुष्प एवं मिष्ठान"]),
  makePuja("PUJA-MUNDAN", "sanskar", "Annaprashan / Mundan Sankalp", "अन्नप्राशन / मुण्डन संकल्प पूजा",
    "Auspicious childhood Sanskars performed with Shastrokta Vidhi and family Sankalp.",
    "शिशु के मंगल, बुद्धि और दीर्घायु हेतु शास्त्रीय अन्नप्राशन या मुण्डन संकल्प।",
    "1.5 hrs", "1.5 घंटे", 1, 2100,
    ["Kalash, Haldi, Kumkum & Akshat", "Kheer / First Solid Food (for Annaprashan)", "Flowers, Fruits & Ghee Diya"],
    ["कलश, हल्दी, कुमकुम व अक्षत", "खीर / प्रथम अन्न (अन्नप्राशन हेतु)", "पुष्प, फल एवं घी दीपक"]),
  makePuja("PUJA-MAHAMRITYUNJAYA", "health", "Mahamrityunjaya Jaap & Havan", "महामृत्युंजय जप एवं हवन",
    "11,000 / 51,000 / 1.25 Lakh Vedic mantra Jaap at Ayodhya Dham for inner strength and spiritual protection.",
    "संकट रक्षा, मानसिक बल एवं कल्याण हेतु अयोध्या धाम में 11,000 से सवा लाख वैदिक जप व हवन।",
    "3 hrs – 5 days", "3 घंटे – 5 दिन", 3, 5100,
    ["Belpatra, White Flowers & Raw Cow Milk", "Black Sesame, Pure Ghee & Havan Samagri", "Rudraksha Mala & Shivling Abhishek"],
    ["बेलपत्र, श्वेत पुष्प व कच्चा गाय का दूध", "काले तिल, शुद्ध घी व हवन सामग्री", "रुद्राक्ष माला एवं शिवलिंग अभिषेक"]),
  makePuja("PUJA-RUDRABHISHEK", "health", "Vedic Rudrabhishek Puja", "वैदिक रुद्राभिषेक पूजा",
    "Shukla Yajurveda Rudrashtadhyayi Abhishek with Panchamrit for peace and obstacle removal.",
    "शुक्ल यजुर्वेद रुद्राष्टाध्यायी पाठ द्वारा भगवान शिव का पंचामृत अभिषेक।",
    "2 hrs", "2 घंटे", 1, 2500,
    ["Shivling, Shringi & Gangajal", "Milk, Curd, Honey, Ghee & Sugarcane Juice", "Belpatra, Bhasma & Chandan"],
    ["शिवलिंग, श्रृंगी व गंगाजल", "दूध, दही, शहद, घी व गन्ने का रस", "बेलपत्र, भस्म एवं चन्दन"]),
  makePuja("PUJA-SUNDARKAND", "health", "Sangeetmay Sundarkand Path", "संगीतमय सुंदरकांड पाठ",
    "Devotional Ramcharitmanas Sundarkand recitation from Ayodhya for courage and Hanuman Kripa.",
    "संकट मोचन हनुमान कृपा, साहस एवं गृह-शांति हेतु अयोध्या से श्रीरामचरितमानस सुंदरकांड पाठ।",
    "2.5 hrs", "2.5 घंटे", 2, 3100,
    ["Red Cloth & Hanuman Ji Picture", "Sindoor, Jasmine Oil & Boondi Ladoo", "Tulsi Dal, Dhoop & Ghee Diya"],
    ["लाल वस्त्र व हनुमान जी का चित्र", "सिंदूर, चमेली तेल एवं बूंदी लड्डू", "तुलसी दल, धूप एवं घी दीपक"]),
  makePuja("PUJA-NAVAGRAHA", "dosha", "Navagraha Shanti & Havan", "नवग्रह शांति पूजा एवं हवन",
    "Traditional Vedic pacification for planetary transits (Shani, Rahu, Ketu, Mangal) with 9-wood Samidha.",
    "शनि, राहु, केतु व मंगल सहित सभी नौ ग्रहों की शांति हेतु नवग्रह समिधा हवन।",
    "2.5 hrs", "2.5 घंटे", 2, 4100,
    ["Navagraha Samidha (9 Sacred Woods)", "Navadhanya (9 Grains) & Cloths", "Pure Ghee & Vedic Havan Samagri"],
    ["नवग्रह समिधा (9 पवित्र लकड़ियाँ)", "नवधान्य (9 अनाज) व वस्त्र", "शुद्ध घी एवं वैदिक हवन सामग्री"]),
  makePuja("PUJA-KAAL-SARP", "dosha", "Kaal Sarp & Rahu-Ketu Shanti", "कालसर्प एवं राहु-केतु दोष निवारण",
    "Classical Vedic Anushthan at Ayodhya Dham for Kaal Sarp Yoga and Rahu-Ketu transit balance.",
    "कुंडली में कालसर्प योग एवं राहु-केतु शांति हेतु अयोध्या धाम में विशेष शास्त्रीय अनुष्ठान।",
    "3 hrs", "3 घंटे", 2, 5100,
    ["Silver Nag-Nagin Pair & Coconut", "Black & White Til, Belpatra", "Raw Milk & Vedic Havan Samagri"],
    ["चाँदी का नाग-नागिन जोड़ा व नारियल", "काले-सफेद तिल एवं बेलपत्र", "कच्चा दूध व वैदिक हवन सामग्री"]),
  makePuja("PUJA-PITRA-DOSH", "dosha", "Pitra Dosh Shanti & Tarpan", "पितृ दोष शांति एवं तर्पण पूजा",
    "Ancestral peace rituals, traditional Tarpan guidance, and Brahman Bhoj Sankalp in Ayodhya.",
    "पितरों की शांति, वंश कल्याण एवं पारिवारिक उन्नति हेतु अयोध्या में शास्त्रीय तर्पण व शांति।",
    "2.5 hrs", "2.5 घंटे", 2, 4100,
    ["Kusha Grass, Black Sesame & Barley", "Copper Lota, White Flowers & Dhoti", "Sattvic Brahman Bhoj Sankalp"],
    ["कुशा, काले तिल एवं जौ", "तांबे का लोटा, श्वेत पुष्प व धोती", "सात्विक ब्राह्मण भोज संकल्प"]),
  makePuja("PUJA-OFFICE-OPENING", "prosperity", "Business & Lakshmi-Kuber Puja", "व्यापार एवं लक्ष्मी-कुबेर पूजा",
    "Ganesh-Lakshmi-Kuber Puja and Swastik Sthapana for auspicious business beginnings.",
    "नए व्यापार, ऑफिस या दुकान में शुभता हेतु गणेश-लक्ष्मी-कुबेर पूजन एवं हवन।",
    "1.5 – 2 hrs", "1.5 – 2 घंटे", 1, 2500,
    ["Ganesh-Lakshmi Idol / Yantra", "Lotus / Marigold Garland & Toran", "Account Book, Kumkum & Sweets"],
    ["गणेश-लक्ष्मी प्रतिमा / यंत्र", "कमल / गेंदा माला एवं तोरण", "बही-खाता, कुमकुम एवं मिष्ठान"]),
  makePuja("PUJA-DURGA-SAPTASHATI", "prosperity", "Shri Durga Saptashati Path & Havan", "श्री दुर्गा सप्तशती पाठ एवं हवन",
    "Complete 13-chapter Chandi Path for spiritual protection, devotion, and family harmony.",
    "शक्ति, रक्षा एवं सौभाग्य हेतु संपूर्ण 13 अध्याय श्री दुर्गा सप्तशती पाठ व हवन।",
    "3.5 – 4 hrs", "3.5 – 4 घंटे", 1, 3100,
    ["Red Chunri, Shringar & Hibiscus", "Coconut, Cloves, Camphor & Ghee", "Havan Samagri & Halwa-Puri Bhog"],
    ["लाल चुनरी, शृंगार एवं गुड़हल पुष्प", "नारियल, लौंग, कपूर एवं शुद्ध घी", "हवन सामग्री एवं हलवा-पूरी भोग"]),
];

export function submitPujaBooking(payload: PujaBookingPayload): { requestId: string; whatsappUrl: string } {
  const requestId = payload.requestId || generateOnlinePujaRequestId();
  if (typeof window !== "undefined") {
    try {
      const key = "jyotishguru_my_puja_requests_v1";
      const prev = JSON.parse(window.localStorage.getItem(key) || "[]");
      prev.unshift({ ...payload, requestId, createdAt: new Date().toISOString() });
      window.localStorage.setItem(key, JSON.stringify(prev.slice(0, 10)));
    } catch {
      // Ignore storage quota errors
    }
  }

  const modeLabel =
    payload.mode === "ayodhya"
      ? "Ayodhya Dham Sankalp Anushthan"
      : "Live Online Video E-Puja (Zoom / WhatsApp)";

  const formattedTotal =
    payload.currency === "INR"
      ? `₹${payload.estimatedInr.toLocaleString("en-IN")}`
      : `${formatDakshina(payload.estimatedInr, payload.currency)} (≈ ₹${payload.estimatedInr.toLocaleString("en-IN")})`;

  const msg = [
    `Namaste Acharya Shri Ravindra Shukla Shastri Ji,`,
    `Online E-Puja / Sankalp Request (${requestId}):`,
    ``,
    `*Puja:* ${payload.pujaName} (${payload.sku})`,
    `*Mode:* ${modeLabel}`,
    `*Prasad Dispatch:* ${payload.includePrasad ? "Yes — Dispatch Ayodhya Energized Prasad" : "No (Video / Sankalp Only)"}`,
    `*Indicative Dakshina:* ${formattedTotal}`,
    `*Preferred Date:* ${payload.preferredDate || "Please suggest Shubh Muhurat"}`,
    `*Location / Timezone:* ${payload.city} (${payload.currency})`,
    `*Name:* ${payload.devoteeName}`,
    `*Phone:* ${payload.phone}`,
    payload.gotra ? `*Gotra:* ${payload.gotra}` : "",
    payload.notes ? `*Notes:* ${payload.notes}` : "",
    ``,
    `Please confirm Shubh Muhurat and live session details.`,
  ]
    .filter(Boolean)
    .join("\n");

  return { requestId, whatsappUrl: `https://wa.me/918009124454?text=${encodeURIComponent(msg)}` };
}
// END OF FILE
