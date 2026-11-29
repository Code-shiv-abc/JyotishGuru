"use client";

import React, { useEffect, useState } from "react";
import { UserCheck, Sparkles, SlidersHorizontal, X, Check, RotateCcw } from "lucide-react";
import {
  clearVisitorProfile,
  DEFAULT_VISITOR_PROFILE,
  loadVisitorProfile,
  saveVisitorProfile,
  type MasaTradition,
  type VisitorProfile,
} from "@/lib/visitorProfile";
import { RASHIS, type DailyPanchangReport, type PanchangCity } from "@/lib/panchangEngine";

interface Props {
  report: DailyPanchangReport;
  selectedCity: PanchangCity;
  isHi: boolean;
  onApplySavedCity: (city: PanchangCity) => void;
  onTraditionChange: (t: MasaTradition) => void;
}

export default function PersonalWelcomeBar({
  report,
  selectedCity,
  isHi,
  onApplySavedCity,
  onTraditionChange,
}: Props) {
  const [mounted, setMounted] = useState(false);
  const [profile, setProfile] = useState<VisitorProfile>(DEFAULT_VISITOR_PROFILE);
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState("");
  const [draftRashi, setDraftRashi] = useState("");
  const [draftTradition, setDraftTradition] = useState<MasaTradition>("purnimanta");

  useEffect(() => {
    const loaded = loadVisitorProfile();
    setProfile(loaded);
    setDraftName(loaded.name);
    setDraftRashi(loaded.rashiId);
    setDraftTradition(loaded.tradition);
    if (loaded.city) onApplySavedCity(loaded.city);
    onTraditionChange(loaded.tradition);
    setMounted(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!mounted) return null;

  const hasProfile = Boolean(profile.name || profile.rashiId);
  const personalHoroscope = profile.rashiId
    ? report.horoscopes.find((h) => h.rashi.id === profile.rashiId)
    : null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = saveVisitorProfile({
      ...profile,
      name: draftName.trim(),
      rashiId: draftRashi,
      city: selectedCity,
      tradition: draftTradition,
    });
    setProfile(updated);
    onTraditionChange(draftTradition);
    setEditing(false);
  };

  const handleReset = () => {
    clearVisitorProfile();
    setProfile(DEFAULT_VISITOR_PROFILE);
    setDraftName("");
    setDraftRashi("");
    setDraftTradition("purnimanta");
    onTraditionChange("purnimanta");
    setEditing(false);
  };

  return (
    <section className="rounded-3xl bg-[#141029]/90 border border-[#C9A84C]/30 p-5 sm:p-6 shadow-xl space-y-4">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="space-y-1">
          {hasProfile ? (
            <>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C9A84C]">
                <UserCheck className="w-4 h-4" />
                <span>
                  {isHi ? "व्यक्तिगत वैदिक प्रोफ़ाइल (केवल आपके डिवाइस पर सुरक्षित)" : "Your Private Vedic Profile (Saved Only on Your Device)"}
                </span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#E8E4F0]">
                {isHi
                  ? `नमस्ते${profile.name ? ` ${profile.name} जी` : ""} — आज का व्यक्तिगत मार्गदर्शन`
                  : `Namaste${profile.name ? `, ${profile.name} Ji` : ""} — Your Daily Vedic Brief`}
              </h2>
            </>
          ) : (
            <>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C9A84C]">
                <Sparkles className="w-4 h-4" />
                <span>{isHi ? "अपना पंचांग व राशिफल व्यक्तिगत बनाएं" : "Personalize Your Daily Panchang & Rashifal"}</span>
              </div>
              <p className="text-sm text-[#E8E4F0]/80">
                {isHi
                  ? "अपना नाम, चन्द्र राशि और शहर सहेजें — यह जानकारी केवल आपके ब्राउज़र में सुरक्षित रहती है, किसी अन्य को नहीं दिखती।"
                  : "Save your Name, Moon Sign (Rashi), and City for instant daily guidance — stored privately on your own browser only."}
              </p>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setEditing((v) => !v)}
          className="self-start md:self-center inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-[#C9A84C] text-[#0D0B1A] hover:bg-[#d8b85e] transition"
        >
          {editing ? <X className="w-3.5 h-3.5" /> : <SlidersHorizontal className="w-3.5 h-3.5" />}
          {editing
            ? isHi ? "बंद करें" : "Close"
            : hasProfile
            ? isHi ? "प्रोफ़ाइल बदलें" : "Edit Profile"
            : isHi ? "अपनी राशि व शहर सहेजें" : "Save My Rashi & City"}
        </button>
      </div>

      {/* Personal Rashi Live Highlight (Only visible to THIS visitor) */}
      {personalHoroscope && !editing && (
        <div className="rounded-2xl bg-[#0D0B1A]/75 border border-[#C9A84C]/25 p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-lg">{personalHoroscope.rashi.symbol}</span>
              <span className="font-serif text-lg font-bold text-[#C9A84C]">
                {isHi ? personalHoroscope.rashi.hi : personalHoroscope.rashi.en}
              </span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#C9A84C]/15 text-[#E8E4F0] border border-[#C9A84C]/30">
                {isHi ? `चन्द्र गोचर: ${personalHoroscope.transitHouse}वां भाव` : `Moon Transit: House ${personalHoroscope.transitHouse}`}
              </span>
              {personalHoroscope.isChandrashtama && (
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-200 border border-rose-400/40 font-semibold">
                  {isHi ? "चन्द्राष्टम सावधानी" : "Chandrashtama Caution"}
                </span>
              )}
            </div>
            <p className="text-sm text-[#E8E4F0]/90">
              {isHi ? personalHoroscope.summaryHi : personalHoroscope.summaryEn}
            </p>
          </div>
          <div className="text-xs text-[#E8E4F0]/80 lg:text-right shrink-0">
            <div>
              <strong className="text-[#C9A84C]">{isHi ? "आज का उपाय:" : "Today's Upay:"}</strong>{" "}
              {isHi ? personalHoroscope.remedyHi : personalHoroscope.remedyEn}
            </div>
          </div>
        </div>
      )}

      {/* Inline Personalization Form */}
      {editing && (
        <form onSubmit={handleSave} className="pt-4 border-t border-[#C9A84C]/20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <label className="space-y-1">
            <span className="text-[#C9A84C] font-semibold">{isHi ? "आपका नाम" : "Your Name"}</span>
            <input
              type="text"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              placeholder={isHi ? "जैसे: राहुल शर्मा" : "e.g. Rahul Sharma"}
              className="w-full rounded-xl bg-[#0D0B1A] border border-[#C9A84C]/35 px-3 py-2 text-[#E8E4F0] focus:outline-none focus:border-[#C9A84C]"
            />
          </label>

          <label className="space-y-1">
            <span className="text-[#C9A84C] font-semibold">{isHi ? "आपकी चन्द्र राशि (Rashi)" : "Your Moon Sign (Rashi)"}</span>
            <select
              value={draftRashi}
              onChange={(e) => setDraftRashi(e.target.value)}
              className="w-full rounded-xl bg-[#0D0B1A] border border-[#C9A84C]/35 px-3 py-2 text-[#E8E4F0] focus:outline-none focus:border-[#C9A84C]"
            >
              <option value="">{isHi ? "राशि चुनें..." : "Select Moon Sign..."}</option>
              {RASHIS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.symbol} {isHi ? r.hi : r.en}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="text-[#C9A84C] font-semibold">{isHi ? "पंचांग परंपरा" : "Panchang Tradition"}</span>
            <select
              value={draftTradition}
              onChange={(e) => setDraftTradition(e.target.value as MasaTradition)}
              className="w-full rounded-xl bg-[#0D0B1A] border border-[#C9A84C]/35 px-3 py-2 text-[#E8E4F0] focus:outline-none focus:border-[#C9A84C]"
            >
              <option value="purnimanta">{isHi ? "पूर्णिमांत (उत्तर भारत / अयोध्या)" : "Purnimanta (North India / Ayodhya)"}</option>
              <option value="amanta">{isHi ? "अमांत (महाराष्ट्र / गुजरात / दक्षिण)" : "Amanta (West & South India)"}</option>
            </select>
          </label>

          <div className="flex items-end gap-2">
            <button
              type="submit"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#C9A84C] hover:bg-[#d8b85e] text-[#0D0B1A] font-bold transition"
            >
              <Check className="w-3.5 h-3.5" />
              {isHi ? "सहेजें" : "Save"}
            </button>
            {hasProfile && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center justify-center p-2 rounded-xl bg-white/10 hover:bg-rose-500/25 text-[#E8E4F0] border border-white/15"
                title={isHi ? "प्रोफ़ाइल हटाएं" : "Reset Profile"}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </form>
      )}
    </section>
  );
}
// END OF FILE
