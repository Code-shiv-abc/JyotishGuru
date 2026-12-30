import { NextResponse } from "next/server";

export const revalidate = 43200; // 12h cache - Vercel Hobby-safe

const FALLBACK_RATES: Record<string, number> = {
  INR: 1,
  USD: 1 / 93.18,
  GBP: 1 / 117.2,
  AED: 1 / 25.37,
  CAD: 1 / 65.1,
};

export async function GET() {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/INR", {
      next: { revalidate: 43200 },
    });
    if (!res.ok) throw new Error("FX upstream non-200");
    const data = (await res.json()) as {
      time_last_update_utc?: string;
      rates?: Record<string, unknown>;
    };
    const r = data?.rates || {};

    if (typeof r.USD === "number" && typeof r.GBP === "number") {
      return NextResponse.json({
        ok: true,
        source: "live",
        updatedAt: data.time_last_update_utc || new Date().toISOString(),
        rates: {
          INR: 1,
          USD: r.USD,
          GBP: r.GBP,
          AED: typeof r.AED === "number" ? r.AED : FALLBACK_RATES.AED,
          CAD: typeof r.CAD === "number" ? r.CAD : FALLBACK_RATES.CAD,
        },
      });
    }
  } catch {
    // Graceful fallback when upstream is unreachable
  }

  return NextResponse.json({
    ok: true,
    source: "fallback",
    updatedAt: new Date().toISOString(),
    rates: FALLBACK_RATES,
  });
}
// END OF FILE
