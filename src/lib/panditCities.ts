export interface DoorstepCity {
  slug: string;
  nameEn: string;
  nameHi: string;
  stateEn: string;
  stateHi: string;
  region: "North" | "West" | "South" | "East";
  lat: number;
  lon: number;
  elevation: number;
  utcOffsetMin: number;
  tzLabel: string;
  tzOffset: number;
  taglineEn: string;
  taglineHi: string;
  travelNoteEn: string;
  travelNoteHi: string;
  leadTimeEn: string;
  leadTimeHi: string;
  localities: string[];
  areasEn: string[];
  areasHi: string[];
  featured?: boolean;
}

export interface DoorstepRitual {
  sku: string;
  id: string;
  nameEn: string;
  nameHi: string;
  titleEn: string;
  titleHi: string;
  durationEn: string;
  durationHi: string;
  dakshinaMin: number;
  samagriAddon: number;
  baseInr: number;
  samagriInr: number;
  extraPanditInr: number;
  defaultPandits: number;
  descEn: string;
  descHi: string;
  popular?: boolean;
}

const makeCity = (
  slug: string,
  nameEn: string,
  nameHi: string,
  stateEn: string,
  stateHi: string,
  region: DoorstepCity["region"],
  lat: number,
  lon: number,
  localities: string[],
  featured = false
): DoorstepCity => ({
  slug,
  nameEn,
  nameHi,
  stateEn,
  stateHi,
  region,
  lat,
  lon,
  elevation: 200,
  utcOffsetMin: 330,
  tzLabel: "IST",
  tzOffset: 5.5,
  taglineEn: `Verified Vedic Pandits for Griha Pravesh, Satyanarayan Katha & Rudrabhishek in ${nameEn}.`,
  taglineHi: `${nameHi} में गृह प्रवेश, सत्यनारायण कथा एवं रुद्राभिषेक हेतु सत्यापित वैदिक पंडित।`,
  travelNoteEn: `Verified Shastrokta Vedic Pandits serving ${nameEn} & nearby areas.`,
  travelNoteHi: `${nameHi} एवं निकटवर्ती क्षेत्रों में शास्त्रोक्त वैदिक पंडित उपलब्ध।`,
  leadTimeEn: "24–48 hrs advance booking",
  leadTimeHi: "24–48 घंटे पूर्व बुकिंग",
  localities,
  areasEn: localities,
  areasHi: localities,
  featured,
});

const makeRitual = (
  sku: string,
  nameEn: string,
  nameHi: string,
  durationEn: string,
  durationHi: string,
  baseInr: number,
  samagriInr: number,
  extraPanditInr: number,
  defaultPandits: number,
  descEn: string,
  descHi: string,
  popular = false
): DoorstepRitual => ({
  sku,
  id: sku,
  nameEn,
  nameHi,
  titleEn: nameEn,
  titleHi: nameHi,
  durationEn,
  durationHi,
  dakshinaMin: baseInr,
  samagriAddon: samagriInr,
  baseInr,
  samagriInr,
  extraPanditInr,
  defaultPandits,
  descEn,
  descHi,
  popular,
});

export const DOORSTEP_CITIES: DoorstepCity[] = [
  makeCity("delhi-ncr", "Delhi NCR", "दिल्ली एनसीआर", "Delhi / NCR", "दिल्ली", "North", 28.6139, 77.209, ["South Delhi", "Noida", "Gurugram", "Dwarka", "Ghaziabad"], true),
  makeCity("mumbai", "Mumbai", "मुंबई", "Maharashtra", "महाराष्ट्र", "West", 19.076, 72.8777, ["Andheri", "Bandra", "Powai", "Thane", "Navi Mumbai"], true),
  makeCity("bengaluru", "Bengaluru", "बेंगलुरु", "Karnataka", "कर्नाटक", "South", 12.9716, 77.5946, ["Whitefield", "Indiranagar", "HSR Layout", "Koramangala", "Yelahanka"], true),
  makeCity("hyderabad", "Hyderabad", "हैदराबाद", "Telangana", "तेलंगाना", "South", 17.385, 78.4867, ["Gachibowli", "Jubilee Hills", "Madhapur", "Kondapur", "Secunderabad"], true),
  makeCity("pune", "Pune", "पुणे", "Maharashtra", "महाराष्ट्र", "West", 18.5204, 73.8567, ["Hinjewadi", "Baner", "Wakad", "Kothrud", "Viman Nagar"], true),
  makeCity("jaipur", "Jaipur", "जयपुर", "Rajasthan", "राजस्थान", "North", 26.9124, 75.7873, ["Vaishali Nagar", "Malviya Nagar", "Mansarovar", "C-Scheme"], true),
  makeCity("ahmedabad", "Ahmedabad", "अहमदाबाद", "Gujarat", "गुजरात", "West", 23.0225, 72.5714, ["SG Highway", "Satellite", "Bopal", "Navrangpura"], true),
  makeCity("kolkata", "Kolkata", "कोलकाता", "West Bengal", "पश्चिम बंगाल", "East", 22.5726, 88.3639, ["Salt Lake", "New Town", "Ballygunge", "Howrah"], true),
  makeCity("ayodhya", "Ayodhya", "अयोध्या धाम", "Uttar Pradesh", "उत्तर प्रदेश", "North", 26.7922, 82.1998, ["Ram Kot", "Naya Ghat", "Civil Lines", "Faizabad"], true),
  makeCity("lucknow", "Lucknow", "लखनऊ", "Uttar Pradesh", "उत्तर प्रदेश", "North", 26.8467, 80.9462, ["Gomti Nagar", "Indira Nagar", "Aliganj", "Hazratganj"], true),
  makeCity("varanasi", "Varanasi", "वाराणसी", "Uttar Pradesh", "उत्तर प्रदेश", "North", 25.3176, 82.9739, ["Lanka", "Sigra", "Bhelupur", "Cantt"]),
  makeCity("prayagraj", "Prayagraj", "प्रयागराज", "Uttar Pradesh", "उत्तर प्रदेश", "North", 25.4358, 81.8463, ["Civil Lines", "George Town", "Naini", "Jhunsi"]),
  makeCity("kanpur", "Kanpur", "कानपुर", "Uttar Pradesh", "उत्तर प्रदेश", "North", 26.4499, 80.3319, ["Swaroop Nagar", "Kakadeo", "Kidwai Nagar", "Kalyanpur"]),
  makeCity("gonda", "Gonda", "गोंडा", "Uttar Pradesh", "उत्तर प्रदेश", "North", 27.1339, 81.9619, ["Civil Lines", "Station Road", "Nawabganj"]),
  makeCity("barabanki", "Barabanki", "बाराबंकी", "Uttar Pradesh", "उत्तर प्रदेश", "North", 26.924, 81.1842, ["Awas Vikas", "Lakhpedabagh", "Deva Road"]),
  makeCity("basti", "Basti", "बस्ती", "Uttar Pradesh", "उत्तर प्रदेश", "North", 26.814, 82.763, ["Gandhi Nagar", "Malviya Road", "Purani Basti"]),
];

export const PAN_INDIA_QUICK_CITIES = DOORSTEP_CITIES.filter((c) => c.featured);

export const DOORSTEP_RITUALS: DoorstepRitual[] = [
  makeRitual("satyanarayan", "Satyanarayan Katha & Havan", "सत्यनारायण कथा एवं हवन", "2–2.5 hrs", "2–2.5 घंटे", 2100, 1100, 1100, 1, "Complete Katha, Kalash Sthapana & Purnahuti Havan.", "संपूर्ण कथा, कलश स्थापना एवं पूर्णाहुति हवन।", true),
  makeRitual("griha-pravesh", "Griha Pravesh & Vastu Puja", "गृह प्रवेश एवं वास्तु पूजन", "3–4 hrs", "3–4 घंटे", 5100, 2100, 1500, 2, "Dwar Puja, Vastu Shanti, Navagraha & Havan for new homes.", "नए घर हेतु द्वार पूजन, वास्तु शांति, नवग्रह एवं हवन।", true),
  makeRitual("rudrabhishek", "Vedic Rudrabhishek", "वैदिक रुद्राभिषेक", "2.5–3 hrs", "2.5–3 घंटे", 3100, 1400, 1200, 1, "Shukla Yajurveda Rudrashtadhyayi Abhishek & Shiv Archana.", "शुक्ल यजुर्वेद रुद्राष्टाध्यायी पाठ सहित वैदिक रुद्राभिषेक।", true),
  makeRitual("sunderkand", "Sunderkand Path (Complete)", "संपूर्ण सुंदरकांड पाठ", "3 hrs", "3 घंटे", 3500, 1000, 1100, 2, "Melodious Ramcharitmanas Sunderkand & Hanuman Aarti.", "सस्वर श्रीरामचरितमानस सुंदरकांड पाठ एवं हनुमान आरती।"),
  makeRitual("akhand-ramayan", "Akhand Ramayan Path", "अखंड रामायण पाठ", "24 hrs", "24 घंटे", 11000, 2500, 2100, 3, "Uninterrupted 24-hour Ramcharitmanas recitation & Havan.", "24 घंटे का अखंड श्रीरामचरितमानस पाठ एवं पूर्णाहुति हवन।"),
  makeRitual("namkaran", "Namkaran Sanskar", "नामकरण संस्कार", "1.5–2 hrs", "1.5–2 घंटे", 2500, 1100, 1100, 1, "Vedic naming ceremony with Janma Nakshatra Akshara.", "जन्म नक्षत्र के अनुसार शास्त्रोक्त नामकरण संस्कार।"),
  makeRitual("mundan", "Mundan Sanskar", "मुंडन संस्कार", "1.5–2 hrs", "1.5–2 घंटे", 2500, 1100, 1100, 1, "Traditional Chudakarana Sanskar with Ganesh & Swasti Vachan.", "गणेश पूजन एवं स्वस्तिवाचन सहित पारंपरिक मुंडन संस्कार।"),
  makeRitual("vastu-shanti", "Navagraha & Vastu Shanti", "नवग्रह एवं वास्तु शांति", "3 hrs", "3 घंटे", 4500, 1800, 1500, 2, "Complete Vastu Purush Mandala & Navagraha Shanti Havan.", "वास्तु पुरुष मंडल एवं नवग्रह शांति हेतु वैदिक हवन।"),
];

export function getPanditCity(slug?: string): DoorstepCity | undefined {
  if (!slug) return undefined;
  return DOORSTEP_CITIES.find((c) => c.slug === slug.toLowerCase());
}

export const getCityBySlug = getPanditCity;

export interface DoorstepBookingPayload {
  cityName: string;
  area?: string;
  ritualName: string;
  sku: string;
  panditCount: number;
  withSamagri: boolean;
  letAcharyaDecideDate: boolean;
  preferredDate?: string;
  yajmanName: string;
  phone: string;
  estimatedDakshina: number;
  requestId?: string;
}

export async function submitDoorstepPanditBooking(payload: DoorstepBookingPayload): Promise<string> {
  const ref = payload.requestId || `AVP-${new Date().toISOString().slice(2, 10).replace(/-/g, "")}-${Math.floor(1000 + Math.random() * 9000)}`;
  const msg = [
    `Namaste Acharya Ji, I want to book a Doorstep Vedic Pandit.`,
    `Booking Ref: ${ref}`,
    `City: ${payload.cityName}${payload.area ? ` (${payload.area})` : ""}`,
    `Ritual: ${payload.ritualName}`,
    `Pandits: ${payload.panditCount}`,
    `Samagri: ${payload.withSamagri ? "Pandit Brings Samagri" : "Self-arranged"}`,
    `Date: ${payload.letAcharyaDecideDate ? "Let Acharya Ji suggest Shubh Muhurat" : payload.preferredDate || "Flexible"}`,
    `Estimated Total: Rs. ${payload.estimatedDakshina.toLocaleString("en-IN")}`,
    `Name: ${payload.yajmanName} | Phone: ${payload.phone}`,
  ].join("\n");

  return `https://wa.me/918009124454?text=${encodeURIComponent(msg)}`;
}
// END OF FILE
