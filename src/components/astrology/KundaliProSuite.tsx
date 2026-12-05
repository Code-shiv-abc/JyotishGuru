"use client";

import React, { useMemo, useState } from "react";
import { Sparkles, Layers, Compass, Grid3X3, Clock, Printer, MessageCircle } from "lucide-react";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";
import { PANCHANG_CITIES } from "@/lib/panchangEngine";
import { calculateProKundali, SHODASHVARGA_KEYS, RASHIS } from "@/lib/kundaliProEngine";

const fmtDeg = (d: number) => `${Math.floor(d)}°${String(Math.floor((d - Math.floor(d)) * 60)).padStart(2, "0")}'`;

export default function KundaliProSuite() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [name, setName] = useState("Native");
  const [dateStr, setDateStr] = useState("1995-08-15");
  const [timeStr, setTimeStr] = useState("09:30");
  const [cityId, setCityId] = useState("ayodhya");
  const [activeTab, setActiveTab] = useState<"vargas" | "bhava" | "ashtaka" | "dasha">("vargas");
  const [selectedMdIdx, setSelectedMdIdx] = useState(0);
  const [selectedAdIdx, setSelectedAdIdx] = useState(0);

  const city = useMemo(() => PANCHANG_CITIES.find((c) => c.id === cityId) ?? PANCHANG_CITIES[0], [cityId]);

  const pro = useMemo(
    () => calculateProKundali({ dateStr, timeStr, lat: city.lat, lon: city.lon, utcOffsetMin: city.utcOffsetMin }),
    [dateStr, timeStr, city]
  );

  const activeMd = pro.dashas[selectedMdIdx] ?? pro.dashas[0];
  const activeAd = activeMd.antardashas[selectedAdIdx] ?? activeMd.antardashas[0];

  return (
    <section className="mt-12 mb-10 rounded-3xl bg-[var(--color-surface)] border border-[var(--color-border)] p-4 sm:p-8 shadow-md space-y-6 text-[var(--color-text)]">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-[var(--color-border)] pb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[var(--color-brand-soft)] text-[var(--color-brand)] border border-[#dfbfc4] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            {isHi ? "ज्योतिषाचार्य प्रो वर्कबेंच • दृक् गणित" : "ASTROLOGER PRO WORKBENCH • DRIK GANITA"}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[var(--color-text)]">
            {isHi ? "षोडशवर्ग (D1–D60), भाव चलित, 337-बिन्दु अष्टकवर्ग एवं दशा" : "16 Shodashvarga (D1–D60), Bhava Chalit, 337-Bindu Ashtakavarga & Dasha"}
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[var(--color-surface-tint)] text-[var(--color-text)] border border-[var(--color-border)] hover:border-[var(--color-brand)]"
          >
            <Printer className="w-4 h-4 text-[var(--color-brand)]" /> {isHi ? "प्रिंट / PDF" : "Print / PDF"}
          </button>
          <a
            href={`https://wa.me/918009124454?text=${encodeURIComponent(`Namaste Acharya Shri Ravindra Shukla Shastri Ji, I generated a Pro Kundali (${dateStr}, ${timeStr}, ${city.nameEn}) and want an expert reading.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold"
          >
            <MessageCircle className="w-4 h-4" /> {isHi ? "आचार्य जी से परामर्श" : "Consult Acharya Ji"}
          </a>
        </div>
      </div>

      {/* Birth Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <label className="space-y-1">
          <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "नाम" : "Name"}</span>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2.5 text-base sm:text-sm" />
        </label>
        <label className="space-y-1">
          <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "जन्म तिथि" : "Birth Date"}</span>
          <input type="date" value={dateStr} onChange={(e) => e.target.value && setDateStr(e.target.value)} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2.5 text-base sm:text-sm" />
        </label>
        <label className="space-y-1">
          <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "जन्म समय" : "Birth Time"}</span>
          <input type="time" value={timeStr} onChange={(e) => e.target.value && setTimeStr(e.target.value)} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2.5 text-base sm:text-sm" />
        </label>
        <label className="space-y-1">
          <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "जन्म स्थान" : "Birth City"}</span>
          <select value={cityId} onChange={(e) => setCityId(e.target.value)} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2.5 text-base sm:text-sm">
            {PANCHANG_CITIES.map((c) => <option key={c.id} value={c.id}>{isHi ? c.nameHi : c.nameEn}</option>)}
          </select>
        </label>
      </div>

      {/* High-Contrast Astronomical Summary (14:1 AAA Readability) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 bg-[var(--color-surface-tint)] rounded-2xl p-4 border border-[var(--color-border)] text-xs">
        <div>
          <div className="font-semibold text-[var(--color-accent-text)]">{isHi ? "लग्न (Lagna)" : "Lagna (Ascendant)"}</div>
          <div className="font-bold text-sm text-[var(--color-text)] mt-0.5">{isHi ? RASHIS[pro.lagnaRashiIdx].hi : RASHIS[pro.lagnaRashiIdx].en.split(" ")[0]} ({fmtDeg(pro.lagnaLon % 30)})</div>
        </div>
        <div>
          <div className="font-semibold text-[var(--color-accent-text)]">{isHi ? "दशम भाव (MC)" : "Midheaven (MC)"}</div>
          <div className="font-bold text-sm text-[var(--color-text)] mt-0.5">{fmtDeg(pro.mcLon % 30)} {isHi ? RASHIS[Math.floor(pro.mcLon / 30)].hi : RASHIS[Math.floor(pro.mcLon / 30)].en.split(" ")[0]}</div>
        </div>
        <div>
          <div className="font-semibold text-[var(--color-accent-text)]">{isHi ? "लाहिड़ी अयनांश" : "Lahiri Ayanamsha"}</div>
          <div className="font-bold text-sm text-[var(--color-text)] mt-0.5 font-mono">{pro.ayanamsha.toFixed(4)}°</div>
        </div>
        <div>
          <div className="font-semibold text-[var(--color-accent-text)]">{isHi ? "सर्वाष्टक योग" : "SAV Total"}</div>
          <div className="font-bold text-sm text-[var(--color-brand)] mt-0.5 font-mono">{pro.savTotal} / 337</div>
        </div>
      </div>

      {/* Clean 2x2 Mobile Grid -> Single Row Desktop Tabs */}
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
        {[
          { id: "vargas", icon: Layers, en: "16 Shodashvarga", hi: "षोडशवर्ग (D1–D60)" },
          { id: "bhava", icon: Compass, en: "Bhava Chalit", hi: "श्रीपति भाव चलित" },
          { id: "ashtaka", icon: Grid3X3, en: "337 Ashtakavarga", hi: "337 अष्टकवर्ग" },
          { id: "dasha", icon: Clock, en: "3-Level Dasha", hi: "त्रि-स्तरीय दशा" },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id as typeof activeTab)}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold border transition ${
              activeTab === t.id
                ? "btn-primary border-transparent shadow-sm"
                : "bg-[var(--color-surface-tint)] text-[var(--color-brand)] border-[var(--color-border)] hover:border-[var(--color-brand)]"
            }`}
          >
            <t.icon className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{isHi ? t.hi : t.en}</span>
          </button>
        ))}
      </div>

      {/* Mobile Swipe Hint for Wide Tables */}
      {(activeTab === "vargas" || activeTab === "ashtaka") && (
        <p className="sm:hidden text-[11px] font-semibold text-[var(--color-accent-text)] text-right">
          {isHi ? "← तालिका को दाएँ-बाएँ स्लाइड करें →" : "← Swipe table left / right →"}
        </p>
      )}

      {/* TAB 1: 16 SHODASHVARGA */}
      {activeTab === "vargas" && (
        <div className="w-full overflow-x-auto overscroll-x-contain touch-pan-x rounded-2xl border border-[var(--color-border)]">
          <table className="min-w-[760px] w-full text-xs text-left border-collapse">
            <thead className="bg-[var(--color-surface-tint)] text-[var(--color-brand)] border-b border-[var(--color-border)]">
              <tr>
                <th className="p-2.5 sticky left-0 z-10 bg-[var(--color-surface-tint)] border-r border-[var(--color-border)]">{isHi ? "ग्रह" : "Planet"}</th>
                <th className="p-2.5">{isHi ? "अंश" : "Deg"}</th>
                {SHODASHVARGA_KEYS.map((v) => <th key={v.key} className="p-2.5 whitespace-nowrap">{v.key}</th>)}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {pro.planets.map((p) => (
                <tr key={p.key} className="hover:bg-[var(--color-surface-tint)]/60">
                  <td className="p-2.5 font-bold text-[var(--color-text)] sticky left-0 z-10 bg-[var(--color-surface)] border-r border-[var(--color-border)] whitespace-nowrap">{isHi ? p.nameHi : p.nameEn}</td>
                  <td className="p-2.5 whitespace-nowrap font-mono text-[var(--color-brand)] font-semibold">
                    {fmtDeg(p.degInSign)}
                    {p.isRetrograde && <span className="ml-1 text-[var(--color-error)]">(R)</span>}
                    {p.isVargottama && <span className="ml-1 text-[var(--color-success)]">(V)</span>}
                  </td>
                  {SHODASHVARGA_KEYS.map((v) => (
                    <td key={v.key} className="p-2.5 whitespace-nowrap text-[var(--color-text)]">{isHi ? RASHIS[p.vargas[v.key]].hi : RASHIS[p.vargas[v.key]].en.split(" ")[0].slice(0, 3)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 2: SRIPATI BHAVA CHALIT */}
      {activeTab === "bhava" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 text-xs">
          <div className="w-full overflow-x-auto touch-pan-x rounded-2xl border border-[var(--color-border)]">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[var(--color-surface-tint)] text-[var(--color-brand)] border-b border-[var(--color-border)]">
                <tr>
                  <th className="p-2.5">{isHi ? "भाव" : "Bhava"}</th>
                  <th className="p-2.5">{isHi ? "आरम्भ" : "Start"}</th>
                  <th className="p-2.5">{isHi ? "मध्य" : "Mid"}</th>
                  <th className="p-2.5">{isHi ? "अन्त" : "End"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {pro.bhavas.map((b) => (
                  <tr key={b.house}>
                    <td className="p-2.5 font-bold text-[var(--color-brand)]">H{b.house}</td>
                    <td className="p-2.5 font-mono">{fmtDeg(b.startLon % 30)}</td>
                    <td className="p-2.5 font-mono font-bold text-[var(--color-success)]">{fmtDeg(b.midLon % 30)}</td>
                    <td className="p-2.5 font-mono">{fmtDeg(b.endLon % 30)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-2xl bg-[var(--color-surface-tint)] border border-[var(--color-border)] p-4 space-y-2">
            <h3 className="font-serif text-lg font-bold text-[var(--color-brand)]">{isHi ? "राशि बनाम भाव परिवर्तन" : "D-1 vs Bhava Chalit Shifts"}</h3>
            {pro.planets.map((p) => (
              <div key={p.key} className="flex justify-between py-1.5 border-b border-[var(--color-border)] last:border-0">
                <span className="font-bold text-[var(--color-text)]">{isHi ? p.nameHi : p.nameEn}</span>
                <span>D1: H{p.rashiHouse} → <strong className={p.shifted ? "text-[var(--color-error)]" : "text-[var(--color-success)]"}>H{p.bhavaHouse}</strong></span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: 337-BINDU ASHTAKAVARGA */}
      {activeTab === "ashtaka" && (
        <div className="w-full overflow-x-auto overscroll-x-contain touch-pan-x rounded-2xl border border-[var(--color-border)]">
          <table className="min-w-[560px] w-full text-xs text-center border-collapse">
            <thead className="bg-[var(--color-surface-tint)] text-[var(--color-brand)] border-b border-[var(--color-border)]">
              <tr>
                <th className="p-2.5 text-left sticky left-0 z-10 bg-[var(--color-surface-tint)] border-r border-[var(--color-border)]">{isHi ? "राशि" : "Sign"}</th>
                {(["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"] as const).map((k) => <th key={k} className="p-2.5">{k.slice(0, 3)}</th>)}
                <th className="p-2.5 bg-[var(--color-brand-soft)] text-[var(--color-brand)] font-bold">SAV</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {RASHIS.map((r, i) => (
                <tr key={r.id}>
                  <td className="p-2.5 text-left font-bold sticky left-0 z-10 bg-[var(--color-surface)] border-r border-[var(--color-border)] whitespace-nowrap">{isHi ? r.hi : r.en.split(" ")[0]}</td>
                  {(["Sun", "Moon", "Mars", "Mercury", "Jupiter", "Venus", "Saturn"] as const).map((k) => <td key={k} className="p-2.5 font-mono">{pro.bav[k][i]}</td>)}
                  <td className={`p-2.5 font-bold font-mono ${pro.sav[i] >= 30 ? "text-[var(--color-success)]" : pro.sav[i] < 25 ? "text-[var(--color-error)]" : "text-[var(--color-brand)]"}`}>{pro.sav[i]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 4: FULL-VISIBILITY 3-LEVEL VIMSHOTTARI DASHA (NO CLIPPED DATES) */}
      {activeTab === "dasha" && (
        <div className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "1. महादशा चुनें" : "1. Select Mahadasha"}</span>
              <select value={selectedMdIdx} onChange={(e) => { setSelectedMdIdx(Number(e.target.value)); setSelectedAdIdx(0); }} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2.5 text-base sm:text-sm">
                {pro.dashas.map((md, i) => <option key={i} value={i}>{isHi ? md.lordHi : md.lordEn} ({md.startDate} to {md.endDate})</option>)}
              </select>
            </label>
            <label className="space-y-1">
              <span className="font-semibold text-[var(--color-accent-text)]">{isHi ? "2. अन्तर्दशा चुनें" : "2. Select Antardasha"}</span>
              <select value={selectedAdIdx} onChange={(e) => setSelectedAdIdx(Number(e.target.value))} className="w-full rounded-xl border border-[var(--color-border)] px-3 py-2.5 text-base sm:text-sm">
                {activeMd.antardashas.map((ad, i) => <option key={i} value={i}>{isHi ? ad.lordHi : ad.lordEn} ({ad.startDate} to {ad.endDate})</option>)}
              </select>
            </label>
          </div>

          <div className="rounded-2xl bg-[var(--color-surface-tint)] border border-[var(--color-border)] p-4">
            <div className="font-serif text-lg font-bold text-[var(--color-brand)] mb-3">
              {isHi ? `3. प्रत्यन्तर दशा (${activeMd.lordHi} – ${activeAd.lordHi})` : `3. Pratyantardasha (${activeMd.lordEn} – ${activeAd.lordEn})`}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {activeAd.pratyantardashas.map((pd, i) => (
                <div key={i} className="px-3.5 py-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] flex flex-wrap items-center justify-between gap-2">
                  <span className="font-bold text-[var(--color-text)]">{isHi ? pd.lordHi : pd.lordEn}</span>
                  <span className="font-mono font-semibold text-[var(--color-success)] whitespace-nowrap">{pd.startDate} → {pd.endDate}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
// END OF FILE
