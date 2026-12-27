"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import PlaceAutoComplete from "@/app/components/PlaceAutoComplete";
import { useLanguage } from "@/app/components/ServiceWorkerRegister";

export default function KundaliCTAForm() {
  const router = useRouter();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [tob, setTob] = useState("");
  const [place, setPlace] = useState<{
    name: string;
    lat: number;
    lon: number;
    timezone: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams({
      name,
      dob,
      tob,
      ...(place
        ? {
            pob: place.name,
            lat: String(place.lat),
            lon: String(place.lon),
            tz: place.timezone,
          }
        : {}),
    });
    router.push(`/kundali?${params.toString()}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[var(--color-surface)] border border-[#C9A84C]/50 p-6 md:p-8 rounded-3xl shadow-2xl max-w-4xl mx-auto text-left"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        <div>
          <label
            htmlFor="cta-name"
            className="block text-xs font-bold text-[#7A1F2B] uppercase tracking-wider mb-1.5"
          >
            {isHi ? "पूरा नाम" : "Full Name"}
          </label>
          <input
            id="cta-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-white border border-[#D8C29D] rounded-xl px-3.5 py-2.5 text-sm text-[#2E1F1A] placeholder:text-[#8C7466] focus:outline-none focus:border-[#7A1F2B] transition-colors"
            placeholder={isHi ? "जैसे: आरव शर्मा" : "e.g. Aarav Sharma"}
            required
          />
        </div>

        <div>
          <label
            htmlFor="cta-dob"
            className="block text-xs font-bold text-[#7A1F2B] uppercase tracking-wider mb-1.5"
          >
            {isHi ? "जन्म तिथि" : "Date of Birth"}
          </label>
          <input
            id="cta-dob"
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="w-full bg-white border border-[#D8C29D] rounded-xl px-3.5 py-2.5 text-sm text-[#2E1F1A] focus:outline-none focus:border-[#7A1F2B] transition-colors"
            required
          />
        </div>

        <div>
          <label
            htmlFor="cta-tob"
            className="block text-xs font-bold text-[#7A1F2B] uppercase tracking-wider mb-1.5"
          >
            {isHi ? "जन्म समय" : "Time of Birth"}
          </label>
          <input
            id="cta-tob"
            type="time"
            value={tob}
            onChange={(e) => setTob(e.target.value)}
            className="w-full bg-white border border-[#D8C29D] rounded-xl px-3.5 py-2.5 text-sm text-[#2E1F1A] focus:outline-none focus:border-[#7A1F2B] transition-colors"
            required
          />
        </div>

        <div>
          <label
            htmlFor="cta-pob"
            className="block text-xs font-bold text-[#7A1F2B] uppercase tracking-wider mb-1.5"
          >
            {isHi ? "जन्म स्थान" : "Place of Birth"}
          </label>
          <PlaceAutoComplete
            id="cta-pob"
            onSelect={(p) =>
              setPlace({
                name: `${p.name}${p.admin1 ? `, ${p.admin1}` : ""}`,
                lat: p.latitude,
                lon: p.longitude,
                timezone: p.timezone,
              })
            }
            placeholder={isHi ? "शहर, राज्य खोजें..." : "City, State..."}
          />
        </div>
      </div>

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2 bg-[#7A1F2B] hover:bg-[#5E1620] text-[#FFFDF9] py-3.5 px-6 rounded-xl font-semibold text-base transition-all shadow-lg cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-[#E6C56F]" />
        <span>
          {isHi ? "निःशुल्क जन्म कुंडली बनाएं" : "Generate My Free Janam Kundali"}
        </span>
        <ArrowRight className="w-4 h-4" />
      </button>

      <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[var(--color-text-muted)]">
        <ShieldCheck className="w-3.5 h-3.5 text-[#7A1F2B]" />
        <span>
          {isHi
            ? "100% निःशुल्क • लाहिड़ी दृक गणित • कोई लॉगिन आवश्यक नहीं"
            : "100% Free • Lahiri Drik Ganita • No Login Required"}
        </span>
      </p>
    </form>
  );
}
// END OF FILE
