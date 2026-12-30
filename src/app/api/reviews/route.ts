import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { isValidName, sanitizeText } from "@/lib/validation";

const VALID_SERVICES = new Set(["consultation", "pandit", "epuja", "yantra"]);

function getSupabaseClient(preferServiceRole = false) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = preferServiceRole
    ? process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    : process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export async function GET() {
  const supabase = getSupabaseClient(false);
  if (!supabase) {
    return NextResponse.json({ ok: true, reviews: [] });
  }

  try {
    const { data, error } = await supabase
      .from("reviews")
      .select("id, name, location, service, rating, quote_en, quote_hi, created_at")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .limit(30);

    if (error) {
      console.error("[api/reviews] GET error:", error.message);
      return NextResponse.json({ ok: true, reviews: [] });
    }

    return NextResponse.json(
      { ok: true, reviews: data || [] },
      { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } }
    );
  } catch {
    return NextResponse.json({ ok: true, reviews: [] });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;

    const name = sanitizeText(body.name, 100);
    const location = sanitizeText(body.location || "India", 100);
    const rawService = sanitizeText(body.service || "consultation", 30).toLowerCase();
    const service = VALID_SERVICES.has(rawService) ? rawService : "consultation";
    const quoteEn = sanitizeText(body.quoteEn || body.quote, 800);
    const quoteHi = sanitizeText(body.quoteHi, 800);
    const ratingNum = Math.round(Number(body.rating));

    if (!isValidName(name)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!Number.isInteger(ratingNum) || ratingNum < 1 || ratingNum > 5) {
      return NextResponse.json(
        { ok: false, error: "Rating must be between 1 and 5." },
        { status: 400 }
      );
    }

    if (quoteEn.length < 10) {
      return NextResponse.json(
        { ok: false, error: "Please share at least 10 characters about your experience." },
        { status: 400 }
      );
    }

    let persisted = false;
    const supabase = getSupabaseClient(true);
    if (supabase) {
      const { error } = await supabase.from("reviews").insert([
        {
          name,
          location,
          service,
          rating: ratingNum,
          quote_en: quoteEn,
          quote_hi: quoteHi || null,
          status: "pending",
        },
      ]);
      if (!error) {
        persisted = true;
      } else {
        console.error("[api/reviews] POST error:", error.message);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        persisted,
        message: "Thank you. Your experience has been submitted for verification.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid review submission." },
      { status: 400 }
    );
  }
}
// END OF FILE
