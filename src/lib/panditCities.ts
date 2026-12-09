export interface PanditCity {
  slug: string;
  nameEn: string;
  nameHi: string;
  stateEn: string;
  areasEn: string[];
  areasHi: string[];
  travelNoteEn: string;
  travelNoteHi: string;
  leadTimeEn: string;
  leadTimeHi: string;
}

export interface DoorstepRitual {
  sku: string;
  nameEn: string;
  nameHi: string;
  durationEn: string;
  durationHi: string;
  dakshinaMin: number;
  samagriAddon: number;
  defaultPandits: number;
}

export const DOORSTEP_CITIES: PanditCity[] = [
  {
    slug: "ayodhya",
    nameEn: "Ayodhya Dham",
    nameHi: "अयोध्या धाम",
    stateEn: "Uttar Pradesh",
    areasEn: ["Ramkot", "Faizabad Cantt", "Naka", "Civil Lines", "Sahadatganj", "Devkali"],
    areasHi: ["रामकोट", "फैजाबाद कैंट", "नाका", "सिविल लाइंस", "सहादतगंज", "देवकाली"],
    travelNoteEn: "Direct availability from Acharya Ji's Ayodhya Dham Peeth; zero outstation travel fee.",
    travelNoteHi: "आचार्य जी के अयोध्या धाम पीठ से सीधी उपलब्धता; कोई अतिरिक्त यात्रा शुल्क नहीं।",
    leadTimeEn: "Same-day & urgent Muhurat slots available",
    leadTimeHi: "उसी दिन एवं शीघ्र मुहूर्त बुकिंग उपलब्ध",
  },
  {
    slug: "lucknow",
    nameEn: "Lucknow",
    nameHi: "लखनऊ",
    stateEn: "Uttar Pradesh",
    areasEn: ["Gomti Nagar", "Indira Nagar", "Aliganj", "Hazratganj", "Jankipuram", "Sushant Golf City", "Alambagh"],
    areasHi: ["गोमती नगर", "इंदिरा नगर", "अलीगंज", "हजरतगंज", "जानकीपुरम", "सुशांत गोल्फ सिटी", "आलमबाग"],
    travelNoteEn: "Ayodhya-trained Vedic Pandits serving all Lucknow sectors with optional full Samagri kit.",
    travelNoteHi: "अयोध्या प्रशिक्षित वैदिक पंडित लखनऊ के सभी क्षेत्रों में संपूर्ण सामग्री विकल्प के साथ।",
    leadTimeEn: "Book 24 hours ahead for preferred Muhurat",
    leadTimeHi: "वांछित मुहूर्त हेतु 24 घंटे पूर्व बुकिंग करें",
  },
  {
    slug: "gonda",
    nameEn: "Gonda",
    nameHi: "गोंडा",
    stateEn: "Uttar Pradesh",
    areasEn: ["Civil Lines", "Avas Vikas", "Mankapur", "Colonelganj", "Nawabganj", "Tarabganj"],
    areasHi: ["सिविल लाइंस", "आवास विकास", "मनकापुर", "करनैलगंज", "नवाबगंज", "तरबगंज"],
    travelNoteEn: "Direct Ayodhya–Gonda corridor service for home Katha, Sanskar & Vastu rituals.",
    travelNoteHi: "अयोध्या–गोंडा मार्ग पर घर बैठे कथा, संस्कार व वास्तु पूजन हेतु सीधी सेवा।",
    leadTimeEn: "Same-day & next-day Pandit availability",
    leadTimeHi: "उसी दिन या अगले दिन पंडित जी उपलब्ध",
  },
  {
    slug: "kanpur",
    nameEn: "Kanpur",
    nameHi: "कानपुर",
    stateEn: "Uttar Pradesh",
    areasEn: ["Swaroop Nagar", "Kakadeo", "Kalyanpur", "Kidwai Nagar", "Civil Lines", "Barra", "Govind Nagar"],
    areasHi: ["स्वरूप नगर", "काकादेव", "कल्याणपुर", "किदवई नगर", "सिविल लाइंस", "बर्रा", "गोविंद नगर"],
    travelNoteEn: "Verified North Indian Shastri Pandits for Griha Pravesh, Vivah, and large Path/Havan.",
    travelNoteHi: "गृह प्रवेश, विवाह व बड़े पाठ/हवन हेतु प्रमाणित उत्तर भारतीय शास्त्री पंडित।",
    leadTimeEn: "Book 24–48 hours ahead for Samagri kits",
    leadTimeHi: "सामग्री सहित 24–48 घंटे पूर्व बुकिंग करें",
  },
  {
    slug: "barabanki",
    nameEn: "Barabanki",
    nameHi: "बाराबंकी",
    stateEn: "Uttar Pradesh",
    areasEn: ["Avas Vikas", "Civil Lines", "Nawabganj", "Dewa Road", "Safedabad", "Ramnagar"],
    areasHi: ["आवास विकास", "सिविल लाइंस", "नवाबगंज", "देवा रोड", "सफेदाबाद", "रामनगर"],
    travelNoteEn: "Fast Ayodhya–Lucknow highway access for doorstep Katha, Namkaran & Griha Pravesh.",
    travelNoteHi: "अयोध्या–लखनऊ हाईवे पर घर बैठे कथा, नामकरण व गृह प्रवेश हेतु त्वरित सेवा।",
    leadTimeEn: "Next-day slots available",
    leadTimeHi: "अगले दिन के स्लॉट उपलब्ध",
  },
  {
    slug: "basti",
    nameEn: "Basti",
    nameHi: "बस्ती",
    stateEn: "Uttar Pradesh",
    areasEn: ["Gandhi Nagar", "Avas Vikas", "Malviya Road", "Harraiya", "Khalilabad Corridor"],
    areasHi: ["गांधी नगर", "आवास विकास", "मालवीय रोड", "हर्रैया", "खलीलाबाद मार्ग"],
    travelNoteEn: "Direct Purvanchal corridor coverage verified by Acharya Ji's Ayodhya Peeth.",
    travelNoteHi: "आचार्य जी के अयोध्या पीठ से प्रमाणित पूर्वांचल मार्ग पर सीधी पंडित सेवा।",
    leadTimeEn: "Book 24 hours ahead",
    leadTimeHi: "24 घंटे पूर्व बुकिंग करें",
  },
  {
    slug: "prayagraj",
    nameEn: "Prayagraj",
    nameHi: "प्रयागराज",
    stateEn: "Uttar Pradesh",
    areasEn: ["Civil Lines", "George Town", "Tagore Town", "Naini", "Jhunsi", "Sangam Area"],
    areasHi: ["सिविल लाइंस", "जॉर्ज टाउन", "टैगोर टाउन", "नैनी", "झूंसी", "संगम क्षेत्र"],
    travelNoteEn: "Home ceremonies plus Sangam Pitru Tarpan & Rudrabhishek Pandit booking.",
    travelNoteHi: "गृह संस्कार एवं संगम पितृ तर्पण व रुद्राभिषेक हेतु प्रमाणित पंडित बुकिंग।",
    leadTimeEn: "Book 24–48 hours ahead",
    leadTimeHi: "24–48 घंटे पूर्व बुकिंग करें",
  },
  {
    slug: "varanasi",
    nameEn: "Varanasi (Kashi)",
    nameHi: "वाराणसी (काशी)",
    stateEn: "Uttar Pradesh",
    areasEn: ["Lanka", "Sigra", "Bhelupur", "Cantt", "Mahmoorganj", "Assi"],
    areasHi: ["लंका", "सिगरा", "भेलूपुर", "कैंट", "महमूरगंज", "अस्सी"],
    travelNoteEn: "Shastrokta Kashi-parampara Pandits coordinated through Acharya Ji's network.",
    travelNoteHi: "आचार्य जी के नेटवर्क से शास्त्रोक्त काशी-परंपरा के वैदिक पंडित उपलब्ध।",
    leadTimeEn: "Book 24–48 hours ahead",
    leadTimeHi: "24–48 घंटे पूर्व बुकिंग करें",
  },
];

export const DOORSTEP_RITUALS: DoorstepRitual[] = [
  { sku: "DP-SATYA", nameEn: "Satyanarayan Vrat Katha", nameHi: "सत्यनारायण व्रत कथा", durationEn: "2–2.5 hrs", durationHi: "2–2.5 घंटे", dakshinaMin: 2100, samagriAddon: 1100, defaultPandits: 1 },
  { sku: "DP-GRIHA", nameEn: "Griha Pravesh & Vastu Shanti", nameHi: "गृह प्रवेश एवं वास्तु शांति", durationEn: "3–4 hrs", durationHi: "3–4 घंटे", dakshinaMin: 5100, samagriAddon: 2500, defaultPandits: 2 },
  { sku: "DP-NAMKARAN", nameEn: "Namkaran / Mundan Sanskar", nameHi: "नामकरण / मुंडन संस्कार", durationEn: "1.5–2 hrs", durationHi: "1.5–2 घंटे", dakshinaMin: 2500, samagriAddon: 1200, defaultPandits: 1 },
  { sku: "DP-RUDRA", nameEn: "Rudrabhishek & Shiv Archana", nameHi: "रुद्राभिषेक एवं शिव अर्चना", durationEn: "2–3 hrs", durationHi: "2–3 घंटे", dakshinaMin: 3100, samagriAddon: 1500, defaultPandits: 1 },
  { sku: "DP-NAVGRAHA", nameEn: "Navagraha Shanti Havan", nameHi: "नवग्रह शांति हवन", durationEn: "2.5–3 hrs", durationHi: "2.5–3 घंटे", dakshinaMin: 4100, samagriAddon: 1800, defaultPandits: 1 },
  { sku: "DP-SUNDERKAND", nameEn: "Sunderkand / Akhand Ramayan", nameHi: "सुंदरकांड / अखंड रामायण पाठ", durationEn: "3–24 hrs", durationHi: "3–24 घंटे", dakshinaMin: 5100, samagriAddon: 1500, defaultPandits: 3 },
  { sku: "DP-VIVAH", nameEn: "Vivah / Tilak / Engagement", nameHi: "विवाह / तिलक / सगाई संस्कार", durationEn: "3–6 hrs", durationHi: "3–6 घंटे", dakshinaMin: 7100, samagriAddon: 2500, defaultPandits: 2 },
  { sku: "DP-BHOOMI", nameEn: "Bhoomi Pujan / Office Opening", nameHi: "भूमि पूजन / व्यापार शुभारंभ", durationEn: "1.5–2 hrs", durationHi: "1.5–2 घंटे", dakshinaMin: 2500, samagriAddon: 1200, defaultPandits: 1 },
];

export function getPanditCity(slug?: string): PanditCity | undefined {
  return DOORSTEP_CITIES.find((c) => c.slug === slug);
}

export interface DoorstepBookingPayload {
  cityName: string;
  area: string;
  ritualName: string;
  sku: string;
  panditCount: number;
  withSamagri: boolean;
  letAcharyaDecideDate: boolean;
  preferredDate: string;
  yajmanName: string;
  phone: string;
  estimatedDakshina: number;
}

// Scalable booking adapter — swap to Supabase + Razorpay token advance here later
export async function submitDoorstepPanditBooking(payload: DoorstepBookingPayload): Promise<string> {
  const dateLine = payload.letAcharyaDecideDate
    ? "Acharya Ji to suggest Shubh Muhurat"
    : payload.preferredDate || "Flexible";
  const samagriLine = payload.withSamagri ? "Yes — Pandit Ji brings Samagri" : "No — Family will arrange Samagri";

  const msg = [
    "🙏 *Doorstep Vedic Pandit Booking Request*",
    `• Ritual: ${payload.ritualName} (${payload.sku})`,
    `• City: ${payload.cityName}${payload.area ? ` — ${payload.area}` : ""}`,
    `• Pandits Needed: ${payload.panditCount}`,
    `• Samagri: ${samagriLine}`,
    `• Muhurat / Date: ${dateLine}`,
    `• Indicative Dakshina: ₹${payload.estimatedDakshina.toLocaleString("en-IN")}+`,
    `• Yajman: ${payload.yajmanName} (${payload.phone})`,
    "— via JyotishGuru (Verified by Acharya Shri Ravindra Shukla Shastri)",
  ].join("\n");

  return `https://wa.me/918009124454?text=${encodeURIComponent(msg)}`;
}
// END OF FILE
