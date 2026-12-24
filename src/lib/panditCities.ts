export interface DoorstepCity {
  slug: string;
  nameEn: string;
  nameHi: string;
  stateEn: string;
  stateHi: string;
  region: "North" | "West" | "South" | "East";
  lat: number;
  lon: number;
  tzOffset: number;
  taglineEn: string;
  taglineHi: string;
  localities: string[];
  featured?: boolean;
}

export interface DoorstepRitual {
  id: string;
  nameEn: string;
  nameHi: string;
  durationEn: string;
  durationHi: string;
  baseInr: number;
  samagriInr: number;
  extraPanditInr: number;
  defaultPandits: number;
  descEn: string;
  descHi: string;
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
  tzOffset: 5.5,
  taglineEn: `Verified Vedic Pandits for Griha Pravesh, Satyanarayan Katha & Rudrabhishek in ${nameEn}.`,
  taglineHi: `${nameHi} में गृह प्रवेश, सत्यनारायण कथा एवं रुद्राभिषेक हेतु सत्यापित वैदिक पंडित।`,
  localities,
  featured,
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
  { id: "satyanarayan", nameEn: "Satyanarayan Katha & Havan", nameHi: "सत्यनारायण कथा एवं हवन", durationEn: "2–2.5 hrs", durationHi: "2–2.5 घंटे", baseInr: 2100, samagriInr: 1100, extraPanditInr: 1100, defaultPandits: 1, descEn: "Complete Katha, Kalash Sthapana & Purnahuti Havan.", descHi: "संपूर्ण कथा, कलश स्थापना एवं पूर्णाहुति हवन।" },
  { id: "griha-pravesh", nameEn: "Griha Pravesh & Vastu Puja", nameHi: "गृह प्रवेश एवं वास्तु पूजन", durationEn: "3–4 hrs", durationHi: "3–4 घंटे", baseInr: 5100, samagriInr: 2100, extraPanditInr: 1500, defaultPandits: 2, descEn: "Dwar Puja, Vastu Shanti, Navagraha & Havan for new homes.", descHi: "नए घर हेतु द्वार पूजन, वास्तु शांति, नवग्रह एवं हवन।" },
  { id: "rudrabhishek", nameEn: "Vedic Rudrabhishek", nameHi: "वैदिक रुद्राभिषेक", durationEn: "2.5–3 hrs", durationHi: "2.5–3 घंटे", baseInr: 3100, samagriInr: 1400, extraPanditInr: 1200, defaultPandits: 1, descEn: "Shukla Yajurveda Rudrashtadhyayi Abhishek & Shiv Archana.", descHi: "शुक्ल यजुर्वेद रुद्राष्टाध्यायी पाठ सहित वैदिक रुद्राभिषेक।" },
  { id: "sunderkand", nameEn: "Sunderkand Path (Complete)", nameHi: "संपूर्ण सुंदरकांड पाठ", durationEn: "3 hrs", durationHi: "3 घंटे", baseInr: 3500, samagriInr: 1000, extraPanditInr: 1100, defaultPandits: 2, descEn: "Melodious Ramcharitmanas Sunderkand & Hanuman Aarti.", descHi: "सस्वर श्रीरामचरितमानस सुंदरकांड पाठ एवं हनुमान आरती।" },
  { id: "akhand-ramayan", nameEn: "Akhand Ramayan Path", nameHi: "अखंड रामायण पाठ", durationEn: "24 hrs", durationHi: "24 घंटे", baseInr: 11000, samagriInr: 2500, extraPanditInr: 2100, defaultPandits: 3, descEn: "Uninterrupted 24-hour Ramcharitmanas recitation & Havan.", descHi: "24 घंटे का अखंड श्रीरामचरितमानस पाठ एवं पूर्णाहुति हवन।" },
  { id: "namkaran", nameEn: "Namkaran Sanskar", nameHi: "नामकरण संस्कार", durationEn: "1.5–2 hrs", durationHi: "1.5–2 घंटे", baseInr: 2500, samagriInr: 1100, extraPanditInr: 1100, defaultPandits: 1, descEn: "Vedic naming ceremony with Janma Nakshatra Akshara.", descHi: "जन्म नक्षत्र के अनुसार शास्त्रोक्त नामकरण संस्कार।" },
  { id: "mundan", nameEn: "Mundan Sanskar", nameHi: "मुंडन संस्कार", durationEn: "1.5–2 hrs", durationHi: "1.5–2 घंटे", baseInr: 2500, samagriInr: 1100, extraPanditInr: 1100, defaultPandits: 1, descEn: "Traditional Chudakarana Sanskar with Ganesh & Swasti Vachan.", descHi: "गणेश पूजन एवं स्वस्तिवाचन सहित पारंपरिक मुंडन संस्कार।" },
  { id: "vastu-shanti", nameEn: "Navagraha & Vastu Shanti", nameHi: "नवग्रह एवं वास्तु शांति", durationEn: "3 hrs", durationHi: "3 घंटे", baseInr: 4500, samagriInr: 1800, extraPanditInr: 1500, defaultPandits: 2, descEn: "Complete Vastu Purush Mandala & Navagraha Shanti Havan.", descHi: "वास्तु पुरुष मंडल एवं नवग्रह शांति हेतु वैदिक हवन।" },
];

export function getPanditCity(slug: string): DoorstepCity | undefined {
  return DOORSTEP_CITIES.find((c) => c.slug === slug.toLowerCase());
}

export const getCityBySlug = getPanditCity;

export interface DoorstepBookingPayload {
  requestId: string;
  city: string;
  state?: string;
  locality?: string;
  ritual: string;
  panditCount: number;
  includeSamagri: boolean;
  totalInr: number;
  preferredDate?: string;
  name: string;
}

export async function submitDoorstepPanditBooking(payload: DoorstepBookingPayload): Promise<{ ok: boolean }> {
  try {
    if (typeof window !== "undefined") {
      const key = "av_recent_bookings";
      const prev = JSON.parse(localStorage.getItem(key) || "[]");
      localStorage.setItem(key, JSON.stringify([{ ...payload, createdAt: new Date().toISOString() }, ...prev].slice(0, 5)));
    }
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
// END OF FILE
