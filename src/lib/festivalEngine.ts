import * as Astronomy from "astronomy-engine";
import {
  formatLocalTime,
  getSiderealSunMoon,
  PANCHANG_CITIES,
  type PanchangCity,
} from "./panchangEngine";

const norm360 = (d: number) => ((d % 360) + 360) % 360;

export type FestivalCategory = "major" | "ekadashi" | "vrat" | "national" | "yoga";

export interface FestivalEvent {
  id: string;
  date: string; // YYYY-MM-DD
  varaEn: string;
  varaHi: string;
  titleEn: string;
  titleHi: string;
  category: FestivalCategory;
  ruleNoteEn?: string;
  ruleNoteHi?: string;
  tithiWindow?: string;
  paranaWindow?: string;
}

const VARA = [
  { en: "Sunday", hi: "रविवार" }, { en: "Monday", hi: "सोमवार" },
  { en: "Tuesday", hi: "मंगलवार" }, { en: "Wednesday", hi: "बुधवार" },
  { en: "Thursday", hi: "गुरुवार" }, { en: "Friday", hi: "शुक्रवार" },
  { en: "Saturday", hi: "शनिवार" },
];

// All 24 Classical Ekadashi Names indexed by Amanta Masa (0=Chaitra..11=Phalguna)
const SHUKLA_EKADASHI: { en: string; hi: string }[] = [
  { en: "Kamada Ekadashi", hi: "कामदा एकादशी" },
  { en: "Mohini Ekadashi", hi: "मोहिनी एकादशी" },
  { en: "Nirjala Ekadashi", hi: "निर्जला एकादशी" },
  { en: "Devshayani Ekadashi", hi: "देवशयनी एकादशी" },
  { en: "Shravana Putrada Ekadashi", hi: "श्रावण पुत्रदा एकादशी" },
  { en: "Parsva (Parivartini) Ekadashi", hi: "परिवर्तिनी एकादशी" },
  { en: "Papankusha Ekadashi", hi: "पापांकुशा एकादशी" },
  { en: "Devutthana (Prabodhini) Ekadashi", hi: "देवोत्थान (प्रबोधिनी) एकादशी" },
  { en: "Mokshada Ekadashi", hi: "मोक्षदा एकादशी" },
  { en: "Pausha Putrada Ekadashi", hi: "पौष पुत्रदा एकादशी" },
  { en: "Jaya Ekadashi", hi: "जया एकादशी" },
  { en: "Amalaki Ekadashi", hi: "आमलकी एकादशी" },
];

const KRISHNA_EKADASHI: { en: string; hi: string }[] = [
  { en: "Varuthini Ekadashi", hi: "वरूथिनी एकादशी" },
  { en: "Apara Ekadashi", hi: "अपरा एकादशी" },
  { en: "Yogini Ekadashi", hi: "योगिनी एकादशी" },
  { en: "Kamika Ekadashi", hi: "कामिका एकादशी" },
  { en: "Aja Ekadashi", hi: "अजा एकादशी" },
  { en: "Indira Ekadashi", hi: "इन्दिरा एकादशी" },
  { en: "Rama Ekadashi", hi: "रमा एकादशी" },
  { en: "Utpanna Ekadashi", hi: "उत्पन्ना एकादशी" },
  { en: "Saphala Ekadashi", hi: "सफला एकादशी" },
  { en: "Shattila Ekadashi", hi: "षटतिला एकादशी" },
  { en: "Vijaya Ekadashi", hi: "विजया एकादशी" },
  { en: "Papmochani Ekadashi", hi: "पापमोचनी एकादशी" },
];

const NATIONAL_HOLIDAYS: Record<string, { en: string; hi: string }> = {
  "01-26": { en: "Republic Day (Gantantra Diwas)", hi: "गणतंत्र दिवस" },
  "08-15": { en: "Independence Day (Swatantrata Diwas)", hi: "स्वतंत्रता दिवस" },
  "10-02": { en: "Gandhi Jayanti", hi: "गांधी जयंती" },
  "12-25": { en: "Christmas Day", hi: "क्रिसमस" },
};

function getTithiIdx(ms: number): number {
  const { sunSid, moonSid } = getSiderealSunMoon(new Date(ms));
  return Math.floor(norm360(moonSid - sunSid) / 12);
}

// Fast binary search for Tithi boundary (direction: -1 for start, +1 for end)
function findTithiBoundary(refMs: number, targetIdx: number, dir: -1 | 1): number {
  const step = 2 * 3600000 * dir;
  let inner = refMs;
  let outer = refMs + step;
  for (let i = 0; i < 18; i++) {
    if (getTithiIdx(outer) !== targetIdx) break;
    inner = outer;
    outer += step;
  }
  let lo = dir === 1 ? inner : outer;
  let hi = dir === 1 ? outer : inner;
  for (let i = 0; i < 10; i++) {
    const mid = Math.floor((lo + hi) / 2);
    const inTarget = getTithiIdx(mid) === targetIdx;
    if (dir === 1) {
      if (inTarget) lo = mid;
      else hi = mid;
    } else {
      if (inTarget) hi = mid;
      else lo = mid;
    }
  }
  return dir === 1 ? hi : lo;
}

// Precompute all New Moons for the year in ~3ms for instant Amanta Masa & Adhika Masa lookup
function getYearNewMoons(year: number): { ms: number; sunRashi: number }[] {
  const list: { ms: number; sunRashi: number }[] = [];
  let cursor = new Date(Date.UTC(year - 1, 10, 15));
  const endMs = Date.UTC(year + 1, 1, 15);
  while (cursor.getTime() < endMs) {
    const nm = Astronomy.SearchMoonPhase(0, cursor, 35);
    if (!nm) break;
    const ms = nm.date.getTime();
    list.push({ ms, sunRashi: Math.floor(getSiderealSunMoon(nm.date).sunSid / 30) });
    cursor = new Date(ms + 5 * 86400000);
  }
  return list;
}

function getAmantaMasaAt(ms: number, newMoons: { ms: number; sunRashi: number }[]) {
  let prev = newMoons[0];
  let next = newMoons[1];
  for (let i = 0; i < newMoons.length - 1; i++) {
    if (ms >= newMoons[i].ms && ms < newMoons[i + 1].ms) {
      prev = newMoons[i];
      next = newMoons[i + 1];
      break;
    }
  }
  const isAdhika = prev.sunRashi === next.sunRashi;
  const amantaIdx = isAdhika ? (next.sunRashi + 1) % 12 : next.sunRashi;
  return { amantaIdx, isAdhika };
}

// Fast, lightweight Dharmashastra Festival & Ekadashi Calendar for any full year (2024..2030+)
export function computeYearFestivals(year: number, cityOrId: string | PanchangCity): FestivalEvent[] {
  const city =
    typeof cityOrId === "string"
      ? PANCHANG_CITIES.find((c) => c.id === cityOrId) ?? PANCHANG_CITIES[0]
      : cityOrId;

  const newMoons = getYearNewMoons(year);
  const events: FestivalEvent[] = [];
  const daysInYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 366 : 365;

  // Approximate local sunrise/sunset offset for ultra-fast full-year scan (~20ms total)
  const lonOffsetMs = (city.utcOffsetMin - city.lon * 4) * 60000;
  let prevSunRashi = -1;
  let prevEkadashiDay = -10;

  for (let dayOfYear = 0; dayOfYear < daysInYear; dayOfYear++) {
    const baseLocalMs = Date.UTC(year, 0, 1 + dayOfYear, 0, 0, 0);
    const dt = new Date(baseLocalMs);
    const dateStr = dt.toISOString().slice(0, 10);
    const mmdd = dateStr.slice(5);
    const weekday = dt.getUTCDay();
    const vara = VARA[weekday];

    const localMidnightUtc = baseLocalMs - city.utcOffsetMin * 60000;
    const approxSunrise = localMidnightUtc + 6 * 3600000 + lonOffsetMs;
    const approxNoon = localMidnightUtc + 12 * 3600000 + lonOffsetMs;
    const approxSunset = localMidnightUtc + 18 * 3600000 + lonOffsetMs;
    const approxNishita = localMidnightUtc + 24 * 3600000 + lonOffsetMs;

    const { sunSid, moonSid } = getSiderealSunMoon(new Date(approxSunrise));
    const sunRashi = Math.floor(sunSid / 30);
    const nakIdx = Math.floor(moonSid / (360 / 27));

    const tSunrise = getTithiIdx(approxSunrise);
    const tNoon = getTithiIdx(approxNoon);
    const tSunset = getTithiIdx(approxSunset);
    const tNishita = getTithiIdx(approxNishita);

    const { amantaIdx, isAdhika } = getAmantaMasaAt(approxSunrise, newMoons);

    const push = (
      titleEn: string,
      titleHi: string,
      category: FestivalCategory,
      extra?: Partial<FestivalEvent>
    ) => {
      events.push({
        id: `${dateStr}-${titleEn.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
        date: dateStr,
        varaEn: vara.en,
        varaHi: vara.hi,
        titleEn,
        titleHi,
        category,
        ...extra,
      });
    };

    // 1. National Holidays
    if (NATIONAL_HOLIDAYS[mmdd]) {
      push(NATIONAL_HOLIDAYS[mmdd].en, NATIONAL_HOLIDAYS[mmdd].hi, "national");
    }

    // 2. Makar Sankranti (Sun enters Capricorn = 9) & Mesha Sankranti (0)
    if (prevSunRashi !== -1 && sunRashi !== prevSunRashi) {
      if (sunRashi === 9) {
        push("Makar Sankranti / Uttarayan / Pongal", "मकर संक्रांति / उत्तरायण", "major", {
          ruleNoteEn: "Surya enters Makara Rashi (Capricorn)",
          ruleNoteHi: "सूर्य का मकर राशि में प्रवेश",
        });
      } else if (sunRashi === 0) {
        push("Mesha Sankranti / Baisakhi", "मेष संक्रांति / बैसाखी", "major");
      }
    }
    prevSunRashi = sunRashi;

    // 3. All 24 Named Ekadashis + Exact Start, End & Next-Day Parana Window
    if ((tSunrise === 10 || tSunrise === 25) && dayOfYear - prevEkadashiDay > 5) {
      prevEkadashiDay = dayOfYear;
      const isShukla = tSunrise === 10;
      const ekaName = isAdhika
        ? isShukla
          ? { en: "Padmini Ekadashi (Adhika)", hi: "पद्मिनी एकादशी (अधिक मास)" }
          : { en: "Parama Ekadashi (Adhika)", hi: "परमा एकादशी (अधिक मास)" }
        : isShukla
        ? SHUKLA_EKADASHI[amantaIdx]
        : KRISHNA_EKADASHI[amantaIdx];

      const ekaStart = findTithiBoundary(approxSunrise, tSunrise, -1);
      const ekaEnd = findTithiBoundary(approxSunrise, tSunrise, 1);
      const dwadashiEnd = findTithiBoundary(ekaEnd + 30 * 60000, (tSunrise + 1) % 30, 1);
      const hariVasaraEnd = ekaEnd + (dwadashiEnd - ekaEnd) * 0.25;

      // Next day exact sunrise for Parana start
      const observer = new Astronomy.Observer(city.lat, city.lon, city.elevation);
      const nextSr = Astronomy.SearchRiseSet(Astronomy.Body.Sun, observer, +1, new Date(localMidnightUtc + 86400000), 1);
      const nextSrMs = nextSr ? nextSr.date.getTime() : approxSunrise + 86400000;
      const paranaStartMs = Math.max(nextSrMs, hariVasaraEnd);
      const paranaEndMs = Math.min(dwadashiEnd, nextSrMs + 2.5 * 3600000);
      const nextDayBaseLocal = baseLocalMs + 86400000;

      const tithiWindow = `${formatLocalTime(ekaStart, city.utcOffsetMin, baseLocalMs)} → ${formatLocalTime(ekaEnd, city.utcOffsetMin, baseLocalMs)}`;
      const paranaWindow =
        paranaEndMs > paranaStartMs
          ? `${new Date(nextDayBaseLocal).toISOString().slice(5, 10)}: ${formatLocalTime(paranaStartMs, city.utcOffsetMin, nextDayBaseLocal)} – ${formatLocalTime(paranaEndMs, city.utcOffsetMin, nextDayBaseLocal)}`
          : `${new Date(nextDayBaseLocal).toISOString().slice(5, 10)}: After ${formatLocalTime(paranaStartMs, city.utcOffsetMin, nextDayBaseLocal)}`;

      push(ekaName.en, ekaName.hi, "ekadashi", {
        tithiWindow,
        paranaWindow,
        ruleNoteEn: isShukla ? "Shukla Paksha Ekadashi (Parana after Hari Vasara)" : "Krishna Paksha Ekadashi (Parana after Hari Vasara)",
        ruleNoteHi: isShukla ? "शुक्ल पक्ष एकादशी (हरिवासर के उपरांत पारण)" : "कृष्ण पक्ष एकादशी (हरिवासर के उपरांत पारण)",
      });
    }

    // 4. Pradosh Vrat (Trayodashi at Pradosh Kaal / Sunset)
    if (tSunset === 12 || tSunset === 27) {
      const prefixEn = weekday === 1 ? "Soma " : weekday === 2 ? "Bhauma " : weekday === 6 ? "Shani " : "";
      const prefixHi = weekday === 1 ? "सोम " : weekday === 2 ? "भौम " : weekday === 6 ? "शनि " : "";
      push(`${prefixEn}Pradosh Vrat`, `${prefixHi}प्रदोष व्रत`, "vrat", {
        ruleNoteEn: "Pradosh Kaal (Sunset) Trayodashi",
        ruleNoteHi: "प्रदोष काल (सूर्यास्त) त्रयोदशी",
      });
    }

    // 5. Purnima & Amavasya
    if (tSunrise === 14) {
      if (!isAdhika && amantaIdx === 3) {
        push("Guru Purnima (Vyasa Purnima)", "गुरु पूर्णिमा (व्यास पूर्णिमा)", "major");
      } else if (!isAdhika && amantaIdx === 4) {
        push("Raksha Bandhan & Shravana Purnima", "रक्षाबंधन एवं श्रावण पूर्णिमा", "major");
      } else if (!isAdhika && amantaIdx === 7) {
        push("Kartika Purnima / Dev Deepawali", "कार्तिक पूर्णिमा / देव दीपावली", "major");
      } else if (!isAdhika && amantaIdx === 0) {
        push("Hanuman Jayanti & Chaitra Purnima", "हनुमान जयंती एवं चैत्र पूर्णिमा", "major");
      } else if (!isAdhika && amantaIdx === 1) {
        push("Buddha Purnima (Vaishakha Purnima)", "बुद्ध पूर्णिमा (वैशाख पूर्णिमा)", "major");
      } else {
        push("Purnima Vrat & Satyanarayan Puja", "पूर्णिमा व्रत एवं सत्यनारायण पूजन", "vrat");
      }
    }

    if (tSunrise === 29) {
      if (!isAdhika && amantaIdx === 5) {
        push("Sarva Pitru Amavasya (Mahalaya)", "सर्वपितृ अमावस्या (महालया)", "major");
      } else if (!isAdhika && amantaIdx === 9) {
        push("Mauni Amavasya (Magha Snan)", "मौनी अमावस्या", "major");
      } else {
        push("Amavasya (Pitru Tarpan & Daan)", "अमावस्या (पितृ तर्पण एवं दान)", "vrat");
      }
    }

    // 6. Major Dharmashastra Festivals (non-Adhika months)
    if (!isAdhika) {
      // Chaitra (0): Ugadi / Navratri Start, Ram Navami (Madhyahna)
      if (amantaIdx === 0 && tSunrise === 0) push("Chaitra Navratri & Hindu New Year (Gudi Padwa)", "चैत्र नवरात्रि एवं हिन्दू नववर्ष", "major");
      if (amantaIdx === 0 && tNoon === 8) push("Shri Ram Navami", "श्री राम नवमी", "major", { ruleNoteEn: "Madhyahna Vyapini Navami", ruleNoteHi: "मध्याह्न व्यापिनी नवमी" });

      // Vaishakha (1): Akshaya Tritiya
      if (amantaIdx === 1 && tSunrise === 2) push("Akshaya Tritiya (Abujha Muhurat)", "अक्षय तृतीया (अबूझ मुहूर्त)", "major");

      // Shravana (4): Nag Panchami
      if (amantaIdx === 4 && tSunrise === 4) push("Nag Panchami", "नाग पंचमी", "major");

      // Bhadrapada (5): Janmashtami (Nishita Kaal Ashtami), Ganesh Chaturthi (Madhyahna)
      if (amantaIdx === 4 && tNishita === 22) push("Shri Krishna Janmashtami", "श्री कृष्ण जन्माष्टमी", "major", { ruleNoteEn: "Nishita Kaal (Midnight) Ashtami", ruleNoteHi: "निशिता काल (मध्यरात्रि) अष्टमी" });
      if (amantaIdx === 5 && tNoon === 3) push("Ganesh Chaturthi", "गणेश चतुर्थी", "major");

      // Ashwin (6): Sharadiya Navratri, Maha Ashtami, Dussehra, Karwa Chauth
      if (amantaIdx === 6 && tSunrise === 0) push("Sharadiya Navratri Begins (Ghatasthapana)", "शारदीय नवरात्रि प्रारंभ (घटस्थापना)", "major");
      if (amantaIdx === 6 && tSunrise === 7) push("Maha Ashtami (Durga Ashtami)", "महाष्टमी (दुर्गा अष्टमी)", "major");
      if (amantaIdx === 6 && tSunrise === 9) push("Dussehra (Vijayadashami)", "दशहरा (विजयादशमी)", "major");
      if (amantaIdx === 6 && tSunset === 18) push("Karwa Chauth Vrat", "करवा चौथ व्रत", "major", { ruleNoteEn: "Chandrodaya Vyapini Chaturthi", ruleNoteHi: "चन्द्रोदय व्यापिनी चतुर्थी" });

      // Kartika (7): Dhanteras (Pradosh), Diwali Lakshmi Puja (Pradosh Amavasya), Govardhan, Bhai Dooj, Chhath
      if (amantaIdx === 6 && tSunset === 27) push("Dhanteras (Dhanvantari Trayodashi)", "धनतेरस (धन्वंतरि त्रयोदशी)", "major");
      if (amantaIdx === 6 && tSunset === 29) push("Diwali — Lakshmi Puja (Deepawali)", "दीपावली — महालक्ष्मी पूजन", "major", { ruleNoteEn: "Pradosh Kaal Vyapini Kartika Amavasya", ruleNoteHi: "प्रदोष काल व्यापिनी अमावस्या" });
      if (amantaIdx === 7 && tSunrise === 0) push("Govardhan Puja & Annakut", "गोवर्धन पूजा एवं अन्नकूट", "major");
      if (amantaIdx === 7 && tNoon === 1) push("Bhai Dooj (Yama Dwitiya)", "भाई दूज (यम द्वितीया)", "major");
      if (amantaIdx === 7 && tSunset === 5) push("Chhath Puja (Sandhya Arghya)", "छठ महापर्व (संध्या अर्घ्य)", "major");

      // Magha (10): Basant Panchami, Maha Shivaratri (Nishita Kaal Chaturdashi)
      if (amantaIdx === 10 && tNoon === 4) push("Basant Panchami (Saraswati Puja)", "बसंत पंचमी (सरस्वती पूजन)", "major");
      if (amantaIdx === 10 && tNishita === 28) push("Maha Shivaratri", "महाशिवरात्रि", "major", { ruleNoteEn: "Nishita Kaal Chaturdashi", ruleNoteHi: "निशिता काल चतुर्दशी" });

      // Phalguna (11): Holika Dahan (Pradosh Purnima) & Holi
      if (amantaIdx === 11 && tSunset === 14) push("Holika Dahan", "होलिका दहन", "major", { ruleNoteEn: "Pradosh Kaal Phalguna Purnima", ruleNoteHi: "प्रदोष काल फाल्गुन पूर्णिमा" });
      if (amantaIdx === 11 && tSunrise === 15) push("Holi (Rangwali / Dhulandi)", "होली (रंगवाली / धुलंडी)", "major");
    }

    // 7. Special Pushya Yogas
    if (nakIdx === 7 && weekday === 0) push("Ravi Pushya Maha Yoga", "रवि पुष्य महायोग", "yoga");
    if (nakIdx === 7 && weekday === 4) push("Guru Pushya Maha Yoga", "गुरु पुष्य महायोग", "yoga");
  }

  return events;
}
// END OF FILE
