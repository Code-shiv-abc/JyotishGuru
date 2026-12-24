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
  featured?: boolean;
}

export const DOORSTEP_CITIES: DoorstepCity[] = [
  { slug: "delhi-ncr", nameEn: "Delhi NCR", nameHi: "दिल्ली एनसीआर", stateEn: "Delhi / NCR", stateHi: "दिल्ली", region: "North", lat: 28.6139, lon: 77.209, tzOffset: 5.5, featured: true },
  { slug: "mumbai", nameEn: "Mumbai", nameHi: "मुंबई", stateEn: "Maharashtra", stateHi: "महाराष्ट्र", region: "West", lat: 19.076, lon: 72.8777, tzOffset: 5.5, featured: true },
  { slug: "bengaluru", nameEn: "Bengaluru", nameHi: "बेंगलुरु", stateEn: "Karnataka", stateHi: "कर्नाटक", region: "South", lat: 12.9716, lon: 77.5946, tzOffset: 5.5, featured: true },
  { slug: "hyderabad", nameEn: "Hyderabad", nameHi: "हैदराबाद", stateEn: "Telangana", stateHi: "तेलंगाना", region: "South", lat: 17.385, lon: 78.4867, tzOffset: 5.5, featured: true },
  { slug: "pune", nameEn: "Pune", nameHi: "पुणे", stateEn: "Maharashtra", stateHi: "महाराष्ट्र", region: "West", lat: 18.5204, lon: 73.8567, tzOffset: 5.5, featured: true },
  { slug: "jaipur", nameEn: "Jaipur", nameHi: "जयपुर", stateEn: "Rajasthan", stateHi: "राजस्थान", region: "North", lat: 26.9124, lon: 75.7873, tzOffset: 5.5, featured: true },
  { slug: "ahmedabad", nameEn: "Ahmedabad", nameHi: "अहमदाबाद", stateEn: "Gujarat", stateHi: "गुजरात", region: "West", lat: 23.0225, lon: 72.5714, tzOffset: 5.5, featured: true },
  { slug: "kolkata", nameEn: "Kolkata", nameHi: "कोलकाता", stateEn: "West Bengal", stateHi: "पश्चिम बंगाल", region: "East", lat: 22.5726, lon: 88.3639, tzOffset: 5.5, featured: true },
  { slug: "ayodhya", nameEn: "Ayodhya", nameHi: "अयोध्या धाम", stateEn: "Uttar Pradesh", stateHi: "उत्तर प्रदेश", region: "North", lat: 26.7922, lon: 82.1998, tzOffset: 5.5, featured: true },
  { slug: "lucknow", nameEn: "Lucknow", nameHi: "लखनऊ", stateEn: "Uttar Pradesh", stateHi: "उत्तर प्रदेश", region: "North", lat: 26.8467, lon: 80.9462, tzOffset: 5.5, featured: true },
  { slug: "varanasi", nameEn: "Varanasi", nameHi: "वाराणसी", stateEn: "Uttar Pradesh", stateHi: "उत्तर प्रदेश", region: "North", lat: 25.3176, lon: 82.9739, tzOffset: 5.5 },
  { slug: "prayagraj", nameEn: "Prayagraj", nameHi: "प्रयागराज", stateEn: "Uttar Pradesh", stateHi: "उत्तर प्रदेश", region: "North", lat: 25.4358, lon: 81.8463, tzOffset: 5.5 },
  { slug: "kanpur", nameEn: "Kanpur", nameHi: "कानपुर", stateEn: "Uttar Pradesh", stateHi: "उत्तर प्रदेश", region: "North", lat: 26.4499, lon: 80.3319, tzOffset: 5.5 },
  { slug: "gonda", nameEn: "Gonda", nameHi: "गोंडा", stateEn: "Uttar Pradesh", stateHi: "उत्तर प्रदेश", region: "North", lat: 27.1339, lon: 81.9619, tzOffset: 5.5 },
  { slug: "barabanki", nameEn: "Barabanki", nameHi: "बाराबंकी", stateEn: "Uttar Pradesh", stateHi: "उत्तर प्रदेश", region: "North", lat: 26.924, lon: 81.1842, tzOffset: 5.5 },
  { slug: "basti", nameEn: "Basti", nameHi: "बस्ती", stateEn: "Uttar Pradesh", stateHi: "उत्तर प्रदेश", region: "North", lat: 26.814, lon: 82.763, tzOffset: 5.5 },
];

export const PAN_INDIA_QUICK_CITIES = DOORSTEP_CITIES.filter((c) => c.featured);

export function getCityBySlug(slug: string): DoorstepCity | undefined {
  return DOORSTEP_CITIES.find((c) => c.slug === slug.toLowerCase());
}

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
  // Future Supabase / Razorpay API hook — non-blocking today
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
