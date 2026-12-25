import { CURRENCY_OPTIONS, formatDakshina, type CurrencyCode } from "./pujaCatalog";

export type YantraMaterial = "bhojpatra" | "copper";

export interface SiddhaYantra {
  sku: string;
  nameEn: string;
  nameHi: string;
  deityEn: string;
  deityHi: string;
  purposeEn: string;
  purposeHi: string;
  directionEn: string;
  directionHi: string;
  mantra: string;
  bhojpatraInr: number;
  copperInr: number;
  highlightsEn: string[];
  highlightsHi: string[];
}

export interface YantraOrderPayload {
  orderId: string;
  sku: string;
  yantraName: string;
  material: YantraMaterial;
  currency: CurrencyCode;
  totalInr: number;
  devoteeName: string;
  gotra: string;
  phone: string;
  address: string;
  country: string;
}

export const YANTRA_SHIPPING_INR = {
  india: 0, // Complimentary insured India Post / BlueDart dispatch
  international: 1850, // Tracked International DHL / FedEx courier
};

export const SIDDHA_YANTRAS: SiddhaYantra[] = [
  {
    sku: "YNT-SHREE",
    nameEn: "Siddha Shree Yantra",
    nameHi: "सिद्ध श्री यंत्र",
    deityEn: "Maa Mahalakshmi & Tripura Sundari",
    deityHi: "माँ महालक्ष्मी एवं त्रिपुर सुंदरी",
    purposeEn: "Traditional sacred geometry for home harmony, prosperity, and auspicious abundance.",
    purposeHi: "गृह सौभाग्य, समृद्धि एवं सकारात्मक ऊर्जा हेतु पारंपरिक वैदिक श्री यंत्र।",
    directionEn: "North-East (Ishan) or Puja Altar",
    directionHi: "ईशान कोण (उत्तर-पूर्व) या पूजा स्थान",
    mantra: "ॐ श्रीं ह्रीं श्रीं कमले कमलालये प्रसीद प्रसीद",
    bhojpatraInr: 1500,
    copperInr: 2100,
    highlightsEn: ["Hand-inscribed with Ashtagandha in Shubh Muhurat", "Energized in Ayodhya Dham with your Name & Gotra", "Includes framed protection + placement Vidhi card"],
    highlightsHi: ["शुभ मुहूर्त में अष्टगंध से हस्तलिखित", "अयोध्या धाम में आपके नाम-गोत्र से प्राण-प्रतिष्ठित", "फ्रेम सुरक्षा एवं स्थापना विधि पत्रक सहित"],
  },
  {
    sku: "YNT-KUBER",
    nameEn: "Shri Kuber Dhan-Lakshmi Yantra",
    nameHi: "श्री कुबेर धन-लक्ष्मी यंत्र",
    deityEn: "Lord Kuber & Maa Lakshmi",
    deityHi: "भगवान कुबेर एवं माँ लक्ष्मी",
    purposeEn: "Classic Vedic business and treasury Yantra for shops, offices, and family lockers.",
    purposeHi: "व्यापार, ऑफिस, दुकान एवं तिजोरी में शुभता हेतु पारंपरिक कुबेर यंत्र।",
    directionEn: "North Direction / Cash Locker",
    directionHi: "उत्तर दिशा / तिजोरी या गल्ला",
    mantra: "ॐ यक्षाय कुबेराय वैश्रवणाय धनधान्याधिपतये नमः",
    bhojpatraInr: 1300,
    copperInr: 1900,
    highlightsEn: ["Inscribed on authentic Himalayan Bhojpatra or Copper", "Sankalp energized during Guru/Shukra Hora", "Ideal for Diwali, Akshaya Tritiya & new offices"],
    highlightsHi: ["शुद्ध हिमालयी भोजपत्र या ताम्रपत्र पर निर्मित", "गुरु/शुक्र होरा में संकल्प अभिमंत्रित", "नए व्यापार, दुकान एवं दीपावली स्थापना हेतु श्रेष्ठ"],
  },
  {
    sku: "YNT-VASTU",
    nameEn: "Sampoorna Vastu Shanti Yantra",
    nameHi: "संपूर्ण वास्तु शांति यंत्र",
    deityEn: "Vastu Purush & Dikpala",
    deityHi: "वास्तु पुरुष एवं दिकपाल",
    purposeEn: "Traditional Vastu balancing Yantra for flats, rented homes, and workplaces without demolition.",
    purposeHi: "बिना तोड़-फोड़ घर, फ्लैट व ऑफिस में वास्तु संतुलन एवं शांति हेतु।",
    directionEn: "Main Entrance or South-West / Altar",
    directionHi: "मुख्य द्वार या पूजा कक्ष",
    mantra: "ॐ वास्तोष्पते प्रति जानीह्यस्मान् स्वावेशो अनमीवो भवा नः",
    bhojpatraInr: 1500,
    copperInr: 2200,
    highlightsEn: ["Balances directional Vastu energies peacefully", "Energized with Vastu Shanti Vedic mantras", "Ready-to-place sacred copper or framed Bhojpatra"],
    highlightsHi: ["दिशात्मक वास्तु ऊर्जा के संतुलन हेतु", "वैदिक वास्तु शांति मंत्रों से अभिमंत्रित", "स्थापना हेतु पूर्णतः तैयार ताम्र या फ्रेम्ड भोजपत्र"],
  },
  {
    sku: "YNT-MAHAMRITYUNJAYA",
    nameEn: "Mahamrityunjaya Raksha Yantra",
    nameHi: "महामृत्युंजय रक्षा यंत्र",
    deityEn: "Lord Shiva (Tryambakeshwar)",
    deityHi: "भगवान शिव (त्र्यम्बकेश्वर)",
    purposeEn: "Sacred Shiva Yantra for spiritual protection, inner resilience, and family well-being.",
    purposeHi: "आध्यात्मिक रक्षा, मानसिक बल एवं पारिवारिक कल्याण हेतु पवित्र शिव यंत्र।",
    directionEn: "East-Facing Puja Mandir",
    directionHi: "पूर्व मुखी पूजा मंदिर",
    mantra: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्",
    bhojpatraInr: 1500,
    copperInr: 2100,
    highlightsEn: ["Consecrated with Rudrashtadhyayi & Mahamrityunjaya Jaap", "Hand-crafted in Ayodhya Dham", "Includes Sankalp video clip on WhatsApp"],
    highlightsHi: ["रुद्राष्टाध्यायी एवं महामृत्युंजय मंत्रों से सिद्ध", "अयोध्या धाम में हस्तनिर्मित", "WhatsApp पर संकल्प वीडियो क्लिप सहित"],
  },
  {
    sku: "YNT-NAVAGRAHA",
    nameEn: "Navagraha Shanti Yantra",
    nameHi: "नवग्रह शांति यंत्र",
    deityEn: "All Nine Planetary Deities",
    deityHi: "समस्त नवग्रह देव",
    purposeEn: "Harmonizes the nine planetary energies during challenging Dasha or transit periods.",
    purposeHi: "दशा एवं ग्रह गोचर काल में नवग्रहों की अनुकूलता एवं शांति हेतु।",
    directionEn: "Puja Room (East / North)",
    directionHi: "पूजा कक्ष (पूर्व / उत्तर)",
    mantra: "ॐ ब्रह्मा मुरारिस्त्रिपुरान्तकारी भानुः शशी भूमिसुतो बुधश्च",
    bhojpatraInr: 1400,
    copperInr: 2000,
    highlightsEn: ["Complete 9-square Vedic Navagraha Mandala", "Personalized with buyer's Janma Nakshatra Sankalp", "Zero synthetic prints — authentic Vedic craft"],
    highlightsHi: ["संपूर्ण 9-कोष्ठीय वैदिक नवग्रह मंडल", "यजमान के जन्म नक्षत्र संकल्प से अभिमंत्रित", "पूर्णतः प्रामाणिक वैदिक विधि से निर्मित"],
  },
  {
    sku: "YNT-SARASWATI",
    nameEn: "Maa Saraswati Vidya Yantra",
    nameHi: "माँ सरस्वती विद्या यंत्र",
    deityEn: "Maa Saraswati",
    deityHi: "माँ सरस्वती",
    purposeEn: "Traditional Vedic Yantra for students, researchers, and creative focus at study desks.",
    purposeHi: "विद्यार्थियों की एकाग्रता, विद्या अभ्यास एवं सृजनात्मकता हेतु।",
    directionEn: "Study Desk (North-East)",
    directionHi: "अध्ययन मेज (उत्तर-पूर्व)",
    mantra: "ॐ ऐं सरस्वत्यै नमः",
    bhojpatraInr: 1100,
    copperInr: 1700,
    highlightsEn: ["Energized on Vasant / Thursday Guru Hora", "Compact desk-ready sacred frame", "Includes daily 1-minute Vidya Stotra card"],
    highlightsHi: ["गुरुवार शुभ होरा में अभिमंत्रित", "अध्ययन मेज हेतु आकर्षक फ्रेम", "दैनिक सरस्वती वंदना पत्रक सहित"],
  },
];

export function generateYantraOrderId(): string {
  const d = new Date();
  const yy = String(d.getFullYear()).slice(-2);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `AVY-${yy}${mm}${dd}-${rand}`;
}

export function submitYantraOrder(payload: YantraOrderPayload): { whatsappUrl: string } {
  const materialLabel = payload.material === "bhojpatra"
    ? "Hand-Inscribed Bhojpatra (Ashtagandha)"
    : "Pure Copper Plate (Pran-Pratishthit)";
  const displayPrice = payload.currency === "INR"
    ? `₹${payload.totalInr.toLocaleString("en-IN")}`
    : `${formatDakshina(payload.totalInr, payload.currency)} (≈ ₹${payload.totalInr.toLocaleString("en-IN")})`;

  const msg = [
    `Namaste Acharya Shri Ravindra Shukla Shastri Ji,`,
    `Siddha Yantra Order Request (${payload.orderId}):`,
    ``,
    `*Yantra:* ${payload.yantraName} (${payload.sku})`,
    `*Edition:* ${materialLabel}`,
    `*Total Indicative Dakshina:* ${displayPrice}`,
    `*Sankalp Name:* ${payload.devoteeName}`,
    payload.gotra ? `*Gotra:* ${payload.gotra}` : "",
    `*WhatsApp Phone:* ${payload.phone}`,
    `*Delivery Address:* ${payload.address} (${payload.country})`,
    ``,
    `Please confirm Ayodhya Pran-Pratishtha date & dispatch details.`,
  ].filter(Boolean).join("\n");

  return { whatsappUrl: `https://wa.me/918009124454?text=${encodeURIComponent(msg)}` };
}

export { CURRENCY_OPTIONS, formatDakshina, type CurrencyCode };
// END OF FILE
