import { randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import {
  isValidEmail,
  isValidName,
  isValidPhone,
  normalizePhone,
  sanitizeText,
} from "@/lib/validation";

const VALID_LEAD_TYPES = new Set([
  "consultation",
  "epuja",
  "pandit",
  "yantra",
  "review",
]);

const REF_PREFIX: Record<string, string> = {
  consultation: "AVC",
  pandit: "AVP",
  epuja: "AVO",
  yantra: "AVY",
  review: "AVR",
};

function generateBookingRef(leadType: string): string {
  const prefix = REF_PREFIX[leadType] || "AVG";
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const token = randomBytes(3).toString("hex").toUpperCase();
  return `${prefix}-${y}${m}${d}-${token}`;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Record<string, unknown>;

    const rawType = sanitizeText(body.leadType || "consultation", 30).toLowerCase();
    const leadType = VALID_LEAD_TYPES.has(rawType) ? rawType : "consultation";

    const fullName = sanitizeText(body.fullName, 120);
    const rawPhone = sanitizeText(body.phoneNumber, 30);
    const emailAddress = sanitizeText(body.emailAddress, 160);
    const city = sanitizeText(body.city, 120);
    const consultationType = sanitizeText(
      body.consultationType || leadType,
      160
    );
    const preferredDate = sanitizeText(body.preferredDate, 40);
    const currency = sanitizeText(body.currency || "INR", 10).toUpperCase();
    const query = sanitizeText(body.query, 1500);
    const sourcePath = sanitizeText(body.sourcePath, 160);

    const parsedAmount = Number(body.estimatedAmount);
    const estimatedAmount =
      Number.isFinite(parsedAmount) && parsedAmount >= 0
        ? Math.round(parsedAmount)
        : null;

    if (!isValidName(fullName)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid full name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!isValidPhone(rawPhone)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please enter a valid 10-digit Indian mobile or international phone number.",
        },
        { status: 400 }
      );
    }

    if (emailAddress && !isValidEmail(emailAddress)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const phoneNumber = normalizePhone(rawPhone);
    const bookingRef = generateBookingRef(leadType);

    let persisted = false;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey =
      process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (supabaseUrl && supabaseKey) {
      try {
        const supabase = createClient(supabaseUrl, supabaseKey, {
          auth: { persistSession: false },
        });
        const { error } = await supabase.from("leads").insert([
          {
            booking_ref: bookingRef,
            lead_type: leadType,
            full_name: fullName,
            phone_number: phoneNumber,
            email_address: emailAddress || null,
            city: city || null,
            consultation_type: consultationType,
            preferred_date: preferredDate || null,
            currency,
            estimated_amount: estimatedAmount,
            query: query || null,
            source_path: sourcePath || null,
            status: "new",
          },
        ]);
        if (!error) {
          persisted = true;
        } else {
          console.error("[api/leads] Supabase insert error:", error.message);
        }
      } catch (dbErr) {
        console.error("[api/leads] Supabase connection error:", dbErr);
      }
    }

    const webhookUrl = process.env.LEADS_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            bookingRef,
            leadType,
            fullName,
            phoneNumber,
            emailAddress,
            city,
            consultationType,
            preferredDate,
            currency,
            estimatedAmount,
            sourcePath,
          }),
          signal: AbortSignal.timeout(4000),
        });
      } catch (whErr) {
        console.error("[api/leads] Webhook notification failed:", whErr);
      }
    }

    return NextResponse.json(
      { ok: true, bookingRef, persisted },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
// END OF FILE
